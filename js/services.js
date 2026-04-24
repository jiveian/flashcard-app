// services.js
// Handles bulk import parsing, JSON export, and JSON import.

const Services = {

  // --- Bulk Import Parser ---
  // Supports Format A: "Front: ...\nBack: ..."
  // Supports Format B: "term | definition"
  parseBulkImport(text) {
    const result = Validation.bulkImportText(text);
    if (!result.valid) return result;

    const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    const cards = [];
    const duplicates = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Format A: Front: ... / Back: ...
      if (/^front:/i.test(line)) {
        const front = line.replace(/^front:/i, '').trim();
        const nextLine = lines[i + 1] || '';
        if (/^back:/i.test(nextLine)) {
          const back = nextLine.replace(/^back:/i, '').trim();
          if (front && back) {
            cards.push({ front, back });
          }
          i += 2;
          continue;
        }
      }

      // Format B: term | definition
      if (line.includes('|')) {
        const parts = line.split('|');
        if (parts.length >= 2) {
          const front = parts[0].trim();
          const back = parts.slice(1).join('|').trim();
          if (front && back) {
            cards.push({ front, back });
          }
        }
        i++;
        continue;
      }

      i++;
    }

    if (cards.length === 0) {
      return { valid: false, error: 'No valid cards found. Check your format.' };
    }

    // Duplicate detection against existing cards in all decks
    const allDecks = State.getAllDecks();
    const existingFronts = new Set();
    allDecks.forEach(deck => {
      (deck.cards || []).forEach(card => {
        existingFronts.add(card.front.toLowerCase().trim());
      });
    });

    const uniqueCards = cards.filter(card => {
      const key = card.front.toLowerCase().trim();
      if (existingFronts.has(key)) {
        duplicates.push(card.front);
        return false;
      }
      return true;
    });

    return {
      valid: true,
      cards: uniqueCards,
      duplicates,
      skipped: duplicates.length
    };
  },

  // --- Export Decks ---
  // Downloads all decks as a JSON file
  exportDecks() {
    const data = State.data;
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `flashcard-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();

    URL.revokeObjectURL(url);
  },

  // --- Import Decks ---
  // Reads a JSON file and merges decks into state
  importDecks(file, callback) {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);

        if (!parsed.decks || !Array.isArray(parsed.decks)) {
          callback({ valid: false, error: 'Invalid file format. Expected a decks array.' });
          return;
        }

        // Merge imported decks — skip duplicates by name
        const existingNames = new Set(
          State.getAllDecks().map(d => d.name.toLowerCase().trim())
        );

        let imported = 0;
        parsed.decks.forEach(deck => {
          if (!deck.name) return;
          if (existingNames.has(deck.name.toLowerCase().trim())) return;
          State.addDeck({
            id: Utils.generateId(),
            name: deck.name,
            cards: (deck.cards || []).map(card => ({
              id: Utils.generateId(),
              front: card.front || '',
              back: card.back || '',
              difficulty: card.difficulty || null,
              studied: card.studied || false,
              createdAt: card.createdAt || Utils.now()
            })),
            createdAt: deck.createdAt || Utils.now()
          });
          imported++;
        });

        callback({ valid: true, imported });

      } catch (err) {
        callback({ valid: false, error: 'Could not read file. Make sure it is a valid JSON.' });
      }
    };

    reader.onerror = () => {
      callback({ valid: false, error: 'File read failed.' });
    };

    reader.readAsText(file);
  }

};