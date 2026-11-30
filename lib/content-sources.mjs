/** @param {string} source */
export function splitProjectSource(source) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
  if (!match) return null;
  return { frontmatter: match[1], body: source.slice(match[0].length) };
}

/** @param {string} source */
export function splitArticleBlocks(source) {
  return source.trim().split(/\n\n/);
}

/** @param {string} block */
export function splitArticleTable(block) {
  return block.split("\n").map((row) => row.split("|").slice(1, -1).map((cell) => cell.trim()));
}
