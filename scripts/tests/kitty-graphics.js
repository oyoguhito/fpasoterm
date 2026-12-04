const assert = require('node:assert/strict');
const {
  DEFAULT_LIMITS,
  KittyGraphicsAddon,
  LatestJobQueue,
  describePngBytes,
  parseKittyControl,
  pngDimensions,
  validateKittyCommand,
} = require('../../src/renderer/kitty-graphics.js');

const parsed = parseKittyControl('a=T,f=100,t=d,i=31,c=80,r=24,m=0,q=1,z=-1');
assert.deepEqual({ ...parsed }, {
  a: 'T', f: 100, t: 'd', i: 31, c: 80, r: 24, m: 0, q: 1, z: -1,
});
assert.equal(validateKittyCommand(parsed, 128), 'T');
assert.equal(validateKittyCommand(parseKittyControl('a=q,f=24,s=1,v=1,t=d'), 4), 'q');
assert.throws(() => validateKittyCommand(parseKittyControl('a=T,t=f,f=100'), 8), /direct/);
assert.throws(() => validateKittyCommand(parseKittyControl('a=T,t=s,f=100'), 8), /direct/);
assert.throws(() => validateKittyCommand(parseKittyControl('a=T,f=24,s=0,v=1'), 8), /width and height/);
assert.throws(() => validateKittyCommand(parseKittyControl('a=T,f=99'), 8), /pixel format/);
assert.throws(
  () => validateKittyCommand(parseKittyControl('a=T,f=100'), DEFAULT_LIMITS.maxEncodedBytes + 1),
  /encoded payload/,
);
assert.equal(
  describePngBytes(Uint8Array.from([137, 80, 78, 71, 13, 10, 26, 10])),
  'png-bytes=8 signature=ok iend=missing',
);
assert.deepEqual(
  pngDimensions(Uint8Array.from([
    137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13,
    73, 72, 68, 82, 0, 0, 0, 2, 0, 0, 0, 3,
  ])),
  { width: 2, height: 3 },
);

function testCapabilityQuery() {
  let apcHandler;
  const replies = [];
  const activeStates = [];
  const disposable = { dispose() {} };
  const terminal = {
    _core: { _inputHandler: { _parser: { registerApcHandler: (_, handler) => { apcHandler = handler; return disposable; } } } },
    element: { querySelector: () => null },
    onRender: () => disposable,
    onResize: () => disposable,
    input: (data) => replies.push(data),
  };
  const addon = new KittyGraphicsAddon({ onActiveChange: (active) => activeStates.push(active) });
  addon.activate(terminal);
  apcHandler.start();
  const query = 'a=q,t=d,f=100,i=31';
  const data = Uint32Array.from(Array.from(query).map((character) => character.codePointAt(0)));
  apcHandler.put(data, 0, data.length);
  assert.equal(apcHandler.end(true), true);
  assert.deepEqual(replies, ['\x1b_Gi=31;OK\x1b\\']);
  assert.deepEqual(activeStates, []);
  addon.dispose();
}

testCapabilityQuery();

function testParserLimitRejectionIsDiagnosed() {
  let apcHandler;
  const diagnostics = [];
  const disposable = { dispose() {} };
  const terminal = {
    _core: { _inputHandler: { _parser: { registerApcHandler: (_, handler) => { apcHandler = handler; return disposable; } } } },
    element: { querySelector: () => null },
    onRender: () => disposable,
    onResize: () => disposable,
  };
  const addon = new KittyGraphicsAddon({
    limits: { maxEncodedBytes: 2 },
    onErrorDiagnostic: (message) => diagnostics.push(message),
  });
  addon.activate(terminal);
  apcHandler.start();
  const command = 'a=T,f=100;AAAA';
  const data = Uint32Array.from(Array.from(command).map((character) => character.codePointAt(0)));
  apcHandler.put(data, 0, data.length);
  assert.equal(apcHandler.end(true), true);
  assert.deepEqual(diagnostics, ['Kitty graphics rejected: encoded payload exceeds limit']);
  addon.dispose();
}

