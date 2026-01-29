# Copilot instructions for DA-peoject

Quick context
- Minimal static single-page app for generating letters (no backend).
- Key files: [index.html](index.html), [script.js](script.js), [styles.css](styles.css), [README.md](README.md).

What to know first
- `script.js` contains the two main functions: `generateLetter()` and `downloadWord()`.
- Data flow: form inputs -> DOM (`getElementById`) -> formatted string `letter` -> `#letterPreview` (innerText) -> optional download via Blob.
- There are no external dependencies or build steps; changes are immediately testable in a browser.

Project-specific conventions
- Keep implementations small and vanilla-JS; prefer explicit `document.getElementById` usage as in `script.js`.
- Preserve the `pre`-formatted output approach used for spacing in `downloadWord()` (Times New Roman, 14pt).
- When adding new UI fields, ensure the element `id` exactly matches the `getElementById` reference.

Developer workflows
- Local testing: open `index.html` in browser or serve the folder. Preferred commands:

```bash
# quick local server (works on Windows)
python -m http.server 8000
# then open http://localhost:8000/
```

- VS Code users: use the Live Server extension for iterative editing.
- Debugging: use browser DevTools console. Check `letterPreview`, `copyTo` parsing (comma split), and Blob URL creation when diagnosing issues.

Notes about `downloadWord()` and encoding
- The code creates a `.doc` using a Blob with a BOM (`\ufeff`) and `type: 'application/msword'` — keep this unless a different output format is intentionally required.
- If changing MIME type, verify target word processor compatibility.

Examples of safe edits
- To add a new field `companyPhone`: add `<input id="companyPhone">` in `index.html`, read it in `generateLetter()` and interpolate into the `letter` string.
- To change filename: modify `a.download = "letter.doc"` in `downloadWord()`.

When merging or refactoring
- Refactor into modules only if accompanied by updated HTML script `type="module"` and tested in a served environment.
- Avoid adding front-end frameworks — this repo intentionally uses plain JS and small footprint.

Files to inspect for context
- [script.js](script.js) — core logic for generation and download
- [index.html](index.html) — input fields and `letterPreview` target
- [styles.css](styles.css) — typography and spacing rules

If you need more
- Ask for specifics: prefer pointing to a target file/line and desired behavior change so the agent can edit with minimal risk.

---
Please review and tell me if any behavior or tooling steps are missing or need more detail.
