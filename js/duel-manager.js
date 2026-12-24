/**
 * js/duel-manager.js
 * Modul Reusable Duel Mode 1v1 (Firebase Realtime Database)
 * Support: Speed Word, Adjective Match, Word Blaster, Word Jumble
 */
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getDatabase,
  ref,
  set,
  get,
  update,
  onValue,
  remove,
  onDisconnect
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBqZ1L6RGZVCgh197-qapgKxW9_OV-4WQw",
  authDomain: "kaura-learning-centre-online.firebaseapp.com",
  databaseURL: "https://kaura-learning-centre-online-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "kaura-learning-centre-online",
  storageBucket: "kaura-learning-centre-online.firebasestorage.app",
  messagingSenderId: "133310440214",
  appId: "1:133310440214:web:aefd7816fc1bf4ab0fa637"
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const db = getDatabase(app);

// Daftar game yang didukung (sesuaikan path URL dengan struktur folder kamu)
export const DUEL_GAMES = {
  "speed-word": { title: "Speed Word", url: "speed-word.html" },
  "adjective-match": { title: "Adjective Match", url: "adjective-match.html" },
  "word-blaster": { title: "Word Blaster", url: "word-blaster.html" },
  "word-jumble": { title: "Word Jumble", url: "word-jumble.html" }
};

export function generateDuelCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

/**
 * Host (p1) membuat room baru
 */
export async function createDuelRoom(gameType, playerName, initialLives = 3) {
  const roomCode = generateDuelCode();
  const seed = Math.floor(Math.random() * 1000000);
  const roomRef = ref(db, `duelRooms/${roomCode}`);

  await set(roomRef, {
    gameType,
    status: "waiting", // waiting | playing | finished | switching_game
    seed,
    initialLives,
    round: 1,
    winner: null,        // "p1" | "p2" | "draw"
    finishReason: null,  // "lives_out" | "completed" | "opponent_left"
    nextGameType: null,
    createdAt: Date.now(),
    players: {
      p1: {
        name: playerName.trim(),
        score: 0,
        lives: initialLives,
        connected: true,
        finished: false
      }
    }
  });

  // Tandai terputus jika tab ditutup
  onDisconnect(ref(db, `duelRooms/${roomCode}/players/p1/connected`)).set(false);

  return { roomCode, role: "p1", seed, initialLives };
}

/**
 * Lawan (p2) bergabung ke room
 */
export async function joinDuelRoom(roomCode, playerName) {
  const code = roomCode.trim().toUpperCase();
  const roomRef = ref(db, `duelRooms/${code}`);
  const snap = await get(roomRef);

  if (!snap.exists()) {
    throw new Error("Kode room duel tidak ditemukan.");
  }

  const data = snap.val();
  if (data.players && data.players.p2) {
    throw new Error("Room duel sudah penuh (maksimal 2 pemain).");
  }

  const initialLives = data.initialLives || 3;

  await update(roomRef, {
    status: "playing",
    winner: null,
    finishReason: null,
    "players/p2": {
      name: playerName.trim(),
      score: 0,
      lives: initialLives,
      connected: true,
      finished: false
    }
  });

  onDisconnect(ref(db, `duelRooms/${code}/players/p2/connected`)).set(false);

  return {
    roomCode: code,
    role: "p2",
    seed: data.seed,
    gameType: data.gameType,
    initialLives
  };
}

/**
 * Mendengarkan perubahan room secara realtime
 */
export function listenDuelRoom(roomCode, callback) {
  const roomRef = ref(db, `duelRooms/${roomCode}`);
  return onValue(roomRef, (snapshot) => {
    callback(snapshot.exists() ? snapshot.val() : null);
  });
}

/**
 * Update skor dan nyawa pemain
 * Jika nyawa <= 0, otomatis menghentikan game untuk kedua belah pihak & set pemenang!
 */
export async function updateDuelState(roomCode, role, newScore, newLives) {
  const roomRef = ref(db, `duelRooms/${roomCode}`);
  const opponentRole = role === "p1" ? "p2" : "p1";

  const updates = {};
  updates[`players/${role}/score`] = newScore;
  updates[`players/${role}/lives`] = Math.max(0, newLives);

  // Jika nyawa pemain ini habis duluan -> GAME BERHENTI & LAWAN MENANG
  if (newLives <= 0) {
    updates[`players/${role}/finished`] = true;
    updates["status"] = "finished";
    updates["winner"] = opponentRole;
    updates["finishReason"] = "lives_out";
  }

  return update(roomRef, updates);
}

/**
 * Dipanggil jika salah satu pemain menyelesaikan semua soal / waktu habis
 * (Opsional, sebagai cadangan jika tidak kalah karena nyawa habis)
 */
export async function markDuelFinished(roomCode, role, finalScore, currentLives) {
  const roomRef = ref(db, `duelRooms/${roomCode}`);
  const snap = await get(roomRef);
  if (!snap.exists()) return;

  const data = snap.val();
  // Jangan timpa jika game sudah selesai duluan karena nyawa lawan habis
  if (data.status === "finished") return;

  const opponentRole = role === "p1" ? "p2" : "p1";
  const opponent = data.players?.[opponentRole];

  const updates = {};
  updates[`players/${role}/score`] = finalScore;
  updates[`players/${role}/lives`] = currentLives;
  updates[`players/${role}/finished`] = true;

  // Jika lawan juga sudah selesai, tentukan pemenang berdasarkan skor
  if (opponent && opponent.finished) {
    updates["status"] = "finished";
    updates["finishReason"] = "completed";
    if (finalScore > opponent.score) {
      updates["winner"] = role;
    } else if (opponent.score > finalScore) {
      updates["winner"] = opponentRole;
    } else {
      updates["winner"] = "draw";
    }
  }

  return update(roomRef, updates);
}

/**
 * KHUSUS HOST (p1): Main Lagi di game yang sama (Rematch)
 */
export async function hostRematchDuel(roomCode, initialLives = 3) {
  const roomRef = ref(db, `duelRooms/${roomCode}`);
  const snap = await get(roomRef);
  if (!snap.exists()) return;

  const data = snap.val();
  const newSeed = Math.floor(Math.random() * 1000000);
  const newRound = (data.round || 1) + 1;

  return update(roomRef, {
    status: "playing",
    seed: newSeed,
    round: newRound,
    winner: null,
    finishReason: null,
    nextGameType: null,
    "players/p1/score": 0,
    "players/p1/lives": initialLives,
    "players/p1/finished": false,
    "players/p2/score": 0,
    "players/p2/lives": initialLives,
    "players/p2/finished": false
  });
}

/**
 * KHUSUS HOST (p1): Ganti ke permainan baru (misal ke speed-word, word-blaster, dll)
 */
export async function hostChangeDuelGame(roomCode, newGameType, initialLives = 3) {
  const roomRef = ref(db, `duelRooms/${roomCode}`);
  const newSeed = Math.floor(Math.random() * 1000000);

  return update(roomRef, {
    gameType: newGameType,
    status: "switching_game", // Memberi sinyal ke p2 untuk redirect
    nextGameType: newGameType,
    seed: newSeed,
    winner: null,
    finishReason: null,
    "players/p1/score": 0,
    "players/p1/lives": initialLives,
    "players/p1/finished": false,
    "players/p2/score": 0,
    "players/p2/lives": initialLives,
    "players/p2/finished": false
  });
}

/**
 * Hapus room saat keluar ke menu utama
 */
export function deleteDuelRoom(roomCode) {
  return remove(ref(db, `duelRooms/${roomCode}`));
}
