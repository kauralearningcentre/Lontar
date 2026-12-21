/**
 * js/duel-manager.js
 * Modul Reusable Duel Mode 1v1 (Firebase Realtime Database)
 * Terpisah dari rooms/ milik Live Class agar tidak bentrok.
 */
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, set, get, update, onValue, remove } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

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

export function generateDuelCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export async function createDuelRoom(gameType, playerName) {
  const roomCode = generateDuelCode();
  const seed = Math.floor(Math.random() * 1000000);

  await set(ref(db, `duelRooms/${roomCode}`), {
    gameType,
    status: "waiting",
    seed,
    createdAt: Date.now(),
    players: {
      p1: {
        name: playerName.trim(),
        score: 0,
        ready: true,
        finished: false
      }
    }
  });

  return { roomCode, role: "p1", seed };
}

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

  await update(ref(db, `duelRooms/${code}`), {
    status: "playing",
    "players/p2": {
      name: playerName.trim(),
      score: 0,
      ready: true,
      finished: false
    }
  });

  return { roomCode: code, role: "p2", seed: data.seed, gameType: data.gameType };
}

export function listenDuelRoom(roomCode, callback) {
  const roomRef = ref(db, `duelRooms/${roomCode}`);
  return onValue(roomRef, (snapshot) => {
    callback(snapshot.exists() ? snapshot.val() : null);
  });
}

export function updateDuelScore(roomCode, role, newScore) {
  return update(ref(db, `duelRooms/${roomCode}/players/${role}`), {
    score: newScore
  });
}

export function markDuelFinished(roomCode, role, finalScore) {
  return update(ref(db, `duelRooms/${roomCode}/players/${role}`), {
    score: finalScore,
    finished: true
  });
}

export function deleteDuelRoom(roomCode) {
  return remove(ref(db, `duelRooms/${roomCode}`));
}
