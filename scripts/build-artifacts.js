const childProcess = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const artifactsDir = path.join(root, 'artifacts');
const npmCacheDir = path.join(artifactsDir, '.npm-cache');
const packageJson = require(path.join(root, 'package.json'));
const version = packageJson.version;
const args = new Set(process.argv.slice(2));
const sourceOnly = args.has('--source-only');
const bundlesOnly = args.has('--bundles-only');
const artifactLabel = process.env.FPASOTERM_ARTIFACT_LABEL || '';
if (sourceOnly && bundlesOnly) {
  throw new Error('Use only one of --source-only or --bundles-only');
}
const packageEntries = [
  'bin',
  'docs',
  'examples',
  'extra',
  'scripts',
  'src',
  'src-tauri',
  'CHANGELOG.md',
  'CONTRIBUTING.md',
  'INSTALL.md',
  'README.md',
  'LICENSE',
  'THIRD_PARTY_NOTICES.md',
  'package.json',
  'package-lock.json',
];
// A partial source archive can still contain enough material to build native
// bundles while omitting a launcher or documentation directory. Do not let a
// source-package copy failure discard already requested Windows/macOS/Linux
// installers. Source-only mode remains strict so it never publishes an
// incomplete source archive.
const missingPackageEntries = packageEntries.filter((entry) => !fs.existsSync(path.join(root, entry)));
const packageSourceArtifacts = !bundlesOnly && missingPackageEntries.length === 0;
if (sourceOnly && missingPackageEntries.length) {
  throw new Error(
    `Cannot create source artifacts because this checkout is missing: ${missingPackageEntries.join(', ')}. Use a complete Git checkout, or run npm run build:bundles for native installers only.`,
  );
}

// Resolves npm through its JavaScript entry point when available. This avoids
// invoking npm.cmd through a shell on Windows, which Node deprecates (DEP0190).
function npmInvocation(args) {
  const bundledNpmCli = path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js');
  const npmCli = [process.env.npm_execpath, bundledNpmCli].find((candidate) => candidate && fs.existsSync(candidate));
  if (npmCli) {
    return { command: process.execPath, args: [npmCli, ...args] };
  }
  return { command: process.platform === 'win32' ? 'npm.cmd' : 'npm', args };
}

// Runs packaging commands from the repository root with an artifact-local npm cache.
function run(command, args, options = {}) {
  const invocation = command === 'npm' ? npmInvocation(args) : { command, args };
  const result = childProcess.spawnSync(invocation.command, invocation.args, {
    cwd: root,
    stdio: 'inherit',
    env: {
      ...process.env,
      npm_config_cache: npmCacheDir,
      npm_config_audit: 'false',
      npm_config_fund: 'false',
      npm_config_update_notifier: 'false',
      NO_UPDATE_NOTIFIER: '1',
    },
    ...options,
  });

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')} exited with status ${result.status}`);
  }
}

// create-dmg can leave its temporary disk image busy for a moment on shared
// macOS runners. Retry the complete Tauri bundle command once so a transient
// hdiutil eject race does not discard an otherwise successful macOS artifact.
function runMacBundleBuildWithRetry(buildArgs) {
  try {
    run('npm', buildArgs);
  } catch (firstError) {
    if (process.platform !== 'darwin') throw firstError;
    console.warn('macOS bundle build failed; retrying once after a short hdiutil recovery delay.');
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 5000);
    run('npm', buildArgs);
  }
}

// Copies source entries while excluding generated or dependency directories.
function copyEntry(entry, targetRoot) {
  fs.cpSync(path.join(root, entry), path.join(targetRoot, entry), {
    recursive: true,
    filter: (source) => {
      const relative = path.relative(root, source).replaceAll('\\', '/');
      return ![
        'artifacts',
        'node_modules',
        'src-tauri/target',
      ].some((ignored) => relative === ignored || relative.startsWith(`${ignored}/`));
    },
  });
}

