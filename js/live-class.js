/**
 * js/live-class.js
 * Logika Lengkap Online Class: Live Slide Sync (Teacher & Student Mode)
 * PIN Pengajar otomatis menggunakan format DDMMYY sesuai tanggal hari aplikasi dibuka.
 */

import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously, signInWithCustomToken } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import {
    getFirestore, doc, setDoc, getDoc, updateDoc, deleteDoc,
    collection, onSnapshot, addDoc, getDocs
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const APP_ID = typeof __app_id !== "undefined" ? __app_id : "kaura-learning-centre";

const DEFAULT_FIREBASE_CONFIG = {
    apiKey: "AIzaSyBqZ1L6RGZVCgh197-qapgKxW9_OV-4WQw",
    authDomain: "kaura-learning-centre-online.firebaseapp.com",
    databaseURL: "https://kaura-learning-centre-online-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "kaura-learning-centre-online",
    storageBucket: "kaura-learning-centre-online.firebasestorage.app",
    messagingSenderId: "133310440214",
    appId: "1:133310440214:web:aefd7816fc1bf4ab0fa637"
};

// Generator PIN Pengajar otomatis format DDMMYY sesuai tanggal hari ini
function getTodayTeacherPin() {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, "0");
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const yy = String(now.getFullYear()).slice(-2);
    return `${dd}${mm}${yy}`;
}

let db = null;
let auth = null;
let useCloud = false;
let lastCloudError = null;

let role = null; // 'teacher' | 'student'
let roomCode = null;
let studentId = null;
let studentName = null;

let slides = [];
let currentSlideIndex = 0;
let annotationsBySlide = {}; // { [slideIdx]: [ { tool, color, size, points: [{x, y}] } ] }

// State Anotasi
let currentAnnoTool = "cursor";
let currentAnnoColor = "#EF4444";
let currentAnnoSize = 6;
let isDrawing = false;
let activeStroke = null;

// State Zoom
let teacherZoom = 1;
let studentZoom = 1;

// Unsubscribers
let unsubRoom = null;
let unsubRequests = null;
let unsubHands = null;
let unsubMyJoin = null;

// Default Welcome Slide
function getDefaultSlides() {
    return [
        {
            type: "html",
            caption: "Welcome to Kaura Live Class",
            content: `
                <div style="width:100%;height:100%;background:linear-gradient(135deg,#064E3B 0%,#047857 100%);color:white;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2rem;text-align:center;font-family:'Plus Jakarta Sans',sans-serif;">
                    <div style="background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.2);padding:0.4rem 1rem;border-radius:999px;color:#FCD34D;font-size:0.8rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:1rem;">
                        Kaura Learning Centre • Live Classroom
                    </div>
                    <h1 style="font-size:clamp(1.6rem,4vw,2.8rem);font-weight:800;margin:0 0 0.75rem 0;line-height:1.2;">
                        Welcome to Today's English Session!
                    </h1>
                    <p style="font-size:clamp(0.95rem,2vw,1.2rem);color:#D1FAE5;max-width:600px;margin:0;">
                        Upload a PDF, Image, HTML file, or paste a Google Drive link above to begin presenting.
                    </p>
                </div>
            `
        }
    ];
}

// --- INISIALISASI FIREBASE ---
async function initFirebaseLive() {
    useCloud = false;
    lastCloudError = null;

    try {
        const config = (typeof __firebase_config !== "undefined" && __firebase_config)
            ? JSON.parse(__firebase_config)
            : DEFAULT_FIREBASE_CONFIG;

        const app = getApps().length ? getApps()[0] : initializeApp(config);
        const authInstance = getAuth(app);
        const dbInstance = getFirestore(app);

        if (typeof __initial_auth_token !== "undefined" && __initial_auth_token) {
            await signInWithCustomToken(authInstance, __initial_auth_token);
        } else {
            await signInAnonymously(authInstance);
        }

        if (!authInstance.currentUser) {
            throw new Error("Firebase authentication completed without an active user.");
        }

        auth = authInstance;
        db = dbInstance;
        useCloud = true;
    } catch (e) {
        useCloud = false;
        db = null;
        lastCloudError = e;
        console.error("LiveClass Firebase init/auth failed:", e?.code || e?.message, e);
    }
}

async function ensureCloudReady() {
    if (useCloud && db && auth?.currentUser) return true;
    await initFirebaseLive();
    return useCloud && !!db && !!auth?.currentUser;
}

function formatCloudErrorMessage(err, fallbackMsg) {
    const code = err?.code || "";
    if (code === "permission-denied" || code === "firestore/permission-denied") {
        return "Akses Firestore ditolak (permission-denied). Periksa Firestore Rules di Firebase Console.";
    }
    if (code === "auth/admin-restricted-operation" || code === "auth/operation-not-allowed") {
        return "Anonymous Sign-In belum aktif di Firebase Authentication.";
    }
    if (code === "unavailable" || code === "firestore/unavailable") {
        return "Tidak dapat terhubung ke server Firebase. Periksa koneksi internet Anda.";
    }
    return fallbackMsg;
}

// --- HELPER STORAGE & SYNC (CLOUD + LOCAL FALLBACK) ---
function generateRoomCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
}

function getLocalRoomKey(code) {
    return `kaura_live_room_${code}`;
}

