// modals.js
// Handles all modal open/close and form logic.

const Modals = {

  _show(modalEl) {
    const container = document.getElementById('modal-container');
    Renderer.clear(container);
    container.appendChild(modalEl);
  },

  closeAll() {
    const container = document.getElementById('modal-container');
    Renderer.clear(container);
    const overlay = document.getElementById('overlay-container');
    Renderer.clear(overlay);
  },

  // --- Create Deck ---
  openCreateDeck() {
    const body = `
      <div class="form-group">
        <label class="form-label" for="deck-name-input">Deck Name</label>
        <input class="form-input" type="text" id="deck-name-input" placeholder="e.g. Biology 101" maxlength="100" />
        <p class="form-error" id="deck-name-error"></p>
      </div>
    `;
    const footer = `
      <button class="btn btn--ghost" data-action="close-modal">Cancel</button>
      <button class="btn btn--primary" id="confirm-create-deck">Create</button>
    `;
    const modal = Renderer.buildModal('New Deck', body, footer);
    this._show(modal);

    document.getElementById('confirm-create-deck').addEventListener('click', () => {
      const name = document.getElementById('deck-name-input').value;
      const result = Validation.deckName(name);
      if (!result.valid) {
        document.getElementById('deck-name-error').textContent = result.error;
        return;
      }
      State.addDeck({
        id: Utils.generateId(),
        name: Utils.cleanText(name),
        cards: [],
        createdAt: Utils.now()
      });
      Modals.closeAll();
      Views.renderDeckList();
    });

    setTimeout(() => document.getElementById('deck-name-input').focus(), 50);
  },

  // --- Edit Deck ---
  openEditDeck(deckId) {
    const deck = State.getDeckById(deckId);
    if (!deck) return;

    const body = `
      <div class="form-group">
        <label class="form-label" for="deck-name-input">Deck Name</label>
        <input class="form-input" type="text" id="deck-name-input" value="${Utils.escapeHtml(deck.name)}" maxlength="100" />
        <p class="form-error" id="deck-name-error"></p>
      </div>
    `;
    const footer = `
      <button class="btn btn--ghost" data-action="close-modal">Cancel</button>
      <button class="btn btn--primary" id="confirm-edit-deck">Save</button>
    `;
    const modal = Renderer.buildModal('Edit Deck', body, footer);
    this._show(modal);

    document.getElementById('confirm-edit-deck').addEventListener('click', () => {
      const name = document.getElementById('deck-name-input').value;
      const result = Validation.deckName(name);
      if (!result.valid) {
        document.getElementById('deck-name-error').textContent = result.error;
        return;
      }
      State.updateDeck(deckId, { name: Utils.cleanText(name) });
      Modals.closeAll();
      Views.renderDeckList();
    });

    setTimeout(() => document.getElementById('deck-name-input').focus(), 50);
  },

  // --- Delete Deck ---
  openDeleteDeck(deckId) {
    const deck = State.getDeckById(deckId);
    if (!deck) return;

    const body = `<p>Are you sure you want to delete <strong>${Utils.escapeHtml(deck.name)}</strong>? This cannot be undone.</p>`;
    const footer = `
      <button class="btn btn--ghost" data-action="close-modal">Cancel</button>
      <button class="btn btn--danger" id="confirm-delete-deck">Delete</button>
    `;
    const modal = Renderer.buildModal('Delete Deck', body, footer);
    this._show(modal);

    document.getElementById('confirm-delete-deck').addEventListener('click', () => {
      State.deleteDeck(deckId);
      Modals.closeAll();
      Views.renderDeckList();
    });
  },

  // --- Add Card ---
  openAddCard(deckId) {
    const body = `
      <div class="form-group">
        <label class="form-label" for="card-front-input">Front</label>
        <textarea class="form-input form-textarea" id="card-front-input"
          placeholder="Question or term. Use $...$ for math."
          data-gramm="false" data-gramm_editor="false"></textarea>
      </div>
      <div class="form-group">
        <label class="form-label" for="card-back-input">Back</label>
        <textarea class="form-input form-textarea" id="card-back-input"
          placeholder="Answer or definition. Use $...$ for math."
          data-gramm="false" data-gramm_editor="false"></textarea>
      </div>
      <p class="form-error" id="card-error"></p>
    `;
    const footer = `
      <button class="btn btn--ghost" data-action="close-modal">Cancel</button>
      <button class="btn btn--primary" id="confirm-add-card">Add Card</button>
    `;
    const modal = Renderer.buildModal('Add Card', body, footer);
    this._show(modal);

    document.getElementById('confirm-add-card').addEventListener('click', () => {
      const front = document.getElementById('card-front-input').value;
      const back = document.getElementById('card-back-input').value;
      const result = Validation.card(front, back);
      if (!result.valid) {
        document.getElementById('card-error').textContent = result.error;
        return;
      }
      State.addCard(deckId, {
        id: Utils.generateId(),
        front: Utils.cleanText(front),
        back: Utils.cleanText(back),
        difficulty: null,
        studied: false,
        createdAt: Utils.now()
      });
      Modals.closeAll();
      Views.renderDeckDetail(deckId);
    });

    setTimeout(() => document.getElementById('card-front-input').focus(), 50);
  },

  // --- Edit Card ---
  openEditCard(deckId, cardId) {
    const deck = State.getDeckById(deckId);
    if (!deck) return;
    const card = deck.cards.find(c => c.id === cardId);
    if (!card) return;

    const body = `
      <div class="form-group">
        <label class="form-label" for="card-front-input">Front</label>
        <textarea class="form-input form-textarea" id="card-front-input"
          data-gramm="false" data-gramm_editor="false">${Utils.escapeHtml(card.front)}</textarea>
      </div>
      <div class="form-group">
        <label class="form-label" for="card-back-input">Back</label>
        <textarea class="form-input form-textarea" id="card-back-input"
          data-gramm="false" data-gramm_editor="false">${Utils.escapeHtml(card.back)}</textarea>
      </div>
      <p class="form-error" id="card-error"></p>
    `;
    const footer = `
      <button class="btn btn--ghost" data-action="close-modal">Cancel</button>
      <button class="btn btn--primary" id="confirm-edit-card">Save</button>
    `;
    const modal = Renderer.buildModal('Edit Card', body, footer);
    this._show(modal);

    document.getElementById('confirm-edit-card').addEventListener('click', () => {
      const front = document.getElementById('card-front-input').value;
      const back = document.getElementById('card-back-input').value;
      const result = Validation.card(front, back);
      if (!result.valid) {
        document.getElementById('card-error').textContent = result.error;
        return;
      }
      State.updateCard(deckId, cardId, {
        front: Utils.cleanText(front),
        back: Utils.cleanText(back)
      });
      Modals.closeAll();
      Views.renderDeckDetail(deckId);
    });

    setTimeout(() => document.getElementById('card-front-input').focus(), 50);
  },

  // --- Delete Card ---
  openDeleteCard(deckId, cardId) {
    const body = `<p>Are you sure you want to delete this card? This cannot be undone.</p>`;
    const footer = `
      <button class="btn btn--ghost" data-action="close-modal">Cancel</button>
      <button class="btn btn--danger" id="confirm-delete-card">Delete</button>
    `;
    const modal = Renderer.buildModal('Delete Card', body, footer);
    this._show(modal);

    document.getElementById('confirm-delete-card').addEventListener('click', () => {
      State.deleteCard(deckId, cardId);
      Modals.closeAll();
      Views.renderDeckDetail(deckId);
    });
  },

  // --- Bulk Import ---
  openBulkImport(deckId) {
    const body = `
      <p class="form-hint">Supported formats:</p>
      <pre class="form-hint form-hint--code">Front: Term
Back: Definition

Term | Definition</pre>
      <div class="form-group">
        <textarea class="form-input form-textarea form-textarea--tall" id="bulk-import-input"
          placeholder="Paste your cards here..."
          data-gramm="false" data-gramm_editor="false"></textarea>
        <p class="form-error" id="bulk-import-error"></p>
      </div>
      <div id="bulk-preview"></div>
    `;
    const footer = `
      <button class="btn btn--ghost" data-action="close-modal">Cancel</button>
      <button class="btn btn--ghost" id="preview-import">Preview</button>
      <button class="btn btn--primary" id="confirm-bulk-import">Import</button>
    `;
    const modal = Renderer.buildModal('Bulk Import', body, footer);
    this._show(modal);

    document.getElementById('preview-import').addEventListener('click', () => {
      const text = document.getElementById('bulk-import-input').value;
      const result = Services.parseBulkImport(text);
      const preview = document.getElementById('bulk-preview');
      if (!result.valid) {
        document.getElementById('bulk-import-error').textContent = result.error;
        preview.innerHTML = '';
        return;
      }
      document.getElementById('bulk-import-error').textContent = '';
      preview.innerHTML = `<p class="form-hint">${result.cards.length} cards ready to import.</p>`;
    });

    document.getElementById('confirm-bulk-import').addEventListener('click', () => {
      const text = document.getElementById('bulk-import-input').value;
      const result = Services.parseBulkImport(text);
      if (!result.valid) {
        document.getElementById('bulk-import-error').textContent = result.error;
        return;
      }
      result.cards.forEach(card => {
        State.addCard(deckId, {
          id: Utils.generateId(),
          front: card.front,
          back: card.back,
          difficulty: null,
          studied: false,
          createdAt: Utils.now()
        });
      });
      Modals.closeAll();
      Views.renderDeckDetail(deckId);
    });

    setTimeout(() => document.getElementById('bulk-import-input').focus(), 50);
  },

  // --- Import / Export ---
  openImportExport() {
    const body = `
      <div class="form-group">
        <h3 class="form-label">Export</h3>
        <p class="form-hint">Download all your decks as a JSON file.</p>
        <button class="btn btn--primary" id="confirm-export">Download JSON</button>
      </div>
      <hr />
      <div class="form-group">
        <h3 class="form-label">Import</h3>
        <p class="form-hint">Import a previously exported JSON file.</p>
        <input type="file" id="import-file-input" accept=".json" class="form-input" />
        <p class="form-error" id="import-error"></p>
        <button class="btn btn--primary" id="confirm-import">Import JSON</button>
      </div>
    `;
    const footer = `
      <button class="btn btn--ghost" data-action="close-modal">Close</button>
    `;
    const modal = Renderer.buildModal('Import / Export', body, footer);
    this._show(modal);

    document.getElementById('confirm-export').addEventListener('click', () => {
      Services.exportDecks();
    });

    document.getElementById('confirm-import').addEventListener('click', () => {
      const file = document.getElementById('import-file-input').files[0];
      if (!file) {
        document.getElementById('import-error').textContent = 'Please select a file.';
        return;
      }
      Services.importDecks(file, (result) => {
        if (!result.valid) {
          document.getElementById('import-error').textContent = result.error;
          return;
        }
        Modals.closeAll();
        Views.renderDeckList();
      });
    });
  }

};