// validation.js
// Validates user input before saving to state.
// Returns { valid: true } or { valid: false, error: 'message' }

const Validation = {

  // Validates a deck name
  deckName(name) {
    if (!name || typeof name !== 'string') {
      return { valid: false, error: 'Deck name is required.' };
    }
    const cleaned = name.trim();
    if (cleaned.length === 0) {
      return { valid: false, error: 'Deck name cannot be empty.' };
    }
    if (cleaned.length > 100) {
      return { valid: false, error: 'Deck name cannot exceed 100 characters.' };
    }
    return { valid: true };
  },

  // Validates a card front and back
  card(front, back) {
    if (!front || front.trim().length === 0) {
      return { valid: false, error: 'Card front cannot be empty.' };
    }
    if (!back || back.trim().length === 0) {
      return { valid: false, error: 'Card back cannot be empty.' };
    }
    if (front.trim().length > 1000) {
      return { valid: false, error: 'Card front cannot exceed 1000 characters.' };
    }
    if (back.trim().length > 1000) {
      return { valid: false, error: 'Card back cannot exceed 1000 characters.' };
    }
    return { valid: true };
  },

  // Validates a bulk import text block
  bulkImportText(text) {
    if (!text || text.trim().length === 0) {
      return { valid: false, error: 'Import text cannot be empty.' };
    }
    return { valid: true };
  }

};