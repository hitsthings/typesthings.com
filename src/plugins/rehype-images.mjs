import { visit } from 'unist-util-visit';

const isImage = (node) =>
  node.type === 'element' &&
  (node.tagName === 'img' ||
    (node.tagName === 'a' && node.children.length === 1 && node.children[0].tagName === 'img'));

const isFiller = (node) =>
  (node.type === 'text' && !node.value.trim()) || (node.type === 'element' && node.tagName === 'br');

/**
 * Lazy-loads images in Markdown content, wraps images that have a title in a
 * <figure> with the title as its caption, and lays out a paragraph of several
 * images (written on consecutive lines) as a row.
 */
export default function rehypeImages() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'img' || !parent || index === undefined) return;

      node.properties.loading = 'lazy';
      node.properties.decoding = 'async';

      const caption = String(node.properties.title ?? '').trim();
      delete node.properties.title;
      if (!caption) return;

      const figure = {
        type: 'element',
        tagName: 'figure',
        properties: {},
        children: [
          node,
          { type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: caption }] },
        ],
      };

      // An image alone in a paragraph: replace the paragraph so the figure isn't nested in a <p>.
      const onlyChild = parent.tagName === 'p' && parent.children.filter((c) => !(c.type === 'text' && !c.value.trim())).length === 1;
      if (onlyChild) {
        Object.assign(parent, figure);
      } else {
        parent.children[index] = figure;
      }
    });

    visit(tree, 'element', (node) => {
      if (node.tagName !== 'p') return;
      const items = node.children.filter((child) => !isFiller(child));
      if (items.length < 2 || !items.every(isImage)) return;
      node.properties.className = ['image-row'];
      node.children = items;
    });
  };
}
