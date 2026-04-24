// features.js
// Handles study session interactions.
// Depends on App.studySession being set by Views.renderStudyView.

const Features = {

  // Flip the current card
  flipCard() {
    if (!App.studySession) return;
    App.studySession.flipped = !App.studySession.flipped;

    const card = document.querySelector('.study-card');
    if (!card) return;

    if (App.studySession.flipped) {
      card.classList.add('study-card--flipped');
    } else {
      card.classList.remove('study-card--flipped');
    }
  },

  // Go to next card
  nextCard() {
    if (!App.studySession) return;
    const session = App.studySession;
    if (session.currentIndex >= session.cards.length - 1) return;
    session.currentIndex++;
    session.flipped = false;
    Views.renderStudyCard();
  },

  // Go to previous card
  prevCard() {
    if (!App.studySession) return;
    const session = App.studySession;
    if (session.currentIndex <= 0) return;
    session.currentIndex--;
    session.flipped = false;
    Views.renderStudyCard();
  },

  // Mark current card as easy or hard
  markCard(deckId, difficulty) {
    if (!App.studySession) return;
    const session = App.studySession;
    const card = session.cards[session.currentIndex];
    if (!card) return;

    // Update in state
    State.updateCard(session.deckId, card.id, {
      difficulty,
      studied: true
    });

    // Update in session copy
    card.difficulty = difficulty;
    card.studied = true;

    // Auto advance to next card
    Features.nextCard();
  },

  // Shuffle the study session cards
  shuffleCards() {
    if (!App.studySession) return;
    Utils.shuffleArray(App.studySession.cards);
    App.studySession.currentIndex = 0;
    App.studySession.flipped = false;
    Views.renderStudyCard();
  },

  // Search cards in deck detail view
  searchCards(deckId, query) {
    const deck = State.getDeckById(deckId);
    if (!deck) return;

    const list = document.querySelector('.card-list');
    if (!list) return;

    Renderer.clear(list);

    const cards = deck.cards || [];
    const q = query.toLowerCase().trim();

    const filtered = q
      ? cards.filter(c =>
          c.front.toLowerCase().includes(q) ||
          c.back.toLowerCase().includes(q)
        )
      : cards;

    if (filtered.length === 0) {
      list.appendChild(Renderer.buildEmptyState('No cards match your search.'));
      return;
    }

    filtered.forEach(card => {
      list.appendChild(Renderer.buildCardRow(card, deckId));
    });
  },

  // Filter cards by difficulty
  filterCards(deckId, filter) {
    const deck = State.getDeckById(deckId);
    if (!deck) return;

    const list = document.querySelector('.card-list');
    if (!list) return;

    Renderer.clear(list);

    const cards = deck.cards || [];

    const filtered = filter === 'all'
      ? cards
      : cards.filter(c => c.difficulty === filter);

    if (filtered.length === 0) {
      list.appendChild(Renderer.buildEmptyState('No cards match this filter.'));
      return;
    }

    filtered.forEach(card => {
      list.appendChild(Renderer.buildCardRow(card, deckId));
    });
  },

  // Sort cards by front text
  sortCards(deckId, order) {
    const deck = State.getDeckById(deckId);
    if (!deck) return;

    const list = document.querySelector('.card-list');
    if (!list) return;

    Renderer.clear(list);

    const cards = Utils.deepClone(deck.cards || []);

    if (order === 'az') {
      cards.sort((a, b) => a.front.localeCompare(b.front));
    } else if (order === 'za') {
      cards.sort((a, b) => b.front.localeCompare(a.front));
    }

    if (cards.length === 0) {
      list.appendChild(Renderer.buildEmptyState('No cards in this deck.'));
      return;
    }

    cards.forEach(card => {
      list.appendChild(Renderer.buildCardRow(card, deckId));
    });
  }

};