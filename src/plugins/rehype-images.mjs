import { visit } from 'unist-util-visit';

const isImage = (node) =>
  node.type === 'element' &&
  (node.tagName === 'img' ||
    (node.tagName === 'a' && node.children.length === 1 && node.children[0].tagName === 'img'));

const isFiller = (node) =>
  (node.type === 'text' && !node.value.trim()) || (node.type === 'element' && node.tagName === 'br');

// Returns the embed URL for a YouTube watch, share or Shorts link, or undefined.
function youtubeEmbed(src) {
  let url;
  try {
    url = new URL(src);
  } catch {
    return undefined;
  }
  const host = url.hostname.replace(/^(www|m)\./, '');
  let id;
  if (host === 'youtu.be') id = url.pathname.slice(1);
  else if (host === 'youtube.com') id = url.searchParams.get('v') ?? url.pathname.match(/^\/(?:shorts|embed)\/([^/]+)/)?.[1];
  if (!id) return undefined;
  const embed = new URL(`https://www.youtube-nocookie.com/embed/${id}`);
  const start = parseInt(url.searchParams.get('t') ?? url.searchParams.get('start') ?? '', 10);
  if (start) embed.searchParams.set('start', String(start));
  return embed.href;
}

/**
 * Turns images that link to a YouTube video into an embedded player,
 * lazy-loads images in Markdown content, wraps images that have a title in a
 * <figure> with the title as its caption, and lays out a paragraph of several
 * images (written on consecutive lines) as a row.
 */
export default function rehypeImages() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'img' || !parent || index === undefined) return;

      const caption = String(node.properties.title ?? '').trim();
      delete node.properties.title;

      const embed = youtubeEmbed(String(node.properties.src ?? ''));
      if (embed) {
        node.tagName = 'iframe';
        node.properties = {
          className: ['video'],
          src: embed,
          title: node.properties.alt || 'YouTube video',
          loading: 'lazy',
          allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
          referrerPolicy: 'strict-origin-when-cross-origin',
          allowFullScreen: true,
        };
      } else {
        node.properties.loading = 'lazy';
        node.properties.decoding = 'async';
      }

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