async function saveRoomState(code, data) {
    const payload = { ...data, updatedAt: Date.now() };
    if (useCloud && db) {
        const ref = doc(db, "artifacts", APP_ID, "public", "data", "live_rooms", code);
        await setDoc(ref, payload, { merge: true });
    } else {
        const existing = JSON.parse(localStorage.getItem(getLocalRoomKey(code)) || "{}");
        const merged = { ...existing, ...payload };
        localStorage.setItem(getLocalRoomKey(code), JSON.stringify(merged));
    }
}

async function getRoomState(code) {
    if (useCloud && db) {
        const ref = doc(db, "artifacts", APP_ID, "public", "data", "live_rooms", code);
        const snap = await getDoc(ref);
        return {
            exists: snap.exists(),
            data: snap.exists() ? snap.data() : null
        };
    } else {
        const raw = localStorage.getItem(getLocalRoomKey(code));
        const parsed = raw ? JSON.parse(raw) : null;
        return {
            exists: !!parsed,
            data: parsed
        };
    }
}

// --- TEACHER: CREATE ROOM ---
async function startTeacherSession() {
    const pinInput = document.getElementById("inputTeacherPin");
    const errEl = document.getElementById("teacherPinError");
    const btnStart = document.getElementById("btnStartTeacher");
    const enteredPin = (pinInput?.value || "").trim();
    const expectedPin = getTodayTeacherPin();

    if (enteredPin !== expectedPin) {
        errEl?.classList.remove("hidden");
        pinInput?.classList.add("border-rose-500", "animate-shake");
        setTimeout(() => pinInput?.classList.remove("animate-shake"), 400);
        return;
    }
    errEl?.classList.add("hidden");

    const origBtnHtml = btnStart?.innerHTML;
    if (btnStart) {
        btnStart.disabled = true;
        btnStart.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Creating Room...`;
    }

    try {
        const cloudOk = await ensureCloudReady();
        if (!cloudOk && lastCloudError) {
            console.warn("Creating room in local-only fallback mode because Firebase failed:", lastCloudError);
            if (typeof showToast === "function") {
                showToast(formatCloudErrorMessage(lastCloudError, "Mode lokal aktif: siswa di perangkat lain tidak dapat terhubung."));
            }
        }

        const newRoomCode = generateRoomCode();
        const initialSlides = getDefaultSlides();
        const initialAnnotations = {};

        await saveRoomState(newRoomCode, {
            active: true,
            createdBy: auth?.currentUser?.uid || "local-teacher",
            slides: initialSlides,
            currentSlideIndex: 0,
            annotations: JSON.stringify(initialAnnotations),
            requests: {},
            handRaises: []
        });

        role = "teacher";
        roomCode = newRoomCode;
        slides = initialSlides;
        currentSlideIndex = 0;
        annotationsBySlide = initialAnnotations;

        // Tampilkan Badge Room di Top Navbar
        const badge = document.getElementById("navRoomBadge");
        const codeDisp = document.getElementById("displayRoomCode");
        if (badge && codeDisp) {
            codeDisp.textContent = roomCode;
            badge.classList.remove("hidden");
            badge.classList.add("inline-flex");
        }

        document.getElementById("landingView")?.classList.add("hidden");
        const tv = document.getElementById("teacherView");
        tv?.classList.remove("hidden");
        tv?.classList.add("flex");

        renderTeacherSlide();
        listenTeacherRoomEvents();
        if (typeof showToast === "function") {
            showToast(useCloud ? `Room ${roomCode} berhasil dibuat!` : `Room ${roomCode} dibuat (Mode Lokal).`);
        }
    } catch (err) {
        console.error("Failed to create teacher room:", err);
        const msg = formatCloudErrorMessage(err, "Gagal membuat room di Firebase. Periksa koneksi & Firestore Rules.");
        if (typeof showToast === "function") showToast(msg);
        else alert(msg);
    } finally {
        if (btnStart) {
            btnStart.disabled = false;
            btnStart.innerHTML = origBtnHtml;
        }
    }
}

window.copyRoomCode = function () {
    if (!roomCode) return;
    navigator.clipboard.writeText(roomCode).then(() => {
        if (typeof showToast === "function") showToast("Kode Room disalin: " + roomCode);
    });
};

// --- TEACHER: LISTEN WAITING ROOM & HAND RAISES ---
function listenTeacherRoomEvents() {
    if (useCloud && db) {
        const reqCol = collection(db, "artifacts", APP_ID, "public", "data", "live_rooms", roomCode, "requests");
        unsubRequests = onSnapshot(reqCol, (snap) => {
            const reqs = [];
            snap.forEach(d => reqs.push({ id: d.id, ...d.data() }));
            renderWaitingRoom(reqs.filter(r => r.status === "pending"));
        }, (err) => {
            console.error("Error listening to join requests:", err);
        });

        const handCol = collection(db, "artifacts", APP_ID, "public", "data", "live_rooms", roomCode, "handRaises");
        unsubHands = onSnapshot(handCol, (snap) => {
            const hands = [];
            snap.forEach(d => hands.push({ id: d.id, ...d.data() }));
            renderHandRaises(hands);
        }, (err) => {
            console.error("Error listening to hand raises:", err);
        });
    } else {
        window.addEventListener("storage", (e) => {
            if (e.key === getLocalRoomKey(roomCode) && e.newValue) {
                const data = JSON.parse(e.newValue);
                const pending = Object.entries(data.requests || {})
                    .map(([id, v]) => ({ id, ...v }))
                    .filter(r => r.status === "pending");
                renderWaitingRoom(pending);
                renderHandRaises(data.handRaises || []);
            }
        });
    }
}

function renderWaitingRoom(pendingList) {
    const listEl = document.getElementById("joinRequestList");
    const badge = document.getElementById("pendingCountBadge");
    const btnAll = document.getElementById("btnAcceptAll");
    const fsBanner = document.getElementById("teacherFsJoinBanner");
    const fsText = document.getElementById("teacherFsJoinText");

    if (!listEl) return;

    if (!pendingList.length) {
        listEl.innerHTML = `<p class="text-xs text-stone-400 italic text-center py-4">No students waiting to join.</p>`;
        badge?.classList.add("hidden");
        btnAll?.classList.add("hidden");
        fsBanner?.classList.add("hidden");
        fsBanner?.classList.remove("flex");
        return;
    }

    if (badge) {
        badge.textContent = pendingList.length;
        badge.classList.remove("hidden");
    }
    btnAll?.classList.remove("hidden");

    if (fsBanner && fsText) {
        fsText.textContent = `${pendingList[0].name} wants to join (${pendingList.length})`;
        fsBanner.classList.remove("hidden");
        fsBanner.classList.add("flex");
        document.getElementById("btnAcceptFsFirst").onclick = () => approveStudent(pendingList[0].id, true);
        document.getElementById("btnDeclineFsFirst").onclick = () => approveStudent(pendingList[0].id, false);
    }

    listEl.innerHTML = pendingList.map(st => `
        <div class="p-2.5 rounded-2xl bg-resort-sand border border-stone-200 flex items-center justify-between gap-2">
            <span class="font-bold text-xs text-resort-charcoal truncate">${escapeHtml(st.name)}</span>
            <div class="flex items-center gap-1 shrink-0">
                <button onclick="window._liveApproveStudent('${st.id}', true)" class="px-2.5 py-1 rounded-full bg-resort-emerald text-white text-[11px] font-bold hover:bg-emerald-800">Accept</button>
                <button onclick="window._liveApproveStudent('${st.id}', false)" class="px-2 py-1 rounded-full bg-rose-100 text-rose-700 text-[11px] font-bold hover:bg-rose-200"><i class="fa-solid fa-xmark"></i></button>
            </div>
        </div>
    `).join("");
}

async function approveStudent(stId, isApproved) {
    const status = isApproved ? "approved" : "rejected";
    try {
        if (useCloud && db) {
            const ref = doc(db, "artifacts", APP_ID, "public", "data", "live_rooms", roomCode, "requests", stId);
            await updateDoc(ref, { status });
        } else {
            const { data } = await getRoomState(roomCode);
            if (data && data.requests && data.requests[stId]) {
                data.requests[stId].status = status;
                await saveRoomState(roomCode, data);
                const pending = Object.entries(data.requests).map(([id, v]) => ({ id, ...v })).filter(r => r.status === "pending");
                renderWaitingRoom(pending);
            }
        }
    } catch (err) {
        console.error("Failed to update student approval status:", err);
        if (typeof showToast === "function") {
            showToast(formatCloudErrorMessage(err, "Gagal memperbarui status siswa."));
        }
    }
}
window._liveApproveStudent = approveStudent;

async function acceptAllStudents() {
    try {
        if (useCloud && db) {
            const reqCol = collection(db, "artifacts", APP_ID, "public", "data", "live_rooms", roomCode, "requests");
            const snap = await getDocs(reqCol);
            const updates = [];
            snap.forEach((d) => {
                if (d.data().status === "pending") {
                    updates.push(updateDoc(d.ref, { status: "approved" }));
                }
            });
            await Promise.all(updates);
        } else {
            const { data } = await getRoomState(roomCode);
            if (data && data.requests) {
                Object.keys(data.requests).forEach(k => {
                    if (data.requests[k].status === "pending") data.requests[k].status = "approved";
                });
                await saveRoomState(roomCode, data);
                renderWaitingRoom([]);
            }
        }
    } catch (err) {
        console.error("Failed to accept all students:", err);
        if (typeof showToast === "function") {
            showToast(formatCloudErrorMessage(err, "Gagal menerima semua siswa."));
        }
    }
}

function renderHandRaises(hands) {
    const listEl = document.getElementById("handRaiseList");
    const fsHand = document.getElementById("teacherFsHandReminder");
    const fsHandTxt = document.getElementById("teacherFsReminderText");
    if (!listEl) return;

    if (!hands.length) {
        listEl.innerHTML = `<p class="text-xs text-stone-400 italic text-center py-4">No students have raised their hands yet.</p>`;
        fsHand?.classList.add("hidden");
        fsHand?.classList.remove("flex");
        return;
    }

    if (fsHand && fsHandTxt) {
        const latest = hands[hands.length - 1];
        fsHandTxt.textContent = `${latest.name} raised hand!`;
        fsHand.classList.remove("hidden");
        fsHand.classList.add("flex");
    }

    listEl.innerHTML = hands.map(h => `
        <div class="p-2.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-2">
            <span class="font-bold text-xs text-amber-950 truncate"><i class="fa-solid fa-hand text-amber-500 mr-1.5"></i>${escapeHtml(h.name)}</span>
            <span class="text-[10px] text-stone-500">${escapeHtml(h.time || "Just now")}</span>
        </div>
    `).join("");
}

async function clearHandRaises() {
    try {
        if (useCloud && db) {
            const handCol = collection(db, "artifacts", APP_ID, "public", "data", "live_rooms", roomCode, "handRaises");
            const snap = await getDocs(handCol);
            const deletions = [];
            snap.forEach((d) => deletions.push(deleteDoc(d.ref)));
            await Promise.all(deletions);
        } else {
            await saveRoomState(roomCode, { handRaises: [] });
            renderHandRaises([]);
        }
    } catch (err) {
        console.error("Failed to clear hand raises:", err);
    }
}

// --- STUDENT: REQUEST TO JOIN & VIEW ---
async function requestJoinStudent() {
    const codeInput = (document.getElementById("inputRoomCode")?.value || "").trim().toUpperCase();
    const nameInput = (document.getElementById("inputStudentName")?.value || "").trim();
    const btnJoin = document.getElementById("btnJoinStudent");

    if (codeInput.length < 4 || !nameInput) {
        if (typeof showToast === "function") showToast("Masukkan Kode Room dan Nama Lengkap!");
        return;
    }

    const origBtnHtml = btnJoin?.innerHTML;
    if (btnJoin) {
        btnJoin.disabled = true;
        btnJoin.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Checking Room...`;
    }

    try {
        const cloudOk = await ensureCloudReady();
        if (!cloudOk && lastCloudError) {
            const msg = formatCloudErrorMessage(lastCloudError, "Gagal terhubung ke server kelas (Firebase Auth error).");
            if (typeof showToast === "function") showToast(msg);
            else alert(msg);
            return;
        }

        const { exists, data: roomData } = await getRoomState(codeInput);
        if (!exists || !roomData) {
            if (typeof showToast === "function") showToast(`Room "${codeInput}" tidak ditemukan. Periksa kembali kode dari pengajar.`);
            return;
        }
        if (!roomData.active) {
            if (typeof showToast === "function") showToast(`Sesi pada room "${codeInput}" sudah berakhir.`);
            return;
        }

        const newStudentId = "st_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);

        if (useCloud && db) {
            const reqRef = doc(db, "artifacts", APP_ID, "public", "data", "live_rooms", codeInput, "requests", newStudentId);
            await setDoc(reqRef, {
                uid: auth?.currentUser?.uid || null,
                name: nameInput,
                status: "pending",
                requestedAt: Date.now()
            });

            role = "student";
            roomCode = codeInput;
            studentName = nameInput;
            studentId = newStudentId;

            document.getElementById("landingView")?.classList.add("hidden");
            const waitView = document.getElementById("studentWaitingView");
            waitView?.classList.remove("hidden");
            waitView?.classList.add("flex");
            document.getElementById("waitingStudentNameDisplay").textContent = studentName;
            document.getElementById("waitingRoomCodeDisplay").textContent = roomCode;

            unsubMyJoin = onSnapshot(reqRef, (snap) => {
                if (!snap.exists()) {
                    if (typeof showToast === "function") showToast("Permintaan bergabung dihapus atau sesi berakhir.");
                    cancelStudentJoin();
                    return;
                }
                const status = snap.data().status;
                if (status === "approved") enterStudentClassroom();
                else if (status === "rejected") {
                    if (typeof showToast === "function") showToast("Permintaan bergabung ditolak oleh pengajar.");
                    cancelStudentJoin();
                }
            }, (err) => {
                console.error("Error watching student join approval:", err);
                if (typeof showToast === "function") {
                    showToast(formatCloudErrorMessage(err, "Koneksi ke ruang tunggu terputus."));
                }
            });
        } else {
            roomData.requests = roomData.requests || {};
            roomData.requests[newStudentId] = { name: nameInput, status: "pending", requestedAt: Date.now() };
            await saveRoomState(codeInput, roomData);

            role = "student";
            roomCode = codeInput;
            studentName = nameInput;
            studentId = newStudentId;

            document.getElementById("landingView")?.classList.add("hidden");
            const waitView = document.getElementById("studentWaitingView");
            waitView?.classList.remove("hidden");
            waitView?.classList.add("flex");
            document.getElementById("waitingStudentNameDisplay").textContent = studentName;
            document.getElementById("waitingRoomCodeDisplay").textContent = roomCode;

            window.addEventListener("storage", (e) => {
                if (e.key === getLocalRoomKey(roomCode) && e.newValue) {
                    const updated = JSON.parse(e.newValue);
                    const myReq = updated.requests?.[studentId];
                    if (myReq?.status === "approved") enterStudentClassroom();
                    else if (myReq?.status === "rejected") cancelStudentJoin();
                }
            });
        }
    } catch (err) {
        console.error("Student join request failed:", err);
        const msg = formatCloudErrorMessage(err, "Gagal mengirim permintaan bergabung ke room.");
        if (typeof showToast === "function") showToast(msg);
        else alert(msg);
    } finally {
        if (btnJoin) {
            btnJoin.disabled = false;
            btnJoin.innerHTML = origBtnHtml;
        }
    }
}

