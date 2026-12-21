/**
 * js/duel-lobby.js
 * Logika halaman lobi untuk membuat & bergabung ke Duel Room 1v1.
 */
import { createDuelRoom, joinDuelRoom, listenDuelRoom, deleteDuelRoom } from "./duel-manager.js";

const GAME_LABELS = {
  "speed-word": "Speed Word",
  "adjective-match": "Adjective Match",
  "word-blaster": "Word Blaster",
  "word-jumble": "Word Jumble",
  "sentence-quest": "Sentence Quest",
  "story-translate": "Story Translate"
};

let activeRoomCode = "";
let unsubscribeRoom = null;

function showToast(message, type = "info") {
  const container = document.getElementById("duelToastContainer");
  if (!container) return;
  const color = type === "error"
    ? "bg-rose-600 text-white"
    : type === "success"
      ? "bg-emerald-600 text-white"
      : "bg-slate-800 text-white";

  const el = document.createElement("div");
  el.className = `${color} px-4 py-3 rounded-2xl shadow-xl text-xs sm:text-sm font-semibold pointer-events-auto transition-all`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    setTimeout(() => el.remove(), 250);
  }, 3200);
}

function redirectToGame(gameType, roomCode, role, seed) {
  window.location.href = `${gameType}.html?mode=duel&room=${encodeURIComponent(roomCode)}&role=${role}&seed=${seed}`;
}

document.getElementById("btnCreateDuel").addEventListener("click", async () => {
  const nameInput = document.getElementById("hostPlayerName");
  const gameSelect = document.getElementById("selectGameType");
  const playerName = nameInput.value.trim();
  const gameType = gameSelect.value;

  if (!playerName) {
    showToast("Masukkan nama kamu terlebih dahulu.", "error");
    nameInput.focus();
    return;
  }

  const btn = document.getElementById("btnCreateDuel");
  btn.disabled = true;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Membuat Room...`;

  try {
    const { roomCode, role, seed } = await createDuelRoom(gameType, playerName);
    activeRoomCode = roomCode;

    document.getElementById("lobbyMainView").classList.add("hidden");
    document.getElementById("waitingOpponentView").classList.remove("hidden");
    document.getElementById("waitingOpponentView").classList.add("flex");
    document.getElementById("displayDuelCode").textContent = roomCode;
    document.getElementById("waitingGameLabel").textContent = GAME_LABELS[gameType] || gameType;

    unsubscribeRoom = listenDuelRoom(roomCode, (data) => {
      if (!data) return;
      if (data.status === "playing" && data.players?.p2) {
        showToast(`${data.players.p2.name} bergabung! Memulai duel...`, "success");
        setTimeout(() => {
          redirectToGame(gameType, roomCode, role, seed);
        }, 700);
      }
    });
  } catch (err) {
    console.error(err);
    showToast("Gagal membuat room. Cek koneksi internet kamu.", "error");
    btn.disabled = false;
    btn.innerHTML = `<i class="fa-solid fa-plus"></i> Buat Room Baru`;
  }
});

document.getElementById("btnJoinDuel").addEventListener("click", async () => {
  const nameInput = document.getElementById("joinPlayerName");
  const codeInput = document.getElementById("joinRoomCode");
  const playerName = nameInput.value.trim();
  const roomCode = codeInput.value.trim().toUpperCase();

  if (!playerName) {
    showToast("Masukkan nama kamu terlebih dahulu.", "error");
    nameInput.focus();
    return;
  }
  if (roomCode.length !== 6) {
    showToast("Kode room harus 6 karakter.", "error");
    codeInput.focus();
    return;
  }

  const btn = document.getElementById("btnJoinDuel");
  btn.disabled = true;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Menghubungkan...`;

  try {
    const { roomCode: joinedCode, role, seed, gameType } = await joinDuelRoom(roomCode, playerName);
    showToast("Berhasil masuk! Memulai duel...", "success");
    setTimeout(() => {
      redirectToGame(gameType, joinedCode, role, seed);
    }, 500);
  } catch (err) {
    console.error(err);
    showToast(err.message || "Gagal bergabung ke room.", "error");
    btn.disabled = false;
    btn.innerHTML = `<i class="fa-solid fa-bolt"></i> Masuk & Duel`;
  }
});

document.getElementById("btnCopyDuelCode").addEventListener("click", () => {
  if (!activeRoomCode) return;
  navigator.clipboard.writeText(activeRoomCode);
  showToast(`Kode "${activeRoomCode}" disalin!`, "success");
});

document.getElementById("btnCancelDuel").addEventListener("click", async () => {
  if (typeof unsubscribeRoom === "function") unsubscribeRoom();
  if (activeRoomCode) {
    await deleteDuelRoom(activeRoomCode);
  }
  location.reload();
});
