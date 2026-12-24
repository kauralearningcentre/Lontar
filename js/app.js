/**
 * js/app.js
 * Logika Utama Aplikasi: Text-to-Speech (Normal & Pelan), Render Modul (dengan Sistem Kunci Per Departemen),
 * Kuis Interaktif (termasuk Audio), Buku Saku, Word Bank (+ Extra Mini-Game),
 * Roleplay, & Sinkronisasi Progress Google Sheets (Umum, Hospitality, & Semua Departemen).
 */

let completedModules = JSON.parse(localStorage.getItem('kaura_completed_modules') || '[]');
let activeMainPage = 'hosp';
let currentTrackFilter = 'hosp';
let currentQuizModule = null;
let currentQuizIndex = 0;
let quizScore = 0;
let selectedOptionIndex = null;
let selectedWordBank = [];
let quizAnswered = false;
let currentHandbookIdx = 0;
let vocabListFiltered = [];
let currentFlashcardIdx = 0;

const KAURA_GAS_URL = "https://script.google.com/macros/s/AKfycbwFixhNpoRuojtIE9lYqUdH7GruLhnI3B663_TvPFNYsrKsDrzRQ0RqMRV1TkBW8c7MAQ/exec";

function setKauraTabVisibility(activeId) {
    ['tab-welcome-hub', 'tab-minigame', 'tab-learn', 'tab-module-detail'].forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        if (id === activeId) {
            el.classList.remove('hidden');
        } else {
            el.classList.add('hidden');
        }
    });
}

function updateTopActiveBadge(label, iconClass = 'fa-book-open') {
    const badge = document.getElementById('top-active-badge');
    if (badge) {
        badge.innerHTML = `<i class="fa-solid ${iconClass} text-resort-gold"></i><span>${label}</span>`;
    }
}

function openHospitalityModules() {
    if (typeof window.closeBurgerMenu === 'function') window.closeBurgerMenu();
    setKauraTabVisibility('tab-learn');
    updateTopActiveBadge('Hospitality Module', 'fa-bell-concierge');
    initModulesPage('hosp');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openMiniGameChooser() {
    if (typeof window.closeBurgerMenu === 'function') window.closeBurgerMenu();
    setKauraTabVisibility('tab-minigame');
    updateTopActiveBadge('Mini Game', 'fa-gamepad');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function backToWelcomeHub() {
    if (typeof window.closeBurgerMenu === 'function') window.closeBurgerMenu();
    setKauraTabVisibility('tab-welcome-hub');
    updateTopActiveBadge('Beranda Belajar', 'fa-house');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- SINKRONISASI PROGRES MODUL KE GOOGLE SHEETS ---
async function syncModuleProgressToSheet(moduleId, moduleTitle = '', category = '', score = null) {
    const session = window.KAURA_AUTH && window.KAURA_AUTH.getSession();
    if (!session || !session.token || !moduleId) return null;

    // Pastikan category tidak kosong (fallback ke trackFilter aktif jika tidak ada)
    const finalCategory = String(category || currentTrackFilter || activeMainPage || 'general').trim();

    try {
        const response = await fetch(KAURA_GAS_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
                action: 'record_module_progress',
                token: session.token,
                moduleId: String(moduleId),
                moduleTitle: String(moduleTitle || ''),
                category: finalCategory,
                score: score === null || score === undefined ? null : Number(score)
            }),
            redirect: 'follow'
        });

        const result = await response.json();
        if (result && result.success) {
            if (typeof window.invalidateLeaderboardCache === 'function') {
                window.invalidateLeaderboardCache();
            }
        } else if (result) {
            console.error('Gagal menyimpan progres modul:', result.message);
        }
        return result;
    } catch (e) {
        console.error('Error koneksi saat menyimpan progres:', e);
        return null;
    }
}

async function loadModuleProgressFromSheet() {
    const session = window.KAURA_AUTH && window.KAURA_AUTH.getSession();
    if (!session || !session.token) return [];

    try {
        const url = `${KAURA_GAS_URL}?action=get_module_progress&token=${encodeURIComponent(session.token)}`;
        const response = await fetch(url, {
            method: 'GET',
            redirect: 'follow'
        });

        const result = await response.json();
        if (result && result.success && Array.isArray(result.moduleIds)) {
            const merged = Array.from(new Set([...completedModules, ...result.moduleIds.map(String)]));
            completedModules = merged;
            localStorage.setItem('kaura_completed_modules', JSON.stringify(completedModules));
            updateProgressUI();
            renderLearningPath();
            return completedModules;
        } else if (result && !result.success) {
            console.error('Gagal mengambil progres modul:', result.message);
        }
    } catch (e) {
        console.error('Error koneksi saat mengambil progres:', e);
    }
    return completedModules;
}

// --- HELPER SISTEM KUNCI MODUL (PER DEPARTEMEN / TRACK) ---
function isModuleLocked(modId) {
    const sourceList = Array.isArray(window.modulesData)
        ? window.modulesData
        : (typeof modulesData !== 'undefined' && Array.isArray(modulesData) ? modulesData : []);

    const mod = sourceList.find(m => String(m.id) === String(modId));
    if (!mod) return false;

    const currentTrack = String(mod.track || '');

    // Ambil hanya modul dari departemen yang sama persis
    const deptList = sourceList.filter(m => String(m.track || '') === currentTrack);

    const idx = deptList.findIndex(m => String(m.id) === String(modId));

    // Modul pertama (index 0) di setiap departemen (r0, hk0, fb0, kit0, spa0, sec0, eng0, dll.)
    // SELALU TERBUKA secara default
    if (idx <= 0) return false;

    // Modul berikutnya hanya terbuka jika modul sebelumnya di departemen yang sama sudah selesai
    const prevMod = deptList[idx - 1];
    return !completedModules.includes(String(prevMod.id));
}

