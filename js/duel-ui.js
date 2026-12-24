/**
 * js/duel-ui.js
 * Auto-inject HUD & Modal Duel Mode (HTML + CSS)
 */
import { DUEL_GAMES } from "./duel-manager.js";

let isInjected = false;

export function initDuelUI({ onRematch, onChangeGame, onExit }) {
  if (isInjected) return;
  isInjected = true;

  // 1. Inject CSS secara otomatis
  const style = document.createElement("style");
  style.textContent = `
    .duel-hud {
      position: fixed;
      top: 12px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      align-items: center;
      gap: 16px;
      background: rgba(15, 23, 42, 0.9);
      backdrop-filter: blur(8px);
      color: #fff;
      padding: 8px 20px;
      border-radius: 50px;
      box-shadow: 0 8px 20px rgba(0,0,0,0.25);
      z-index: 9990;
      font-family: system-ui, -apple-system, sans-serif;
      border: 1px solid rgba(255,255,255,0.15);
    }
    .duel-player-card {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      font-weight: 600;
    }
    .duel-score-badge {
      background: #3b82f6;
      padding: 2px 10px;
      border-radius: 12px;
      font-size: 13px;
    }
    .duel-player-card.opponent .duel-score-badge {
      background: #ef4444;
    }
    .duel-vs {
      font-weight: 900;
      color: #facc15;
      font-size: 13px;
      letter-spacing: 1px;
    }
    .duel-modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.8);
      backdrop-filter: blur(6px);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .duel-modal-card {
      background: #ffffff;
      color: #0f172a;
      width: 90%;
      max-width: 400px;
      padding: 28px 24px;
      border-radius: 20px;
      text-align: center;
      box-shadow: 0 20px 40px rgba(0,0,0,0.3);
      animation: duelPopIn 0.25s ease-out;
    }
    @keyframes duelPopIn {
      from { transform: scale(0.85); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
    .duel-modal-card h2 {
      margin: 0 0 8px;
      font-size: 26px;
    }
    .duel-reason {
      color: #475569;
      margin: 0 0 20px;
      font-size: 15px;
    }
    .duel-final-scores {
      display: flex;
      justify-content: space-around;
      background: #f1f5f9;
      padding: 12px;
      border-radius: 12px;
      margin-bottom: 20px;
      font-size: 15px;
    }
    .duel-final-scores strong {
      display: block;
      font-size: 22px;
      color: #0f172a;
      margin-top: 2px;
    }
    .duel-host-controls {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-bottom: 12px;
    }
    .duel-change-game-box {
      display: flex;
      gap: 8px;
    }
    .duel-change-game-box select {
      flex: 1;
      padding: 10px;
      border-radius: 10px;
      border: 1px solid #cbd5e1;
      font-size: 14px;
    }
    .duel-btn {
      padding: 10px 16px;
      border: none;
      border-radius: 10px;
      font-weight: 700;
      font-size: 14px;
      cursor: pointer;
      transition: transform 0.1s, opacity 0.2s;
    }
    .duel-btn:active { transform: scale(0.97); }
    .duel-btn-primary { background: #2563eb; color: #fff; }
    .duel-btn-secondary { background: #10b981; color: #fff; }
    .duel-btn-exit { background: #f1f5f9; color: #475569; width: 100%; margin-top: 4px; }
    .duel-guest-msg {
      background: #fef9c3;
      color: #854d0e;
      padding: 12px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 12px;
    }
  `;
  document.head.appendChild(style);

  // Buat opsi dropdown game secara dinamis dari DUEL_GAMES
  const gameOptions = Object.entries(DUEL_GAMES)
    .map(([key, info]) => `<option value="${key}">${info.title}</option>`)
    .join("");

  // 2. Inject HTML HUD & Modal
  const html = `
    <div id="duel-hud" class="duel-hud" style="display: none;">
      <div class="duel-player-card">
        <span id="duel-me-name">Kamu</span>
        <span id="duel-me-score" class="duel-score-badge">0</span>
        <span id="duel-me-lives">❤️❤️❤️</span>
      </div>
      <div class="duel-vs">VS</div>
      <div class="duel-player-card opponent">
        <span id="duel-opp-name">Lawan</span>
        <span id="duel-opp-score" class="duel-score-badge">0</span>
        <span id="duel-opp-lives">❤️❤️❤️</span>
      </div>
    </div>

    <div id="duel-result-modal" class="duel-modal-overlay">
      <div class="duel-modal-card">
        <h2 id="duel-result-title">🏆 KAMU MENANG!</h2>
        <p id="duel-result-reason" class="duel-reason"></p>

        <div class="duel-final-scores">
          <div>Kamu <strong id="duel-final-my-score">0</strong></div>
          <div>Lawan <strong id="duel-final-opp-score">0</strong></div>
        </div>

        <div id="duel-host-controls" class="duel-host-controls" style="display: none;">
          <button id="btn-duel-rematch" class="duel-btn duel-btn-primary">🔄 Main Lagi</button>
          <div class="duel-change-game-box">
            <select id="duel-next-game-select">${gameOptions}</select>
            <button id="btn-duel-change-game" class="duel-btn duel-btn-secondary">🎮 Ganti Game</button>
          </div>
        </div>

        <div id="duel-guest-waiting" class="duel-guest-msg" style="display: none;">
          ⏳ Menunggu Host memilih Main Lagi atau permainan baru...
        </div>

        <button id="btn-duel-exit" class="duel-btn duel-btn-exit">Keluar ke Menu</button>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", html);

  // 3. Hubungkan event tombol
  document.getElementById("btn-duel-rematch").addEventListener("click", () => {
    if (onRematch) onRematch();
  });

  document.getElementById("btn-duel-change-game").addEventListener("click", () => {
    const selectedGame = document.getElementById("duel-next-game-select").value;
    if (onChangeGame) onChangeGame(selectedGame);
  });

  document.getElementById("btn-duel-exit").addEventListener("click", () => {
    if (onExit) onExit();
  });
}

/**
 * Menampilkan / menyembunyikan HUD dan update skor + nyawa realtime
 */
export function updateDuelHUD(me, opp) {
  const hud = document.getElementById("duel-hud");
  if (!hud) return;
  hud.style.display = "flex";

  const renderHearts = (lives) => (lives > 0 ? "❤️".repeat(lives) : "💀");

  if (me) {
    document.getElementById("duel-me-name").textContent = me.name || "Kamu";
    document.getElementById("duel-me-score").textContent = me.score ?? 0;
    document.getElementById("duel-me-lives").textContent = renderHearts(me.lives ?? 0);
  }
  if (opp) {
    document.getElementById("duel-opp-name").textContent = opp.name || "Lawan";
    document.getElementById("duel-opp-score").textContent = opp.score ?? 0;
    document.getElementById("duel-opp-lives").textContent = renderHearts(opp.lives ?? 0);
  }
}

/**
 * Menampilkan modal pemenang di kedua belah pihak
 */
export function showDuelResultModal(room, myRole) {
  const modal = document.getElementById("duel-result-modal");
  if (!modal) return;

  const oppRole = myRole === "p1" ? "p2" : "p1";
  const me = room.players?.[myRole] || { score: 0 };
  const opp = room.players?.[oppRole] || { score: 0 };

  const isWinner = room.winner === myRole;
  const isDraw = room.winner === "draw";

  const titleEl = document.getElementById("duel-result-title");
  const reasonEl = document.getElementById("duel-result-reason");

  if (isDraw) {
    titleEl.textContent = "🤝 SERI!";
    reasonEl.textContent = "Skor kalian berdua sama kuat!";
  } else if (isWinner) {
    titleEl.textContent = "🏆 KAMU MENANG!";
    reasonEl.textContent = room.finishReason === "lives_out"
      ? "Nyawa lawan habis duluan!"
      : "Skor akhirmu lebih tinggi dari lawan!";
  } else {
    titleEl.textContent = "💀 KAMU KALAH!";
    reasonEl.textContent = room.finishReason === "lives_out"
      ? "Nyawamu habis duluan!"
      : "Skor akhir lawan lebih tinggi.";
  }

  document.getElementById("duel-final-my-score").textContent = me.score ?? 0;
  document.getElementById("duel-final-opp-score").textContent = opp.score ?? 0;

  // Set default dropdown ke game saat ini
  const selectEl = document.getElementById("duel-next-game-select");
  if (selectEl && room.gameType) selectEl.value = room.gameType;

  // Tampilkan kontrol sesuai role (Host p1 vs Tamu p2)
  document.getElementById("duel-host-controls").style.display = myRole === "p1" ? "flex" : "none";
  document.getElementById("duel-guest-waiting").style.display = myRole === "p2" ? "block" : "none";

  modal.style.display = "flex";
}

export function hideDuelResultModal() {
  const modal = document.getElementById("duel-result-modal");
  if (modal) modal.style.display = "none";
}