function cancelStudentJoin() {
    if (unsubMyJoin) {
        unsubMyJoin();
        unsubMyJoin = null;
    }
    document.getElementById("studentWaitingView")?.classList.add("hidden");
    document.getElementById("studentWaitingView")?.classList.remove("flex");
    document.getElementById("landingView")?.classList.remove("hidden");
}

async function enterStudentClassroom() {
    if (unsubMyJoin) {
        unsubMyJoin();
        unsubMyJoin = null;
    }
    document.getElementById("studentWaitingView")?.classList.add("hidden");
    document.getElementById("studentWaitingView")?.classList.remove("flex");

    const sv = document.getElementById("studentView");
    sv?.classList.remove("hidden");
    sv?.classList.add("flex");

    const badge = document.getElementById("navRoomBadge");
    const codeDisp = document.getElementById("displayRoomCode");
    if (badge && codeDisp) {
        codeDisp.textContent = roomCode;
        badge.classList.remove("hidden");
        badge.classList.add("inline-flex");
    }

    try {
        const { exists, data: initialData } = await getRoomState(roomCode);
        if (exists && initialData) applyStudentRoomSync(initialData);
    } catch (err) {
        console.error("Failed to fetch initial room slides:", err);
    }

    if (useCloud && db) {
        const roomRef = doc(db, "artifacts", APP_ID, "public", "data", "live_rooms", roomCode);
        unsubRoom = onSnapshot(roomRef, (snap) => {
            if (!snap.exists() || !snap.data().active) {
                if (typeof showToast === "function") showToast("Kelas telah diakhiri oleh pengajar.");
                window.location.reload();
                return;
            }
            applyStudentRoomSync(snap.data());
        }, (err) => {
            console.error("Error syncing room slides for student:", err);
        });
    } else {
        window.addEventListener("storage", (e) => {
            if (e.key === getLocalRoomKey(roomCode) && e.newValue) {
                const updated = JSON.parse(e.newValue);
                if (!updated.active) {
                    window.location.reload();
                    return;
                }
                applyStudentRoomSync(updated);
            }
        });
    }
}

