// geopilot-md.js — tiny, safe markdown renderer for GeoPilot replies.
// Builds DOM nodes only (textContent / createElement) — never innerHTML —
// and only allows http(s) links.

const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|\*[^*\s][^*]*\*)/g;

export function safeUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === "http:" || u.protocol === "https:" ? u.href : null;
  } catch (_) {
    return null;
  }
}

function el(tag, text, cls) {
  const n = document.createElement(tag);
  if (text != null) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}

function appendInline(parent, text) {
  for (const tok of text.split(INLINE)) {
    if (!tok) continue;
    const link = tok.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (tok.startsWith("**") && tok.endsWith("**") && tok.length > 4) {
      parent.appendChild(el("strong", tok.slice(2, -2)));
    } else if (tok.startsWith("`") && tok.endsWith("`") && tok.length > 2) {
      parent.appendChild(el("code", tok.slice(1, -1)));
    } else if (link) {
      const href = safeUrl(link[2]);
      if (href) {
        const a = el("a", link[1]);
        a.href = href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        parent.appendChild(a);
      } else {
        parent.appendChild(document.createTextNode(link[1]));
      }
    } else if (tok.startsWith("*") && tok.endsWith("*") && tok.length > 2) {
      parent.appendChild(el("em", tok.slice(1, -1)));
    } else {
      parent.appendChild(document.createTextNode(tok));
    }
  }
}

/** Render markdown `text` into `root` (replacing its content). */
export function renderMarkdown(text, root) {
  root.textContent = "";
  let list = null;
  let listOrdered = false;
  const flush = () => { list = null; };

  for (const raw of String(text || "").replace(/\r\n/g, "\n").split("\n")) {
    const line = raw.trimEnd();
    const bullet = line.match(/^\s*[-*•]\s+(.*)$/);
    const num = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (bullet || num) {
      const ordered = !!num && !bullet;
      if (!list || listOrdered !== ordered) {
        list = el(ordered ? "ol" : "ul");
        listOrdered = ordered;
        root.appendChild(list);
      }
      const li = el("li");
      appendInline(li, (bullet || num)[1]);
      list.appendChild(li);
      continue;
    }
    flush();
    if (!line.trim()) continue;
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      const p = el("p", null, "gp-h");
      appendInline(p, h[2]);
      root.appendChild(p);
    } else if (/^\s*(---+|\*\*\*+)\s*$/.test(line)) {
      root.appendChild(el("hr"));
    } else {
      const p = el("p");
      appendInline(p, line);
      root.appendChild(p);
    }
  }
}
