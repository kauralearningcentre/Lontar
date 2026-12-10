// Word Jumble's own question source, temporarily generated from module Word Banks.
// Clean and curate this file's output later without changing the game engine.
(function () {
    const sourceModules = typeof modulesData === 'undefined' ? [] : modulesData;
    const entries = [];
    const seen = new Set();

    sourceModules.forEach((module) => {
        (module.wordBank || []).forEach((item) => {
            if (!item || typeof item.en !== 'string' || typeof item.id !== 'string') return;

            const alternatives = typeof window.expandWordBankAlternatives === 'function'
                ? window.expandWordBankAlternatives(item.en)
                : item.en.split('/').map(value => value.trim()).filter(Boolean);
            const clueAlternatives = typeof window.expandWordBankAlternatives === 'function'
                ? window.expandWordBankAlternatives(item.id)
                : [item.id.trim()];

            alternatives.forEach((alternative, index) => {
                const word = alternative
                    .replace(/\([^)]*\)/g, '')
                    .toUpperCase()
                    .replace(/[^A-Z ]/g, ' ')
                    .replace(/\s+/g, ' ')
                    .trim();
                const clue = (clueAlternatives[index] || clueAlternatives[0] || item.id)
                    .replace(/\([^)]*\)/g, '')
                    .replace(/\s+/g, ' ')
                    .trim();
                const letterCount = word.replace(/ /g, '').length;
                if (!word || !clue || letterCount < 4) return;

                const track = module.track === 'hosp' ? 'hosp' : 'gen';
                const key = `${track}|${word}|${clue.toLowerCase()}`;
                if (seen.has(key)) return;
                seen.add(key);
                entries.push({ word, clue, track });
            });
        });
    });

    window.wordJumbleData = entries;
})();
