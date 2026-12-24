/**
 * js/duel-ui.js
 * Auto-inject HUD, Modal Pemenang, Kontrol Host (Locked untuk p1),
 * Tombol Kembali ke Lobby, Countdown, dan Auto-Record ke Google Sheet
 */
import { DUEL_GAMES } from "./duel-manager.js";

let isInjected = false;
let lastRecordedKey = "";
let currentRole = "p2"; // Default aman: anggap bukan host

export function initDuelUI({ myRole, onRematch, onChangeGame, onExit }) {
  const urlParams = new URLSearchParams(window.location.search);
  currentRole = myRole || urlParams.get("role") || "p2";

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
    .duel-action-row {
      display: flex;
      gap: 8px;
      margin-top: 6px;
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
    .duel-btn-lobby { background: #4f46e5; color: #fff; flex: 1; }
    .duel-btn-exit { background: #f1f5f9; color: #475569; flex: 1; }
    .duel-guest-msg {
      background: #fef9c3;
      color: #854d0e;
      padding: 12px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 12px;
    }
    .duel-countdown-overlay {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.85);
      backdrop-filter: blur(8px);
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      font-family: system-ui, -apple-system, sans-serif;
      color: #fff;
    }
    .duel-countdown-num {
      font-size: 110px;
      font-weight: 900;
      line-height: 1;
      color: #facc15;
      text-shadow: 0 10px 30px rgba(250, 204, 21, 0.45);
      animation: duelCountPop 0.8s ease-out;
    }
    .duel-countdown-label {
      margin-top: 12px;
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: #e2e8f0;
    }
    @keyframes duelCountPop {
      0% { transform: scale(1.6); opacity: 0; }
      30% { transform: scale(1); opacity: 1; }
      85% { transform: scale(0.95); opacity: 1; }
      100% { transform: scale(0.8); opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  const isHost = currentRole === "p1";

  const gameOptions = Object.entries(DUEL_GAMES)
    .map(([key, info]) => `<option value="${key}">${info.title}</option>`)
    .join("");

  const hostControlsHTML = isHost
    ? `
      <div id="duel-host-controls" class="duel-host-controls">
        <button id="btn-duel-rematch" class="duel-btn duel-btn-primary">🔄 Main Lagi</button>
        <div class="duel-change-game-box">
          <select id="duel-next-game-select">${gameOptions}</select>
          <button id="btn-duel-change-game" class="duel-btn duel-btn-secondary">🎮 Ganti Game</button>
        </div>
      </div>
    `
    : `
      <div id="duel-guest-waiting" class="duel-guest-msg">
        ⏳ Menunggu Host memilih Main Lagi atau permainan baru...
      </div>
    `;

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

        ${hostControlsHTML}

        <div class="duel-action-row">
          <button id="btn-duel-lobby" class="duel-btn duel-btn-lobby">🏠 Kembali ke Lobby</button>
          <button id="btn-duel-exit" class="duel-btn duel-btn-exit">Keluar</button>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", html);

  // Event listener dengan proteksi role
  if (isHost) {
    document.getElementById("btn-duel-rematch")?.addEventListener("click", () => {
      if (currentRole !== "p1") return;
      if (onRematch) onRematch();
    });

    document.getElementById("btn-duel-change-game")?.addEventListener("click", () => {
      if (currentRole !== "p1") return;
      const selectedGame = document.getElementById("duel-next-game-select")?.value;
      if (onChangeGame && selectedGame) onChangeGame(selectedGame);
    });
  }

  document.getElementById("btn-duel-lobby")?.addEventListener("click", () => {
    if (onExit) {
      onExit("duel-lobby.html");
    } else {
      window.location.href = "duel-lobby.html";
    }
  });

  document.getElementById("btn-duel-exit")?.addEventListener("click", () => {
    if (onExit) {
      onExit("index.html");
    } else {
      window.location.href = "index.html";
    }
  });
}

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

async function recordDuelMatchToSheet(room, myRole) {
  if (myRole !== "p1") return;

  const urlParams = new URLSearchParams(window.location.search);
  const roomCode = urlParams.get("room") || urlParams.get("duelRoom") || "";
  const round = room.round || 1;
  const matchKey = `${roomCode}_${room.gameType}_r${round}`;

  if (lastRecordedKey === matchKey) return;
  lastRecordedKey = matchKey;

  const apiUrl = window.KAURA_AUTH_CONFIG?.apiUrl;
  if (!apiUrl) return;

  const p1 = room.players?.p1 || {};
  const p2 = room.players?.p2 || {};
  const winnerName =
    room.winner === "draw"
      ? "DRAW"
      : room.winner === "p1"
      ? p1.name || "P1"
      : p2.name || "P2";

  const payload = {
    action: "record_duel_match",
    room_code: roomCode,
    round: round,
    game_type: room.gameType || "unknown",
    p1_name: p1.name || "Player 1",
    p1_score: Number(p1.score) || 0,
    p2_name: p2.name || "Player 2",
    p2_score: Number(p2.score) || 0,
    winner: winnerName
  };

  try {
    await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    console.warn("Gagal menyimpan hasil duel ke Sheet:", err);
  }
}

export function showDuelResultModal(room, myRole) {
  const modal = document.getElementById("duel-result-modal");
  if (!modal) return;

  const role = myRole || currentRole;
  const oppRole = role === "p1" ? "p2" : "p1";
  const me = room.players?.[role] || { score: 0 };
  const opp = room.players?.[oppRole] || { score: 0 };

  const isWinner = room.winner === role;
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

  const selectEl = document.getElementById("duel-next-game-select");
  if (selectEl && room.gameType) selectEl.value = room.gameType;

  modal.style.display = "flex";
  recordDuelMatchToSheet(room, role);
}

export function hideDuelResultModal() {
  const modal = document.getElementById("duel-result-modal");
  if (modal) modal.style.display = "none";
}

export function showDuelCountdown(seconds = 3, label = "Bersiap...") {
  return new Promise((resolve) => {
    let overlay = document.getElementById("duel-countdown-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "duel-countdown-overlay";
      overlay.className = "duel-countdown-overlay";
      overlay.innerHTML = `
        <div id="duel-countdown-num" class="duel-countdown-num">3</div>
        <div id="duel-countdown-label" class="duel-countdown-label"></div>
      `;
      document.body.appendChild(overlay);
    }

    const numEl = document.getElementById("duel-countdown-num");
    const labelEl = document.getElementById("duel-countdown-label");
    labelEl.textContent = label;
    overlay.style.display = "flex";

    let current = seconds;

    const triggerStep = () => {
      numEl.style.animation = "none";
      void numEl.offsetWidth;
      numEl.style.animation = "duelCountPop 0.85s ease-out";

      if (current > 0) {
        numEl.textContent = String(current);
        numEl.style.color = current === 1 ? "#fb7185" : "#facc15";
        current--;
        setTimeout(triggerStep, 900);
      } else {
        numEl.textContent = "GO!";
        numEl.style.color = "#4ade80";
        setTimeout(() => {
          overlay.style.display = "none";
          resolve();
        }, 650);
      }
    };

    triggerStep();
  });
}
