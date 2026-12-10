// Roleplay accordion and audio logic
(function () {
    let playbackTimer = null;

    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>"']/g, (character) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        })[character]);
    }

    window.stopRoleplayPlayback = function () {
        if (playbackTimer) {
            clearTimeout(playbackTimer);
            playbackTimer = null;
        }
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        document.querySelectorAll('.roleplay-line-playing').forEach((element) => {
            element.classList.remove('roleplay-line-playing');
        });
    };

    window.toggleRoleplayCard = function (index) {
        const body = document.getElementById(`roleplay-body-${index}`);
        const icon = document.getElementById(`roleplay-icon-${index}`);
        const card = document.getElementById(`roleplay-card-${index}`);
        if (!body || !icon || !card) return;

        const isOpening = body.classList.contains('hidden');
        body.classList.toggle('hidden', !isOpening);
        icon.classList.toggle('fa-chevron-down', !isOpening);
        icon.classList.toggle('fa-chevron-up', isOpening);
        card.classList.toggle('ring-1', isOpening);
        card.classList.toggle('ring-resort-emerald', isOpening);
        card.setAttribute('aria-expanded', String(isOpening));

        if (!isOpening) window.stopRoleplayPlayback();
    };

    window.speakRoleplayLine = function (challengeIndex, lineIndex) {
        if (typeof roleplayChallenges === 'undefined') return;
        const line = roleplayChallenges[challengeIndex]?.dialogue?.[lineIndex];
        if (!line) return;

        window.stopRoleplayPlayback();
        if (typeof speakText === 'function') {
            const gender = line.speakerGender || (line.role === 'Staff' ? 'female' : 'male');
            speakText(line.en, 0.92, gender);
        }

        const element = document.querySelector(`[data-roleplay-challenge="${challengeIndex}"][data-roleplay-line="${lineIndex}"]`);
        element?.classList.add('roleplay-line-playing');
        playbackTimer = setTimeout(() => {
            element?.classList.remove('roleplay-line-playing');
            playbackTimer = null;
        }, 2500);
    };

    window.playRoleplayDialog = function (challengeIndex) {
        if (typeof roleplayChallenges === 'undefined') return;
        const challenge = roleplayChallenges[challengeIndex];
        if (!challenge?.dialogue?.length) return;
        if (!('speechSynthesis' in window)) {
            if (typeof showToast === 'function') showToast('Browser tidak mendukung fitur suara.');
            return;
        }

        window.stopRoleplayPlayback();
        let position = 0;

        function playNext() {
            document.querySelectorAll('.roleplay-line-playing').forEach((element) => {
                element.classList.remove('roleplay-line-playing');
            });

            if (position >= challenge.dialogue.length) return;

            const line = challenge.dialogue[position];
            const lineIndex = position;
            const element = document.querySelector(`[data-roleplay-challenge="${challengeIndex}"][data-roleplay-line="${lineIndex}"]`);
            element?.classList.add('roleplay-line-playing');

            const utterance = new SpeechSynthesisUtterance(line.en);
            utterance.lang = 'en-US';
            utterance.rate = 0.92;
            utterance.pitch = (line.speakerGender || (line.role === 'Staff' ? 'female' : 'male')) === 'male' ? 0.9 : 1.08;

            const voices = window.speechSynthesis.getVoices();
            const englishVoice = voices.find((voice) => voice.lang?.startsWith('en'));
            if (englishVoice) utterance.voice = englishVoice;

            position += 1;
            utterance.onend = playNext;
            utterance.onerror = playNext;
            window.speechSynthesis.speak(utterance);
        }

        playNext();
    };

    window.initRoleplayPage = function () {
        const container = document.getElementById('roleplay-container');
        if (!container || typeof roleplayChallenges === 'undefined') return;

        container.innerHTML = roleplayChallenges.map((challenge, challengeIndex) => {
            const isOpen = challengeIndex === 0;
            const dialogueCount = challenge.dialogue?.length || 0;

            return `
                <article id="roleplay-card-${challengeIndex}" class="resort-card rounded-3xl overflow-hidden ${isOpen ? 'ring-1 ring-resort-emerald' : ''}" aria-expanded="${isOpen}">
                    <button type="button" onclick="toggleRoleplayCard(${challengeIndex})"
                        class="w-full text-left px-5 sm:px-6 py-5 flex items-start gap-3 hover:bg-resort-sand/60 transition"
                        aria-controls="roleplay-body-${challengeIndex}" aria-expanded="${isOpen}">
                        <div class="min-w-0 flex-1">
                            <div class="flex flex-wrap items-center gap-2 mb-1.5">
                                <span class="text-[11px] font-extrabold uppercase tracking-wide text-resort-gold">${escapeHtml(challenge.tag)}</span>
                                <span class="text-[10px] font-bold text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full">${dialogueCount} baris dialog</span>
                            </div>
                            <h3 class="font-serif font-bold text-lg text-resort-charcoal leading-snug">${challengeIndex + 1}. ${escapeHtml(challenge.title)}</h3>
                            <p class="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">${escapeHtml(challenge.desc)}</p>
                        </div>
                        <span class="w-9 h-9 shrink-0 rounded-full border border-stone-300 bg-white text-resort-emerald flex items-center justify-center shadow-sm">
                            <i id="roleplay-icon-${challengeIndex}" class="fa-solid ${isOpen ? 'fa-chevron-up' : 'fa-chevron-down'} text-xs"></i>
                        </span>
                    </button>

                    <div id="roleplay-body-${challengeIndex}" class="${isOpen ? '' : 'hidden'} border-t border-stone-100">
                        <div class="px-5 sm:px-6 py-3 flex items-center justify-between gap-2 bg-stone-50/70">
                            <span class="text-[11px] font-bold uppercase tracking-wider text-stone-500">Praktik Percakapan</span>
                            <div class="flex items-center gap-2">
                                <button type="button" onclick="stopRoleplayPlayback()" title="Hentikan suara"
                                    class="w-9 h-9 rounded-full bg-white border border-stone-300 text-stone-700 flex items-center justify-center">
                                    <i class="fa-solid fa-stop text-xs"></i>
                                </button>
                                <button type="button" onclick="playRoleplayDialog(${challengeIndex})"
                                    class="btn-pill inline-flex items-center gap-2 px-4 py-2 rounded-full bg-resort-emerald text-white text-xs font-bold shadow-sm">
                                    <i class="fa-solid fa-play"></i> Putar Semua
                                </button>
                            </div>
                        </div>

                        <div class="px-4 sm:px-5 py-4 space-y-3">
                            ${(challenge.dialogue || []).map((line, lineIndex) => `
                                <div data-roleplay-challenge="${challengeIndex}" data-roleplay-line="${lineIndex}"
                                    class="roleplay-line p-3.5 rounded-2xl transition-all duration-200 ${line.role === 'Staff' ? 'bg-emerald-50/80 border border-emerald-200' : 'bg-resort-sand border border-stone-200'}">
                                    <div class="flex items-center justify-between gap-2 mb-1.5">
                                        <span class="text-[10px] font-extrabold uppercase tracking-wide ${line.role === 'Staff' ? 'text-resort-emerald' : 'text-amber-800'}">${escapeHtml(line.role)}</span>
                                        <button type="button" onclick="stopRoleplayPlayback(); speakRoleplayLine(${challengeIndex}, ${lineIndex})"
                                            class="w-9 h-9 shrink-0 rounded-full bg-white border border-stone-200 text-resort-emerald hover:bg-resort-emerald hover:text-white transition flex items-center justify-center"
                                            title="Putar kalimat">
                                            <i class="fa-solid fa-volume-high text-xs"></i>
                                        </button>
                                    </div>
                                    <p class="font-bold text-xs sm:text-sm text-resort-charcoal leading-relaxed">${escapeHtml(line.en)}</p>
                                    <p class="text-[11px] sm:text-xs text-stone-600 mt-1 leading-relaxed">${escapeHtml(line.id)}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        if (!document.getElementById('roleplay-accordion-styles')) {
            const style = document.createElement('style');
            style.id = 'roleplay-accordion-styles';
            style.textContent = `
                .roleplay-line { scroll-margin-top: 100px; }
                .roleplay-line-playing {
                    outline: 2px solid #064E3B;
                    outline-offset: 2px;
                    background: #D1FAE5 !important;
                    transform: scale(1.01);
                }
            `;
            document.head.appendChild(style);
        }
    };
})();
