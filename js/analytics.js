/**
 * js/analytics.js
 * Pelacakan durasi sesi & Google Sheets Webhook (1 Pintu untuk semua halaman)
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

const GOOGLE_SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbwFixhNpoRuojtIE9lYqUdH7GruLhnI3B663_TvPFNYsrKsDrzRQ0RqMRV1TkBW8c7MAQ/exec";
const appId = typeof __app_id !== 'undefined' ? __app_id : 'kaura-learning-centre';
const sessionId = 'sess_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
const sessionStartTime = Date.now();
const sessionStartDate = new Date(sessionStartTime);
const jamMasukStr = sessionStartDate.toTimeString().slice(0, 8);
const tanggalStr = [
    sessionStartDate.getFullYear(),
    String(sessionStartDate.getMonth() + 1).padStart(2, '0'),
    String(sessionStartDate.getDate()).padStart(2, '0')
].join('-');

let auth = null;
let db = null;
let currentUser = null;
let activeSecondsSpent = 0;
let lastActiveTabName = document.title || window.location.pathname.split("/").pop() || 'Kaura Learning Centre';
let currentTrackedModule = '';
let moduleSecondsMap = {};
let isSendingSheet = false;
let lastSheetSendAt = 0;

function getLocalVisitorId() {
    try {
        let vid = localStorage.getItem('kaura_visitor_id');
        if (!vid) {
            vid = 'vis_' + Math.random().toString(36).slice(2, 10);
            localStorage.setItem('kaura_visitor_id', vid);
        }
        return vid;
    } catch (e) {
        return 'vis_guest';
    }
}

function buildSessionPayload() {
    const now = new Date();
    const rincianList = Object.entries(moduleSecondsMap).map(
        ([modName, sec]) => `${modName} (${formatDurationIndo(sec)})`
    );

    const payload = {
        sessionId: sessionId,
        visitorId: currentUser ? currentUser.uid : getLocalVisitorId(),
        tanggal: tanggalStr,
        jamMasuk: jamMasukStr,
        terakhirAktif: now.toTimeString().slice(0, 8),
        durasiDetik: activeSecondsSpent,
        durasiTeks: formatDurationIndo(activeSecondsSpent),
        halamanTerakhir: lastActiveTabName,
        perangkat: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'Mobile HP' : 'Desktop / Laptop',
        modulDibaca: currentTrackedModule,
        rincianWaktuModul: rincianList.join(', ')
    };

    const session = window.KAURA_AUTH && window.KAURA_AUTH.getSession();
    if (session && session.token) {
        payload.token = session.token;
    }

    return payload;
}

function sendSessionToGoogleSheet(useBeacon = false) {
    if (!GOOGLE_SHEET_WEBHOOK_URL) return;
    // Reset stale lock if a previous fetch hung > 8 seconds
    if (isSendingSheet && Date.now() - lastSheetSendAt < 8000 && !useBeacon) return;

    const payloadStr = JSON.stringify(buildSessionPayload());

    if (useBeacon && typeof navigator.sendBeacon === 'function') {
        try {
            const blob = new Blob([payloadStr], { type: 'text/plain;charset=utf-8' });
            navigator.sendBeacon(GOOGLE_SHEET_WEBHOOK_URL, blob);
            return;
        } catch (e) {}
    }

    isSendingSheet = true;
    lastSheetSendAt = Date.now();

    try {
        fetch(GOOGLE_SHEET_WEBHOOK_URL, {
            method: 'POST',
            mode: 'no-cors',
            keepalive: true,
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: payloadStr
        }).catch(() => {}).finally(() => { isSendingSheet = false; });
    } catch (err) {
        isSendingSheet = false;
    }
}

window.updateTrackedTab = function(label, moduleLabel = null) {
    lastActiveTabName = label;
    if (moduleLabel !== null) {
        currentTrackedModule = moduleLabel;
        if (moduleLabel && !moduleSecondsMap[moduleLabel]) {
            moduleSecondsMap[moduleLabel] = 0;
        }
    }
    syncSessionToCloud();
};

window.updateTrackedModule = function(moduleLabel) {
    currentTrackedModule = moduleLabel || '';
    if (currentTrackedModule && !moduleSecondsMap[currentTrackedModule]) {
        moduleSecondsMap[currentTrackedModule] = 0;
    }
    syncSessionToCloud();
};

async function syncSessionToCloud(useBeacon = false) {
    sendSessionToGoogleSheet(useBeacon);
    if (!db || !currentUser) return;
    try {
        const sessionRef = doc(db, 'artifacts', appId, 'public', 'data', 'page_sessions', sessionId);
        await setDoc(sessionRef, {
            sessionId: sessionId,
            visitorId: currentUser.uid,
            startedAt: sessionStartTime,
            lastActiveAt: Date.now(),
            durationSec: activeSecondsSpent,
            lastPage: lastActiveTabName,
            currentModule: currentTrackedModule,
            moduleDurations: moduleSecondsMap,
            device: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'Mobile HP' : 'Desktop / Laptop'
        }, { merge: true });
    } catch (err) {}
}

async function initAnalytics() {
    try {
        if (typeof __firebase_config !== 'undefined' && __firebase_config) {
            const firebaseConfig = JSON.parse(__firebase_config);
            const app = initializeApp(firebaseConfig);
            auth = getAuth(app);
            db = getFirestore(app);
            if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
                await signInWithCustomToken(auth, __initial_auth_token);
            } else {
                await signInAnonymously(auth);
            }
            currentUser = auth.currentUser;
        }
    } catch (e) {}

    await syncSessionToCloud();

    setInterval(() => {
        if (!document.hidden) {
            activeSecondsSpent += 1;
            if (currentTrackedModule) {
                moduleSecondsMap[currentTrackedModule] = (moduleSecondsMap[currentTrackedModule] || 0) + 1;
            }
        }
    }, 1000);

    setInterval(() => { if (!document.hidden) syncSessionToCloud(); }, 10000);
    document.addEventListener('visibilitychange', () => { if (document.hidden) syncSessionToCloud(true); });
    window.addEventListener('pagehide', () => { syncSessionToCloud(true); });
    window.addEventListener('beforeunload', () => { syncSessionToCloud(true); });
}

initAnalytics();