testParserLimitRejectionIsDiagnosed();

function testFrameAnchorIsCapturedBeforeAsyncDecode() {
  let queued;
  const addon = new KittyGraphicsAddon();
  addon.terminal = {
    buffer: { active: { baseY: 7, cursorY: 2, cursorX: 3 } },
  };
  addon.queue = { push: (_key, job) => { queued = job; } };
  addon._receive({ a: 'T', f: 32, s: 1, v: 1 }, 'AAAAAA==', 'T');
  addon.terminal.buffer.active.baseY = 100;
  addon.terminal.buffer.active.cursorY = 20;
  addon.terminal.buffer.active.cursorX = 30;
  assert.deepEqual(queued.anchor, { line: 9, column: 3 });
}

testFrameAnchorIsCapturedBeforeAsyncDecode();

function testRawTransferReceiptIsDiagnosed() {
  const diagnostics = [];
  const addon = new KittyGraphicsAddon({ onDiagnostic: (message) => diagnostics.push(message) });
  addon._receive(
    { a: 'T', f: 32, s: 2, v: 1, c: 10, r: 5, i: 7, m: 1 },
    'AAAA',
    'T',
  );
  assert.deepEqual(diagnostics, [
    'Kitty graphics transfer received id=7 action=T format=32 2x1 cells=10x5 compression=none',
  ]);
}

testRawTransferReceiptIsDiagnosed();

function testFirstCompressedTransferUsesVisibleDiagnostic() {
  const debugDiagnostics = [];
  const frameDiagnostics = [];
  const addon = new KittyGraphicsAddon({
    onDiagnostic: (message) => debugDiagnostics.push(message),
    onFrameDiagnostic: (message) => frameDiagnostics.push(message),
  });
  addon._receive(
    { a: 'T', f: 32, s: 2, v: 1, c: 10, r: 5, i: 8, o: 'z', m: 1 },
    'AAAA',
    'T',
  );
  assert.deepEqual(frameDiagnostics, [
    'Kitty graphics transfer received id=8 action=T format=32 2x1 cells=10x5 compression=z',
  ]);
  assert.deepEqual(debugDiagnostics, []);
}

testFirstCompressedTransferUsesVisibleDiagnostic();

function testFpasotermOscBridgeReusesKittyChunkAssembly() {
  let queued;
  const diagnostics = [];
  const addon = new KittyGraphicsAddon({ onDiagnostic: (message) => diagnostics.push(message) });
  addon.terminal = {
    // OSC commands are flushed after the rest of a terminal write. The live
    // cursor can therefore already point at later status output, while the
    // fpasobrowser bridge must stay anchored at the pane's home cell.
    buffer: { active: { baseY: 12, cursorY: 7, cursorX: 4 } },
    input() {},
  };
  addon.queue = { push: (_key, job) => { queued = job; } };
  assert.equal(addon.receiveFpasotermOsc('not-graphics;v=1;a=T,f=32,s=1,v=1;AQIDBA=='), false);
  assert.equal(
    addon.receiveFpasotermOsc('graphics;v=1;a=T,f=32,s=1,v=1,i=17,m=1;AQID'),
    true,
  );
  assert.equal(queued, undefined);
  assert.equal(addon.receiveFpasotermOsc('graphics;v=1;m=0;BA=='), true);
  assert.deepEqual(queued.command, { a: 'T', f: 32, s: 1, v: 1, i: 17, m: 0 });
  assert.equal(queued.payload, 'AQIDBA==');
  assert.deepEqual(queued.anchor, { line: 0, column: 0 });
  assert.deepEqual(diagnostics, [
    'fpasoterm graphics transfer received id=17 action=T format=32 1x1 cells=autoxauto compression=none',
  ]);
}

testFpasotermOscBridgeReusesKittyChunkAssembly();

