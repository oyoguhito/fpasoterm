type FpasotermPluginApi = {
  version: string;
  capabilities: {
    /** True only when a safe terminal graphics renderer is active. */
    terminalGraphics: boolean;
  };
  terminal: {
    options: Record<string, unknown>;
    write: (data: string) => void;
    writeln: (data: string) => void;
    focus: () => void;
  };
  fitAddon: {
    fit: () => void;
  };
  config: {
    window: {
      width: number;
      height: number;
      minWidth: number;
      minHeight: number;
      backgroundColor: string;
      themeSource: 'system' | 'light' | 'dark';
    };
    terminal: Record<string, unknown>;
    plugins: {
      enabled: string[];
    };
  };
  log: (message: string) => void;
  /** Reads plain UTF-8 text from the native system clipboard. */
  readClipboard: () => Promise<string>;
  /** Writes plain UTF-8 text to the native system clipboard. */
  writeClipboard: (text: string) => Promise<void>;
  /**
   * Inserts visible printable text into the active PTY without submitting it.
   * Only available from a user-initiated plugin action. Control characters,
   * including Enter and Escape, are rejected and the input is capped at 4096
   * characters.
   */
  insertTerminalText: (text: string) => void;
  /** Sends one reviewed named shortcut; arbitrary control sequences are rejected. */
  sendTerminalShortcut: (shortcut: 'terminal-browser-zoom-out' | 'terminal-browser-zoom-in' | 'terminal-browser-zoom-reset' | 'terminal-browser-zoom-50') => void;
  /** Opens an HTTP(S) URL in the external browser after a plugin's explicit user action. */
  openExternalUrl: (url: string) => Promise<void>;
  /**
   * Opens the native file chooser from a direct user action and returns only
   * the selected file's metadata and bytes. It never exposes a path, directory
   * handle, or persistent filesystem permission. `maxBytes` is capped at 64 MiB.
   */
  selectLocalAsset: (options?: {
    accept?: string[];
    maxBytes?: number;
  }) => Promise<{
    name: string;
    mediaType: string;
    size: number;
    bytes: ArrayBuffer;
  } | null>;
  /** Opens a canvas surface. Escape, backdrop clicks, and navigation keys do not close it. */
  openCanvasOverlay: (options?: {
    title?: string;
    width?: number;
    height?: number;
    confirmClose?: boolean;
  }) => {
    canvas: HTMLCanvasElement;
    close: () => void;
    focus: () => void;
  };
  /** Opens a local DOM host. It does not provide navigation or network access. */
  openElementOverlay: (options?: {
    title?: string;
    width?: number;
    height?: number;
    /** Called exactly once before the overlay is removed by any close path. */
    onClose?: () => void;
  }) => {
    element: HTMLDivElement;
    /** Permanently closes the overlay and invokes onClose. */
    close: () => void;
    /** Hides the overlay without ending its session; the titlebar Panels picker can restore it. */
    minimize: () => void;
    /** Shows a minimized overlay and restores its retained keyboard capture. */
    restore: () => void;
    /** Restores and focuses the overlay. */
    focus: () => void;
    isMinimized: () => boolean;
    /** Receives false while minimized and true after restoration. */
    onVisibilityChange: (listener: (visible: boolean) => void) => () => void;
    /**
     * Claims keyboard events while this overlay is open. Return true after
     * handling an event to prevent fpasoterm's local shortcuts from receiving
     * it. Call the returned function to release the claim early.
     */
    captureKeys: (handler: (event: KeyboardEvent) => boolean) => () => void;
  };
  /** Opens an HTTPS iframe panel for this plugin's declared, application-approved origins; its Close button is explicit. */
  openWebPanel: (options: {
    title?: string;
    url: string;
    width?: number;
    height?: number;
  }) => {
    close: () => void;
    focus: () => void;
  };
  /**
   * Opens one ephemeral loopback WebSocket to an exact target declared in this
   * plugin's `allowed-tcp-targets` source header. Prompts for every connection.
   * `tls://` verifies the certificate and target host using system trust roots.
   */
  openVncBridge: (options: { target: string }) => Promise<string>;
  /**
   * Opens a user-confirmed, one-time RDCleanPath loopback transport for a
   * reviewed RDP WebAssembly client. The target must be a declared
   * `tcp://host:port` endpoint.
   */
  openRdpBridge: (options: { target: string }) => Promise<string>;
  /** Prompts for a credential without persisting or logging its returned value. */
  promptSecret: (options?: { title?: string; message?: string; approve?: string }) => Promise<string | null>;
  /** Prompts for non-secret connection text without persisting or logging it. */
  promptText: (options?: { title?: string; message?: string; approve?: string }) => Promise<string | null>;
  /** Presents a button-only, in-memory confirmation dialog. */
  promptConfirm: (options?: { title?: string; message?: string; approve?: string; cancel?: string }) => Promise<boolean>;
  /** Closes this plugin's outstanding credential prompts. */
  dismissPrompts: () => void;
  /** Reads the redacted health snapshot of the configured sync folder. No secret is exposed. */
  getSyncStatus: () => Promise<{
    enabled: boolean;
    provider: string;
    path: string;
    channel: string;
    diagnosticsPath: string;
    commandsPath: string;
    health: string;
    rootExists: boolean;
    rootReadable: boolean;
    rootWritable: boolean;
    diagnosticsExists: boolean;
    diagnosticsBytes: number;
    activeCommands: number;
    staleCommands: number;
    invalidCommands: number;
    temporaryFiles: number;
    channels: Array<{
      name: string;
      diagnosticsExists: boolean;
      activeCommands: number;
      staleCommands: number;
      invalidCommands: number;
      temporaryFiles: number;
    }>;
    message: string;
  }>;
  /** Removes only expired, malformed, or abandoned sync command files. */
  cleanSync: () => Promise<{
    path: string;
    channel: string;
    removedExpiredCommands: number;
    removedInvalidCommands: number;
    removedTemporaryFiles: number;
    message: string;
  }>;
  /** Reads redacted, FpasoTerm-managed SSHFS mount state without a filesystem handle. */
  getSshfsStatus: () => Promise<{
    mountRoot: string;
    available: boolean;
    programPath: string;
    mounts: Array<{
      host: string;
      user: string;
      port: number;
      remotePath: string;
      mountName: string;
      identityFile?: string | null;
      mountPoint?: string | null;
    }>;
    activeMountNames: string[];
  }>;
  /** Mounts one validated SSHFS target. Passwords are one-time only and are never persisted. */
  mountSshfs: (request: {
    host: string;
    user: string;
    port: number;
    remotePath: string;
    mountName: string;
    identityFile?: string | null;
    password?: string | null;
  }) => Promise<{ mountPoint: string; message: string }>;
  /** Unmounts an explicit FpasoTerm-managed mount. */
  unmountSshfs: (mountName: string) => Promise<{ mountPoint: string; message: string }>;
  /** Unmounts every FpasoTerm-managed SSHFS mount. */
  unmountAllSshfs: () => Promise<string>;
  /** Deletes only an inactive saved SSHFS mount record. */
  forgetSshfs: (mountName: string) => Promise<{ mountPoint: string; message: string }>;
  getOfficialPluginIndex: () => Promise<Array<{
    id: string;
    name: string;
    version: string;
    author: string;
    description: string;
    license: string;
    minFpasotermVersion: string;
    installPath: string;
  }>>;
  onReady: (callback: () => void) => void;
  registerCommand: (
    id: string,
    title: string,
    /** Receives the JSON value passed by `fpasoterm --plugin-run <id> --plugin-args <json>`. */
    handler: (args?: unknown) => void | Promise<void>,
  ) => void;
};

declare global {
  interface Window {
    fpasotermPluginApi: FpasotermPluginApi;
  }
}

export {};
