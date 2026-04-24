// katexRenderer.js
// Detects and renders KaTeX math in card content.
// Requires KaTeX to be loaded via CDN in index.html.

const KatexRenderer = {

  // Returns true if the string contains math delimiters
  hasMath(str) {
    if (!str) return false;
    return /\$/.test(str);
  },

  // Renders a string — math portions get KaTeX, rest is plain text
  render(str) {
    if (!str) return '';

    try {
      const container = document.createElement('div');
      container.textContent = str;
      const escaped = container.innerHTML;

      const el = document.createElement('div');
      el.innerHTML = escaped;

      renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$',  right: '$',  display: false }
        ],
        throwOnError: false
      });

      return el.innerHTML;
    } catch (e) {
      console.warn('KatexRenderer.render failed:', e);
      return Utils.escapeHtml(str);
    }
  },

  // Renders directly into a DOM element
  renderInto(element, str) {
    if (!element) return;
    element.innerHTML = this.render(str);
  }

};