// --- TEXT TO SPEECH (NORMAL & PELAN) ---
function speakText(text, rate = 0.95, gender = 'female') {
    if (!('speechSynthesis' in window)) {
        showToast("Browser tidak mendukung fitur suara.");
        return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.pitch = gender === 'male' ? 0.9 : 1.08;
    const voices = window.speechSynthesis.getVoices();
    const enVoice = voices.find(v => v.lang.startsWith('en'));
    if (enVoice) utterance.voice = enVoice;
    window.speechSynthesis.speak(utterance);
}

function showToast(msg) {
    const box = document.getElementById('toast-box');
    const txt = document.getElementById('toast-text');
    if (!box || !txt) return;
    txt.textContent = msg;
    box.classList.remove('hidden');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => box.classList.add('hidden'), 2500);
}

// --- GLOBAL KEYBOARD & CLIPBOARD SAFETY HELPERS ---
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (typeof window.closeBurgerMenu === 'function') window.closeBurgerMenu();
        closeQuiz();
        closeDailyHabitsModal();
    }
});

function copyPhrase(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
            .then(() => showToast("Kalimat disalin: " + text))
            .catch(() => fallbackCopyText(text));
    } else {
        fallbackCopyText(text);
    }
}

function fallbackCopyText(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
        document.execCommand('copy');
        showToast("Kalimat disalin: " + text);
    } catch (e) {
        showToast("Gagal menyalin teks.");
    }
    document.body.removeChild(ta);
}

// --- HALAMAN MODUL (HOSPITALITY & GENERAL) ---
function initModulesPage(trackType = 'hosp') {
    activeMainPage = trackType;
    currentTrackFilter = trackType === 'hosp' ? 'hosp' : 'gen-all';

    if (document.getElementById('tab-welcome-hub')) {
        setKauraTabVisibility('tab-learn');
    }

    const heroBadge = document.getElementById('hero-badge');
    const heroTitle = document.getElementById('hero-title');
    const heroDesc = document.getElementById('hero-desc');
    const genSubBar = document.getElementById('general-subfilter-bar');
    const hospSubLabel = document.getElementById('hosp-sub-label');

    if (trackType === 'gen') {
        if (heroBadge) heroBadge.innerHTML = '<i class="fa-solid fa-graduation-cap"></i> Kaura Learning Centre • General Module';
        if (heroTitle) heroTitle.textContent = 'General Module: Percakapan Bahasa Inggris Bertahap';
        if (heroDesc) heroDesc.textContent = 'Belajar bahasa Inggris umum dari dasar hingga mahir: sapaan, waktu, restoran, belanja, cerita masa lalu, hingga trik bicara natural.';
        if (genSubBar) genSubBar.classList.remove('hidden');
        if (hospSubLabel) hospSubLabel.classList.add('hidden');
    } else {
        if (heroBadge) heroBadge.innerHTML = '<i class="fa-solid fa-bell-concierge"></i> Kaura Learning Centre • Hospitality Module';
        if (heroTitle) heroTitle.textContent = 'Hospitality Module: Standar Pelayanan Tamu';
        if (heroDesc) heroDesc.textContent = 'Bahasa Inggris praktis untuk menyambut tamu, menawarkan bantuan, menjelaskan fasilitas, dan memberikan pelayanan terbaik dengan ramah.';
        if (genSubBar) genSubBar.classList.add('hidden');
        if (hospSubLabel) hospSubLabel.classList.remove('hidden');
    }

    updateProgressUI();
    renderLearningPath();
    loadModuleProgressFromSheet();
}

function setTrackFilter(filter) {
    currentTrackFilter = filter;
    document.querySelectorAll('.track-filter-btn').forEach(btn => {
        btn.classList.remove('bg-resort-emerald', 'text-white');
        btn.classList.add('bg-white', 'text-stone-700');
    });
    const activeBtn = document.getElementById('track-btn-' + filter);
    if (activeBtn) {
        activeBtn.classList.remove('bg-white', 'text-stone-700');
        activeBtn.classList.add('bg-resort-emerald', 'text-white');
    }
    renderLearningPath();
}

function updateProgressUI() {
    if (!Array.isArray(window.modulesData)) return;
    const trackMods = modulesData.filter(m => activeMainPage === 'hosp' ? m.track === 'hosp' : m.track !== 'hosp');
    const doneCount = trackMods.filter(m => completedModules.includes(String(m.id))).length;
    const pct = trackMods.length ? Math.round((doneCount / trackMods.length) * 100) : 0;

    const labelEl = document.getElementById('track-progress-label');
    const textEl = document.getElementById('overall-progress-text');
    const barEl = document.getElementById('overall-progress-bar');

    if (labelEl) labelEl.textContent = activeMainPage === 'hosp' ? 'Progres Hospitality' : 'Progres General';
    if (textEl) textEl.textContent = `${doneCount}/${trackMods.length} Modul`;
    if (barEl) barEl.style.width = `${pct}%`;
}

