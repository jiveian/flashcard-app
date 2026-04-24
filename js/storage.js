// storage.js
// Handles all localStorage read/write for the app.
// No other file should access localStorage directly.

const STORAGE_KEY = 'flashcard_app_v1';

const Storage = {

  // Returns the full app data object from localStorage.
  // If nothing is stored yet, returns a default empty structure.
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { decks: [] };
      return JSON.parse(raw);
    } catch (e) {
      console.warn('Storage.load failed, resetting.', e);
      return { decks: [] };
    }
  },

  // Saves the full app data object to localStorage.
  save(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('Storage.save failed.', e);
    }
  },

  // Wipes all app data from localStorage.
  clear() {
    localStorage.removeItem(STORAGE_KEY);
  }

};