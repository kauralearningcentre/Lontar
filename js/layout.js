/**
 * js/layout.js
 * Pengelola Header, Side Drawer Menu, Modal Kuis, dan Elemen Global (1 Pintu)
 * Edit KAURA_MENU di bawah ini untuk menambah atau mengubah halaman di seluruh situs!
 */

if (typeof tailwind !== 'undefined') {
    tailwind.config = {
        theme: {
            extend: {
                fontFamily: {
                    sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
                    serif: ['"Plus Jakarta Sans"', '"Inter"', 'sans-serif'],
                },
                colors: {
                    resort: {
                        sand: '#FAF7F2',
                        cream: '#F3EDE2',
                        emerald: '#064E3B',
                        emeraldLight: '#047857',
                        gold: '#D97706',
                        goldLight: '#FEF3C7',
                        charcoal: '#1C1917',
                        stone: '#57534E'
                    }
                }
            }
        }
    };
}

const KAURA_MENU = [
    {
        category: "Modul Utama",
        items: [
            { id: "dnav-home", href: "index.html", icon: "fa-house", label: "Beranda Pilihan", style: "default" },
            { id: "dnav-gen", href: "general-module.html", icon: "fa-graduation-cap", label: "General Module", style: "default" },
            { id: "dnav-hosp", href: "index.html?view=hosp", icon: "fa-bell-concierge", label: "Hospitality Module", style: "default" },
            { id: "dnav-dept", href: "department-module.html", icon: "fa-sitemap", label: "Department Module", style: "default", tag: "Baru" },
            { id: "dnav-leaderboard", href: "leaderboard.html", icon: "fa-trophy", label: "Leaderboard Mingguan", style: "default" }
        ]
    },
    {
        category: "Referensi & Simulasi",
        items: [
            { id: "dnav-handbook", href: "buku-saku.html", icon: "fa-book-open", label: "Buku Saku", style: "default" },
            { id: "dnav-vocab", href: "word-bank.html", icon: "fa-layer-group", label: "Word Bank & Kartu", style: "default" },
            { id: "dnav-roleplay", href: "roleplay.html", icon: "fa-comments", label: "Roleplay Lapangan", style: "default" },
            { id: "dnav-onlineclass", href: "live-class.html", icon: "fa-chalkboard-user", label: "Live Class (Online)", style: "default", tag: "Live" }
        ]
    },
    {
        category: "Mini-Game Latihan",
        items: [
            { id: "dnav-duel", href: "duel-lobby.html", icon: "fa-bolt", label: "Duel Arena (1v1)", style: "game", tag: "Duel" },
            { id: "dnav-gameshub", href: "index.html?view=games", icon: "fa-grip", label: "Semua Mini-Game (6)", style: "default" },
            { id: "dnav-jumble", href: "word-jumble.html", icon: "fa-gamepad", label: "Word Jumble", style: "game" },
            { id: "dnav-speedword", href: "speed-word.html", icon: "fa-stopwatch", label: "Speed Word", style: "game" },
            { id: "dnav-storytranslate", href: "story-translate.html", icon: "fa-language", label: "Story Translate", style: "game" },
            { id: "dnav-wordblaster", href: "word-blaster.html", icon: "fa-jet-fighter-up", label: "Word Blaster (Arcade)", style: "game" },
            { id: "dnav-adjectivegame", href: "adjective-match.html", icon: "fa-palette", label: "Adjective Match (Kata Sifat)", style: "game" },
            { id: "dnav-sentencequest", href: "sentence-quest.html", icon: "fa-feather-pointed", label: "Sentence Quest (Grammar)", style: "game" }
        ]
    },
    {
        category: "Petualangan",
        items: [
            { id: "dnav-kaura-quest", href: "new-page.html", icon: "fa-compass", label: "Coming Soon", style: "game" }
        ]
    },
    {
        category: "Pusat Informasi",
        items: [
            { id: "dnav-help", href: "help.html", icon: "fa-circle-question", label: "Bantuan & Panduan", style: "help" }
        ]
    }
];

