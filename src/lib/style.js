// Converts a CSS-declaration string ("display:flex;color:red") into a React
// inline-style object ({ display: 'flex', color: 'red' }). This lets us reuse
// the exact same CSS strings/logic that were authored as design tokens
// throughout the app without hand-converting every one into JS object syntax.
// Custom properties (--foo) are preserved verbatim; standard kebab-case
// properties are camelCased as React's style object requires.
export function sx(cssText) {
  if (!cssText) return undefined;
  const out = {};
  String(cssText)
    .split(';')
    .map((d) => d.trim())
    .filter(Boolean)
    .forEach((decl) => {
      const idx = decl.indexOf(':');
      if (idx === -1) return;
      const rawKey = decl.slice(0, idx).trim();
      const value = decl.slice(idx + 1).trim();
      if (!rawKey || !value) return;
      const key = rawKey.startsWith('--')
        ? rawKey
        : rawKey.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      out[key] = value;
    });
  return out;
}