// Adds the CI platform label to release assets so macOS/Windows bundle names do
// not collide when every matrix artifact is uploaded to the same GitHub Release.
function labelArtifactName(fileName) {
  if (!artifactLabel) {
    return fileName;
  }
  const parsed = path.parse(fileName);
  return `${parsed.name}-${artifactLabel}${parsed.ext}`;
}

// Places a console-subsystem wrapper next to the Windows GUI executable. It
// waits for CLI-only operations so PowerShell redraws its prompt on completion.
function copyWindowsCommandWrapper() {
  if (process.platform !== 'win32') {
    return;
  }
  const wrapper = path.join(root, 'extra', 'windows', 'fpasoterm.cmd');
  const releaseDir = path.join(root, 'src-tauri', 'target', 'release');
  if (!fs.existsSync(wrapper) || !fs.existsSync(path.join(releaseDir, 'fpasoterm.exe'))) {
    return;
  }
  fs.copyFileSync(wrapper, path.join(releaseDir, 'fpasoterm.cmd'));
  fs.copyFileSync(wrapper, path.join(artifactsDir, labelArtifactName(`fpasoterm-${version}-windows-cli.cmd`)));
}

fs.rmSync(artifactsDir, { recursive: true, force: true });
fs.mkdirSync(artifactsDir, { recursive: true });

if (!bundlesOnly && !packageSourceArtifacts) {
  console.warn(
    `Source artifacts skipped because this checkout is missing: ${missingPackageEntries.join(', ')}. Building native bundles only.`,
  );
}

if (packageSourceArtifacts) {
  const npmPackageRoot = path.join(artifactsDir, 'package');
  fs.mkdirSync(npmPackageRoot, { recursive: true });
  for (const entry of packageEntries) {
    copyEntry(entry, npmPackageRoot);
  }
  run('tar', ['-czf', `fpasoterm-${version}.tgz`, 'package'], {
    cwd: artifactsDir,
  });
  fs.rmSync(npmPackageRoot, { recursive: true, force: true });
}

if (!sourceOnly) {
  const buildArgs = ['run', 'build'];
  if (process.platform === 'linux') {
    // AppImage bundling is unstable in some ChromeOS/Baguette and CI
    // environments. Build the Linux package formats that are currently
    // reproducible, and keep the source archives platform-independent.
    buildArgs.push('--', '--bundles', 'deb,rpm');
  }
  runMacBundleBuildWithRetry(buildArgs);
  copyWindowsCommandWrapper();

  const bundleDir = path.join(root, 'src-tauri', 'target', 'release', 'bundle');
  if (fs.existsSync(bundleDir)) {
    const copyBundles = (directory) => {
      for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const entryPath = path.join(directory, entry.name);
        if (entry.isDirectory()) {
          if (entry.name.endsWith('.app')) {
            const appArchive = `${entry.name.replace(/\.app$/, '')}-${version}-${artifactLabel || process.arch}.app.tar.gz`;
            run('tar', ['-czf', path.join(artifactsDir, appArchive), entry.name], {
              cwd: directory,
            });
          } else {
            copyBundles(entryPath);
          }
        } else if (
          entry.isFile()
          && ['.deb', '.rpm', '.dmg', '.msi', '.exe'].includes(path.extname(entry.name))
          && entry.name.includes(version)
        ) {
          fs.copyFileSync(entryPath, path.join(artifactsDir, labelArtifactName(entry.name)));
        }
      }
    };
    copyBundles(bundleDir);
  }
}

let portableRoot;
if (packageSourceArtifacts) {
  const portableName = `fpasoterm-${version}-source-portable`;
  portableRoot = path.join(artifactsDir, portableName);
  fs.mkdirSync(portableRoot, { recursive: true });

  for (const entry of packageEntries) {
    copyEntry(entry, portableRoot);
  }

  run('tar', ['-czf', `${portableName}.tar.gz`, portableName], {
    cwd: artifactsDir,
  });
}

if (portableRoot) {
  fs.rmSync(portableRoot, { recursive: true, force: true });
}
fs.rmSync(npmCacheDir, { recursive: true, force: true });
console.log(`Artifacts written to ${artifactsDir}`);