function applyStudentRoomSync(data) {
    slides = data.slides || getDefaultSlides();
    currentSlideIndex = data.currentSlideIndex || 0;
    try {
        annotationsBySlide = data.annotations ? JSON.parse(data.annotations) : {};
    } catch (e) {
        annotationsBySlide = {};
    }
    renderStudentSlide();
}

async function studentRaiseHand() {
    if (!roomCode || !studentName) return;
    const timeStr = new Date().toTimeString().slice(0, 5);
    try {
        if (useCloud && db) {
            const handCol = collection(db, "artifacts", APP_ID, "public", "data", "live_rooms", roomCode, "handRaises");
            await addDoc(handCol, {
                uid: auth?.currentUser?.uid || null,
                studentId,
                name: studentName,
                time: timeStr
            });
        } else {
            const { data } = await getRoomState(roomCode);
            if (data) {
                data.handRaises = data.handRaises || [];
                data.handRaises.push({ studentId, name: studentName, time: timeStr });
                await saveRoomState(roomCode, data);
            }
        }
        if (typeof showToast === "function") showToast("Hand raised! Pengajar telah diberi notifikasi.");
    } catch (err) {
        console.error("Failed to raise hand:", err);
        if (typeof showToast === "function") {
            showToast(formatCloudErrorMessage(err, "Gagal mengirim notifikasi angkat tangan."));
        }
    }
}

