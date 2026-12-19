# スクリーンショット

**Log → Screenshot** は、現在fpasoterm内で表示されているsurfaceを1枚のPNGとして保存します。text logとvideo recordingとは別の機能です。

1. titlebarのhamburger menuから **Log** を開きます。
2. **Screenshot** を選択します。保存中はbuttonが一時的に **Saving Screenshot…** になります。
3. **Screenshot Show** を選択すると保存済みimageを一覧できます。itemを選び **Preview Selected** を押すとfpasoterm内で表示します。previewはapplication window全体へ広がるため、**−**、**100%**、**+**、**Fit** でimageを確認できます。**Back to List** または **Esc** で同じ選択済みimageの一覧へ戻るため、menuを開き直す必要はありません。**Delete Selected** と **Delete All** は必ず確認を表示します。

capture対象は表示中のterminal buffer、または開いているreview済みRDP/noVNC pluginの前面canvasです。terminal textはANSI色、256色、truecolor、background、bold、inverseをセル単位で再現するため、PNGも完了したterminal videoと同じ最終color経路を使います。Kitty/SIXELのimage layerはそのtextの上にcopyします。OSのdisplay pickerは使わないため、他application、desktop、native menu、canvas外のiframeをcaptureできません。

file名は `screenshot-<title>-<pid>-<timestamp>.png` で、`logging.directory`、空の場合は `~/.config/fpasoterm/User/logs` に保存されます。1枚の上限は64 MiBです。native hostが新しいfile名を割り当てるため既存fileは上書きしません。Screenshot Showは設定済みlogging directory配下にcanonicalizeされた選択済み`screenshot-*.png`だけをpreview/deleteできます。`terminal-*.log` のtext logと`video-*` recordingには影響しません。

Screenshotにはapplication-wide keyboard shortcutを設けません。明示的なmenu clickからだけ作成され、Diagnostics logに保存pathとbyte数を記録します。
