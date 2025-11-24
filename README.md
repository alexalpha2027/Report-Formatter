    # Report Formatter

    Next.js + TailwindCSS report formatter with editor, auto TOC, preview, and export (PDF/DOCX).

    ## Quick start

    1. Install dependencies

```bash
npm install
```

2. Run dev server

```bash
npm run dev
```

3. Open http://localhost:3000

## Notes
- Editor uses `document.execCommand` for simplicity. For production, consider TipTap/Slate/Quill.
- DOCX export uses `html-docx-js` on the API route. If Vercel complains about ESM/CJS mismatch, adjust implementation to return base64.
- For precise PDF layout consider server-side renderer (Puppeteer/Playwright).
