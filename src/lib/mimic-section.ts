/** Width a page section (hero, features, footer...) is drawn at, and pasted into Figma at: a desktop browser window. */
export const SECTION_WIDTH = 1440;

/**
 * Makes the root of a section at least SECTION_WIDTH wide; height is left to its content. The model is told to
 * draw 1440px, this makes it so when it drew narrower or gave the root no pixel width.
 */
export function widenSection(html: string, min: number = SECTION_WIDTH): string {
  const root = /^(\s*<div\b[^>]*?\sstyle=")([^"]*)(")/i.exec(html);
  if (!root) return html;
  const style = root[2]!;
  const found = /(^|[;\s])width:\s*([\d.]+)px/i.exec(style);
  if (found && Number(found[2]) >= min) return html;
  const next = found
    ? style.replace(/(^|[;\s])width:\s*[\d.]+px/i, `$1width:${min}px`)
    : `width:${min}px;${style}`;
  return html.slice(0, root.index) + root[1] + next + root[3] + html.slice(root.index + root[0].length);
}
