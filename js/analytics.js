/**
 * js/analytics.js
 * Pelacakan durasi sesi, modul lintas kategori, & event selesai (1 Pintu untuk semua halaman)
 */
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously, signInWithCustomToken } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

function formatDurationIndo(totalSec) {
    const sec = Math.max(0, Math.floor(totalSec));
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const remSec = sec % 60;
    if (hrs > 0) return `${hrs}j ${mins}m`;
    return `${mins}m ${remSec}d`;
}

function getDeviceType() {
    return /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "Mobile HP" : "Desktop / Laptop";
}

function getAuthToken() {
    try {
        const session = window.KAURA_AUTH && typeof window.KAURA_AUTH.getSession === "function"
            ? window.KAURA_AUTH.getSession()
            : null;
        return session && session.token ? session.token : "";
    } catch (_) {
        return "";
    }
}

const GOOGLE_SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbwFixhNpoRuojtIE9lYqUdH7GruLhnI3B663_TvPFNYsrKsDrzRQ0RqMRV1TkBW8c7MAQ/exec";
const appId = typeof __app_id !== "undefined" ? __app_id : "kaura-learning-centre";
const sessionId = "sess_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
const sessionStartTime = Date.now();
const sessionStartDate = new Date(sessionStartTime);
const jamMasukStr = sessionStartDate.toTimeString().slice(0, 8);
const tanggalStr = [
    sessionStartDate.getFullYear(),
    String(sessionStartDate.getMonth() + 1).padStart(2, "0"),
    String(sessionStartDate.getDate()).padStart(2, "0")
].join("-");

let auth = null;
let db = null;
let currentUser = null;
let activeSecondsSpent = 0;
let lastActiveTabName = document.title || window.location.pathname.split("/").pop() || "Kaura Learning Centre";
let currentTrackedModule = "";
let currentTrackedId = "";
let currentTrackedCategory = ""; // "general" | "hosp" | "dept-fo" | "dept-hk" | "roleplay" | "game" | dll.
let moduleSecondsMap = {};
let isSendingSheet = false;
let lastSheetSendAt = 0;

function getLocalVisitorId() {
    try {
        let vid = localStorage.getItem("kaura_visitor_id");
        if (!vid) {
            vid = "vis_" + Math.random().toString(36).slice(2, 10);
            localStorage.setItem("kaura_visitor_id", vid);
        }
        return vid;
    } catch (_) {
        return "vis_guest";
    }
}

function buildSessionPayload() {
    const now = new Date();
    const rincianList = Object.entries(moduleSecondsMap).map(
        ([modName, sec]) => `${modName} (${formatDurationIndo(sec)})`
    );

    const payload = {
        action: "track_session",
        sessionId,
        visitorId: currentUser ? currentUser.uid : getLocalVisitorId(),
        tanggal: tanggalStr,
        jamMasuk: jamMasukStr,
        terakhirAktif: now.toTimeString().slice(0, 8),
        durasiDetik: activeSecondsSpent,
        durasiTeks: formatDurationIndo(activeSecondsSpent),
        halamanTerakhir: lastActiveTabName,
        perangkat: getDeviceType(),
        modulDibaca: currentTrackedModule,
        modulId: currentTrackedId,
        kategori: currentTrackedCategory,
        rincianWaktuModul: rincianList.join(", ")
    };

    const token = getAuthToken();
    if (token) {
        payload.token = token;
    }

    return payload;
}

function sendPayloadToGoogleSheet(payload, useBeacon = false) {
    if (!GOOGLE_SHEET_WEBHOOK_URL) return;
    const payloadStr = JSON.stringify(payload);

    if (useBeacon && typeof navigator.sendBeacon === "function") {
        try {
            const blob = new Blob([payloadStr], { type: "text/plain;charset=utf-8" });
            navigator.sendBeacon(GOOGLE_SHEET_WEBHOOK_URL, blob);
            return;
        } catch (_) {}
    }

    try {
        fetch(GOOGLE_SHEET_WEBHOOK_URL, {
            method: "POST",
            mode: "no-cors",
            keepalive: true,
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: payloadStr
        }).catch(() => {});
    } catch (_) {}
}

function sendSessionToGoogleSheet(useBeacon = false) {
    if (!GOOGLE_SHEET_WEBHOOK_URL) return;
    // Reset lock jika request sebelumnya menggantung > 8 detik
    if (isSendingSheet && Date.now() - lastSheetSendAt < 8000 && !useBeacon) return;

    isSendingSheet = true;
    lastSheetSendAt = Date.now();

    const payloadStr = JSON.stringify(buildSessionPayload());

    if (useBeacon && typeof navigator.sendBeacon === "function") {
        try {
            const blob = new Blob([payloadStr], { type: "text/plain;charset=utf-8" });
            navigator.sendBeacon(GOOGLE_SHEET_WEBHOOK_URL, blob);
            isSendingSheet = false;
            return;
        } catch (_) {}
    }

    try {
        fetch(GOOGLE_SHEET_WEBHOOK_URL, {
            method: "POST",
            mode: "no-cors",
            keepalive: true,
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: payloadStr
        }).catch(() => {}).finally(() => {
            isSendingSheet = false;
        });
    } catch (_) {
        isSendingSheet = false;
    }
}

/**
 * Perbarui tab / halaman aktif yang sedang dilacak.
 * meta opsional: { id: "h0", category: "hosp" }
 */
