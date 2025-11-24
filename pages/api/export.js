// pages/api/export.js
// This endpoint uses html-docx-js to convert HTML to a .docx file buffer

import HtmlDocx from 'html-docx-js/dist/html-docx';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  const { html } = req.body || {};
  if (!html) {
    res.status(400).json({ error: 'html missing' });
    return;
  }

  try {
    // Wrap with basic document structure
    const content = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Report</title></head><body>${html}</body></html>`;
    const docx = HtmlDocx.asBlob(content);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    res.setHeader('Content-Disposition', 'attachment; filename=report.docx');
    res.send(docx);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Conversion failed' });
  }
}
