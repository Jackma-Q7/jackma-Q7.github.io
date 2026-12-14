/* Keep a sole leading <h1> (the article title, already shown above the article) out of the TOC. */
const { tocObj } = require('hexo-util');

const originalToc = hexo.extend.helper.get('toc');

if (typeof originalToc === 'function') {
  hexo.extend.helper.register('toc', function (str, options = {}) {
    const opts = { ...options };
    if (opts.min_depth == null && typeof str === 'string') {
      const headings = tocObj(str, { min_depth: 1, max_depth: 6 });
      if (headings.length && headings[0].level === 1 && headings.filter(h => h.level === 1).length === 1) {
        opts.min_depth = 2;
      }
    }
    return originalToc.call(this, str, opts);
  });
}