function renderLearningPath() {
    const container = document.getElementById('learning-path');
    if (!container) return;

    const escapeText = typeof escapeHtml === 'function'
        ? escapeHtml
        : (typeof escapeHTML === 'function'
            ? escapeHTML
            : (v => String(v ?? '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;')));

    const sourceList = Array.isArray(window.modulesData)
        ? window.modulesData
        : (typeof modulesData !== 'undefined' && Array.isArray(modulesData) ? modulesData : []);

    if (!sourceList.length) {
        container.innerHTML = `<div class="p-8 text-center bg-white rounded-3xl border border-stone-200 text-stone-500 text-sm">Data modul belum termuat.</div>`;
        return;
    }

    try {
        const query = (document.getElementById('module-search-input')?.value || '').toLowerCase().trim();

        const filtered = sourceList.filter(m => {
            if (!m) return false;
            const trackVal = String(m.track || '');
            const matchTrack = currentTrackFilter === 'hosp'
                ? trackVal === 'hosp'
                : (currentTrackFilter === 'gen-all' ? trackVal !== 'hosp' : trackVal === currentTrackFilter);

            const titleStr = String(m.title || '').toLowerCase();
            const goalStr = String(m.goal || '').toLowerCase();
            const matchQuery = !query || titleStr.includes(query) || goalStr.includes(query);
            return matchTrack && matchQuery;
        });

        if (!filtered.length) {
            container.innerHTML = `<div class="p-8 text-center bg-white rounded-3xl border border-stone-200 text-stone-500 text-sm">Tidak ada modul yang cocok dengan pencarianmu.</div>`;
            return;
        }

        container.innerHTML = `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">` + filtered.map(mod => {
            const modId = String(mod.id ?? '');
            const modTrack = String(mod.track || '');
            const isDone = completedModules.includes(modId);

            // Acuan urutan modul HANYA di dalam departemen modul ini sendiri
            const deptList = sourceList.filter(item => item && String(item.track || '') === modTrack);
            const orderIdx = deptList.findIndex(item => String(item.id) === modId);
            const prevMod = orderIdx > 0 ? deptList[orderIdx - 1] : null;
            const isLocked = isModuleLocked(modId);

            const safeCode = escapeText(mod.code || 'MODUL');
            const safeTitle = escapeText(mod.title || 'Tanpa Judul');
            const safeGoal = escapeText(mod.goal || '');
            const safePrevCode = prevMod ? escapeText(prevMod.code || prevMod.shortTitle || 'modul sebelumnya') : '';
            const safeAttrId = modId.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

            return `
                <div class="resort-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4 ${isLocked ? 'opacity-75 bg-stone-50 border-stone-200' : ''}">
                    <div>
                        <div class="flex items-center justify-between gap-2 mb-3">
                            <span class="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                                isDone
                                    ? 'bg-emerald-100 text-resort-emerald'
                                    : (isLocked ? 'bg-stone-200 text-stone-600' : 'bg-amber-50 text-amber-900 border border-amber-200')
                            }">
                                ${safeCode}
                            </span>
                            ${isDone
                                ? '<span class="text-xs font-bold text-resort-emerald"><i class="fa-solid fa-circle-check"></i> Selesai</span>'
                                : (isLocked
                                    ? '<span class="text-xs font-bold text-stone-500"><i class="fa-solid fa-lock"></i> Terkunci</span>'
                                    : '')
                            }
                        </div>
                        <h3 class="font-serif font-bold text-lg ${isLocked ? 'text-stone-500' : 'text-resort-charcoal'} leading-snug">${safeTitle}</h3>
                        <p class="text-xs sm:text-sm ${isLocked ? 'text-stone-400' : 'text-stone-600'} mt-2 line-clamp-3">${safeGoal}</p>
                    </div>
                    ${isLocked
                        ? `
                        <div class="pt-3 border-t border-stone-200">
                            <button type="button" disabled class="w-full py-2.5 px-3 rounded-full bg-stone-200 text-stone-500 font-bold text-xs flex items-center justify-center gap-1.5 cursor-not-allowed">
                                <i class="fa-solid fa-lock"></i> Selesaikan ${safePrevCode} dulu
                            </button>
                        </div>
                        `
                        : `
                        <div class="grid grid-cols-2 gap-2 pt-3 border-t border-stone-100">
                            <button type="button" onclick="openModuleDetail('${safeAttrId}')" class="btn-pill py-2.5 px-3 rounded-full bg-resort-sand hover:bg-stone-200 text-resort-charcoal border border-stone-300 font-bold text-xs flex items-center justify-center gap-1.5">
                                <i class="fa-solid fa-book-open text-resort-emerald"></i> Baca Materi
                            </button>
                            <button type="button" onclick="startQuiz('${safeAttrId}')" class="btn-pill py-2.5 px-3 rounded-full bg-resort-emerald hover:bg-emerald-800 text-white font-bold text-xs flex items-center justify-center gap-1.5">
                                <i class="fa-solid fa-play"></i> Mulai Kuis
                            </button>
                        </div>
                        `
                    }
                </div>
            `;
        }).join('') + `</div>`;
    } catch (err) {
        console.error('Gagal merender daftar modul:', err);
        container.innerHTML = `<div class="p-8 text-center bg-white rounded-3xl border border-rose-200 text-rose-600 text-sm">Terjadi kesalahan saat menampilkan modul.</div>`;
    }
}

