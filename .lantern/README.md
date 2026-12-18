# Lantern Desk: how this repo is laid out

This repo is a normal folder of files. The Lantern Desk web app is a file explorer and editor on top of it.

| What | Stored as |
| --- | --- |
| Notes and documents | `<folder>/<Title>.md` |
| Tables | `<folder>/<Title>.csv` (header row = column names) |
| Code demos | `<folder>/<Title>.html` (plus `.css` / `.js` next to it if the demo has them) |
| Typesheets | `<folder>/<Title>.typesheet.txt` (`a=b` per line) |
| Characters, fonts, rulebooks, trackers, choice maps, canvases, timelines | `<folder>/<Title>.<kind>.json` |
| Uploaded files | `Attachments/<original name>` |

Folders in the app are real folders here. Empty folders hold a `.gitkeep`.

## What `.lantern/` is

Only app bookkeeping, nothing you need to read: a small file per item (`.lantern/items/`) with its id, tags, properties, column types and row ids, and `vault.json` with the folder list, deleted-item markers and attachment info. The app rebuilds this if it is missing.

## Editing outside the app

- Edit, add, rename, move or delete files freely. The app picks the changes up on its next sync.
- Any other file you add (images, audio, PDFs, ...) appears in the app as an attachment.
- A renamed or moved file keeps its identity if its content is unchanged. If you rename and edit in one go it counts as a new item, so links that pointed at the old one (timelines bound to a table, characters linked to table rows) need re-linking.
- Reordering rows in a CSV also reorders their hidden ids, which can detach row links. Appending rows is safe.
- `Apps Script Source/`, dot-files and `LICENSE` are ignored by the app.
