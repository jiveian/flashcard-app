// utils.js
// Small reusable helper functions.
// No dependencies on any other app file.

const Utils = {

  // Generates a unique ID for decks and cards
  generateId() {
    return '_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
  },

  // Returns a timestamp string for created/updated tracking
  now() {
    return new Date().toISOString();
  },

  // Capitalizes the first letter of a string
  capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  },

  // Trims and collapses extra whitespace from a string
  cleanText(str) {
    if (!str) return '';
    return str.trim().replace(/\s+/g, ' ');
  },

  // Safely escapes HTML to prevent injection
  escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  },

  // Shuffles an array in place using Fisher-Yates
  shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  },

  // Deep clones a plain object or array safely
  deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  },

  // Truncates a string to a max length with ellipsis
  truncate(str, maxLength = 60) {
    if (!str) return '';
    return str.length > maxLength ? str.slice(0, maxLength) + '…' : str;
  }

};