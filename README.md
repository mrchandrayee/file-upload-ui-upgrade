# File Upload UI Upgrade

A runnable front-end recreation of the supplied video: Basic Uploaded File and Premium Uploaded File.

## Run
No dependencies or build step required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000

## Features
- Drag-and-drop and browse file selection
- PDF, DOC and DOCX extension validation
- Premium upload size limit: 1 MB
- File name and size display
- Inline validation messages and remove action
- Responsive design

## Visible source details retained from the video
- Title: `FILE UPLOAD UI UPGRADE` and `HTML | CSS | JS`
- Sections: `Basic Uploaded File`, `Premium Uploaded File`
- Basic drop area: `Drag & Drop`, `Browse File`, `PDF • DOC • DOCX`
- Basic validation: `Only PDF, DOC & DOCX files are allowed.`
- Premium area: `Drop Files Here`, `Browse File`, `Supports PDF, DOC, DOCX`, `Max 1 MB`
- Premium result markup includes `.premium-result`, `.file-info`, `.premium-error`, `.progress`, `.premium-remove`
- Readable premium CSS includes a 180deg white/lavender linear gradient, dashed `#c4b5fd` border, `backdrop-filter: blur(18px)`, translucent white background, solid translucent border and soft shadow.

Some code panel text is too small to read exactly. This is a complete working reconstruction of the visible interface and behavior, not a byte-for-byte copy of every original line. The project validates and previews file selection locally; it does not upload files to a server or connect to a backend.
