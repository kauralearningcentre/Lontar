// Normalizes slash-separated Word Bank alternatives into separate entries.
// Loaded after js/data-modules.js and before page logic consumes modulesData.
(function () {
    if (typeof modulesData === 'undefined') return;

    function splitAlternative(value) {
        if (typeof value !== 'string') return [];
        const parts = value.split('/').map(part => part.trim()).filter(Boolean);
        return parts.length ? parts : [value.trim()].filter(Boolean);
    }

    modulesData.forEach((module) => {
        if (!Array.isArray(module.wordBank)) return;

        module.wordBank = module.wordBank.flatMap((item) => {
            const enParts = splitAlternative(item.en);
            const idParts = splitAlternative(item.id);

            if (enParts.length === 1 && idParts.length === 1) return [item];

            const pairCount = Math.max(enParts.length, idParts.length);
            return Array.from({ length: pairCount }, (_, index) => ({
                ...item,
                en: enParts[index] || enParts[0],
                id: idParts[index] || idParts[0]
            }));
        });
    });
})();
