// components/TableOfContents.js
import { useEffect } from 'react';

export default function TableOfContents({ toc }) {
  useEffect(() => {
    // nothing for now
  }, [toc]);

  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="p-4 sticky top-4">
      <h3 className="font-semibold mb-2">Table of Contents</h3>
      <ul className="space-y-1 text-sm">
        {toc.map((item) => (
          <li key={item.id} className={`cursor-pointer ${item.tag === 'h1' ? 'pl-0' : item.tag === 'h2' ? 'pl-3' : 'pl-6'}`} onClick={() => scrollToId(item.id)}>
            {item.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