function testFpasotermIpcBridgeReusesKittyPlacementPipeline() {
  let queued;
  const diagnostics = [];
  const addon = new KittyGraphicsAddon({ onDiagnostic: (message) => diagnostics.push(message) });
  addon.terminal = {
    buffer: { active: { baseY: 12, cursorY: 7, cursorX: 4 } },
  };
  addon.queue = { push: (_key, job) => { queued = job; } };
  assert.equal(addon.receiveFpasotermIpc({
    action: 'transmit', imageId: 23, placementId: 24, columns: 10, rows: 5, pngBase64: 'AQID',
  }), true);
  assert.deepEqual(queued.command, {
    a: 'T', f: 100, t: 'd', i: 23, p: 24, c: 10, r: 5, C: 1, q: 2, m: 0,
  });
  assert.equal(queued.payload, 'AQID');
  assert.deepEqual(queued.anchor, { line: 0, column: 0 });
  assert.deepEqual(diagnostics, [
    'fpasoterm graphics transfer received id=23 action=T format=100 cells=10x5 compression=none',
  ]);
}

testFpasotermIpcBridgeReusesKittyPlacementPipeline();

async function testRawRgbaBypassesImageBitmapDecode() {
  const originalImageData = global.ImageData;
  const originalCreateImageBitmap = global.createImageBitmap;
  let imageBitmapCalls = 0;
  class TestImageData {
    constructor(data, width, height) {
      this.data = data;
      this.width = width;
      this.height = height;
    }
  }
  global.ImageData = TestImageData;
  global.createImageBitmap = async () => {
    imageBitmapCalls += 1;
    throw new Error('raw pixels must not use createImageBitmap');
  };
  try {
    const addon = new KittyGraphicsAddon();
    const image = await addon._createBitmap(
      { f: 32, s: 1, v: 1 },
      Uint8Array.from([1, 2, 3, 4]),
      'fpasoterm-osc',
    );
    assert.equal(image.width, 1);
    assert.equal(image.height, 1);
    assert.deepEqual(Array.from(image.imageData.data), [1, 2, 3, 4]);
    assert.equal(image.opaqueCanvas, true);
    assert.equal(imageBitmapCalls, 0);
  } finally {
    if (originalImageData === undefined) delete global.ImageData;
    else global.ImageData = originalImageData;
    if (originalCreateImageBitmap === undefined) delete global.createImageBitmap;
    else global.createImageBitmap = originalCreateImageBitmap;
  }
}

async function testPngDefersDecodeToTheConnectedImageElement() {
  const originalImage = global.Image;
  global.Image = class DisconnectedImageMustNotBeCreated {
    constructor() { throw new Error('PNG must not decode on a detached Image'); }
  };
  try {
    const addon = new KittyGraphicsAddon();
    const image = await addon._createBitmap(
      { f: 100 },
      Uint8Array.from([
        137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13,
        73, 72, 68, 82, 0, 0, 0, 2, 0, 0, 0, 3,
      ]),
    );
    assert.equal(image.width, 2);
    assert.equal(image.height, 3);
    assert.match(image.imageUrl, /^blob:/);
    image.close();
  } finally {
    if (originalImage === undefined) delete global.Image;
    else global.Image = originalImage;
  }
}

function testRawRgbaPaintsViaPutImageData() {
  const painted = [];
  const addon = new KittyGraphicsAddon();
  const imageData = { width: 1, height: 1, data: Uint8ClampedArray.from([1, 2, 3, 4]) };
  addon.images.set(7, { width: 1, height: 1, imageData, close() {} });
  const canvas = {
    getContext: () => ({
      clearRect: (...args) => painted.push(['clear', ...args]),
      putImageData: (...args) => painted.push(['put', ...args]),
      drawImage: () => { throw new Error('raw pixels must not use drawImage'); },
    }),
  };
  addon._paintPlacement({ imageId: 7, canvas });
  assert.deepEqual(painted, [
    ['clear', 0, 0, 1, 1],
    ['put', imageData, 0, 0],
  ]);
}

testRawRgbaPaintsViaPutImageData();

