import { computePosition, flip, shift, offset } from '@floating-ui/dom';

const Marginalia = {
  activePopup: null,

  init() {
    document.querySelectorAll('.marginalia-anchor').forEach(anchor => {
      this.setupAnchor(anchor);
    });

    document.addEventListener('click', (e) => {
      if (this.activePopup && !e.target.closest('.marginalia-anchor')) {
        this.closePopup();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.activePopup) {
        this.closePopup();
      }
    });
  },

  setupAnchor(anchor) {
    const button = anchor.querySelector('.marginalia-button');
    const popup = anchor.querySelector('.marginalia-popup');
    if (!button || !popup) return;

    button.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.activePopup === popup) {
        this.closePopup();
      } else {
        if (this.activePopup) this.closePopup();
        this.openPopup(popup, button);
      }
    });

    button.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        button.click();
      }
    });
  },

  async openPopup(popup, button) {
    this.activePopup = popup;
    button.setAttribute('aria-expanded', 'true');

    const { x, y } = await computePosition(button, popup, {
      strategy: 'fixed',
      placement: 'bottom-start',
      middleware: [offset(8), flip(), shift({ padding: 8 })],
    });

    popup.style.left = `${x}px`;
    popup.style.top = `${y}px`;
    popup.classList.add('open');
  },

  closePopup() {
    if (!this.activePopup) return;
    const popup = this.activePopup;
    const button = popup.closest('.marginalia-anchor').querySelector('.marginalia-button');
    popup.classList.remove('open');
    setTimeout(() => {
      button.setAttribute('aria-expanded', 'false');
      this.activePopup = null;
    }, 200);
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => Marginalia.init());
} else {
  Marginalia.init();
}