window.updateTrackedTab = function (label, moduleLabel = null, meta = {}) {
    lastActiveTabName = label;
    if (moduleLabel !== null) {
        currentTrackedModule = moduleLabel;
        if (meta && meta.id !== undefined) currentTrackedId = String(meta.id);
        if (meta && meta.category !== undefined) currentTrackedCategory = String(meta.category);
        if (moduleLabel && !moduleSecondsMap[moduleLabel]) {
            moduleSecondsMap[moduleLabel] = 0;
        }
    }
    syncSessionToCloud();
};

/**
 * Perbarui modul/aktivitas yang sedang dibaca atau dimainkan.
 * meta opsional: { id: "fo-01", category: "dept-fo" }
 */
window.updateTrackedModule = function (moduleLabel, meta = {}) {
    currentTrackedModule = moduleLabel || "";
    if (meta && meta.id !== undefined) currentTrackedId = String(meta.id);
    if (meta && meta.category !== undefined) currentTrackedCategory = String(meta.category);
    if (currentTrackedModule && !moduleSecondsMap[currentTrackedModule]) {
        moduleSecondsMap[currentTrackedModule] = 0;
    }
    syncSessionToCloud();
};

/**
 * Hook 1 pintu untuk mengirim event SELESAI / SKOR dari file JS mana pun:
 * - data-modules.js / app.js (general & hospitality)
 * - data-dept-*.js (department modules)
 * - roleplay.js
 * - mini-games (sentence-quest, word-jumble, speed-word, story-translate, word-blaster, adjective-match)
 */
window.trackKauraEvent = function ({
    action = "activity_complete", // "module_complete" | "game_score" | "roleplay_complete"
    category = "general",         // "general" | "hosp" | "dept-fo" | "dept-hk" | "roleplay" | "game"
    itemId = "",                  // ID unik: "h0", "1", "fo-01", "sentence-quest", "rp-hosp-1"
    itemTitle = "",               // Judul modul / game / roleplay
    score = null,                 // Skor kuis atau game (opsional)
    completed = true              // true jika tuntas
} = {}) {
    const now = new Date();
    const payload = {
        action,
        sessionId,
        visitorId: currentUser ? currentUser.uid : getLocalVisitorId(),
        tanggal: tanggalStr,
        waktu: now.toTimeString().slice(0, 8),
        category: String(category || currentTrackedCategory || "general"),
        itemId: String(itemId || currentTrackedId || ""),
        itemTitle: String(itemTitle || currentTrackedModule || lastActiveTabName),
        score: score === null || score === undefined ? null : Number(score),
        completed: Boolean(completed),
        durasiDetik: activeSecondsSpent,
        perangkat: getDeviceType()
    };

    const token = getAuthToken();
    if (token) {
        payload.token = token;
    }

    sendPayloadToGoogleSheet(payload, false);

    // Simpan juga ke Firestore jika tersedia
    if (db && currentUser) {
        try {
            const eventId = `${sessionId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
            const eventRef = doc(db, "artifacts", appId, "public", "data", "activity_events", eventId);
            setDoc(eventRef, {
                ...payload,
                createdAt: Date.now()
            }).catch(() => {});
        } catch (_) {}
    }

    // Jika cache leaderboard ada, bersihkan agar data terbaru langsung tampil
    if (typeof window.invalidateLeaderboardCache === "function") {
        window.invalidateLeaderboardCache();
    }
};

async function syncSessionToCloud(useBeacon = false) {
    sendSessionToGoogleSheet(useBeacon);
    if (!db || !currentUser) return;
    try {
        const sessionRef = doc(db, "artifacts", appId, "public", "data", "page_sessions", sessionId);
        await setDoc(sessionRef, {
            sessionId,
            visitorId: currentUser.uid,
            startedAt: sessionStartTime,
            lastActiveAt: Date.now(),
            durationSec: activeSecondsSpent,
            lastPage: lastActiveTabName,
            currentModule: currentTrackedModule,
            currentModuleId: currentTrackedId,
            currentCategory: currentTrackedCategory,
            moduleDurations: moduleSecondsMap,
            device: getDeviceType()
        }, { merge: true });
    } catch (_) {}
}

async function initAnalytics() {
    try {
        if (typeof __firebase_config !== "undefined" && __firebase_config) {
            const firebaseConfig = JSON.parse(__firebase_config);
            const app = initializeApp(firebaseConfig);
            auth = getAuth(app);
            db = getFirestore(app);
            if (typeof __initial_auth_token !== "undefined" && __initial_auth_token) {
                await signInWithCustomToken(auth, __initial_auth_token);
            } else {
                await signInAnonymously(auth);
            }
            currentUser = auth.currentUser;
        }
    } catch (_) {}

    await syncSessionToCloud();

    setInterval(() => {
        if (!document.hidden) {
            activeSecondsSpent += 1;
            if (currentTrackedModule) {
                moduleSecondsMap[currentTrackedModule] = (moduleSecondsMap[currentTrackedModule] || 0) + 1;
            }
        }
    }, 1000);

    setInterval(() => {
        if (!document.hidden) syncSessionToCloud();
    }, 10000);

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) syncSessionToCloud(true);
    });
    window.addEventListener("pagehide", () => {
        syncSessionToCloud(true);
    });
    window.addEventListener("beforeunload", () => {
        syncSessionToCloud(true);
    });
}

initAnalytics();