function testBridgeRawRgbaUsesOpaqueCanvasBacking() {
  const contexts = [];
  const addon = new KittyGraphicsAddon();
  addon.images.set(7, {
    width: 1,
    height: 1,
    opaqueCanvas: true,
    imageData: { width: 1, height: 1, data: Uint8ClampedArray.from([1, 2, 3, 255]) },
    close() {},
  });
  const canvas = {
    getContext: (kind, options) => {
      contexts.push([kind, options]);
      return {
        clearRect() {},
        putImageData() {},
      };
    },
  };
  addon._paintPlacement({ imageId: 7, canvas });
  assert.deepEqual(contexts, [['2d', { alpha: false, willReadFrequently: true }]]);
}

testBridgeRawRgbaUsesOpaqueCanvasBacking();

function testPngPaintsViaHtmlImageElement() {
  const addon = new KittyGraphicsAddon();
  addon.images.set(7, {
    width: 1,
    height: 1,
    imageUrl: 'blob:fpasoterm-test',
    close() {},
  });
  const image = { src: '' };
  addon._paintPlacement({ imageId: 7, canvas: image });
  assert.equal(image.src, 'blob:fpasoterm-test');
}

testPngPaintsViaHtmlImageElement();

function testActiveChangeIsDeduplicated() {
  const states = [];
  const addon = new KittyGraphicsAddon({ onActiveChange: (active) => states.push(active) });
  addon._setActive(true);
  addon._setActive(true);
  addon._setActive(false);
  addon._setActive(false);
  assert.deepEqual(states, [true, false]);
}

testActiveChangeIsDeduplicated();

function testImplicitPlacementIsReusedAcrossFrames() {
  const addon = new KittyGraphicsAddon();
  assert.equal(addon._placementIdFor(7, {}), 1);
  addon.placements.set(1, { imageId: 7 });
  assert.equal(addon._placementIdFor(7, {}), 1);
  assert.equal(addon.nextPlacementId, 2);
  assert.equal(addon._placementIdFor(8, { p: 42 }), 42);
}

testImplicitPlacementIsReusedAcrossFrames();

function testUnsupportedDeleteDoesNotRemoveImages() {
  const diagnostics = [];
  const replies = [];
  const addon = new KittyGraphicsAddon({ onErrorDiagnostic: (message) => diagnostics.push(message) });
  addon.terminal = { input: (data) => replies.push(data) };
  addon.images.set(7, { close() { throw new Error('must not close'); } });
  assert.throws(() => addon._delete({ a: 'd', d: 'z', z: 1 }), /unsupported delete selector/);
  assert.equal(addon.images.has(7), true);
  assert.equal(addon.deleteSequence, 0);

  addon.control = 'a=d,d=z,z=1';
  addon.payload = '';
  addon.rejected = false;
  addon._end(true);
  assert.equal(addon.images.has(7), true);
  assert.match(replies[0], /EINVAL:unsupported delete selector d=z/);
  assert.match(diagnostics[0], /unsupported delete selector d=z/);
}

function testCellDeleteRemovesOnlyIntersectingPlacement() {
  const addon = new KittyGraphicsAddon();
  addon.terminal = { buffer: { active: { viewportY: 10 } }, input() {} };
  addon.images.set(7, { close() { throw new Error('must not close stored image'); } });
  addon.images.set(8, { close() { throw new Error('must not close stored image'); } });
  addon.placements.set(41, {
    imageId: 7, line: 11, column: 2, columns: 4, rows: 3, canvas: { remove() {} },
  });
  addon.placements.set(42, {
    imageId: 8, line: 20, column: 20, columns: 2, rows: 2, canvas: { remove() {} },
  });
  addon._delete({ a: 'd', d: 'p', x: 4, y: 3, q: 1 });
  addon._flushDeleteSnapshots(addon.deleteSequence);
  assert.equal(addon.placements.has(41), false);
  assert.equal(addon.placements.has(42), true);
  assert.equal(addon.images.has(7), true);
  assert.equal(addon.images.has(8), true);
}