function openModuleDetail(modId) {
    if (!Array.isArray(window.modulesData)) return;
    if (isModuleLocked(modId)) {
        showToast("Selesaikan modul sebelumnya terlebih dahulu.");
        return;
    }

    const mod = modulesData.find(m => String(m.id) === String(modId));
    if (!mod) return;

    localStorage.setItem('kaura_last_opened_module', String(mod.id));
    setKauraTabVisibility('tab-module-detail');

    document.getElementById('detail-badge').textContent = mod.code;
    document.getElementById('detail-title').textContent = mod.title;
    document.getElementById('detail-goal').textContent = mod.goal;
    document.getElementById('detail-start-quiz-btn').onclick = () => startQuiz(mod.id);
    document.getElementById('detail-bottom-quiz-btn').onclick = () => startQuiz(mod.id);

    const bodyEl = document.getElementById('module-detail-body');
    bodyEl.innerHTML = `
        <!-- A. WORD BANK -->
        <div id="sec-wordbank" class="resort-card rounded-3xl p-5 sm:p-7 space-y-4">
            <h2 class="font-serif font-bold text-xl text-resort-charcoal">A. Word Bank (Kosakata Kunci)</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                ${(mod.wordBank || []).map(w => `
                    <div class="p-3.5 rounded-2xl bg-resort-sand border border-stone-200 flex items-center justify-between gap-2">
                        <div>
                            <div class="font-bold text-sm text-resort-charcoal">${w.en}</div>
                            <div class="text-xs text-stone-600">${w.id}</div>
                        </div>
                        <div class="flex gap-1.5 shrink-0">
                            <button onclick="speakText('${w.en.replace(/'/g, "\\'")}', 0.95)" class="w-8 h-8 rounded-full bg-resort-emerald text-white text-xs flex items-center justify-center"><i class="fa-solid fa-volume-high"></i></button>
                            <button onclick="speakText('${w.en.replace(/'/g, "\\'")}', 0.65)" class="w-8 h-8 rounded-full bg-amber-100 border border-amber-300 text-xs flex items-center justify-center">🐢</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>

        <!-- B. KEY PHRASES -->
        <div id="sec-phrases" class="resort-card rounded-3xl p-5 sm:p-7 space-y-4">
            <h2 class="font-serif font-bold text-xl text-resort-charcoal">B. Key Phrases (Kalimat Praktis)</h2>
            <div class="space-y-3">
                ${(mod.keyPhrases || []).map(p => `
                    <div class="p-4 rounded-2xl bg-resort-sand/70 border border-stone-200 space-y-2">
                        <span class="text-[11px] font-bold uppercase text-resort-gold">${p.situation}</span>
                        <p class="font-bold text-sm sm:text-base text-resort-charcoal">${p.en}</p>
                        <p class="text-xs sm:text-sm text-stone-600">${p.id}</p>
                        <div class="flex flex-wrap gap-2 pt-1">
                            <button onclick="speakText('${p.en.replace(/'/g, "\\'")}', 0.95)" class="btn-pill px-3.5 py-1.5 rounded-full bg-resort-emerald text-white text-xs font-bold"><i class="fa-solid fa-volume-high mr-1"></i> Normal</button>
                            <button onclick="speakText('${p.en.replace(/'/g, "\\'")}', 0.65)" class="btn-pill px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-950 border border-amber-300 text-xs font-bold">🐢 Pelan</button>
                            <button onclick="copyPhrase('${p.en.replace(/'/g, "\\'")}') " class="btn-pill px-3.5 py-1.5 rounded-full bg-white border border-stone-300 text-xs font-bold text-stone-700"><i class="fa-regular fa-copy mr-1"></i> Salin</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>

        <!-- C. SENTENCE BUILDER (CARA SUSUN KALIMAT) -->
        <div id="sec-builder" class="resort-card rounded-3xl p-5 sm:p-7 space-y-4">
            <h2 class="font-serif font-bold text-xl text-resort-charcoal">C. Cara Susun Kalimat (Sentence Builder)</h2>
            <div class="space-y-4">
                ${(mod.sentenceBuilder || []).map(sb => `
                    <div class="p-4 sm:p-5 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-3">
                        <h3 class="font-bold text-sm sm:text-base text-amber-950">${sb.title}</h3>
                        <div class="flex flex-wrap items-center gap-1.5">
                            ${(sb.formula || []).map(part => `
                                <span class="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold ${part.fixed ? 'bg-resort-emerald text-white' : 'bg-white border-2 border-dashed border-amber-400 text-amber-950'}">
                                    ${part.text}
                                </span>
                            `).join('')}
                        </div>
                        <p class="text-xs sm:text-sm text-stone-700 bg-white/80 p-3 rounded-xl border border-amber-200/70">
                            <i class="fa-solid fa-lightbulb text-amber-500 mr-1"></i> <b>Tips:</b> ${sb.tip}
                        </p>
                        <div class="pt-1 space-y-1">
                            <span class="text-[10px] font-extrabold uppercase tracking-wider text-stone-400">Contoh Kalimat:</span>
                            <p class="font-bold text-sm text-resort-charcoal">${sb.exampleEn}</p>
                            <p class="text-xs text-stone-600">${sb.exampleId}</p>
                            <div class="flex gap-2 pt-1.5">
                                <button onclick="speakText('${sb.exampleEn.replace(/'/g, "\\'")}', 0.95)" class="btn-pill px-3.5 py-1.5 rounded-full bg-resort-emerald text-white text-xs font-bold"><i class="fa-solid fa-volume-high mr-1"></i> Normal</button>
                                <button onclick="speakText('${sb.exampleEn.replace(/'/g, "\\'")}', 0.65)" class="btn-pill px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-950 border border-amber-300 text-xs font-bold">🐢 Pelan</button>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>

        <!-- D. QUICK RESPONSES (CARA MEMBALAS) -->
        <div id="sec-reply" class="resort-card rounded-3xl p-5 sm:p-7 space-y-4">
            <h2 class="font-serif font-bold text-xl text-resort-charcoal">D. Cara Membalas (Quick Responses)</h2>
            <div class="space-y-4">
                ${(mod.quickResponses || []).map(qr => `
                    <div class="p-4 sm:p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-3">
                        <div class="text-xs sm:text-sm font-semibold text-stone-700 bg-white p-3 rounded-xl border border-stone-200">
                            ${qr.guest}
                        </div>
                        <div>
                            <span class="text-[10px] font-extrabold uppercase tracking-wider text-resort-emerald block mb-1">Balasan Staf:</span>
                            <p class="font-bold text-sm sm:text-base text-resort-charcoal">${qr.staff}</p>
                            <p class="text-xs text-stone-600 mt-0.5">${qr.id}</p>
                        </div>
                        ${qr.formula ? `
                            <div class="flex flex-wrap items-center gap-1.5 pt-1">
                                ${qr.formula.map(part => `
                                    <span class="px-2.5 py-1 rounded-lg text-xs font-bold ${part.fixed ? 'bg-resort-emerald text-white' : 'bg-white border border-emerald-400 text-emerald-950'}">
                                        ${part.text}
                                    </span>
                                `).join('')}
                            </div>
                        ` : ''}
                        <p class="text-xs text-stone-600"><i class="fa-solid fa-circle-info text-resort-emerald mr-1"></i> ${qr.tip}</p>
                        <div class="flex gap-2 pt-1">
                            <button onclick="speakText('${qr.staff.replace(/'/g, "\\'")}', 0.95)" class="btn-pill px-3.5 py-1.5 rounded-full bg-resort-emerald text-white text-xs font-bold"><i class="fa-solid fa-volume-high mr-1"></i> Normal</button>
                            <button onclick="speakText('${qr.staff.replace(/'/g, "\\'")}', 0.65)" class="btn-pill px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-950 border border-amber-300 text-xs font-bold">🐢 Pelan</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    if (typeof window.updateTrackedModule === 'function') {
        window.updateTrackedModule(`${mod.code} — ${mod.shortTitle}`, {
            id: String(mod.id),
            category: String(mod.track || currentTrackFilter || 'general')
        });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openTrackPage(trackType) {
    if (document.getElementById('tab-welcome-hub')) {
        setKauraTabVisibility('tab-learn');
    } else {
        document.getElementById('tab-module-detail')?.classList.add('hidden');
        document.getElementById('tab-learn')?.classList.remove('hidden');
    }
    initModulesPage(trackType || activeMainPage);
}

// --- SISTEM KUIS INTERAKTIF ---
function startQuiz(modId) {
    if (!Array.isArray(window.modulesData)) return;
    if (isModuleLocked(modId)) {
        showToast("Selesaikan modul sebelumnya terlebih dahulu.");
        return;
    }

    const mod = modulesData.find(m => String(m.id) === String(modId));
    if (!mod || !mod.quizzes || !mod.quizzes.length) return;
    currentQuizModule = mod;
    currentQuizIndex = 0;
    quizScore = 0;
    document.getElementById('quiz-modal')?.classList.remove('hidden');
    document.getElementById('quiz-modal')?.classList.add('flex');
    renderQuizQuestion();
}

function closeQuiz() {
    document.getElementById('quiz-modal')?.classList.add('hidden');
    document.getElementById('quiz-modal')?.classList.remove('flex');
}

function renderQuizQuestion() {
    const q = currentQuizModule.quizzes[currentQuizIndex];
    const pct = Math.round((currentQuizIndex / currentQuizModule.quizzes.length) * 100);
    document.getElementById('quiz-progress').style.width = `${pct}%`;

    // --- TAMPILKAN TOMBOL AUDIO JIKA SOAL MEMILIKI audio: true ---
    const questionEl = document.getElementById('quiz-question');
    if (q.audio && q.audioText) {
        const safeAudio = q.audioText.replace(/'/g, "\\'");
        questionEl.innerHTML = `
            <div class="mb-3 flex flex-wrap gap-2">
                <button type="button" onclick="speakText('${safeAudio}', 0.95)" class="btn-pill px-4 py-2 rounded-full bg-resort-emerald text-white text-xs font-bold inline-flex items-center gap-1.5">
                    <i class="fa-solid fa-volume-high"></i> Putar Audio
                </button>
                <button type="button" onclick="speakText('${safeAudio}', 0.65)" class="btn-pill px-4 py-2 rounded-full bg-amber-100 text-amber-950 border border-amber-300 text-xs font-bold">
                    🐢 Pelan
                </button>
            </div>
            <div>${q.question}</div>
        `;
    } else {
        questionEl.textContent = q.question;
    }

    selectedOptionIndex = null;
    selectedWordBank = [];
    quizAnswered = false;

    const actionBtn = document.getElementById('quiz-action-btn');
    actionBtn.disabled = true;
    actionBtn.textContent = 'Periksa Jawaban';
    actionBtn.className = 'btn-pill w-full sm:w-auto sm:ml-auto px-8 py-4 sm:py-3.5 rounded-full font-bold text-xs sm:text-sm uppercase tracking-wider text-white bg-stone-300 cursor-not-allowed transition-all';
    document.getElementById('feedback-message').classList.add('hidden');

    const optContainer = document.getElementById('quiz-options');
    const wbArea = document.getElementById('quiz-wordbank-area');

    if (q.type === 'mcq') {
        optContainer.classList.remove('hidden');
        wbArea.classList.add('hidden');
        optContainer.innerHTML = q.options.map((opt, i) => `
            <button onclick="selectMcqOption(${i}, this)" class="mcq-opt-btn text-left p-4 rounded-2xl border-2 border-stone-200 hover:border-resort-emerald font-bold text-sm text-resort-charcoal transition">
                ${opt}
            </button>
        `).join('');
    } else {
        optContainer.classList.add('hidden');
        wbArea.classList.remove('hidden');
        wbArea.classList.add('flex');
        const shuffled = [...q.words].sort(() => Math.random() - 0.5);
        document.getElementById('wordbank-answer').innerHTML = '';
        document.getElementById('wordbank-choices').innerHTML = shuffled.map(w => `
            <button onclick="pickWordBank(this, '${w.replace(/'/g, "\\'")}')" class="btn-pill px-4 py-2.5 rounded-2xl bg-white border-2 border-stone-300 font-bold text-sm text-resort-charcoal hover:border-resort-emerald">
                ${w}
            </button>
        `).join('');
    }
}

function selectMcqOption(idx, btnEl) {
    if (quizAnswered) return;
    selectedOptionIndex = idx;
    document.querySelectorAll('.mcq-opt-btn').forEach(b => b.classList.remove('border-resort-emerald', 'bg-emerald-50'));
    btnEl.classList.add('border-resort-emerald', 'bg-emerald-50');
    enableQuizActionBtn();
}

function pickWordBank(btnEl, word) {
    if (quizAnswered) return;
    btnEl.disabled = true;
    btnEl.classList.add('opacity-30');
    selectedWordBank.push({ word, btnEl });
    renderWordBankAnswer();
    enableQuizActionBtn();
}

function renderWordBankAnswer() {
    const ansBox = document.getElementById('wordbank-answer');
    ansBox.innerHTML = selectedWordBank.map((item, idx) => `
        <button onclick="removeWordBank(${idx})" class="px-3.5 py-2 rounded-xl bg-resort-emerald text-white font-bold text-sm">
            ${item.word}
        </button>
    `).join('');
}

function removeWordBank(idx) {
    if (quizAnswered) return;
    const removed = selectedWordBank.splice(idx, 1)[0];
    if (removed && removed.btnEl) {
        removed.btnEl.disabled = false;
        removed.btnEl.classList.remove('opacity-30');
    }
    renderWordBankAnswer();
}

function enableQuizActionBtn() {
    const btn = document.getElementById('quiz-action-btn');
    btn.disabled = false;
    btn.className = 'btn-pill w-full sm:w-auto sm:ml-auto px-8 py-4 sm:py-3.5 rounded-full font-bold text-xs sm:text-sm uppercase tracking-wider text-white bg-resort-emerald hover:bg-emerald-800 cursor-pointer transition-all';
}

function handleQuizAction() {
    const q = currentQuizModule.quizzes[currentQuizIndex];
    if (!quizAnswered) {
        quizAnswered = true;
        let isCorrect = false;
        if (q.type === 'mcq') {
            isCorrect = selectedOptionIndex === q.answer;
        } else {
            const userStr = selectedWordBank.map(i => i.word).join(' ').trim();
            isCorrect = userStr.toLowerCase() === q.answerText.toLowerCase();
        }
        if (isCorrect) quizScore++;

        const fbMsg = document.getElementById('feedback-message');
        const fbIcon = document.getElementById('feedback-icon');
        const fbTitle = document.getElementById('feedback-title');
        const fbSub = document.getElementById('feedback-sub');

        fbMsg.classList.remove('hidden');
        fbIcon.className = `w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0 ${isCorrect ? 'bg-emerald-100 text-resort-emerald' : 'bg-rose-100 text-rose-600'}`;
        fbIcon.innerHTML = isCorrect ? '<i class="fa-solid fa-check"></i>' : '<i class="fa-solid fa-xmark"></i>';
        fbTitle.textContent = isCorrect ? 'Tepat Sekali!' : 'Kurang Tepat';
        fbSub.textContent = isCorrect ? 'Pertahankan!' : `Jawaban benar: ${q.type === 'mcq' ? q.options[q.answer] : q.answerText}`;

        document.getElementById('quiz-action-btn').textContent = currentQuizIndex < currentQuizModule.quizzes.length - 1 ? 'Lanjut' : 'Selesai';
    } else {
        currentQuizIndex++;
        if (currentQuizIndex < currentQuizModule.quizzes.length) {
            renderQuizQuestion();
        } else {
            closeQuiz();
            const modIdStr = String(currentQuizModule.id);
            const modLabel = `${currentQuizModule.code} — ${currentQuizModule.shortTitle}`;
            const modCategory = String(currentQuizModule.track || currentTrackFilter || 'general');
            const acc = Math.round((quizScore / currentQuizModule.quizzes.length) * 100);

            if (!completedModules.includes(modIdStr)) {
                completedModules.push(modIdStr);
                localStorage.setItem('kaura_completed_modules', JSON.stringify(completedModules));
            }

            syncModuleProgressToSheet(modIdStr, modLabel, modCategory, acc);

            if (typeof window.trackKauraEvent === 'function') {
                window.trackKauraEvent({
                    action: 'module_complete',
                    category: modCategory,
                    itemId: modIdStr,
                    itemTitle: modLabel,
                    score: acc,
                    completed: true
                });
            }

            document.getElementById('complete-accuracy').textContent = `${acc}%`;
            document.getElementById('complete-modal')?.classList.remove('hidden');
            document.getElementById('complete-modal')?.classList.add('flex');
        }
    }
}

function finishLesson() {
    document.getElementById('complete-modal')?.classList.add('hidden');
    document.getElementById('complete-modal')?.classList.remove('flex');
    updateProgressUI();
    renderLearningPath();
}

// --- BUKU SAKU ---
function initHandbookPage() {
    const sel = document.getElementById('handbook-module-select');
    if (!sel) return;
    sel.innerHTML = modulesData.map((m, i) => `<option value="${i}">${m.code} — ${m.shortTitle}</option>`).join('');
    selectHandbookModule(0);
}

function selectHandbookModule(idx) {
    currentHandbookIdx = idx;
    const mod = modulesData[idx];
    const content = document.getElementById('handbook-content');
    if (!mod || !content) return;

    const builderHtml = (mod.sentenceBuilder || []).map(sb => `
        <div class="resort-card rounded-3xl p-5 bg-amber-50/50 border-amber-200 space-y-2.5">
            <span class="text-[11px] font-bold uppercase text-amber-800"><i class="fa-solid fa-puzzle-piece mr-1"></i> Rumus Susun Kalimat: ${sb.title}</span>
            <div class="flex flex-wrap items-center gap-1.5">
                ${(sb.formula || []).map(part => `
                    <span class="px-3 py-1 rounded-xl text-xs font-bold ${part.fixed ? 'bg-resort-emerald text-white' : 'bg-white border border-dashed border-amber-400 text-amber-950'}">
                        ${part.text}
                    </span>
                `).join('')}
            </div>
            <p class="text-xs text-stone-700"><b>Contoh:</b> ${sb.exampleEn} — <i>${sb.exampleId}</i></p>
        </div>
    `).join('');

    const phrasesHtml = (mod.keyPhrases || []).map(p => `
        <div class="resort-card rounded-3xl p-5 space-y-2">
            <span class="text-[11px] font-bold uppercase text-resort-gold">${p.situation}</span>
            <h3 class="font-bold text-base sm:text-lg text-resort-charcoal">${p.en}</h3>
            <p class="text-xs sm:text-sm text-stone-600">${p.id}</p>
            <div class="flex gap-2 pt-2">
                <button onclick="speakText('${p.en.replace(/'/g, "\\'")}', 0.95)" class="btn-pill px-4 py-2 rounded-full bg-resort-emerald text-white text-xs font-bold"><i class="fa-solid fa-volume-high mr-1"></i> Normal</button>
                <button onclick="speakText('${p.en.replace(/'/g, "\\'")}', 0.65)" class="btn-pill px-4 py-2 rounded-full bg-amber-100 text-amber-950 border border-amber-300 text-xs font-bold">🐢 Pelan</button>
                <button onclick="copyPhrase('${p.en.replace(/'/g, "\\'")}') " class="btn-pill px-4 py-2 rounded-full bg-white border border-stone-300 text-xs font-bold text-stone-700"><i class="fa-regular fa-copy mr-1"></i> Salin</button>
            </div>
        </div>
    `).join('');

    content.innerHTML = builderHtml + phrasesHtml;
}

// --- WORD BANK & FLASHCARD (+ EXTRA WORD BANK) ---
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

function setVocabMode(mode) {
    const fcArea = document.getElementById('vocab-flashcard-area');
    const listArea = document.getElementById('vocab-list');
    const searchWrap = document.getElementById('vocab-search-wrapper');
    if (mode === 'flashcard') {
        fcArea?.classList.remove('hidden');
        listArea?.classList.add('hidden');
        searchWrap?.classList.add('hidden');
    } else {
        fcArea?.classList.add('hidden');
        listArea?.classList.remove('hidden');
        listArea?.classList.add('grid');
        searchWrap?.classList.remove('hidden');
    }
}

function renderFlashcard() {
    if (!vocabListFiltered.length) return;
    const item = vocabListFiltered[currentFlashcardIdx];
    document.getElementById('fc-mod-badge').textContent = item.modCode;
    document.getElementById('fc-en').textContent = item.en;
    document.getElementById('fc-id').textContent = item.id;
    document.getElementById('fc-en-sub').textContent = item.en;
    document.getElementById('fc-counter').textContent = `${currentFlashcardIdx + 1} / ${vocabListFiltered.length}`;
    document.getElementById('flashcard-inner')?.classList.remove('rotate-y-180');
}

function flipFlashcard() {
    document.getElementById('flashcard-inner')?.classList.toggle('rotate-y-180');
}

function nextFlashcard() {
    if (!vocabListFiltered.length) return;
    currentFlashcardIdx = (currentFlashcardIdx + 1) % vocabListFiltered.length;
    renderFlashcard();
}

function prevFlashcard() {
    if (!vocabListFiltered.length) return;
    currentFlashcardIdx = (currentFlashcardIdx - 1 + vocabListFiltered.length) % vocabListFiltered.length;
    renderFlashcard();
}

function speakFlashcard(rate) {
    if (!vocabListFiltered.length) return;
    speakText(vocabListFiltered[currentFlashcardIdx].en, rate);
}

function renderVocabList() {
    const el = document.getElementById('vocab-list');
    if (!el) return;
    el.innerHTML = vocabListFiltered.map(w => `
        <div class="resort-card rounded-2xl p-4 flex items-center justify-between gap-2">
            <div>
                <span class="text-[10px] font-bold uppercase text-resort-emerald">${w.modCode}</span>
                <div class="font-bold text-sm text-resort-charcoal">${w.en}</div>
                <div class="text-xs text-stone-600">${w.id}</div>
            </div>
            <button onclick="speakText('${w.en.replace(/'/g, "\\'")}', 0.95)" class="w-9 h-9 rounded-full bg-resort-emerald text-white text-xs shrink-0">
                <i class="fa-solid fa-volume-high"></i>
            </button>
        </div>
    `).join('');
}

// --- ROLEPLAY ---
function initRoleplayPage() {
    const el = document.getElementById('roleplay-container');
    if (!el) return;

    el.innerHTML = roleplayChallenges.map((rp, index) => `
        <details class="resort-card self-start rounded-3xl overflow-hidden group">
            <summary class="cursor-pointer list-none [&::-webkit-details-marker]:hidden p-5 sm:p-6 flex items-start justify-between gap-4 focus:outline-none">
                <div class="space-y-1.5">
                    <span class="block text-[11px] font-bold uppercase tracking-wider text-resort-gold">
                        ${escapeHTML(rp.tag)}
                    </span>
                    <h3 class="font-serif font-bold text-lg sm:text-xl text-resort-charcoal leading-snug">
                        ${index + 1}. ${escapeHTML(rp.title)}
                    </h3>
                    <p class="text-xs sm:text-sm text-stone-600 leading-relaxed">
                        ${escapeHTML(rp.desc)}
                    </p>
                </div>

                <span class="shrink-0 w-9 h-9 rounded-full bg-resort-sand border border-stone-200 flex items-center justify-center text-resort-emerald mt-0.5">
                    <i class="fa-solid fa-chevron-down text-xs transition-transform duration-200 group-open:rotate-180" aria-hidden="true"></i>
                </span>
            </summary>

            <div class="px-5 pb-5 sm:px-6 sm:pb-6">
                <div class="space-y-2.5 pt-4 border-t border-stone-100">
                    ${rp.dialogue.map(line => {
                        const isStaff = line.role === 'Staff';
                        const gender = line.speakerGender || (isStaff ? 'female' : 'male');

                        return `
                            <div class="p-3 rounded-2xl border ${isStaff ? 'bg-emerald-50/80 border-emerald-200' : 'bg-resort-sand border-stone-200'}">
                                <div class="flex items-center justify-between mb-1">
                                    <span class="text-[10px] font-extrabold uppercase ${isStaff ? 'text-resort-emerald' : 'text-amber-800'}">
                                        ${escapeHTML(line.role)}
                                    </span>
                                    <button
                                        type="button"
                                        data-speak="${escapeHTML(line.en)}"
                                        data-rate="0.92"
                                        data-gender="${escapeHTML(gender)}"
                                        aria-label="Putar audio: ${escapeHTML(line.en)}"
                                        class="text-xs text-resort-emerald font-bold hover:opacity-80 active:scale-95 transition inline-flex items-center gap-1.5 cursor-pointer"
                                    >
                                        <i class="fa-solid fa-volume-high" aria-hidden="true"></i> Putar
                                    </button>
                                </div>
                                <p class="font-bold text-xs sm:text-sm text-resort-charcoal">${escapeHTML(line.en)}</p>
                                <p class="text-[11px] sm:text-xs text-stone-600 mt-0.5">${escapeHTML(line.id)}</p>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        </details>
    `).join('');
}

// --- MODAL PETA JALUR & WELCOME ---
function openDailyHabitsModal() {
    document.getElementById('habits-modal')?.classList.remove('hidden');
    document.getElementById('habits-modal')?.classList.add('flex');
}
function closeDailyHabitsModal() {
    document.getElementById('habits-modal')?.classList.add('hidden');
    document.getElementById('habits-modal')?.classList.remove('flex');
}
function openWelcomeTrackModal() {
    document.getElementById('welcome-track-modal')?.classList.remove('hidden');
    document.getElementById('welcome-track-modal')?.classList.add('flex');
}
function chooseInitialTrack(track) {
    localStorage.setItem('kaura_initial_track', track);
    document.getElementById('welcome-track-modal')?.classList.add('hidden');
    document.getElementById('welcome-track-modal')?.classList.remove('flex');
    if (track === 'gen' && !window.location.pathname.endsWith('general-module.html')) {
        window.location.href = 'general-module.html';
    } else {
        initModulesPage(track);
    }
}

// --- AUTO-VIEW BERDASARKAN QUERY URL DI INDEX ---
document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('tab-welcome-hub')) return;
    const view = new URLSearchParams(window.location.search).get('view');
    if (view === 'hosp') {
        openHospitalityModules();
    } else if (view === 'games') {
        openMiniGameChooser();
    }
});
