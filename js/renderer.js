// renderer.js
// Builds reusable DOM elements for views and modals.
// All HTML construction goes through here.

const Renderer = {

  // Clears a container element
  clear(container) {
    if (container) container.innerHTML = '';
  },

  // Renders a simple message into a container
  showMessage(container, message, type = 'info') {
    if (!container) return;
    container.innerHTML = `
      <div class="message message--${type}">
        <p>${Utils.escapeHtml(message)}</p>
      </div>
    `;
  },

  // Builds a deck card element for the deck list
  buildDeckCard(deck) {
    const cardCount = deck.cards ? deck.cards.length : 0;
    const el = document.createElement('div');
    el.className = 'deck-card';
    el.dataset.deckId = deck.id;
    el.innerHTML = `
      <div class="deck-card__body">
        <h3 class="deck-card__name">${Utils.escapeHtml(deck.name)}</h3>
        <p class="deck-card__count">${cardCount} ${cardCount === 1 ? 'card' : 'cards'}</p>
      </div>
      <div class="deck-card__actions">
        <button class="btn btn--small btn--ghost" data-action="edit-deck" data-deck-id="${deck.id}">Edit</button>
        <button class="btn btn--small btn--danger" data-action="delete-deck" data-deck-id="${deck.id}">Delete</button>
      </div>
    `;
    return el;
  },

  // Builds a card row element for the deck detail view
  buildCardRow(card, deckId) {
    const el = document.createElement('div');
    el.className = 'card-row';
    el.dataset.cardId = card.id;
    el.innerHTML = `
      <div class="card-row__content">
        <div class="card-row__front">${KatexRenderer.render(card.front)}</div>
        <div class="card-row__back">${KatexRenderer.render(card.back)}</div>
      </div>
      <div class="card-row__actions">
        <button class="btn btn--small btn--ghost" data-action="edit-card" data-deck-id="${deckId}" data-card-id="${card.id}">Edit</button>
        <button class="btn btn--small btn--danger" data-action="delete-card" data-deck-id="${deckId}" data-card-id="${card.id}">Delete</button>
      </div>
    `;
    return el;
  },

  // Builds an empty state element
  buildEmptyState(message, actionLabel = null, actionKey = null) {
    const el = document.createElement('div');
    el.className = 'empty-state';
    el.innerHTML = `
      <p class="empty-state__message">${Utils.escapeHtml(message)}</p>
      ${actionLabel && actionKey
        ? `<button class="btn btn--primary" data-action="${actionKey}">${Utils.escapeHtml(actionLabel)}</button>`
        : ''}
    `;
    return el;
  },

  // Builds a modal wrapper
  buildModal(title, bodyHTML, footerHTML = '') {
    const el = document.createElement('div');
    el.className = 'modal-overlay';
    el.innerHTML = `
      <div class="modal">
        <div class="modal__header">
          <h2 class="modal__title">${Utils.escapeHtml(title)}</h2>
          <button class="modal__close" data-action="close-modal">&times;</button>
        </div>
        <div class="modal__body">
          ${bodyHTML}
        </div>
        ${footerHTML ? `<div class="modal__footer">${footerHTML}</div>` : ''}
      </div>
    `;
    return el;
  }

};