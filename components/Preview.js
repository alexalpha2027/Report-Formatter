// components/Preview.js
import { useEffect, useRef } from 'react';
import { ensureHeadingIds } from '../utils/formatter';

export default function Preview({ html, setHtmlRef }) {
  const containerRef = useRef(null);

  useEffect(() => {
    // ensure headings have ids so TOC links work
    const newHtml = ensureHeadingIds(html);
    if (newHtml !== html) {
      // setHtmlRef is used only when we need to push back updated html with ids
      setHtmlRef(newHtml);
    }
  }, [html, setHtmlRef]);

  return (
    <div className="p-4 bg-white border rounded overflow-auto preview-content" ref={containerRef} dangerouslySetInnerHTML={{ __html: html }} />
  );
}
