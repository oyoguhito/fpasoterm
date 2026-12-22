const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('src/renderer/renderer.js', 'utf8');
const start = source.indexOf("screenScreenshotPreviewElement?.addEventListener('load'");
const end = source.indexOf("screenVideoPreviewElement?.addEventListener('loadedmetadata'", start);
assert.ok(start >= 0 && end > start, 'image preview handlers exist');
const handlers = {};
const feedback = [];
const context = {
  screenScreenshotPreviewElement: {
    hidden: false,
    getAttribute: () => 'data:image/png;base64,broken',
    addEventListener: (event, handler) => { handlers[event] = handler; },
  },
  diagnosticsPanelMode: 'screen-screenshot',
  diagnosticsElement: { value: '' },
  screenScreenshotSelectElement: { value: '/tmp/broken.png' },
  screenVideoSelectElement: { value: '/tmp/broken.gif' },
  renderScreenScreenshotViewer: () => feedback.push('screenshot-list'),
  renderScreenVideoViewer: () => feedback.push('video-list'),
  setScreenScreenshotFeedback: (text) => feedback.push(text),
  setScreenVideoFeedback: (text) => feedback.push(text),
};
vm.runInNewContext(source.slice(start, end), context);
handlers.load();
assert.deepEqual(feedback, ['Screenshot preview ready']);
feedback.length = 0;
handlers.error();
assert.deepEqual(feedback, ['screenshot-list', 'Preview unavailable']);
assert.match(context.diagnosticsElement.value, /Cannot decode this screenshot.*broken\.png/s);
feedback.length = 0;
context.diagnosticsPanelMode = 'screen-video';
handlers.error();
assert.deepEqual(feedback, ['video-list', 'Preview unavailable']);
assert.match(context.diagnosticsElement.value, /Open in Default Player.*broken\.gif/s);
feedback.length = 0;
handlers.load();
assert.deepEqual(feedback, ['Video preview ready']);
context.screenScreenshotPreviewElement.hidden = true;
handlers.error();
assert.equal(feedback.length, 1);
console.log('media preview error tests passed');