// --- SLIDE RENDERING (TEACHER & STUDENT) ---
function renderSlideIntoContainer(containerEl, slide) {
    if (!containerEl || !slide) return;
    if (slide.type === "image") {
        containerEl.innerHTML = `<img src="${slide.content}" alt="${escapeHtml(slide.caption || 'Slide')}" class="slide-img max-w-full max-h-full object-contain select-none pointer-events-none" />`;
    } else if (slide.type === "iframe") {
        containerEl.innerHTML = `<iframe src="${slide.content}" class="slide-html-frame w-full h-full border-0 bg-white" allow="autoplay; fullscreen"></iframe>`;
    } else {
        containerEl.innerHTML = `<div class="slide-html-frame w-full h-full overflow-auto bg-white">${slide.content}</div>`;
    }
}

function renderTeacherSlide() {
    const slide = slides[currentSlideIndex] || getDefaultSlides()[0];
    renderSlideIntoContainer(document.getElementById("teacherSlideContainer"), slide);

    document.getElementById("teacherSlideNum").textContent = currentSlideIndex + 1;
    document.getElementById("teacherTotalSlides").textContent = slides.length;
    document.getElementById("teacherSlideCaption").textContent = slide.caption || `Slide ${currentSlideIndex + 1}`;

    document.getElementById("btnPrevSlide").disabled = currentSlideIndex <= 0;
    document.getElementById("btnNextSlide").disabled = currentSlideIndex >= slides.length - 1;

    redrawAnnotationCanvas("teacherAnnotationCanvas", "teacherSlideStageBox");
}

