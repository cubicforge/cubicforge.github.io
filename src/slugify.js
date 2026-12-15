/** Heading text to an anchor id: lower case, no accents, words joined by "-". Used by the markdown
 *  build (heading ids) and by the search (links to a heading). */
export function slugify(text) {
  return String(text)
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-').replace(/-+/g, '-');
}
