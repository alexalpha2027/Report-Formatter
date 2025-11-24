// utils/formatter.js

// Parse editor HTML to find headings and produce TOC entries
export function generateTOCFromHtml(html) {
  // create a DOM parser
  if (typeof window === 'undefined') return [];
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const headings = Array.from(doc.querySelectorAll('h1, h2, h3'));
  return headings.map((h, i) => ({
    id: h.id || `heading-${i}`,
    text: h.textContent || 'Untitled',
    tag: h.tagName.toLowerCase(),
  }));
}

export function ensureHeadingIds(html) {
  if (typeof window === 'undefined') return html;
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const headings = Array.from(doc.querySelectorAll('h1, h2, h3'));
  headings.forEach((h, i) => {
    if (!h.id) {
      h.id = `heading-${i}`;
    }
  });
  return doc.body.innerHTML;
}
