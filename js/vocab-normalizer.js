// Normalisasi kata alternatif slash dari Word Bank menjadi entri terpisah.
// Slash di dalam tanda kurung tidak dianggap sebagai pemisah alternatif.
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

        const lastPart = text.slice(start).trim();
        if (lastPart) parts.push(lastPart);
        return parts.length ? parts : [text];
    }

    modulesData.forEach((module) => {
        if (!Array.isArray(module.wordBank)) return;

        module.wordBank = module.wordBank.flatMap((item) => {
            const enParts = splitAlternatives(item.en);
            const idParts = splitAlternatives(item.id);

            if (enParts.length === 1 && idParts.length === 1) return [item];

            const pairCount = Math.max(enParts.length, idParts.length);
            return Array.from({ length: pairCount }, (_, index) => ({
                ...item,
                en: enParts[index] || enParts[0],
                id: idParts[index] || idParts[0]
            }));
        });
    });

    window.expandWordBankAlternatives = splitAlternatives;
})();
