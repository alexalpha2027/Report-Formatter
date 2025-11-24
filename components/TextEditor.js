// components/TextEditor.js
import { useRef } from 'react';

export default function TextEditor({ html, setHtml }) {
  const editorRef = useRef(null);

  function exec(command, value = null) {
    document.execCommand(command, false, value);
    setHtml(editorRef.current.innerHTML);
  }

  function insertHeading(level) {
    exec('formatBlock', `<h${level}>`);
    setHtml(editorRef.current.innerHTML);
  }

  function setFontSize(size) {
    exec('fontSize', 7); // fontSize command maps to 1-7; we will override with span
    // replace last font tag with span with style — hacky but ensures effect
    const editor = editorRef.current;
    const fonts = editor.querySelectorAll('font[size="7"]');
    if (fonts.length) {
      const el = fonts[fonts.length - 1];
      const span = document.createElement('span');
      span.style.fontSize = size + 'px';
      span.innerHTML = el.innerHTML;
      el.parentNode.replaceChild(span, el);
    }
    setHtml(editor.innerHTML);
  }

  function insertChapterDivider() {
    const editor = editorRef.current;
    const hr = document.createElement('div');
    hr.className = 'chapter-divider';
    hr.innerHTML = 'Chapter Break';
    editor.appendChild(hr);
    setHtml(editor.innerHTML);
  }

  function handleInput() {
    setHtml(editorRef.current.innerHTML);
  }

  return (
    <div>
      <div className="flex gap-2 mb-2">
        <button className="px-2 py-1 border rounded" onClick={() => exec('bold')}>B</button>
        <button className="px-2 py-1 border rounded" onClick={() => exec('italic')}>I</button>
        <button className="px-2 py-1 border rounded" onClick={() => exec('underline')}>U</button>
        <select onChange={(e) => insertHeading(e.target.value)} defaultValue=""> 
          <option value="">Heading</option>
          <option value="1">H1</option>
          <option value="2">H2</option>
          <option value="3">H3</option>
        </select>
        <select onChange={(e) => setFontSize(e.target.value)} defaultValue=""> 
          <option value="">Font size</option>
          <option value="12">12</option>
          <option value="14">14</option>
          <option value="16">16</option>
          <option value="18">18</option>
          <option value="20">20</option>
        </select>
        <select onChange={(e) => exec('justify' + e.target.value)} defaultValue=""> 
          <option value="">Alignment</option>
          <option value="Left">Left</option>
          <option value="Center">Center</option>
          <option value="Right">Right</option>
          <option value="Full">Justify</option>
        </select>
        <button className="px-2 py-1 border rounded" onClick={insertChapterDivider}>Chapter Divider</button>
      </div>

      <div
        ref={editorRef}
        contentEditable
        className="editor-area p-4 border rounded bg-white min-h-[300px] overflow-auto"
        onInput={handleInput}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