function testPlacementDeleteDoesNotDeleteStoredImage() {
  const addon = new KittyGraphicsAddon();
  addon.images.set(7, { close() { throw new Error('must not close'); } });
  addon.placements.set(42, { imageId: 7, canvas: { remove() {} } });
  addon._delete({ a: 'd', d: 'i', i: 7, p: 42, q: 1 });
  addon._flushDeleteSnapshots(addon.deleteSequence);
  assert.equal(addon.images.has(7), true);
  assert.equal(addon.placements.has(42), false);
}

function testDeleteBarrierIsPrunedWithoutPendingDecode() {
  const addon = new KittyGraphicsAddon();
  for (let imageId = 1; imageId <= 100; imageId += 1) {
    addon._delete({ a: 'd', d: 'i', i: imageId, q: 1 });
  }
  addon._clearPendingDeletes();
  assert.equal(addon.imageDeleteSequences.size, 0);
}

testUnsupportedDeleteDoesNotRemoveImages();
testCellDeleteRemovesOnlyIntersectingPlacement();
testPlacementDeleteDoesNotDeleteStoredImage();
testDeleteBarrierIsPrunedWithoutPendingDecode();

async function testReplacementAtomicallyDeletesPreviousFrame() {
  const addon = new KittyGraphicsAddon();
  addon.terminal = { rows: 24, buffer: { active: { viewportY: 0 } }, input() {} };
  const removed = [];
  addon.images.set(7, { close: () => removed.push('image:7') });
  addon.placements.set(1, {
    imageId: 7, line: 0, rows: 2, canvas: { remove: () => removed.push('placement:1') },
  });
  addon._delete({ a: 'd', d: 'a', q: 1 });
  assert.notEqual(addon.pendingDeleteTimer, null);
  let queued;
  addon.queue = { push: (_key, job) => { queued = job; } };
  addon._receive({ a: 'T', f: 32, s: 1, v: 1, i: 8 }, 'AAAAAA==', 'T');
  assert.notEqual(addon.pendingDeleteTimer, null);
  assert.equal(queued.deleteThrough, 1);
  addon.images.set(8, { close() {} });
  addon.placements.set(2, { imageId: 8, canvas: { remove: () => removed.push('placement:2') } });
  addon._flushDeleteSnapshots(queued.deleteThrough, 8, 2);
  assert.deepEqual(removed, ['placement:1']);
  assert.equal(addon.images.has(7), true);
  assert.equal(addon.images.has(8), true);
  assert.equal(addon.placements.has(2), true);
  assert.equal(addon.deleteSnapshots.size, 0);
}

function testFpasobrowserFullscreenFallbackRetiresOnlyItsOwnOldFrame() {
  const removed = [];
  const addon = new KittyGraphicsAddon();
  const oldFrame = 0x46000011;
  const currentFrame = 0x46000012;
  const unrelatedImage = 71;
  addon.images.set(oldFrame, { close: () => removed.push('image:old') });
  addon.images.set(currentFrame, { close: () => removed.push('image:current') });
  addon.images.set(unrelatedImage, { close: () => removed.push('image:other') });
  addon.placements.set(1, { imageId: oldFrame, canvas: { remove: () => removed.push('placement:old') } });
  addon.placements.set(2, { imageId: currentFrame, canvas: { remove: () => removed.push('placement:current') } });
  addon.placements.set(3, { imageId: unrelatedImage, canvas: { remove: () => removed.push('placement:other') } });

  const stale = addon._staleFpasobrowserFullscreenImageIds(currentFrame, { C: 1 });
  assert.deepEqual(stale, [oldFrame]);
  addon._retireFpasobrowserFullscreenImages(stale);

  assert.deepEqual(removed, ['image:old', 'placement:old']);
  assert.equal(addon.images.has(oldFrame), false);
  assert.equal(addon.images.has(currentFrame), true);
  assert.equal(addon.images.has(unrelatedImage), true);
  assert.equal(addon.placements.has(2), true);
  assert.equal(addon.placements.has(3), true);
  assert.deepEqual(
    addon._staleFpasobrowserFullscreenImageIds(currentFrame, { C: 0 }),
    []
  );
}

