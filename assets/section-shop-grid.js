/**
 * section-shop-grid.js
 * The prototype's "Add to cart" buttons had no behavior (static markup).
 * Production requirement: they must actually add the product/variant to
 * the Shopify cart. Uses fetch against the theme's cart AJAX API
 * (/cart/add.js) rather than a full form submit, and disables the button
 * during the request so a double-click can't create a duplicate line item.
 *
 * Scoped as a custom element so it works per-card, including inside
 * dynamically re-rendered sections in the theme editor.
 */
class PurelaneAddToCart extends HTMLElement {
  connectedCallback() {
    this.button = this.querySelector('button[data-add-to-cart]');
    if (!this.button || this.button.disabled) return; // sold out
    this.button.addEventListener('click', this.handleClick.bind(this));
  }

  async handleClick() {
    const variantId = this.dataset.variantId;
    if (!variantId) return;

    this.button.disabled = true;
    const originalText = this.button.textContent;
    this.button.textContent = window.PurelaneStrings?.adding || 'Adding…';

    try {
      const response = await fetch(window.Shopify.routes.root + 'cart/add.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ id: variantId, quantity: 1 }),
      });
      if (!response.ok) throw new Error('cart add failed');

      document.dispatchEvent(new CustomEvent('cart:updated'));
      this.button.textContent = window.PurelaneStrings?.added || 'Added';
      setTimeout(() => {
        this.button.textContent = originalText;
        this.button.disabled = false;
      }, 1600);
    } catch (err) {
      this.button.textContent = window.PurelaneStrings?.error || 'Try again';
      this.button.disabled = false;
      // eslint-disable-next-line no-console
      console.error('[purelane] add to cart failed', err);
    }
  }
}

if (!customElements.get('purelane-add-to-cart')) {
  customElements.define('purelane-add-to-cart', PurelaneAddToCart);
}
