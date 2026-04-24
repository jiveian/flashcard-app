// state.js
// Holds the live app state in memory.
// All reads and writes to app data go through State.
// State syncs to Storage whenever data changes.

const State = {

  // The live data object
  data: {
    decks: []
  },

  // Load data from storage into memory
  init() {
    this.data = Storage.load();
    if (!this.data.decks) this.data.decks = [];
  },

  // Persist current state to storage
  persist() {
    Storage.save(this.data);
  },

  // --- Deck methods ---

  getAllDecks() {
    return this.data.decks;
  },

  getDeckById(id) {
    return this.data.decks.find(d => d.id === id) || null;
  },

  addDeck(deck) {
    this.data.decks.push(deck);
    this.persist();
  },

  updateDeck(id, changes) {
    const deck = this.getDeckById(id);
    if (!deck) return;
    Object.assign(deck, changes);
    this.persist();
  },

  deleteDeck(id) {
    this.data.decks = this.data.decks.filter(d => d.id !== id);
    this.persist();
  },

  // --- Card methods ---

  getCardsByDeckId(deckId) {
    const deck = this.getDeckById(deckId);
    return deck ? deck.cards : [];
  },

  addCard(deckId, card) {
    const deck = this.getDeckById(deckId);
    if (!deck) return;
    if (!deck.cards) deck.cards = [];
    deck.cards.push(card);
    this.persist();
  },

  updateCard(deckId, cardId, changes) {
    const deck = this.getDeckById(deckId);
    if (!deck) return;
    const card = deck.cards.find(c => c.id === cardId);
    if (!card) return;
    Object.assign(card, changes);
    this.persist();
  },

  deleteCard(deckId, cardId) {
    const deck = this.getDeckById(deckId);
    if (!deck) return;
    deck.cards = deck.cards.filter(c => c.id !== cardId);
    this.persist();
  }

};