if (typeof window.escapeHtml !== 'function') {
    window.escapeHtml = function (value) {
        return String(value ?? "")
            .replace(/&/g, "&")
            .replace(/</g, "<")
            .replace(/>/g, ">")
            .replace(/"/g, """)
            .replace(/'/g, "'");
    };
}

function getActiveKauraUser() {
    if (!window.KAURA_AUTH || typeof window.KAURA_AUTH.getSession !== "function") {
        return null;
    }
    const session = window.KAURA_AUTH.getSession();
    if (!session) return null;

    const displayName = (session.name && String(session.name).trim())
        || (session.username && String(session.username).trim())
        || "Siswa";

    return {
        name: displayName,
        username: session.username || ""
    };
}

function renderKauraLayout(activeBadgeLabel = "Kaura Learning", activeBadgeIcon = "fa-book-open") {
    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    const currentSearch = window.location.search || "";
    const activeUser = getActiveKauraUser();
    const safeUserName = activeUser ? window.escapeHtml(activeUser.name) : "";
    const safeUsername = activeUser && activeUser.username ? `@${window.escapeHtml(activeUser.username)}` : "";

    const menuHtml = KAURA_MENU.map(group => {
        const links = group.items.map(item => {
            let isActive = false;
            if (item.href.includes("?")) {
                isActive = (currentFile + currentSearch) === item.href;
            } else if (item.href === "index.html") {
                isActive = currentFile === "index.html" && currentSearch === "";
            } else {
                isActive = currentFile === item.href;
            }

            let btnClass = "";
            let iconClass = "";

            if (isActive) {
                btnClass = "bg-resort-emerald text-white shadow-xs";
                iconClass = "text-amber-300";
            } else if (item.style === "game") {
                btnClass = "text-amber-900 bg-amber-100/80 hover:bg-amber-200/80";
                iconClass = "text-resort-gold";
            } else if (item.style === "help") {
                btnClass = "text-resort-emerald bg-emerald-50/80 border border-emerald-200 hover:bg-emerald-100";
                iconClass = "text-resort-emerald";
            } else {
                btnClass = "text-stone-700 hover:bg-stone-100";
                iconClass = "text-resort-emerald";
            }

            const rightBadge = item.tag
                ? `<span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : item.style === 'game' ? 'bg-resort-emerald text-amber-300' : 'bg-emerald-100 text-resort-emerald'}">${item.tag}</span>`
                : (item.style === "help" ? `<i class="fa-solid fa-arrow-up-right-from-square text-xs opacity-70"></i>` : "");

            return `
                <a href="${item.href}" id="${item.id}" onclick="if(typeof window.closeBurgerMenu==='function')window.closeBurgerMenu();" class="dnav-btn w-full text-left px-4 py-3.5 rounded-2xl text-sm font-bold ${btnClass} transition flex items-center justify-between gap-3">
                    <span class="flex items-center gap-3">
                        <i class="fa-solid ${item.icon} w-5 text-center text-base ${iconClass}"></i>
                        <span>${item.label}</span>
                    </span>
                    ${rightBadge}
                </a>
            `;
        }).join("");

        return `
            <div class="space-y-2 ${group.category === 'Pusat Informasi' ? 'pt-2 border-t border-stone-200' : ''}">
                <span class="text-[11px] font-extrabold uppercase tracking-wider text-stone-400 px-2 block">${group.category}</span>
                ${links}
            </div>
        `;
    }).join("");

    const headerUserBadge = activeUser
        ? `
            <div id="top-user-badge" title="Login sebagai ${safeUserName}" class="hidden md:inline-flex items-center gap-1.5 bg-resort-sand/80 border border-stone-200/90 px-3.5 py-2 rounded-full max-w-[180px]">
                <span class="text-xs text-stone-500 font-medium shrink-0">Halo,</span>
                <span id="top-user-name" class="text-xs font-bold text-resort-charcoal truncate">${safeUserName}</span>
            </div>
        `
        : "";

    const drawerUserCard = activeUser
        ? `
            <div class="mb-4 px-3.5 py-3 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center gap-3">
                <div class="w-9 h-9 rounded-full bg-resort-emerald text-amber-300 flex items-center justify-center text-sm shrink-0">
                    <i class="fa-solid fa-user"></i>
                </div>
                <div class="min-w-0">
                    <p class="text-[10px] font-bold uppercase tracking-wider text-resort-emerald">Login Sebagai</p>
                    <p id="drawer-user-name" class="text-sm font-bold text-resort-charcoal truncate">${safeUserName}</p>
                    ${safeUsername ? `<p class="text-[11px] text-stone-500 truncate">${safeUsername}</p>` : ""}
                </div>
            </div>
        `
        : "";

    const layoutRoot = document.getElementById("app-layout");
    if (layoutRoot) {
        layoutRoot.innerHTML = `
            <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/90">
                <div class="max-w-6xl mx-auto px-3.5 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2.5 cursor-pointer min-w-0" onclick="window.location.href='index.html'">
                        <div class="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-resort-emerald text-amber-300 flex items-center justify-center text-lg sm:text-xl shadow-xs border border-emerald-800 shrink-0" title="Kaura Learning Centre">
                            <i class="fa-solid fa-book-open"></i>
                        </div>
                        <div class="truncate">
                            <span class="font-serif font-bold text-base sm:text-xl tracking-tight text-resort-charcoal truncate block">Kaura Learning Centre</span>
                            <p class="text-[11px] font-semibold text-resort-emerald truncate">General & Hospitality English Academy</p>
                        </div>
                    </div>

                    <div class="flex items-center gap-2 shrink-0">
                        <span id="top-active-badge" class="hidden lg:inline-flex items-center gap-1.5 text-xs font-bold text-resort-emerald bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
                            <i class="fa-solid ${activeBadgeIcon} text-resort-gold"></i>
                            <span>${activeBadgeLabel}</span>
                        </span>
                        ${headerUserBadge}
                        <div id="navRoomBadge" class="hidden items-center gap-1.5 bg-emerald-50 border border-emerald-300 px-3 py-1.5 rounded-full">
                            <span class="text-[11px] text-resort-emerald font-semibold">Room:</span>
                            <span id="displayRoomCode" class="font-mono font-extrabold text-resort-emerald tracking-wider text-xs">------</span>
                            <button onclick="if(typeof copyRoomCode==='function')copyRoomCode()" title="Salin Kode" class="text-resort-gold hover:text-amber-700 ml-0.5">
                                <i class="fa-regular fa-copy text-xs"></i>
                            </button>
                        </div>
                        <button onclick="KAURA_AUTH.logout()" title="Keluar" aria-label="Keluar" class="hidden sm:inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 rounded-full bg-white hover:bg-red-50 text-red-700 border border-red-200 font-bold text-xs transition">
                            <i class="fa-solid fa-right-from-bracket"></i>
                            <span>Keluar</span>
                        </button>
                        <button id="burger-menu-btn" onclick="toggleBurgerMenu()" aria-expanded="false" aria-label="Buka Menu Samping" class="btn-pill inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] px-3.5 sm:px-4 py-2.5 rounded-full bg-resort-sand hover:bg-stone-200/80 text-resort-charcoal border border-stone-300 font-bold text-xs sm:text-sm shadow-2xs transition">
                            <i id="burger-menu-icon" class="fa-solid fa-bars text-base text-resort-emerald"></i>
                            <span class="hidden xs:inline sm:inline">Menu</span>
                        </button>
                    </div>
                </div>
            </header>

            <div id="burger-menu-backdrop" onclick="closeBurgerMenu()" class="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs hidden transition-opacity duration-300 opacity-0"></div>
            <aside id="burger-menu-panel" aria-label="Navigasi Utama" class="fixed top-0 right-0 bottom-0 z-50 w-[85vw] max-w-sm bg-white shadow-2xl border-l border-stone-200 transform translate-x-full transition-transform duration-300 ease-out flex flex-col">
                <div class="px-5 py-4 border-b border-stone-200 flex items-center justify-between gap-2 bg-resort-sand/70 shrink-0">
                    <div class="flex items-center gap-2.5 min-w-0">
                        <div class="w-9 h-9 rounded-full bg-resort-emerald text-amber-300 flex items-center justify-center text-sm shrink-0">
                            <i class="fa-solid fa-compass"></i>
                        </div>
                        <div class="truncate">
                            <span class="font-serif font-bold text-base text-resort-charcoal block truncate">Menu Navigasi</span>
                            <span class="text-[11px] font-semibold text-stone-500 block truncate">Kaura Learning Centre</span>
                        </div>
                    </div>
                    <button onclick="closeBurgerMenu()" aria-label="Tutup Menu Samping" class="w-10 h-10 rounded-full bg-white border border-stone-300 text-stone-600 hover:bg-stone-100 flex items-center justify-center shrink-0">
                        <i class="fa-solid fa-xmark text-base"></i>
                    </button>
                </div>
                <div class="flex-1 overflow-y-auto px-4 py-4 space-y-5">
                    ${drawerUserCard}
                    ${menuHtml}
                </div>
                <div class="p-4 border-t border-stone-200 sm:hidden">
                    <button onclick="KAURA_AUTH.logout()" class="w-full min-h-12 rounded-xl border border-red-200 bg-red-50 text-red-700 font-bold text-sm">
                        <i class="fa-solid fa-right-from-bracket mr-2"></i> Keluar
                    </button>
                </div>
            </aside>
        `;
    }

    const modalsRoot = document.getElementById("app-modals");
    if (modalsRoot) {
        modalsRoot.innerHTML = `
            <!-- NOTIFIKASI KECIL PENYEMANGAT -->
            <div id="milestone-toast" class="fixed top-3 sm:top-22 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6 z-50 hidden pointer-events-none w-[92vw] max-w-xs sm:max-w-sm bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:p-3.5 shadow-xl border-2 border-amber-300 overflow-hidden transition-all duration-300 opacity-0 -translate-y-2">
                <div class="flex items-center gap-2.5">
                    <div class="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center text-base shrink-0">
                        <i id="milestone-icon" class="fa-solid fa-star"></i>
                    </div>
                    <div class="min-w-0 flex-1">
                        <div class="flex items-center justify-between gap-2">
                            <span id="milestone-badge" class="text-[10px] font-bold uppercase tracking-wider text-resort-emerald bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">Semangat!</span>
                            <span class="text-[10px] font-semibold text-stone-400">2.5d</span>
                        </div>
                        <h4 id="milestone-title" class="font-serif font-bold text-xs sm:text-sm text-resort-charcoal mt-0.5 leading-snug truncate">Luar Biasa!</h4>
                        <p id="milestone-desc" class="text-[11px] text-stone-600 leading-snug line-clamp-2">Terus pertahankan semangat belajarmu!</p>
                    </div>
                </div>
                <div class="w-full h-1 bg-amber-100 rounded-full overflow-hidden mt-2">
                    <div id="milestone-timer-bar" class="h-full bg-amber-400 rounded-full transition-all ease-linear" style="width: 100%; transition-duration: 2500ms;"></div>
                </div>
            </div>

            <!-- MODAL KUIS INTERAKTIF -->
            <div id="quiz-modal" role="dialog" aria-modal="true" class="fixed inset-0 z-50 bg-resort-sand hidden flex-col">
                <div class="bg-white border-b border-stone-200 shrink-0">
                    <div class="max-w-3xl w-full mx-auto px-3.5 sm:px-4 py-3.5 flex items-center gap-3">
                        <button onclick="closeQuiz()" class="w-10 h-10 rounded-full hover:bg-stone-100 text-stone-600 flex items-center justify-center transition shrink-0" aria-label="Tutup Kuis">
                            <i class="fa-solid fa-xmark text-lg"></i>
                        </button>
                        <div class="flex-1 h-3 bg-stone-200 rounded-full overflow-hidden">
                            <div id="quiz-progress" class="h-full bg-resort-emerald transition-all duration-300 rounded-full" style="width: 0%"></div>
                        </div>
                        <span class="text-xs font-bold text-resort-emerald bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full shrink-0">Latihan Mandiri</span>
                    </div>
                </div>
                <div id="quiz-body" class="flex-1 max-w-2xl w-full mx-auto px-3.5 sm:px-4 py-4 sm:py-6 flex flex-col justify-start sm:justify-center overflow-y-auto">
                    <div class="bg-white border border-stone-200 rounded-3xl p-5 sm:p-8 shadow-sm">
                        <span id="quiz-type-badge" class="inline-block text-[11px] font-bold uppercase tracking-wider text-resort-emerald bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">Soal Latihan</span>
                        <h2 id="quiz-question" class="font-sans font-bold text-lg sm:text-2xl text-resort-charcoal mb-5 leading-relaxed">Pertanyaan...</h2>
                        <div id="quiz-audio-box" class="mb-5 hidden grid grid-cols-2 sm:flex gap-2.5">
                            <button onclick="speakCurrentPrompt(0.95)" class="btn-pill bg-resort-emerald text-white px-4 py-3 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-2 hover:bg-emerald-800">
                                <i class="fa-solid fa-volume-high"></i> <span>Dengarkan</span>
                            </button>
                            <button onclick="speakCurrentPrompt(0.65)" class="btn-pill bg-amber-100 text-amber-950 border border-amber-300 px-4 py-3 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 hover:bg-amber-200">
                                <span>🐢</span> <span>Putar Pelan</span>
                            </button>
                        </div>
                        <div id="quiz-options" class="grid grid-cols-1 gap-3"></div>
                        <div id="quiz-wordbank-area" class="hidden flex-col gap-5">
                            <div id="wordbank-answer" class="min-h-[76px] p-4 bg-resort-sand border-2 border-dashed border-stone-300 rounded-2xl flex flex-wrap gap-2 items-center"></div>
                            <div id="wordbank-choices" class="flex flex-wrap justify-center gap-2.5"></div>
                        </div>
                    </div>
                </div>
                <div id="quiz-footer" class="border-t border-stone-200 p-3.5 sm:p-5 bg-white transition-colors duration-300 shrink-0">
                    <div class="max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div id="feedback-message" class="hidden flex items-center gap-3 w-full sm:w-auto">
                            <div id="feedback-icon" class="w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0"></div>
                            <div>
                                <h4 id="feedback-title" class="font-bold text-sm sm:text-base"></h4>
                                <p id="feedback-sub" class="text-xs sm:text-sm font-medium leading-snug"></p>
                            </div>
                        </div>
                        <button id="quiz-action-btn" onclick="handleQuizAction()" disabled class="btn-pill w-full sm:w-auto sm:ml-auto px-8 py-4 sm:py-3.5 rounded-full font-bold text-xs sm:text-sm uppercase tracking-wider text-white bg-stone-300 cursor-not-allowed transition-all">
                            Periksa Jawaban
                        </button>
                    </div>
                </div>
            </div>

            <!-- MODAL SELESAI MODUL -->
            <div id="complete-modal" role="dialog" aria-modal="true" class="fixed inset-0 z-50 bg-resort-sand hidden flex-col items-center justify-center p-6 text-center">
                <div class="bg-white border border-stone-200 rounded-3xl p-8 sm:p-10 max-w-md w-full shadow-xl">
                    <div class="w-20 h-20 mx-auto rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-4xl mb-4">
                        <i class="fa-solid fa-trophy"></i>
                    </div>
                    <h2 class="font-serif font-bold text-2xl sm:text-3xl text-resort-charcoal mb-2">Modul Selesai!</h2>
                    <p id="complete-subtitle" class="text-resort-stone text-xs sm:text-sm mb-6 leading-relaxed">Luar biasa! Kamu sudah menguasai materi modul ini.</p>
                    <div class="grid grid-cols-2 gap-3 mb-8">
                        <div class="bg-amber-50 border border-amber-200 rounded-2xl p-4">
                            <div class="text-[11px] font-bold text-amber-800 uppercase">Status Modul</div>
                            <div class="font-serif font-bold text-xl sm:text-2xl text-amber-600 mt-1">Tuntas <i class="fa-solid fa-circle-check text-base"></i></div>
                        </div>
                        <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
                            <div class="text-[11px] font-bold text-emerald-800 uppercase">Akurasi</div>
                            <div id="complete-accuracy" class="font-serif font-bold text-2xl text-resort-emerald mt-1">100%</div>
                        </div>
                    </div>
                    <button onclick="finishLesson()" class="btn-pill bg-resort-emerald text-white font-bold uppercase tracking-wider px-8 py-3.5 rounded-full text-xs w-full shadow-sm hover:bg-emerald-800">
                        Kembali ke Daftar Modul
                    </button>
                </div>
            </div>

            <!-- TOAST NOTIFIKASI -->
            <div id="toast-box" class="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 hidden bg-resort-charcoal text-white px-5 py-3 rounded-full shadow-xl font-semibold text-xs flex items-center gap-2">
                <i class="fa-solid fa-circle-check text-amber-400"></i>
                <span id="toast-text">Notifikasi</span>
            </div>
        `;
    }
}

window.toggleBurgerMenu = function() {
    const panel = document.getElementById("burger-menu-panel");
    const backdrop = document.getElementById("burger-menu-backdrop");
    const btn = document.getElementById("burger-menu-btn");
    if (!panel || !backdrop) return;
    const isClosed = panel.classList.contains("translate-x-full");
    if (isClosed) {
        backdrop.classList.remove("hidden");
        requestAnimationFrame(() => backdrop.classList.remove("opacity-0"));
        panel.classList.remove("translate-x-full");
        if (btn) btn.setAttribute("aria-expanded", "true");
    } else {
        closeBurgerMenu();
    }
};

window.closeBurgerMenu = function() {
    const panel = document.getElementById("burger-menu-panel");
    const backdrop = document.getElementById("burger-menu-backdrop");
    const btn = document.getElementById("burger-menu-btn");
    if (!panel || !backdrop) return;
    panel.classList.add("translate-x-full");
    backdrop.classList.add("opacity-0");
    if (btn) btn.setAttribute("aria-expanded", "false");
    setTimeout(() => backdrop.classList.add("hidden"), 300);
};

document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        window.closeBurgerMenu();
    }
});