function testFpasobrowserFullscreenPrunesOrphanedPlacementNodes() {
  const removed = [];
  const addon = new KittyGraphicsAddon();
  const currentFrame = 0x46000012;
  const oldFrame = 0x46000011;
  const currentCanvas = {
    dataset: { imageId: String(currentFrame) },
    remove: () => removed.push('current'),
  };
  const duplicateCanvas = {
    dataset: { imageId: String(currentFrame) },
    remove: () => removed.push('duplicate'),
  };
  const staleCanvas = {
    dataset: { imageId: String(oldFrame) },
    remove: () => removed.push('stale'),
  };
  const unrelatedCanvas = {
    dataset: { imageId: '71' },
    remove: () => removed.push('unrelated'),
  };
  addon.layer = {
    querySelectorAll: () => [currentCanvas, duplicateCanvas, staleCanvas, unrelatedCanvas],
  };
  addon.placements.set(1, { imageId: currentFrame, canvas: currentCanvas });
  addon.placements.set(2, { imageId: currentFrame, canvas: duplicateCanvas });

  addon._pruneFpasobrowserFullscreenPlacementNodes(currentFrame, { C: 1 }, currentCanvas);

  assert.deepEqual(removed, ['duplicate', 'stale']);
  assert.equal(addon.placements.has(1), true);
  assert.equal(addon.placements.has(2), false);

  addon._pruneFpasobrowserFullscreenPlacementNodes(currentFrame, { C: 0 }, currentCanvas);
  assert.deepEqual(removed, ['duplicate', 'stale']);
}

function testCapabilityQueryKeepsDeleteFallbackArmed() {
  const addon = new KittyGraphicsAddon();
  addon.terminal = { rows: 24, buffer: { active: { viewportY: 0 } }, input() {} };
  addon.images.set(7, { close() {} });
  addon.placements.set(1, { imageId: 7, line: 0, rows: 2, canvas: { remove() {} } });
  addon._delete({ a: 'd', d: 'a', q: 1 });
  const fallback = addon.pendingDeleteTimer;
  addon._receive({ a: 'q', i: 31 }, '', 'q');
  assert.equal(addon.pendingDeleteTimer, fallback);
  assert.equal(addon.deleteSnapshots.size, 1);
  addon._clearPendingDeletes();
}

async function testDecodeFailureFlushesPreviousDelete() {
  const addon = new KittyGraphicsAddon();
  addon.terminal = { rows: 24, buffer: { active: { viewportY: 0 } }, input() {} };
  addon.images.set(7, { close() {} });
  addon.placements.set(1, { imageId: 7, line: 0, rows: 2, canvas: { remove() {} } });
  addon._delete({ a: 'd', d: 'a', q: 1 });
  await addon._decodeAndDisplay({
    command: { i: 8, f: 32, s: 1, v: 1, q: 1 },
    payload: 'invalid',
    display: true,
    anchor: { line: 0, column: 0 },
    generation: addon.generation,
    deleteThrough: addon.deleteSequence,
  });
  assert.equal(addon.images.has(7), true);
  assert.equal(addon.placements.has(1), false);
  assert.equal(addon.deleteSnapshots.size, 0);
  addon._clearPendingDeletes();
}