function renderStudentSlide() {
    const slide = slides[currentSlideIndex] || getDefaultSlides()[0];
    renderSlideIntoContainer(document.getElementById("studentSlideContainer"), slide);

    document.getElementById("studentSlideNum").textContent = currentSlideIndex + 1;
    document.getElementById("studentTotalSlides").textContent = slides.length;

    redrawAnnotationCanvas("studentAnnotationCanvas", "studentSlideStageBox");
}

async function syncTeacherSlidesToRoom() {
    renderTeacherSlide();
    if (role === "teacher" && roomCode) {
        try {
            await saveRoomState(roomCode, {
                slides: slides,
                currentSlideIndex: currentSlideIndex,
                annotations: JSON.stringify(annotationsBySlide)
            });
        } catch (err) {
            console.error("Failed to sync slides:", err);
            if (typeof showToast === "function") {
                showToast(formatCloudErrorMessage(err, "Gagal menyinkronkan slide ke siswa."));
            }
        }
    }
}

// --- UPLOAD PDF / IMAGE / HTML ---
async function handleSlideUpload(event) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    const btnText = document.getElementById("uploadBtnText");
    if (btnText) btnText.textContent = "Processing...";

    const newSlides = [];

    for (const file of files) {
        if (file.type === "application/pdf") {
            const pdfSlides = await convertPdfToImageSlides(file);
            newSlides.push(...pdfSlides);
        } else if (file.type.startsWith("image/")) {
            const dataUrl = await readFileAsDataURL(file);
            newSlides.push({ type: "image", caption: file.name, content: dataUrl });
        } else if (file.name.endsWith(".html") || file.name.endsWith(".htm") || file.type === "text/html") {
            const htmlText = await file.text();
            newSlides.push({ type: "html", caption: file.name, content: htmlText });
        }
    }

    if (newSlides.length) {
        slides = newSlides;
        currentSlideIndex = 0;
        annotationsBySlide = {};
        await syncTeacherSlidesToRoom();
        if (typeof showToast === "function") showToast(`${newSlides.length} slide berhasil dimuat!`);
    }

    if (btnText) btnText.textContent = "Upload PDF / Image / HTML";
    event.target.value = "";
}

function readFileAsDataURL(file) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file);
    });
}

async function convertPdfToImageSlides(file) {
    if (typeof pdfjsLib === "undefined") {
        if (typeof showToast === "function") showToast("PDF.js belum siap.");
        return [];
    }
    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const result = [];

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        const page = await pdf.getPage(pageNum);
        const viewport = page.getViewport({ scale: 1.5 });
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvasContext: ctx, viewport }).promise;
        result.push({
            type: "image",
            caption: `${file.name} (Hal. ${pageNum}/${pdf.numPages})`,
            content: canvas.toDataURL("image/jpeg", 0.72)
        });
    }
    return result;
}

// --- GOOGLE DRIVE EMBED LOADER ---
function convertGdriveToPreviewUrl(url) {
    const clean = url.trim();
    const match = clean.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
        const fileId = match[1];
        if (clean.includes("docs.google.com/presentation")) {
            return `https://docs.google.com/presentation/d/${fileId}/embed?start=false&loop=false`;
        }
        if (clean.includes("docs.google.com/document")) {
            return `https://docs.google.com/document/d/${fileId}/preview`;
        }
        if (clean.includes("docs.google.com/spreadsheets")) {
            return `https://docs.google.com/spreadsheets/d/${fileId}/preview`;
        }
        return `https://drive.google.com/file/d/${fileId}/preview`;
    }
    return clean;
}

async function loadGdriveSlide(appendMode = false) {
    const input = document.getElementById("inputGdriveLink");
    const rawUrl = (input?.value || "").trim();
    if (!rawUrl) {
        if (typeof showToast === "function") showToast("Tempel link Google Drive terlebih dahulu.");
        return;
    }
    const embedUrl = convertGdriveToPreviewUrl(rawUrl);
    const newSlide = {
        type: "iframe",
        caption: "Google Drive Presentation",
        content: embedUrl
    };

    if (appendMode) {
        slides.push(newSlide);
        currentSlideIndex = slides.length - 1;
    } else {
        slides = [newSlide];
        currentSlideIndex = 0;
        annotationsBySlide = {};
    }
    await syncTeacherSlidesToRoom();
    if (typeof showToast === "function") showToast("Link Google Drive ditampilkan!");
}

