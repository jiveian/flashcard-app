// app.js
// Entry point for the Flashcard App.
// Initializes the app and handles all navigation and global events.

const App = {

  // Holds the active study session
  studySession: null,

  // Starts the app
  init() {
    State.init();
    App.goToDeckList();
    App.bindEvents();
    console.log('App initialized');
  },

  // --- Navigation ---

  goToDeckList() {
    App.studySession = null;
    Views.renderDeckList();
  },

  goToDeckDetail(deckId) {
    Views.renderDeckDetail(deckId);
  },

  goToStudy(deckId) {
    Views.renderStudyView(deckId);
  },

  // --- Global Event Delegation ---

  bindEvents() {
    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;

      const action = target.dataset.action;
      const cardId = target.dataset.cardId;

      // Always resolve deckId from the clicked element first,
      // then fall back to the view header button
      const deckId = target.dataset.deckId
        || document.querySelector('.view-header [data-deck-id]')?.dataset.deckId;

      switch (action) {

        // Navigation
        case 'go-back':
          if (App.studySession) {
            App.goToDeckDetail(App.studySession.deckId);
          } else {
            App.goToDeckList();
          }
          break;

        case 'study-deck':
          App.goToStudy(deckId);
          break;

        // Deck actions
        case 'create-deck':
          Modals.openCreateDeck();
          break;

        case 'edit-deck':
          Modals.openEditDeck(deckId);
          break;

        case 'delete-deck':
          Modals.openDeleteDeck(deckId);
          break;

        // Card actions
        case 'add-card':
          Modals.openAddCard(deckId);
          break;

        case 'edit-card':
          Modals.openEditCard(deckId, cardId);
          break;

        case 'delete-card':
          Modals.openDeleteCard(deckId, cardId);
          break;

        // Study actions
        case 'flip-card':
          Features.flipCard();
          break;

        case 'next-card':
          Features.nextCard();
          break;

        case 'prev-card':
          Features.prevCard();
          break;

        case 'mark-easy':
          Features.markCard(deckId, 'easy');
          break;

        case 'mark-hard':
          Features.markCard(deckId, 'hard');
          break;

        case 'shuffle-cards':
          Features.shuffleCards();
          break;

        // Import / Export
        case 'open-import-export':
          Modals.openImportExport();
          break;

        case 'bulk-import':
          Modals.openBulkImport(deckId);
          break;

        // Modal
        case 'close-modal':
          Modals.closeAll();
          break;

      }
    });

    // Search input — live as user types
    document.addEventListener('input', (e) => {
      const target = e.target.closest('[data-action="search-cards"]');
      if (!target) return;
      const deckId = document.querySelector('.view-header [data-deck-id]')?.dataset.deckId;
      if (deckId) Features.searchCards(deckId, target.value);
    });

    // Filter and sort — on change
    document.addEventListener('change', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const action = target.dataset.action;
      const deckId = document.querySelector('.view-header [data-deck-id]')?.dataset.deckId;
      if (!deckId) return;
      if (action === 'filter-cards') Features.filterCards(deckId, target.value);
      if (action === 'sort-cards') Features.sortCards(deckId, target.value);
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') Modals.closeAll();
      if (e.key === 'ArrowRight') Features.nextCard();
      if (e.key === 'ArrowLeft') Features.prevCard();
      if (e.key === ' ') {
        e.preventDefault();
        Features.flipCard();
      }
    });
  }

};

// Start the app
App.init();