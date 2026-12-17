# Screenshots

**Log → Screenshot** saves one PNG image of the surface currently visible
inside fpasoterm. It is separate from text logging and video recording.

1. Open the titlebar hamburger menu, then **Log**.
2. Choose **Screenshot**. The button temporarily reads **Saving Screenshot…**.
3. Choose **Screenshot Show** to list saved images. Select an item and choose
   **Preview Selected** to view it inside fpasoterm. The preview expands to use
   the application window; use **−**, **100%**, **+**, or **Fit** to inspect
   the image. Choose **Back to List**, or press **Esc**, to return to the same
   selected screenshot without reopening the menu. **Delete Selected** and
   **Delete All** always ask for confirmation.

The capture uses the visible terminal buffer, or the front reviewed RDP/noVNC
plugin canvas when one is open. Terminal text is recreated with its ANSI,
256-color, truecolor, background, bold, and inverse cell colors so the PNG
uses the same final color path as a completed terminal video; Kitty and SIXEL
image layers are copied above that text. It does not use an operating-system
display picker and cannot capture another application, the desktop, native
menus, or an iframe outside that canvas.

Files are named `screenshot-<title>-<pid>-<timestamp>.png` and are stored in
`logging.directory`, or `~/.config/fpasoterm/User/logs` when it is empty. A
screenshot is bounded to 64 MiB, is assigned a new filename by the native host,
and never replaces an existing file. Screenshot Show only previews or deletes
a selected `screenshot-*.png` canonicalized under that logging directory. It
cannot affect `terminal-*.log` text logs or `video-*` recordings.

Screenshots have no application-wide keyboard shortcut and are only created
after an explicit menu click. The Diagnostics log records the saved path and
byte count.