// --- ANNOTATION / PEN / HIGHLIGHTER ---
function setupAnnotationCanvas() {
    const canvas = document.getElementById("teacherAnnotationCanvas");
    const stageBox = document.getElementById("teacherSlideStageBox");
    if (!canvas || !stageBox) return;

    const getNormCoords = (e) => {
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: (clientX - rect.left) / rect.width,
            y: (clientY - rect.top) / rect.height
        };
    };

    const startDraw = (e) => {
        if (currentAnnoTool === "cursor") return;
        e.preventDefault();
        isDrawing = true;
        const pt = getNormCoords(e);
        if (!annotationsBySlide[currentSlideIndex]) annotationsBySlide[currentSlideIndex] = [];

        if (currentAnnoTool === "eraser") {
            annotationsBySlide[currentSlideIndex].pop();
            redrawAnnotationCanvas("teacherAnnotationCanvas", "teacherSlideStageBox");
            syncTeacherSlidesToRoom();
            isDrawing = false;
            return;
        }

        activeStroke = {
            tool: currentAnnoTool,
            color: currentAnnoColor,
            size: currentAnnoSize,
            points: [pt]
        };
        annotationsBySlide[currentSlideIndex].push(activeStroke);
        redrawAnnotationCanvas("teacherAnnotationCanvas", "teacherSlideStageBox");
    };

    const moveDraw = (e) => {
        if (!isDrawing || !activeStroke) return;
        e.preventDefault();
        activeStroke.points.push(getNormCoords(e));
        redrawAnnotationCanvas("teacherAnnotationCanvas", "teacherSlideStageBox");
    };

    const endDraw = async () => {
        if (!isDrawing) return;
        isDrawing = false;
        activeStroke = null;
        await syncTeacherSlidesToRoom();
    };

    canvas.addEventListener("mousedown", startDraw);
    canvas.addEventListener("mousemove", moveDraw);
    window.addEventListener("mouseup", endDraw);

    canvas.addEventListener("touchstart", startDraw, { passive: false });
    canvas.addEventListener("touchmove", moveDraw, { passive: false });
    window.addEventListener("touchend", endDraw);
}

