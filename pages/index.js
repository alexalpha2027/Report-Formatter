// pages/index.js
import { useEffect, useState, useCallback } from 'react';
import TextEditor from '../components/TextEditor';
import Preview from '../components/Preview';
import TableOfContents from '../components/TableOfContents';
import { generateTOCFromHtml } from '../utils/formatter';
import { saveAs } from 'file-saver';
import jsPDF from 'jspdf';

export default function Home() {
  const [html, setHtml] = useState('<h1>Report Title</h1><p>Paste your text here...</p>');
  const [toc, setToc] = useState([]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      // regenerate TOC after small debounce
      const items = generateTOCFromHtml(html);
      setToc(items);
    }, 150);
    return () => clearTimeout(timeout);
  }, [html]);

  const setHtmlRef = useCallback((newHtml) => setHtml(newHtml), []);

  function exportPDF() {
    // quick html -> pdf using jsPDF html method
    const doc = new jsPDF('p', 'pt', 'a4');
    // wrap html in a container for consistent width
    const container = document.createElement('div');
    container.innerHTML = html;
    doc.html(container, {
      callback: function (doc) {
        doc.save('report.pdf');
      },
      x: 20,
      y: 20,
      html2canvas: { scale: 1.2 }
    });
  }

  async function exportDOCX() {
    // send HTML to API to get docx
    const res = await fetch('/api/export', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ html }),
    });
    if (!res.ok) {
      alert('Export failed');
      return;
    }
    const blob = await res.blob();
    saveAs(blob, 'report.docx');
  }

  function copyFormatted() {
    // copy html to clipboard
    navigator.clipboard.writeText(html).then(() => alert('Formatted HTML copied to clipboard'));
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-4">
        <div className="col-span-3">
          <TableOfContents toc={toc} />

          <div className="mt-4 p-4 bg-white border rounded">
            <button className="w-full mb-2 py-2 bg-blue-600 text-white rounded" onClick={exportPDF}>Export PDF</button>
            <button className="w-full mb-2 py-2 bg-green-600 text-white rounded" onClick={exportDOCX}>Export DOCX</button>
            <button className="w-full py-2 bg-gray-600 text-white rounded" onClick={copyFormatted}>Copy HTML</button>
          </div>
        </div>

        <div className="col-span-6">
          <div className="mb-4">
            <TextEditor html={html} setHtml={setHtml} />
          </div>
          <div className="mt-4">
            <h3 className="font-semibold mb-2">Live Preview</h3>
            <Preview html={html} setHtmlRef={setHtmlRef} />
          </div>
        </div>

        <div className="col-span-3">
          <div className="p-4 bg-white border rounded">
            <h4 className="font-semibold mb-2">Tips</h4>
            <ul className="text-sm space-y-1">
              <li>Use headings to build a TOC automatically.</li>
              <li>Click TOC items to scroll the preview.</li>
              <li>Use the chapter divider to mark breaks.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
