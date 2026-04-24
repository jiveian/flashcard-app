// views.js
// Renders the main views of the app.
// Each function clears the view container and renders a full view.

const Views = {

  // --- Deck List View ---
  renderDeckList() {
    const container = document.getElementById('view-container');
    Renderer.clear(container);

    const decks = State.getAllDecks();

    const header = document.createElement('div');
    header.className = 'view-header';
    header.innerHTML = `
      <h1 class="view-header__title">My Decks</h1>
      <div class="view-header__actions">
        <button class="btn btn--primary" data-action="create-deck">+ New Deck</button>
        <button class="btn btn--ghost" data-action="open-import-export">Import / Export</button>
      </div>
    `;
    container.appendChild(header);

    const list = document.createElement('div');
    list.className = 'deck-list';

    if (decks.length === 0) {
      list.appendChild(
        Renderer.buildEmptyState('No decks yet. Create your first deck.', '+ New Deck', 'create-deck')
      );
    } else {
      decks.forEach(deck => {
        const card = Renderer.buildDeckCard(deck);
        card.addEventListener('click', (e) => {
          if (e.target.closest('[data-action]')) return;
          App.goToDeckDetail(deck.id);
        });
        list.appendChild(card);
      });
    }

    container.appendChild(list);
  },

  // --- Deck Detail View ---
  renderDeckDetail(deckId) {
    App.studySession = null;
    const container = document.getElementById('view-container');
    Renderer.clear(container);

    const deck = State.getDeckById(deckId);
    if (!deck) {
      Renderer.showMessage(container, 'Deck not found.', 'error');
      return;
    }

    const cards = deck.cards || [];

    const header = document.createElement('div');
    header.className = 'view-header';
    header.innerHTML = `
      <div class="view-header__left">
        <button class="btn btn--ghost" data-action="go-back">← Back</button>
        <h1 class="view-header__title">${Utils.escapeHtml(deck.name)}</h1>
      </div>
      <div class="view-header__actions">
        <button class="btn btn--primary" data-action="add-card" data-deck-id="${deck.id}">+ Add Card</button>
        <button class="btn btn--ghost" data-action="bulk-import" data-deck-id="${deck.id}">Bulk Import</button>
        <button class="btn btn--ghost" data-action="study-deck" data-deck-id="${deck.id}">Study</button>
      </div>
    `;
    container.appendChild(header);

    const studied = cards.filter(c => c.studied).length;
    const total = cards.length;
    const percent = total === 0 ? 0 : Math.round((studied / total) * 100);

    const progress = document.createElement('div');
    progress.className = 'progress-bar-wrap';
    progress.innerHTML = `
      <div class="progress-bar">
        <div class="progress-bar__fill" style="width: ${percent}%"></div>
      </div>
      <p class="progress-bar__label">${studied} / ${total} studied</p>
    `;
    container.appendChild(progress);

    const toolbar = document.createElement('div');
    toolbar.className = 'toolbar';
    toolbar.innerHTML = `
      <input class="toolbar__search" type="text" placeholder="Search cards..." data-action="search-cards" />
      <select class="toolbar__filter" data-action="filter-cards">
        <option value="all">All</option>
        <option value="easy">Easy</option>
        <option value="hard">Hard</option>
      </select>
      <select class="toolbar__sort" data-action="sort-cards">
        <option value="default">Default</option>
        <option value="az">A → Z</option>
        <option value="za">Z → A</option>
      </select>
    `;
    container.appendChild(toolbar);

    const list = document.createElement('div');
    list.className = 'card-list';

    if (cards.length === 0) {
      list.appendChild(
        Renderer.buildEmptyState('No cards yet. Add your first card.', '+ Add Card', 'add-card')
      );
    } else {
      cards.forEach(card => {
        list.appendChild(Renderer.buildCardRow(card, deck.id));
      });
    }

    container.appendChild(list);
  },

  // --- Study View ---
  renderStudyView(deckId) {
    const container = document.getElementById('view-container');
    Renderer.clear(container);

    const deck = State.getDeckById(deckId);
    if (!deck) {
      Renderer.showMessage(container, 'Deck not found.', 'error');
      return;
    }

    const cards = deck.cards || [];

    if (cards.length === 0) {
      Renderer.showMessage(container, 'No cards to study.', 'info');
      return;
    }

    App.studySession = {
      deckId,
      cards: Utils.deepClone(cards),
      currentIndex: 0,
      flipped: false
    };

    Views.renderStudyCard();
  },

  // --- Study Card ---
  renderStudyCard() {
    const container = document.getElementById('view-container');
    Renderer.clear(container);

    const session = App.studySession;
    const card = session.cards[session.currentIndex];
    const total = session.cards.length;
    const current = session.currentIndex + 1;

    const el = document.createElement('div');
    el.className = 'study-view';
    el.innerHTML = `
      <div class="study-view__header">
        <button class="btn btn--ghost" data-action="go-back">← Back</button>
        <span class="study-view__counter">${current} / ${total}</span>
        <button class="btn btn--ghost" data-action="shuffle-cards">Shuffle</button>
      </div>

      <div class="study-card ${session.flipped ? 'study-card--flipped' : ''}" data-action="flip-card">
        <div class="study-card__front">
          <div class="study-card__label">Front</div>
          <div class="study-card__content" id="study-front"></div>
        </div>
        <div class="study-card__back">
          <div class="study-card__label">Back</div>
          <div class="study-card__content" id="study-back"></div>
        </div>
      </div>

      <div class="study-view__controls">
        <button class="btn btn--ghost" data-action="prev-card" ${current === 1 ? 'disabled' : ''}>← Prev</button>
        <button class="btn btn--success" data-action="mark-easy">Easy</button>
        <button class="btn btn--warning" data-action="mark-hard">Hard</button>
        <button class="btn btn--ghost" data-action="next-card" ${current === total ? 'disabled' : ''}>Next →</button>
      </div>
    `;

    container.appendChild(el);

    KatexRenderer.renderInto(document.getElementById('study-front'), card.front);
    KatexRenderer.renderInto(document.getElementById('study-back'), card.back);
  }

};