// Expand slash-separated Word Bank alternatives into clear, separate entries.
// Slashes inside parentheses are explanatory unless the alternatives align one-to-one.
(function () {
    if (typeof modulesData === 'undefined') return;

    function splitAlternatives(value) {
        if (typeof value !== 'string') return [];
        const text = value.trim();
        if (!text) return [];

        const parts = [];
        let start = 0;
        let depth = 0;
        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            if (char === '(' || char === '[' || char === '{') depth++;
            if (char === ')' || char === ']' || char === '}') depth = Math.max(0, depth - 1);
            if (char === '/' && depth === 0) {
                const part = text.slice(start, i).trim();
                if (part) parts.push(part);
                start = i + 1;
            }
        }
        const tail = text.slice(start).trim();
        if (tail) parts.push(tail);
        return parts.length ? parts : [text];
    }

    function removeParentheticalDetails(value) {
        return String(value || '').replace(/\s*\([^)]*\)/g, '').trim();
    }

    modulesData.forEach((module) => {
        if (!Array.isArray(module.wordBank)) return;
        module.wordBank = module.wordBank.flatMap((item) => {
            const enParts = splitAlternatives(item.en);
            const idParts = splitAlternatives(item.id);
            if (enParts.length === 1 && idParts.length === 1) return [item];

            // An explanatory parenthetical translation such as
            // "Milik saya (my + benda / mine berdiri sendiri)" is not a
            // one-to-one list. Keep the clean shared meaning for each card.
            const aligned = enParts.length > 1 && idParts.length === enParts.length;
            const fallbackId = idParts.length === 1
                ? removeParentheticalDetails(idParts[0]) || idParts[0]
                : idParts[0];

            return enParts.map((en, index) => ({
                ...item,
                en,
                id: aligned ? idParts[index] : (idParts[index] || fallbackId || item.id)
            }));
        });
    });

    window.expandWordBankAlternatives = splitAlternatives;
})();