function redrawAnnotationCanvas(canvasId, boxId) {
    const canvas = document.getElementById(canvasId);
    const box = document.getElementById(boxId);
    if (!canvas || !box) return;

    canvas.width = box.clientWidth || 960;
    canvas.height = box.clientHeight || 540;

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const strokes = annotationsBySlide[currentSlideIndex] || [];
    strokes.forEach(stroke => {
        if (!stroke.points || !stroke.points.length) return;
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = stroke.color;
        ctx.lineWidth = stroke.tool === "highlighter" ? stroke.size * 2.6 : stroke.size;
        ctx.globalAlpha = stroke.tool === "highlighter" ? 0.35 : 1.0;

        ctx.beginPath();
        stroke.points.forEach((p, idx) => {
            const px = p.x * canvas.width;
            const py = p.y * canvas.height;
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.restore();
    });
}

function setAnnotationTool(tool) {
    currentAnnoTool = tool;
    const canvas = document.getElementById("teacherAnnotationCanvas");
    if (canvas) {
        canvas.style.pointerEvents = tool === "cursor" ? "none" : "auto";
        canvas.style.cursor = tool === "cursor" ? "default" : "crosshair";
    }
    document.querySelectorAll(".anno-tool-btn").forEach(btn => {
        const isSelected = btn.dataset.annoTool === tool;
        btn.classList.toggle("bg-resort-emerald", isSelected);
        btn.classList.toggle("text-white", isSelected);
        btn.classList.toggle("bg-stone-100", !isSelected);
        btn.classList.toggle("text-stone-700", !isSelected);
    });
}

// --- ZOOM & FULLSCREEN ---
function applyZoom(target, delta) {
    if (target === "teacher") {
        teacherZoom = Math.min(2.5, Math.max(0.75, teacherZoom + delta));
        const canvas = document.getElementById("teacherZoomCanvas");
        const label = document.getElementById("teacherZoomLabel");
        const resetBtn = document.getElementById("btnTeacherZoomReset");
        if (canvas) canvas.style.transform = `scale(${teacherZoom})`;
        if (label) label.textContent = `${Math.round(teacherZoom * 100)}%`;
        if (resetBtn) {
            resetBtn.style.maxWidth = teacherZoom !== 1 ? "60px" : "0px";
            resetBtn.style.opacity = teacherZoom !== 1 ? "1" : "0";
        }
    } else {
        studentZoom = Math.min(2.5, Math.max(0.75, studentZoom + delta));
        const canvas = document.getElementById("studentZoomCanvas");
        const label = document.getElementById("studentZoomLabel");
        const resetBtn = document.getElementById("btnStudentZoomReset");
        if (canvas) canvas.style.transform = `scale(${studentZoom})`;
        if (label) label.textContent = `${Math.round(studentZoom * 100)}%`;
        if (resetBtn) {
            resetBtn.style.maxWidth = studentZoom !== 1 ? "60px" : "0px";
            resetBtn.style.opacity = studentZoom !== 1 ? "1" : "0";
        }
    }
}

function toggleStageFullscreen(stageId, isStudent = false) {
    const stage = document.getElementById(stageId);
    if (!stage) return;
    const entering = !stage.classList.contains("is-fullscreen");
    stage.classList.toggle("is-fullscreen", entering);

    if (isStudent) {
        const bar = document.getElementById("studentFsFloatingBar");
        bar?.classList.toggle("hidden", !entering);
        bar?.classList.toggle("flex", entering);
        setTimeout(() => redrawAnnotationCanvas("studentAnnotationCanvas", "studentSlideStageBox"), 60);
    } else {
        const exitBtn = document.getElementById("btnExitTeacherFs");
        exitBtn?.classList.toggle("hidden", !entering);
        exitBtn?.classList.toggle("flex", entering);
        setTimeout(() => redrawAnnotationCanvas("teacherAnnotationCanvas", "teacherSlideStageBox"), 60);
    }
}

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, m => ({
        "&": "&",
        "<": "<",
        ">": ">",
        '"': """,
        "'": "'"
    }[m]));
}

// --- BIND ALL EVENT LISTENERS ---
document.addEventListener("DOMContentLoaded", async () => {
    await initFirebaseLive();
    setupAnnotationCanvas();

    // Role Selection
    document.getElementById("btnStartTeacher")?.addEventListener("click", startTeacherSession);
    document.getElementById("btnJoinStudent")?.addEventListener("click", requestJoinStudent);
    document.getElementById("btnCancelJoinRequest")?.addEventListener("click", cancelStudentJoin);

    // Slide Navigation
    document.getElementById("btnPrevSlide")?.addEventListener("click", async () => {
        if (currentSlideIndex > 0) {
            currentSlideIndex--;
            await syncTeacherSlidesToRoom();
        }
    });
    document.getElementById("btnNextSlide")?.addEventListener("click", async () => {
        if (currentSlideIndex < slides.length - 1) {
            currentSlideIndex++;
            await syncTeacherSlidesToRoom();
        }
    });

    // Upload & Reset & End Class
    document.getElementById("uploadSlidesInput")?.addEventListener("change", handleSlideUpload);
    document.getElementById("btnLoadGdrive")?.addEventListener("click", () => loadGdriveSlide(false));
    document.getElementById("btnAppendGdrive")?.addEventListener("click", () => loadGdriveSlide(true));

    document.getElementById("btnResetSlides")?.addEventListener("click", async () => {
        slides = getDefaultSlides();
        currentSlideIndex = 0;
        annotationsBySlide = {};
        await syncTeacherSlidesToRoom();
    });

    document.getElementById("btnEndClass")?.addEventListener("click", async () => {
        if (!confirm("Akhiri sesi Live Class untuk semua siswa?")) return;
        if (roomCode) {
            try {
                await saveRoomState(roomCode, { active: false });
            } catch (err) {
                console.error("Error ending class:", err);
            }
            if (!useCloud) localStorage.removeItem(getLocalRoomKey(roomCode));
        }
        window.location.reload();
    });

    // Waiting Room & Hand Raises
    document.getElementById("btnAcceptAll")?.addEventListener("click", acceptAllStudents);
    document.getElementById("btnClearHands")?.addEventListener("click", clearHandRaises);
    document.getElementById("btnClearHandsFs")?.addEventListener("click", clearHandRaises);
    document.getElementById("btnRaiseHand")?.addEventListener("click", studentRaiseHand);
    document.getElementById("btnFloatingRaiseHand")?.addEventListener("click", studentRaiseHand);

    // Annotation Controls
    document.querySelectorAll(".anno-tool-btn").forEach(btn => {
        btn.addEventListener("click", () => setAnnotationTool(btn.dataset.annoTool));
    });
    document.querySelectorAll(".anno-color-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            currentAnnoColor = btn.dataset.annoColor;
            document.querySelectorAll(".anno-color-btn").forEach(b => b.classList.remove("ring-2", "ring-offset-1", "ring-stone-800"));
            btn.classList.add("ring-2", "ring-offset-1", "ring-stone-800");
            if (currentAnnoTool === "cursor") setAnnotationTool("pen");
        });
    });
    document.getElementById("annoSizeSlider")?.addEventListener("input", (e) => {
        currentAnnoSize = parseInt(e.target.value, 10) || 6;
        const valEl = document.getElementById("annoSizeValue");
        if (valEl) valEl.textContent = `${currentAnnoSize}px`;
    });
    document.getElementById("btnAnnoUndo")?.addEventListener("click", async () => {
        if (annotationsBySlide[currentSlideIndex]?.length) {
            annotationsBySlide[currentSlideIndex].pop();
            await syncTeacherSlidesToRoom();
        }
    });
    document.getElementById("btnAnnoClear")?.addEventListener("click", async () => {
        annotationsBySlide[currentSlideIndex] = [];
        await syncTeacherSlidesToRoom();
    });

    // Fullscreen & Zoom
    document.getElementById("btnTeacherFullscreen")?.addEventListener("click", () => toggleStageFullscreen("teacherStage", false));
    document.getElementById("btnExitTeacherFs")?.addEventListener("click", () => toggleStageFullscreen("teacherStage", false));
    document.getElementById("btnStudentFullscreen")?.addEventListener("click", () => toggleStageFullscreen("studentStage", true));
    document.getElementById("btnExitStudentFs")?.addEventListener("click", () => toggleStageFullscreen("studentStage", true));

    document.getElementById("btnTeacherZoomIn")?.addEventListener("click", () => applyZoom("teacher", 0.25));
    document.getElementById("btnTeacherZoomOut")?.addEventListener("click", () => applyZoom("teacher", -0.25));
    document.getElementById("btnTeacherZoomReset")?.addEventListener("click", () => { teacherZoom = 1; applyZoom("teacher", 0); });

    document.getElementById("btnStudentZoomIn")?.addEventListener("click", () => applyZoom("student", 0.25));
    document.getElementById("btnStudentZoomOut")?.addEventListener("click", () => applyZoom("student", -0.25));
    document.getElementById("btnStudentZoomReset")?.addEventListener("click", () => { studentZoom = 1; applyZoom("student", 0); });

    window.addEventListener("resize", () => {
        redrawAnnotationCanvas("teacherAnnotationCanvas", "teacherSlideStageBox");
        redrawAnnotationCanvas("studentAnnotationCanvas", "studentSlideStageBox");
    });
});
