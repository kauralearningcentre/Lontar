// --- WORD BANK & FLASHCARD ---
function initVocabPage() {
    const filterSel = document.getElementById('vocab-module-filter');
    if (!filterSel) return;

    const hasExtra = Array.isArray(window.extraWordBank) && window.extraWordBank.length > 0;
    const extraOption = hasExtra
        ? `<option value="extra">🎮 Mini-Game & Ekstra (${window.extraWordBank.length} kata)</option>`
        : '';

    filterSel.innerHTML = `<option value="all">Hospitality & General (Semua)</option>` +
        extraOption +
        modulesData.map(m => `<option value="${m.id}">${m.code} — ${m.shortTitle}</option>`).join('');

    filterVocab();
}

function filterVocab() {
    const modVal = document.getElementById('vocab-module-filter')?.value || 'all';
    const q = (document.getElementById('vocab-search')?.value || '').toLowerCase();
    vocabListFiltered = [];

    const seenKeys = new Set();

    // 1. Ambil dari modulesData (kecuali user memilih filter khusus "extra")
    if (modVal !== 'extra') {
        modulesData.forEach(m => {
            if (modVal !== 'all' && String(m.id) !== String(modVal)) return;
            (m.wordBank || []).forEach(w => {
                const enKey = String(w.en || '').trim().toUpperCase();
                if (!enKey || seenKeys.has(enKey)) return;
                if (!q || w.en.toLowerCase().includes(q) || w.id.toLowerCase().includes(q)) {
                    vocabListFiltered.push({ ...w, modCode: m.code });
                    seenKeys.add(enKey);
                }
            });
        });
    }

    // 2. Ambil dari extra-word-bank.js (saat filter "all" atau "extra")
    if ((modVal === 'all' || modVal === 'extra') && Array.isArray(window.extraWordBank)) {
        window.extraWordBank.forEach(w => {
            const enKey = String(w.en || '').trim().toUpperCase();
            if (!enKey || seenKeys.has(enKey)) return;
            if (!q || w.en.toLowerCase().includes(q) || w.id.toLowerCase().includes(q)) {
                vocabListFiltered.push({
                    en: w.en,
                    id: w.id,
                    modCode: w.source || 'Mini-Game'
                });
                seenKeys.add(enKey);
            }
        });
    }

    currentFlashcardIdx = 0;
    renderFlashcard();
    renderVocabList();
}
