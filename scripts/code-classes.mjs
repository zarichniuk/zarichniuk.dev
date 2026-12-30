/**
 * Shiki, Astro's code highlighter, colours code with inline styles, which the
 * Content-Security-Policy blocks. This turns each colour of its "css-variables"
 * theme into a class, such as "token-keyword", and drops the styles.
 * The colours are in the blog post page.
 *
 * @type {NonNullable<import('astro').ShikiConfig['transformers']>[number]}
 */
export const codeClasses = {
  name: 'code-classes',
  root(root) {
    /** @param {typeof root | (typeof root.children)[number]} node */
    const visit = (node) => {
      if (node.type === 'element') {
        const { style, ...properties } = node.properties;
        const token = /--astro-code-(token-[a-z-]+)/.exec(String(style))?.[1];
        node.properties = token ? { ...properties, class: token } : properties;
      }
      if ('children' in node) node.children.forEach(visit);
    };
    visit(root);
  },
};