function testDeleteAllCaseAndVisibilitySemantics() {
  const removed = [];
  const addon = new KittyGraphicsAddon();
  addon.terminal = { rows: 10, buffer: { active: { viewportY: 5 } }, input() {} };
  addon.images.set(7, { close: () => removed.push('image:7') });
  addon.images.set(8, { close: () => removed.push('image:8') });
  addon.placements.set(1, {
    imageId: 7, line: 6, rows: 2, canvas: { remove: () => removed.push('placement:1') },
  });
  addon.placements.set(2, {
    imageId: 8, line: 30, rows: 2, canvas: { remove: () => removed.push('placement:2') },
  });
  addon._delete({ a: 'd', d: 'a', q: 1 });
  addon._flushDeleteSnapshots(addon.deleteSequence);
  assert.deepEqual(removed, ['placement:1']);
  assert.equal(addon.images.has(7), true);
  assert.equal(addon.images.has(8), true);
  assert.equal(addon.placements.has(2), true);

  addon.placements.set(3, {
    imageId: 7, line: 6, rows: 2, canvas: { remove: () => removed.push('placement:3') },
  });
  addon._delete({ a: 'd', d: 'A', q: 1 });
  addon._flushDeleteSnapshots(addon.deleteSequence);
  assert.deepEqual(removed, ['placement:1', 'image:7', 'placement:3']);
  assert.equal(addon.images.has(7), false);
  assert.equal(addon.images.has(8), true);
  assert.equal(addon.placements.has(2), true);
  addon._clearPendingDeletes();
}

testCapabilityQueryKeepsDeleteFallbackArmed();
testDeleteAllCaseAndVisibilitySemantics();
testFpasobrowserFullscreenFallbackRetiresOnlyItsOwnOldFrame();
testFpasobrowserFullscreenPrunesOrphanedPlacementNodes();

async function testResetInvalidatesInFlightDecode() {
  const replies = [];
  let releaseBitmap;
  const addon = new KittyGraphicsAddon();
  addon.terminal = { input: (data) => replies.push(data) };
  addon._createBitmap = () => new Promise((resolve) => {
    releaseBitmap = () => resolve({ width: 1, height: 1, close() {} });
  });
  const pending = addon._decodeAndDisplay({
    command: { i: 1, f: 100 },
    payload: '',
    display: true,
    anchor: { line: 0, column: 0 },
    generation: addon.generation,
  });
  while (!releaseBitmap) await Promise.resolve();
  addon.reset();
  releaseBitmap();
  await pending;
  assert.deepEqual(replies, []);
  assert.equal(addon.images.size, 0);
  assert.equal(addon.placements.size, 0);
}

async function testDeleteInvalidatesInFlightDecode() {
  let releaseBitmap;
  let bitmapClosed = false;
  const addon = new KittyGraphicsAddon();
  addon.terminal = { input() {} };
  addon._createBitmap = () => new Promise((resolve) => {
    releaseBitmap = () => resolve({
      width: 1,
      height: 1,
      close: () => { bitmapClosed = true; },
    });
  });
  const pending = addon._decodeAndDisplay({
    command: { i: 7, f: 100, q: 1 },
    payload: '',
    display: true,
    anchor: { line: 0, column: 0 },
    generation: addon.generation,
    deleteThrough: addon.deleteSequence,
  });
  while (!releaseBitmap) await Promise.resolve();
  addon._delete({ a: 'd', d: 'a', q: 1 });
  releaseBitmap();
  await pending;
  addon._clearPendingDeletes();
  assert.equal(bitmapClosed, true);
  assert.equal(addon.images.size, 0);
  assert.equal(addon.placements.size, 0);
}

async function testLatestFrameWins() {
  const started = [];
  let releaseFirst;
  const firstGate = new Promise((resolve) => { releaseFirst = resolve; });
  const queue = new LatestJobQueue(async (job) => {
    started.push(job);
    if (job === 'first') await firstGate;
  });
  queue.push('image:1', 'first');
  queue.push('image:1', 'stale');
  queue.push('image:1', 'latest');
  await Promise.resolve();
  releaseFirst();
  while (queue.running) await new Promise((resolve) => setTimeout(resolve, 0));
  assert.deepEqual(started, ['first', 'latest']);
}

Promise.all([
  testRawRgbaBypassesImageBitmapDecode(),
  testPngDefersDecodeToTheConnectedImageElement(),
  testLatestFrameWins(),
  testResetInvalidatesInFlightDecode(),
  testDeleteInvalidatesInFlightDecode(),
  testDecodeFailureFlushesPreviousDelete(),
  testReplacementAtomicallyDeletesPreviousFrame(),
]).then(() => {
  process.stdout.write('kitty graphics tests passed\n');
}).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
