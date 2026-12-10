/**
 * js/live-class.js
 * Logika Utama Live Slide & Whiteboard Classroom (Kaura Learning Centre)
 * Terintegrasi dengan js/layout.js dan js/analytics.js
 */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
    import { getDatabase, ref, set, get, update, onValue, push, remove, onChildAdded } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

    const firebaseConfig = {
      apiKey: "AIzaSyBqZ1L6RGZVCgh197-qapgKxW9_OV-4WQw",
      authDomain: "kaura-learning-centre-online.firebaseapp.com",
      databaseURL: "https://kaura-learning-centre-online-default-rtdb.asia-southeast1.firebasedatabase.app",
      projectId: "kaura-learning-centre-online",
      storageBucket: "kaura-learning-centre-online.firebasestorage.app",
      messagingSenderId: "133310440214",
      appId: "1:133310440214:web:aefd7816fc1bf4ab0fa637"
    };

    const app = initializeApp(firebaseConfig);
    const db = getDatabase(app);

    function escapeHtml(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    // ================= MODERN POP-UP NOTIFICATION & CONFIRMATION SYSTEM =================
    function showAppNotification({ title, message, type = "info", duration = 4200 }) {
      const container = document.getElementById("globalToastContainer");
      if (!container) return;

      const styles = {
        success: {
          border: "border-emerald-200",
          iconBg: "bg-emerald-100 text-emerald-600",
          icon: "fa-circle-check",
          bar: "bg-emerald-500",
          titleColor: "text-emerald-950"
        },
        error: {
          border: "border-rose-200",
          iconBg: "bg-rose-100 text-rose-600",
          icon: "fa-circle-exclamation",
          bar: "bg-rose-500",
          titleColor: "text-rose-950"
        },
        warning: {
          border: "border-amber-200",
          iconBg: "bg-amber-100 text-amber-600",
          icon: "fa-triangle-exclamation",
          bar: "bg-amber-500",
          titleColor: "text-amber-950"
        },
        info: {
          border: "border-indigo-200",
          iconBg: "bg-indigo-100 text-indigo-600",
          icon: "fa-circle-info",
          bar: "bg-indigo-600",
          titleColor: "text-indigo-950"
        }
      };

      const cfg = styles[type] || styles.info;
      const toast = document.createElement("div");
      toast.className = `animate-toast-in pointer-events-auto relative overflow-hidden bg-white/95 backdrop-blur-md border ${cfg.border} rounded-2xl shadow-xl p-3.5 flex items-start gap-3`;
      toast.innerHTML = `
        <div class="w-9 h-9 rounded-xl ${cfg.iconBg} flex items-center justify-center text-base shrink-0 mt-0.5">
          <i class="fa-solid ${cfg.icon}"></i>
        </div>
        <div class="flex-1 min-w-0 pr-1">
          <p class="text-xs sm:text-sm font-extrabold ${cfg.titleColor} leading-snug">${escapeHtml(title)}</p>
          ${message ? `<p class="text-xs text-slate-600 mt-0.5 leading-relaxed">${escapeHtml(message)}</p>` : ""}
        </div>
        <button type="button" aria-label="Close Notification" class="text-slate-400 hover:text-slate-700 w-6 h-6 rounded-lg hover:bg-slate-100 flex items-center justify-center text-xs shrink-0 transition">
          <i class="fa-solid fa-xmark"></i>
        </button>
        <div class="toast-progress-bar absolute bottom-0 left-0 right-0 h-1 ${cfg.bar}" style="animation-duration: ${duration}ms;"></div>
      `;

      const dismiss = () => {
        if (toast.dataset.closing) return;
        toast.dataset.closing = "1";
        toast.style.transition = "all 0.25s ease";
        toast.style.opacity = "0";
        toast.style.transform = "translateY(-8px) scale(0.96)";
        setTimeout(() => toast.remove(), 250);
      };

      toast.querySelector("button")?.addEventListener("click", dismiss);
      container.appendChild(toast);
      setTimeout(dismiss, duration);
    }

    function showConfirmModal({ title, message, confirmText = "Confirm", cancelText = "Cancel", danger = true }) {
      return new Promise((resolve) => {
        const modal = document.getElementById("customConfirmModal");
        const titleEl = document.getElementById("confirmModalTitle");
        const msgEl = document.getElementById("confirmModalMessage");
        const iconWrap = document.getElementById("confirmModalIconWrap");
        const iconEl = document.getElementById("confirmModalIcon");
        const btnCancel = document.getElementById("btnConfirmCancel");
        const btnProceed = document.getElementById("btnConfirmProceed");

        titleEl.textContent = title;
        msgEl.textContent = message;
        btnCancel.textContent = cancelText;
        btnProceed.innerHTML = `<span>${escapeHtml(confirmText)}</span>`;

        if (danger) {
          iconWrap.className = "w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center text-xl shrink-0";
          iconEl.className = "fa-solid fa-power-off";
          btnProceed.className = "px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold shadow-sm transition flex items-center gap-1.5";
        } else {
          iconWrap.className = "w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-xl shrink-0";
          iconEl.className = "fa-solid fa-circle-question";
          btnProceed.className = "px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-sm transition flex items-center gap-1.5";
        }

        const cleanup = (result) => {
          modal.classList.add("hidden");
          modal.classList.remove("flex");
          btnCancel.removeEventListener("click", onCancel);
          btnProceed.removeEventListener("click", onProceed);
          modal.removeEventListener("click", onBackdrop);
          document.removeEventListener("keydown", onEsc);
          resolve(result);
        };

        const onCancel = () => cleanup(false);
        const onProceed = () => cleanup(true);
        const onBackdrop = (e) => { if (e.target === modal) cleanup(false); };
        const onEsc = (e) => { if (e.key === "Escape") cleanup(false); };

        btnCancel.addEventListener("click", onCancel);
        btnProceed.addEventListener("click", onProceed);
        modal.addEventListener("click", onBackdrop);
        document.addEventListener("keydown", onEsc);

        modal.classList.remove("hidden");
        modal.classList.add("flex");
      });
    }

    const defaultSlides = [
      {
        title: "Welcome to Class!",
        type: "text",
        heading: "Kaura Learning Centre",
        body: "The live presentation session has started. The teacher can upload PDF, Image, or HTML slides using the button above."
      },
      {
        title: "How to Follow Along",
        type: "text",
        heading: "Watch Your Screen",
        body: "Slides on your device will change automatically as the teacher presents. Use the +/- icons or pinch the screen to zoom in."
      }
    ];

    let currentRoom = "";
    let currentSlideIndex = 0;
    let slidesData = [...defaultSlides];
    let studentName = "";
    let studentRequestId = "";
    let isTeacherMode = false;
    let isTeacherFullscreen = false;
    let activeHandsList = [];
    let pendingRequestsList = [];

    // ================= ZOOM & PAN CONTROLLER =================
    function createZoomController({ viewportEl, canvasEl, labelEl, btnIn, btnOut, btnReset }) {
      let scale = 1;
      let panX = 0;
      let panY = 0;
      let isDragging = false;
      let startX = 0;
      let startY = 0;
      let initialPinchDist = null;
      let initialScale = 1;
      let hideBadgeTimer = null;

      const MIN_SCALE = 1;
      const MAX_SCALE = 3.5;

      function showZoomBadgeTemporarily() {
        clearTimeout(hideBadgeTimer);
        btnReset.classList.remove("max-w-0", "opacity-0", "px-0");
        btnReset.classList.add("max-w-[64px]", "opacity-100", "px-2");

        hideBadgeTimer = setTimeout(() => {
          btnReset.classList.remove("max-w-[64px]", "opacity-100", "px-2");
          btnReset.classList.add("max-w-0", "opacity-0", "px-0");
        }, 1500);
      }

      function applyTransform(smooth = false, showBadge = false) {
        if (scale <= 1) {
          scale = 1;
          panX = 0;
          panY = 0;
        }
        canvasEl.style.transition = smooth ? "transform 0.2s cubic-bezier(0.2, 0, 0, 1)" : "none";
        canvasEl.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
        labelEl.textContent = `${Math.round(scale * 100)}%`;
        viewportEl.style.cursor = scale > 1 ? (isDragging ? "grabbing" : "grab") : "default";

        if (showBadge) {
          showZoomBadgeTemporarily();
        }
      }

      function zoomBy(delta) {
        scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, +(scale + delta).toFixed(2)));
        applyTransform(true, true);
      }

      function reset(showBadge = false) {
        scale = 1;
        panX = 0;
        panY = 0;
        applyTransform(true, showBadge);
      }

      btnIn.addEventListener("click", (e) => { e.stopPropagation(); zoomBy(0.35); });
      btnOut.addEventListener("click", (e) => { e.stopPropagation(); zoomBy(-0.35); });
      btnReset.addEventListener("click", (e) => { e.stopPropagation(); reset(true); });

      viewportEl.addEventListener("wheel", (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.25 : -0.25;
        zoomBy(delta);
      }, { passive: false });

      viewportEl.addEventListener("mousedown", (e) => {
        if (scale <= 1) return;
        isDragging = true;
        startX = e.clientX - panX;
        startY = e.clientY - panY;
        applyTransform(false, false);
      });

      window.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        panX = e.clientX - startX;
        panY = e.clientY - startY;
        applyTransform(false, false);
      });

      window.addEventListener("mouseup", () => {
        if (!isDragging) return;
        isDragging = false;
        applyTransform(false, false);
      });

      viewportEl.addEventListener("touchstart", (e) => {
        if (e.touches.length === 2) {
          isDragging = false;
          initialPinchDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          initialScale = scale;
        } else if (e.touches.length === 1 && scale > 1) {
          isDragging = true;
          startX = e.touches[0].clientX - panX;
          startY = e.touches[0].clientY - panY;
        }
      }, { passive: true });

      viewportEl.addEventListener("touchmove", (e) => {
        if (e.touches.length === 2 && initialPinchDist) {
          e.preventDefault();
          const currentDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          const ratio = currentDist / initialPinchDist;
          scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, +(initialScale * ratio).toFixed(2)));
          applyTransform(false, true);
        } else if (e.touches.length === 1 && isDragging && scale > 1) {
          e.preventDefault();
          panX = e.touches[0].clientX - startX;
          panY = e.touches[0].clientY - startY;
          applyTransform(false, false);
        }
      }, { passive: false });

      viewportEl.addEventListener("touchend", () => {
        isDragging = false;
        initialPinchDist = null;
      });

      return { reset: () => reset(false) };
    }

    const teacherZoom = createZoomController({
      viewportEl: document.getElementById("teacherZoomViewport"),
      canvasEl: document.getElementById("teacherZoomCanvas"),
      labelEl: document.getElementById("teacherZoomLabel"),
      btnIn: document.getElementById("btnTeacherZoomIn"),
      btnOut: document.getElementById("btnTeacherZoomOut"),
      btnReset: document.getElementById("btnTeacherZoomReset")
    });

    const studentZoom = createZoomController({
      viewportEl: document.getElementById("studentZoomViewport"),
      canvasEl: document.getElementById("studentZoomCanvas"),
      labelEl: document.getElementById("studentZoomLabel"),
      btnIn: document.getElementById("btnStudentZoomIn"),
      btnOut: document.getElementById("btnStudentZoomOut"),
      btnReset: document.getElementById("btnStudentZoomReset")
    });

    function generateRoomCode() {
      const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      let code = "";
      for (let i = 0; i < 6; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
      return code;
    }

    // Interactive Stage Notification Card for Teacher (Join Request with quick Accept/Decline or Hand Raise)
    function showTeacherToast({ id = "", title, name, subtitle, type = "hand" }) {
      const container = document.getElementById("teacherToastContainer");
      if (!container) return;
      const isJoin = type === "join";
      const duration = isJoin ? 9000 : 6000;

      const toast = document.createElement("div");
      if (id) toast.dataset.reqToastId = id;
      toast.className = `animate-toast-in pointer-events-auto relative overflow-hidden bg-slate-900/95 backdrop-blur-xl text-white border ${isJoin ? "border-indigo-400/60" : "border-amber-400/60"} p-3.5 rounded-2xl shadow-2xl flex items-center gap-3`;
      toast.innerHTML = `
        <div class="w-10 h-10 rounded-xl ${isJoin ? "bg-indigo-500 text-white" : "bg-amber-400 text-slate-950"} flex items-center justify-center text-base shrink-0 shadow">
          <i class="fa-solid ${isJoin ? "fa-user-plus" : "fa-hand"}"></i>
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-[10px] font-extrabold ${isJoin ? "text-indigo-300" : "text-amber-300"} uppercase tracking-wider">${escapeHtml(title)}</p>
          <p class="text-sm font-bold text-white truncate">${escapeHtml(name)}</p>
          <p class="text-[11px] text-slate-400 truncate">${escapeHtml(subtitle)}</p>
        </div>
        ${isJoin && id ? `
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" data-toast-accept="${escapeHtml(id)}" title="Accept Student"
              class="px-2.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 font-extrabold text-xs shadow transition">
              Accept
            </button>
            <button type="button" data-toast-decline="${escapeHtml(id)}" title="Decline Student"
              class="w-7 h-7 rounded-xl bg-white/10 hover:bg-rose-500 text-slate-200 hover:text-white flex items-center justify-center text-xs transition">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        ` : `
          <button type="button" data-toast-close class="text-slate-400 hover:text-white w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center text-xs shrink-0 transition">
            <i class="fa-solid fa-xmark"></i>
          </button>
        `}
        <div class="toast-progress-bar absolute bottom-0 left-0 right-0 h-0.5 ${isJoin ? "bg-indigo-400" : "bg-amber-400"}" style="animation-duration: ${duration}ms;"></div>
      `;

      const dismiss = () => {
        if (toast.dataset.closing) return;
        toast.dataset.closing = "1";
        toast.style.transition = "all 0.25s ease";
        toast.style.opacity = "0";
        toast.style.transform = "translateY(-8px) scale(0.96)";
        setTimeout(() => toast.remove(), 250);
      };

      const acceptBtn = toast.querySelector("[data-toast-accept]");
      const declineBtn = toast.querySelector("[data-toast-decline]");
      const closeBtn = toast.querySelector("[data-toast-close]");

      if (acceptBtn) {
        acceptBtn.addEventListener("click", () => {
          window.approveStudentRequest(id);
          dismiss();
        });
      }
      if (declineBtn) {
        declineBtn.addEventListener("click", () => {
          window.declineStudentRequest(id);
          dismiss();
        });
      }
      if (closeBtn) {
        closeBtn.addEventListener("click", dismiss);
      }

      container.appendChild(toast);
      setTimeout(dismiss, duration);
    }

    // Updates persistent fullscreen banners for Join Requests & Hand Raises
    function updateFullscreenBanners() {
      const handReminderEl = document.getElementById("teacherFsHandReminder");
      const handTextEl = document.getElementById("teacherFsReminderText");

      if (isTeacherFullscreen && activeHandsList.length > 0) {
        const latest = activeHandsList[activeHandsList.length - 1];
        handTextEl.textContent = activeHandsList.length === 1
          ? `${latest.name} raised hand`
          : `${latest.name} +${activeHandsList.length - 1} more raised hand`;
        handReminderEl.classList.remove("hidden");
        handReminderEl.classList.add("flex");
      } else {
        handReminderEl.classList.add("hidden");
        handReminderEl.classList.remove("flex");
      }

      const joinBannerEl = document.getElementById("teacherFsJoinBanner");
      const joinTextEl = document.getElementById("teacherFsJoinText");

      if (isTeacherFullscreen && pendingRequestsList.length > 0) {
        const first = pendingRequestsList[0];
        joinTextEl.textContent = pendingRequestsList.length === 1
          ? `${first.name} wants to join`
          : `${first.name} +${pendingRequestsList.length - 1} waiting to join`;
        joinBannerEl.classList.remove("hidden");
        joinBannerEl.classList.add("flex");
      } else {
        joinBannerEl.classList.add("hidden");
        joinBannerEl.classList.remove("flex");
      }
    }

    function compressImage(file, maxWidth = 1280, quality = 0.72) {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (event) => {
          const img = new Image();
          img.src = event.target.result;
          img.onload = () => {
            const canvas = document.createElement("canvas");
            let width = img.width;
            let height = img.height;
            if (width > maxWidth) {
              height = Math.round((height * maxWidth) / width);
              width = maxWidth;
            }
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL("image/jpeg", quality));
          };
        };
      });
    }

    async function extractPdfSlides(file, onProgress) {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const totalPages = pdf.numPages;
      const extracted = new Array(totalPages);
      const baseName = file.name.replace(/\.pdf$/i, "");
      let completedCount = 0;

      const renderSinglePage = async (pageNum) => {
        const page = await pdf.getPage(pageNum);
        const unscaledViewport = page.getViewport({ scale: 1 });
        const scale = Math.min(1.6, 1080 / unscaledViewport.width);
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d");

        await page.render({ canvasContext: ctx, viewport }).promise;
        extracted[pageNum - 1] = {
          title: `${baseName} - Page ${pageNum}`,
          type: "image",
          src: canvas.toDataURL("image/jpeg", 0.68)
        };
        completedCount++;
        if (onProgress) onProgress(completedCount, totalPages);
      };

      const BATCH_SIZE = 4;
      for (let start = 1; start <= totalPages; start += BATCH_SIZE) {
        const batch = [];
        for (let p = start; p < start + BATCH_SIZE && p <= totalPages; p++) {
          batch.push(renderSinglePage(p));
        }
        await Promise.all(batch);
      }

      return extracted;
    }

    async function extractHtmlSlides(file) {
      const rawHtml = await file.text();
      const baseTitle = file.name.replace(/\.(html?|htm)$/i, "");
      const parser = new DOMParser();
      const doc = parser.parseFromString(rawHtml, "text/html");

      let slideNodes = Array.from(doc.querySelectorAll(".reveal .slides > section, .slides > section, .slide[data-slide], section.slide, .presentation-slide"));
      if (slideNodes.length <= 1) {
        const directSections = Array.from(doc.querySelectorAll("body > section, main > section"));
        if (directSections.length > 1) {
          slideNodes = directSections;
        }
      }

      if (slideNodes.length > 1) {
        const headStyles = Array.from(doc.querySelectorAll("style, link[rel='stylesheet']"))
          .map((el) => el.outerHTML)
          .join("\n");
        const bodyClass = escapeHtml(doc.body?.className || "");
        const bodyStyle = escapeHtml(doc.body?.getAttribute("style") || "");

        return slideNodes.map((node, idx) => {
          const clone = node.cloneNode(true);
          clone.classList.remove("hidden");
          if (clone.style && clone.style.display === "none") {
            clone.style.display = "";
          }
          const headingEl = clone.querySelector("h1, h2, h3");
          const slideHeading = headingEl ? headingEl.textContent.trim() : `Slide ${idx + 1}`;
          const standaloneDoc = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
${headStyles}
<style>
  html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: auto; }
</style>
</head>
<body class="${bodyClass}" style="${bodyStyle}">
${clone.outerHTML}
</body>
</html>`;
          return {
            title: `${baseTitle} - Slide ${idx + 1}${slideHeading ? ": " + slideHeading.slice(0, 40) : ""}`,
            type: "html",
            html: standaloneDoc
          };
        });
      }

      return [{
        title: baseTitle,
        type: "html",
        html: rawHtml
      }];
    }

    function parseGoogleDriveUrl(rawUrl) {
      const urlStr = String(rawUrl || "").trim();
      if (!urlStr) return null;

      let parsed;
      try {
        parsed = new URL(urlStr);
      } catch (_) {
        return null;
      }

      const host = parsed.hostname.toLowerCase();
      if (!host.includes("google.com")) return null;

      const pathMatch = parsed.pathname.match(/\/d\/([a-zA-Z0-9_-]{10,})/);
      const queryId = parsed.searchParams.get("id");
      const fileId = (pathMatch && pathMatch[1]) || (queryId && /^[a-zA-Z0-9_-]{10,}$/.test(queryId) ? queryId : null);
      if (!fileId) return null;

      if (host.includes("docs.google.com")) {
        if (parsed.pathname.includes("/presentation/")) {
          return {
            title: "Google Slides",
            src: `https://docs.google.com/presentation/d/${fileId}/embed?start=false&loop=false&delayms=60000`
          };
        }
        if (parsed.pathname.includes("/document/")) {
          return {
            title: "Google Docs",
            src: `https://docs.google.com/document/d/${fileId}/preview`
          };
        }
        if (parsed.pathname.includes("/spreadsheets/")) {
          return {
            title: "Google Sheets",
            src: `https://docs.google.com/spreadsheets/d/${fileId}/preview`
          };
        }
        if (parsed.pathname.includes("/forms/")) {
          return {
            title: "Google Form",
            src: `https://docs.google.com/forms/d/${fileId}/viewform?embedded=true`
          };
        }
      }

      return {
        title: "Google Drive Preview",
        src: `https://drive.google.com/file/d/${fileId}/preview`
      };
    }

    function renderSlideContent(container, slide) {
      if (!slide) return;
      if (slide.type === "image") {
        container.innerHTML = `<img src="${escapeHtml(slide.src)}" alt="${escapeHtml(slide.title)}" draggable="false" class="slide-img w-full h-full object-contain rounded-xl shadow-md select-none bg-white transition-all duration-200" />`;
      } else if (slide.type === "html") {
        const iframe = document.createElement("iframe");
        iframe.title = slide.title || "HTML Presentation Slide";
        iframe.setAttribute("sandbox", "allow-scripts allow-same-origin");
        iframe.className = "slide-html-frame relative z-10 w-full h-full rounded-xl shadow-lg bg-white border-0 transition-all duration-200";
        iframe.srcdoc = slide.html || "";
        container.innerHTML = "";
        container.appendChild(iframe);
      } else if (slide.type === "gdrive") {
        const iframe = document.createElement("iframe");
        iframe.title = slide.title || "Google Drive Preview";
        iframe.src = slide.src || "";
        iframe.setAttribute("allow", "autoplay; fullscreen");
        iframe.setAttribute("referrerpolicy", "no-referrer-when-downgrade");
        iframe.className = "slide-html-frame relative z-10 w-full h-full rounded-xl shadow-lg bg-white border-0 transition-all duration-200";
        container.innerHTML = "";
        container.appendChild(iframe);
      } else if (slide.type === "whiteboard") {
        const paperStyle = slide.paperStyle || "lined";
        const paperClass = paperStyle === "grid"
          ? "wb-paper-grid"
          : paperStyle === "blank"
            ? "wb-paper-blank"
            : "wb-paper-lined";
        const styleTag = paperStyle === "grid"
          ? "Grid Paper"
          : paperStyle === "blank"
            ? "Blank Board"
            : "Lined Paper";
        container.innerHTML = `
          <div class="w-full h-full ${paperClass} rounded-xl shadow-lg border border-slate-300 relative overflow-hidden select-none">
            <div class="absolute top-2.5 right-3.5 px-2.5 py-0.5 rounded-full bg-slate-900/10 text-slate-600 text-[10px] font-bold tracking-wider uppercase pointer-events-none">
              <i class="fa-solid fa-chalkboard mr-1"></i>${escapeHtml(slide.title || "Whiteboard")} • ${styleTag}
            </div>
          </div>
        `;
      } else {
        container.innerHTML = `
          <div class="w-full h-full flex flex-col items-center justify-center text-center p-6 sm:p-12 bg-gradient-to-br from-indigo-600 to-slate-800 rounded-xl text-white shadow-xl border border-indigo-400/30 select-none">
            <span class="inline-block px-3 py-1 bg-white/15 rounded-full text-xs font-semibold mb-4 tracking-wide uppercase">Presentation Slide</span>
            <h2 class="text-2xl sm:text-4xl font-extrabold mb-4 leading-tight">${escapeHtml(slide.heading)}</h2>
            <p class="text-sm sm:text-base text-indigo-100 leading-relaxed max-w-xl">${escapeHtml(slide.body)}</p>
          </div>
        `;
      }
    }

    // ================= UNIVERSAL FULLSCREEN LOGIC =================
    function enterFullscreen(stageEl, onEnterCallback) {
      stageEl.classList.add("is-fullscreen");
      if (onEnterCallback) onEnterCallback(true);

      if (stageEl.requestFullscreen) {
        stageEl.requestFullscreen().catch(() => {});
      } else if (stageEl.webkitRequestFullscreen) {
        stageEl.webkitRequestFullscreen();
      }
    }

    function exitFullscreen(stageEl, onExitCallback) {
      stageEl.classList.remove("is-fullscreen");
      if (onExitCallback) onExitCallback(false);

      if (document.fullscreenElement || document.webkitFullscreenElement) {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      }
    }

    function syncTeacherFullscreenControls() {
      const exitBtn = document.getElementById("btnExitTeacherFs");
      const switcher = document.getElementById("fsModeSwitcher");
      if (isTeacherFullscreen) {
        exitBtn?.classList.remove("hidden");
        switcher?.classList.remove("hidden");
        switcher?.classList.add("flex");
      } else {
        exitBtn?.classList.add("hidden");
        switcher?.classList.add("hidden");
        switcher?.classList.remove("flex");
      }
      updateFullscreenModeSwitcherState();
    }

    document.addEventListener("fullscreenchange", () => {
      if (!document.fullscreenElement) {
        isTeacherFullscreen = false;
        document.getElementById("teacherStage").classList.remove("is-fullscreen");
        syncTeacherFullscreenControls();
        updateFullscreenBanners();

        document.getElementById("studentStage").classList.remove("is-fullscreen");
        document.getElementById("studentFsFloatingBar").classList.add("hidden");
        document.getElementById("studentFsFloatingBar").classList.remove("flex");
        document.getElementById("studentBottomHint").classList.remove("hidden");
      }
    });

    // ================= TEACHER MODE =================
    const teacherStage = document.getElementById("teacherStage");
    const btnExitTeacherFs = document.getElementById("btnExitTeacherFs");

    document.getElementById("btnTeacherFullscreen").addEventListener("click", () => {
      enterFullscreen(teacherStage, () => {
        isTeacherFullscreen = true;
        syncTeacherFullscreenControls();
        updateFullscreenBanners();
        requestAnimationFrame(() => redrawTeacherAnnotations());
      });
    });

    btnExitTeacherFs.addEventListener("click", () => {
      exitFullscreen(teacherStage, () => {
        isTeacherFullscreen = false;
        syncTeacherFullscreenControls();
        updateFullscreenBanners();
        requestAnimationFrame(() => redrawTeacherAnnotations());
      });
    });

    function getTodayTeacherPin() {
      const now = new Date();
      const dd = String(now.getDate()).padStart(2, "0");
      const mm = String(now.getMonth() + 1).padStart(2, "0");
      const yy = String(now.getFullYear()).slice(-2);
      return `${dd}${mm}${yy}`;
    }

    // ================= LIVE ANNOTATION & HIGHLIGHTER ENGINE =================
    let annoTool = "cursor";
    let annoColor = "#EF4444";
    let annoSize = 6;
    let slideAnnotationsMap = {};
    let isDrawingAnno = false;
    let activeStroke = null;
    let annoSyncTimer = null;

    const teacherAnnoCanvas = document.getElementById("teacherAnnotationCanvas");
    const studentAnnoCanvas = document.getElementById("studentAnnotationCanvas");

    function syncAnnotationCanvasResolution(canvasEl) {
      if (!canvasEl) return;
      const rect = canvasEl.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvasEl.width !== w || canvasEl.height !== h) {
        canvasEl.width = w;
        canvasEl.height = h;
      }
    }

    function renderAnnotationsOnCanvas(canvasEl, actions = []) {
      if (!canvasEl) return;
      syncAnnotationCanvasResolution(canvasEl);
      const ctx = canvasEl.getContext("2d");
      if (!ctx) return;
      const w = canvasEl.width;
      const h = canvasEl.height;
      ctx.clearRect(0, 0, w, h);

      (actions || []).forEach((act) => {
        if (!act || !Array.isArray(act.points) || act.points.length === 0) return;
        ctx.save();
        const isHighlight = act.kind === "highlighter";
        ctx.globalAlpha = isHighlight ? 0.36 : 0.96;
        ctx.strokeStyle = act.color || "#EF4444";
        ctx.lineWidth = Math.max(2, (act.size || 6) * (isHighlight ? 3.2 : 1) * (w / 900));
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        ctx.beginPath();
        const p0 = act.points[0];
        ctx.moveTo(p0.x * w, p0.y * h);
        if (act.points.length === 1) {
          ctx.lineTo(p0.x * w + 0.1, p0.y * h + 0.1);
        } else {
          for (let i = 1; i < act.points.length; i++) {
            ctx.lineTo(act.points[i].x * w, act.points[i].y * h);
          }
        }
        ctx.stroke();
        ctx.restore();
      });
    }

    function redrawTeacherAnnotations() {
      const list = slideAnnotationsMap[currentSlideIndex] || [];
      renderAnnotationsOnCanvas(teacherAnnoCanvas, list);
    }

    function syncSlideAnnotationsToFirebase(immediate = false) {
      if (!isTeacherMode || !currentRoom) return;
      const pushData = () => {
        const list = slideAnnotationsMap[currentSlideIndex] || [];
        set(ref(db, `rooms/${currentRoom}/annotations/${currentSlideIndex}`), list).catch((err) => {
          console.warn("Annotation sync error:", err);
        });
      };
      if (immediate) {
        clearTimeout(annoSyncTimer);
        pushData();
      } else {
        clearTimeout(annoSyncTimer);
        annoSyncTimer = setTimeout(pushData, 120);
      }
    }

    function setAnnotationTool(tool) {
      annoTool = tool;
      document.querySelectorAll(".anno-tool-btn").forEach((btn) => {
        const active = btn.dataset.annoTool === tool;
        btn.className = active
          ? "anno-tool-btn px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 text-white flex items-center gap-1.5 transition shadow-sm"
          : "anno-tool-btn px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center gap-1.5 transition";
      });

      if (teacherAnnoCanvas) {
        if (tool === "cursor") {
          teacherAnnoCanvas.classList.add("pointer-events-none");
          teacherAnnoCanvas.style.cursor = "default";
        } else {
          teacherAnnoCanvas.classList.remove("pointer-events-none");
          teacherAnnoCanvas.style.cursor = tool === "eraser" ? "cell" : "crosshair";
          if (tool === "highlighter" && annoColor === "#EF4444") {
            setAnnotationColor("#FACC15");
          }
        }
      }
    }

    function setAnnotationColor(color) {
      annoColor = color;
      document.querySelectorAll(".anno-color-btn").forEach((btn) => {
        if (btn.dataset.annoColor === color) {
          btn.classList.add("ring-2", "ring-offset-1", "ring-slate-800", "scale-110");
        } else {
          btn.classList.remove("ring-2", "ring-offset-1", "ring-slate-800", "scale-110");
        }
      });
    }

    document.querySelectorAll(".anno-tool-btn").forEach((btn) => {
      btn.addEventListener("click", () => setAnnotationTool(btn.dataset.annoTool));
    });

    document.querySelectorAll(".anno-color-btn").forEach((btn) => {
      btn.addEventListener("click", () => setAnnotationColor(btn.dataset.annoColor));
    });

    const annoSizeSliderEl = document.getElementById("annoSizeSlider");
    const annoSizeValueEl = document.getElementById("annoSizeValue");
    if (annoSizeSliderEl) {
      annoSizeSliderEl.addEventListener("input", (e) => {
        annoSize = parseInt(e.target.value, 10) || 6;
        if (annoSizeValueEl) annoSizeValueEl.textContent = `${annoSize}px`;
      });
    }

    document.getElementById("btnAnnoUndo").addEventListener("click", () => {
      const list = slideAnnotationsMap[currentSlideIndex];
      if (!list || list.length === 0) return;
      list.pop();
      redrawTeacherAnnotations();
      syncSlideAnnotationsToFirebase(true);
    });

    document.getElementById("btnAnnoClear").addEventListener("click", () => {
      slideAnnotationsMap[currentSlideIndex] = [];
      redrawTeacherAnnotations();
      syncSlideAnnotationsToFirebase(true);
    });

    function getNormalizedCanvasCoords(canvasEl, clientX, clientY) {
      const rect = canvasEl.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (clientX - rect.left) / Math.max(1, rect.width)));
      const y = Math.min(1, Math.max(0, (clientY - rect.top) / Math.max(1, rect.height)));
      return { x: +x.toFixed(4), y: +y.toFixed(4) };
    }

    function eraseAnnotationAt(pt) {
      const list = slideAnnotationsMap[currentSlideIndex];
      if (!list || list.length === 0) return false;
      const threshold = 0.035;
      const filtered = list.filter((act) => {
        return !(act.points || []).some((p) => Math.hypot(p.x - pt.x, p.y - pt.y) <= threshold);
      });
      if (filtered.length !== list.length) {
        slideAnnotationsMap[currentSlideIndex] = filtered;
        return true;
      }
      return false;
    }

    if (teacherAnnoCanvas) {
      teacherAnnoCanvas.addEventListener("pointerdown", (e) => {
        if (!isTeacherMode || annoTool === "cursor") return;
        e.preventDefault();
        e.stopPropagation();

        const pt = getNormalizedCanvasCoords(teacherAnnoCanvas, e.clientX, e.clientY);
        if (!slideAnnotationsMap[currentSlideIndex]) {
          slideAnnotationsMap[currentSlideIndex] = [];
        }

        isDrawingAnno = true;
        teacherAnnoCanvas.setPointerCapture(e.pointerId);

        if (annoTool === "eraser") {
          if (eraseAnnotationAt(pt)) {
            redrawTeacherAnnotations();
            syncSlideAnnotationsToFirebase(false);
          }
          return;
        }

        activeStroke = {
          kind: annoTool,
          color: annoColor,
          size: annoSize,
          points: [pt]
        };
        slideAnnotationsMap[currentSlideIndex].push(activeStroke);
        redrawTeacherAnnotations();
      });

      teacherAnnoCanvas.addEventListener("pointermove", (e) => {
        if (!isDrawingAnno) return;
        e.preventDefault();
        e.stopPropagation();
        const pt = getNormalizedCanvasCoords(teacherAnnoCanvas, e.clientX, e.clientY);

        if (annoTool === "eraser") {
          if (eraseAnnotationAt(pt)) {
            redrawTeacherAnnotations();
            syncSlideAnnotationsToFirebase(false);
          }
          return;
        }

        if (activeStroke) {
          activeStroke.points.push(pt);
          redrawTeacherAnnotations();
          syncSlideAnnotationsToFirebase(false);
        }
      });

      const finishAnnoStroke = (e) => {
        if (!isDrawingAnno) return;
        isDrawingAnno = false;
        activeStroke = null;
        try { teacherAnnoCanvas.releasePointerCapture(e.pointerId); } catch (_) {}
        syncSlideAnnotationsToFirebase(true);
      };

      teacherAnnoCanvas.addEventListener("pointerup", finishAnnoStroke);
      teacherAnnoCanvas.addEventListener("pointercancel", finishAnnoStroke);
    }

    const handleAnnotationCanvasResize = () => {
      if (isTeacherMode) redrawTeacherAnnotations();
      if (studentAnnoCanvas && window._lastStudentAnnotations) {
        renderAnnotationsOnCanvas(studentAnnoCanvas, window._lastStudentAnnotations);
      }
    };
    window.addEventListener("resize", handleAnnotationCanvasResize);

    if (typeof ResizeObserver !== "undefined") {
      const annoResizeObserver = new ResizeObserver(() => handleAnnotationCanvasResize());
      const tBox = document.getElementById("teacherSlideStageBox");
      const sBox = document.getElementById("studentSlideStageBox");
      if (tBox) annoResizeObserver.observe(tBox);
      if (sBox) annoResizeObserver.observe(sBox);
    }

    document.getElementById("btnStartTeacher").addEventListener("click", async () => {
      const btnStart = document.getElementById("btnStartTeacher");
      const pinInputEl = document.getElementById("inputTeacherPin");
      const pinErrorEl = document.getElementById("teacherPinError");
      const enteredPin = (pinInputEl?.value || "").trim();

      if (enteredPin !== getTodayTeacherPin()) {
        if (pinErrorEl) pinErrorEl.classList.remove("hidden");
        if (pinInputEl) {
          pinInputEl.classList.add("border-rose-500", "animate-shake");
          pinInputEl.value = "";
          pinInputEl.focus();
          setTimeout(() => pinInputEl.classList.remove("animate-shake"), 400);
        }
        showAppNotification({
          type: "error",
          title: "Access Denied",
          message: "Incorrect Teacher PIN. Please check and try again."
        });
        return;
      }

      if (pinErrorEl) pinErrorEl.classList.add("hidden");
      if (pinInputEl) pinInputEl.classList.remove("border-rose-500");

      btnStart.disabled = true;
      btnStart.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Creating Room...`;

      currentRoom = generateRoomCode();
      currentSlideIndex = 0;
      slidesData = [...defaultSlides];
      slideAnnotationsMap = {};
      isTeacherMode = true;

      try {
        await set(ref(db, `rooms/${currentRoom}`), {
          currentSlide: 0,
          slides: slidesData,
          annotations: {},
          createdAt: Date.now()
        });

        document.getElementById("landingView").classList.add("hidden");
        document.getElementById("teacherView").classList.remove("hidden");
        document.getElementById("teacherView").classList.add("flex");
        document.getElementById("navRoomBadge").classList.remove("hidden");
        document.getElementById("navRoomBadge").classList.add("flex");
        document.getElementById("displayRoomCode").textContent = currentRoom;

        setAnnotationTool("cursor");
        updateTeacherUI();
        listenJoinRequests();
        listenHandRaises();
        if (typeof window.updateTrackedTab === "function") {
          window.updateTrackedTab("Live Class (Teacher)", `Room ${currentRoom} • Slide 1`);
        }
        showAppNotification({
          type: "success",
          title: `Room ${currentRoom} Created`,
          message: "Share the 6-character room code with your students to begin."
        });
      } catch (err) {
        showAppNotification({
          type: "error",
          title: "Connection Failed",
          message: "Unable to connect to Firebase Realtime Database. Check your connection or database rules."
        });
        console.error(err);
        isTeacherMode = false;
      } finally {
        btnStart.disabled = false;
        btnStart.innerHTML = `<i class="fa-solid fa-plus"></i> Create New Room`;
      }
    });

    let lastRegularSlideIndex = 0;

    function updateFullscreenModeSwitcherState() {
      const slide = slidesData[currentSlideIndex];
      const isWb = slide && slide.type === "whiteboard";
      const btnSlide = document.getElementById("btnFsSwitchToSlide");
      const btnWb = document.getElementById("btnFsSwitchToWhiteboard");
      if (!btnSlide || !btnWb) return;

      if (isWb) {
        btnSlide.className = "px-2.5 py-1 rounded-lg text-xs font-bold text-slate-300 hover:text-white hover:bg-white/10 flex items-center gap-1.5 transition";
        btnWb.className = "px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-500 text-slate-950 flex items-center gap-1.5 transition shadow-sm";
      } else {
        btnSlide.className = "px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-600 text-white flex items-center gap-1.5 transition shadow-sm";
        btnWb.className = "px-2.5 py-1 rounded-lg text-xs font-bold text-slate-300 hover:text-white hover:bg-white/10 flex items-center gap-1.5 transition";
      }
    }

    function updateWhiteboardToolbarUI(slide) {
      const groupEl = document.getElementById("wbPaperStyleGroup");
      if (!groupEl) return;
      if (slide && slide.type === "whiteboard") {
        groupEl.classList.remove("hidden");
        groupEl.classList.add("flex");
        const activeStyle = slide.paperStyle || "lined";
        document.querySelectorAll(".wb-paper-btn").forEach((btn) => {
          const isMatch = btn.dataset.wbPaper === activeStyle;
          btn.className = isMatch
            ? "wb-paper-btn px-2 py-1 rounded-lg text-[11px] font-bold bg-amber-500 text-white transition shadow-2xs"
            : "wb-paper-btn px-2 py-1 rounded-lg text-[11px] font-bold text-amber-900 hover:bg-amber-200/70 transition";
        });
      } else {
        groupEl.classList.add("hidden");
        groupEl.classList.remove("flex");
      }
    }

    function updateTeacherUI() {
      teacherZoom.reset();
      const container = document.getElementById("teacherSlideContainer");
      const slide = slidesData[currentSlideIndex];
      if (slide && slide.type !== "whiteboard") {
        lastRegularSlideIndex = currentSlideIndex;
      }
      renderSlideContent(container, slide);
      updateWhiteboardToolbarUI(slide);
      updateFullscreenModeSwitcherState();
      requestAnimationFrame(() => redrawTeacherAnnotations());

      document.getElementById("teacherSlideNum").textContent = currentSlideIndex + 1;
      document.getElementById("teacherTotalSlides").textContent = slidesData.length;
      document.getElementById("teacherSlideCaption").textContent = slide?.title || `Slide ${currentSlideIndex + 1}`;
      document.getElementById("btnPrevSlide").disabled = currentSlideIndex === 0;
      document.getElementById("btnNextSlide").disabled = currentSlideIndex >= slidesData.length - 1;
      if (typeof window.updateTrackedModule === "function" && currentRoom) {
        window.updateTrackedModule(`Room ${currentRoom} • ${slide?.title || "Slide " + (currentSlideIndex + 1)}`);
      }
    }

    async function createAndOpenWhiteboard() {
      if (!isTeacherMode || !currentRoom) return;
      const wbCount = slidesData.filter((s) => s.type === "whiteboard").length + 1;
      const newWbSlide = {
        title: `Whiteboard #${wbCount}`,
        type: "whiteboard",
        paperStyle: "lined"
      };

      const insertIdx = currentSlideIndex + 1;
      const updatedSlides = [
        ...slidesData.slice(0, insertIdx),
        newWbSlide,
        ...slidesData.slice(insertIdx)
      ];

      const shiftedAnnotations = {};
      Object.entries(slideAnnotationsMap).forEach(([k, val]) => {
        const numK = parseInt(k, 10);
        if (numK >= insertIdx) {
          shiftedAnnotations[numK + 1] = val;
        } else {
          shiftedAnnotations[numK] = val;
        }
      });

      slidesData = updatedSlides;
      slideAnnotationsMap = shiftedAnnotations;
      currentSlideIndex = insertIdx;

      try {
        await update(ref(db, `rooms/${currentRoom}`), {
          currentSlide: currentSlideIndex,
          slides: slidesData,
          annotations: slideAnnotationsMap
        });
        updateTeacherUI();
        setAnnotationTool("pen");
        setAnnotationColor("#1E293B");
        showAppNotification({
          type: "success",
          title: `${newWbSlide.title} Ready`,
          message: "Lined whiteboard synced to all student screens."
        });
      } catch (err) {
        showAppNotification({
          type: "error",
          title: "Whiteboard Error",
          message: "Failed to sync whiteboard (" + (err?.message || "unknown error") + ")."
        });
      }
    }

    document.getElementById("btnFsSwitchToSlide").addEventListener("click", async () => {
      if (!isTeacherMode || !currentRoom) return;
      const currentSlide = slidesData[currentSlideIndex];
      if (currentSlide && currentSlide.type !== "whiteboard") return;

      let targetIdx = (lastRegularSlideIndex >= 0 && lastRegularSlideIndex < slidesData.length && slidesData[lastRegularSlideIndex]?.type !== "whiteboard")
        ? lastRegularSlideIndex
        : slidesData.findIndex((s) => s.type !== "whiteboard");

      if (targetIdx === -1) {
        showAppNotification({
          type: "info",
          title: "Belum Ada Slide Materi",
          message: "Semua halaman saat ini adalah Whiteboard. Keluar full screen untuk upload PDF/Gambar."
        });
        return;
      }

      currentSlideIndex = targetIdx;
      await update(ref(db, `rooms/${currentRoom}`), { currentSlide: currentSlideIndex });
      updateTeacherUI();
      setAnnotationTool("cursor");
    });

    document.getElementById("btnFsSwitchToWhiteboard").addEventListener("click", async () => {
      if (!isTeacherMode || !currentRoom) return;
      const currentSlide = slidesData[currentSlideIndex];
      if (currentSlide && currentSlide.type === "whiteboard") return;

      // Cari whiteboard terdekat setelah slide ini, atau whiteboard terakhir yang sudah ada; jika belum ada, buat baru
      let existingWbIdx = -1;
      for (let i = currentSlideIndex + 1; i < slidesData.length; i++) {
        if (slidesData[i].type === "whiteboard") {
          existingWbIdx = i;
          break;
        }
      }
      if (existingWbIdx === -1) {
        for (let i = slidesData.length - 1; i >= 0; i--) {
          if (slidesData[i].type === "whiteboard") {
            existingWbIdx = i;
            break;
          }
        }
      }

      if (existingWbIdx !== -1) {
        currentSlideIndex = existingWbIdx;
        await update(ref(db, `rooms/${currentRoom}`), { currentSlide: currentSlideIndex });
        updateTeacherUI();
        setAnnotationTool("pen");
        setAnnotationColor("#1E293B");
      } else {
        await createAndOpenWhiteboard();
      }
    });

    document.getElementById("btnFsNewWhiteboard").addEventListener("click", createAndOpenWhiteboard);

    document.getElementById("btnAddWhiteboard").addEventListener("click", async () => {
      if (!isTeacherMode || !currentRoom) return;
      const wbCount = slidesData.filter((s) => s.type === "whiteboard").length + 1;
      const newWbSlide = {
        title: `Whiteboard #${wbCount}`,
        type: "whiteboard",
        paperStyle: "lined"
      };

      const insertIdx = currentSlideIndex + 1;
      const updatedSlides = [
        ...slidesData.slice(0, insertIdx),
        newWbSlide,
        ...slidesData.slice(insertIdx)
      ];

      // Shift annotation indices after insertIdx so existing drawings stay on their original slides
      const shiftedAnnotations = {};
      Object.entries(slideAnnotationsMap).forEach(([k, val]) => {
        const numK = parseInt(k, 10);
        if (numK >= insertIdx) {
          shiftedAnnotations[numK + 1] = val;
        } else {
          shiftedAnnotations[numK] = val;
        }
      });

      slidesData = updatedSlides;
      slideAnnotationsMap = shiftedAnnotations;
      currentSlideIndex = insertIdx;

      try {
        await update(ref(db, `rooms/${currentRoom}`), {
          currentSlide: currentSlideIndex,
          slides: slidesData,
          annotations: slideAnnotationsMap
        });
        updateTeacherUI();
        setAnnotationTool("pen");
        setAnnotationColor("#1E293B");
        showAppNotification({
          type: "success",
          title: `${newWbSlide.title} Ready`,
          message: "Lined whiteboard added and synced to student screens. Pen tool activated."
        });
      } catch (err) {
        showAppNotification({
          type: "error",
          title: "Whiteboard Error",
          message: "Failed to sync whiteboard (" + (err?.message || "unknown error") + ")."
        });
      }
    });

    document.querySelectorAll(".wb-paper-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const currentSlide = slidesData[currentSlideIndex];
        if (!currentSlide || currentSlide.type !== "whiteboard") return;
        const chosenStyle = btn.dataset.wbPaper || "lined";
        currentSlide.paperStyle = chosenStyle;
        updateTeacherUI();
        if (isTeacherMode && currentRoom) {
          try {
            await update(ref(db, `rooms/${currentRoom}`), {
              slides: slidesData
            });
          } catch (err) {
            console.warn("Paper style sync error:", err);
          }
        }
      });
    });

    function prevSlide() {
      if (currentSlideIndex > 0) {
        currentSlideIndex--;
        update(ref(db, `rooms/${currentRoom}`), { currentSlide: currentSlideIndex });
        updateTeacherUI();
      }
    }

    function nextSlide() {
      if (currentSlideIndex < slidesData.length - 1) {
        currentSlideIndex++;
        update(ref(db, `rooms/${currentRoom}`), { currentSlide: currentSlideIndex });
        updateTeacherUI();
      }
    }

    document.getElementById("btnPrevSlide").addEventListener("click", prevSlide);
    document.getElementById("btnNextSlide").addEventListener("click", nextSlide);

    document.addEventListener("keydown", (e) => {
      if (!isTeacherMode) return;
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    });

    document.getElementById("uploadSlidesInput").addEventListener("change", async (e) => {
      const files = Array.from(e.target.files);
      if (!files.length) return;

      const btnText = document.getElementById("uploadBtnText");
      btnText.textContent = "Processing files...";

      try {
        files.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
        let newSlides = [];

        for (const file of files) {
          if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
            const pdfPages = await extractPdfSlides(file, (curr, total) => {
              btnText.textContent = `Converting PDF (${curr}/${total})...`;
            });
            newSlides = newSlides.concat(pdfPages);
          } else if (file.type.startsWith("image/")) {
            btnText.textContent = `Compressing image...`;
            const compressedBase64 = await compressImage(file);
            newSlides.push({
              title: file.name.replace(/\.[^/.]+$/, ""),
              type: "image",
              src: compressedBase64
            });
          } else if (file.type === "text/html" || /\.(html?|htm)$/i.test(file.name)) {
            btnText.textContent = `Reading HTML presentation...`;
            const htmlSlides = await extractHtmlSlides(file);
            newSlides = newSlides.concat(htmlSlides);
          }
        }

        if (newSlides.length > 0) {
          btnText.textContent = "Sending to room...";
          slidesData = newSlides;
          currentSlideIndex = 0;
          slideAnnotationsMap = {};

          await update(ref(db, `rooms/${currentRoom}`), {
            currentSlide: 0,
            slides: slidesData,
            annotations: {}
          });

          updateTeacherUI();
          showAppNotification({
            type: "success",
            title: "Slides Published",
            message: `${newSlides.length} slide${newSlides.length > 1 ? "s" : ""} synced to all student screens.`
          });
        }
      } catch (err) {
        showAppNotification({
          type: "error",
          title: "Upload Error",
          message: "Failed to process file (" + (err?.message || "unknown error") + "). Ensure it is valid and under size limits."
        });
        console.error(err);
      } finally {
        btnText.textContent = "Upload PDF / Image / HTML";
        e.target.value = "";
      }
    });

    async function handleGoogleDriveLinkSubmit(appendMode = false) {
      if (!isTeacherMode || !currentRoom) return;
      const inputEl = document.getElementById("inputGdriveLink");
      const rawVal = (inputEl?.value || "").trim();
      const parsed = parseGoogleDriveUrl(rawVal);

      if (!parsed) {
        showAppNotification({
          type: "warning",
          title: "Invalid Google Link",
          message: "Paste a valid Google Drive, Docs, Slides, or Sheets URL set to 'Anyone with the link'."
        });
        inputEl?.focus();
        return;
      }

      const newSlide = {
        title: parsed.title,
        type: "gdrive",
        src: parsed.src
      };

      try {
        if (appendMode) {
          slidesData = [...slidesData, newSlide];
          currentSlideIndex = slidesData.length - 1;
          await update(ref(db, `rooms/${currentRoom}`), {
            currentSlide: currentSlideIndex,
            slides: slidesData
          });
        } else {
          slidesData = [newSlide];
          currentSlideIndex = 0;
          slideAnnotationsMap = {};
          await update(ref(db, `rooms/${currentRoom}`), {
            currentSlide: 0,
            slides: slidesData,
            annotations: {}
          });
        }

        if (inputEl) inputEl.value = "";
        updateTeacherUI();
        showAppNotification({
          type: "success",
          title: appendMode ? "Google Slide Added" : "Google Preview Loaded",
          message: `${parsed.title} is now live on student screens.`
        });
      } catch (err) {
        showAppNotification({
          type: "error",
          title: "Sync Failed",
          message: "Could not sync Google Drive preview (" + (err?.message || "unknown error") + ")."
        });
        console.error(err);
      }
    }

    document.getElementById("btnLoadGdrive").addEventListener("click", () => handleGoogleDriveLinkSubmit(false));
    document.getElementById("btnAppendGdrive").addEventListener("click", () => handleGoogleDriveLinkSubmit(true));

    document.getElementById("inputGdriveLink").addEventListener("paste", () => {
      setTimeout(() => {
        const val = (document.getElementById("inputGdriveLink")?.value || "").trim();
        if (parseGoogleDriveUrl(val)) {
          handleGoogleDriveLinkSubmit(false);
        }
      }, 40);
    });

    document.getElementById("btnResetSlides").addEventListener("click", async () => {
      slidesData = [...defaultSlides];
      currentSlideIndex = 0;
      slideAnnotationsMap = {};
      await update(ref(db, `rooms/${currentRoom}`), {
        currentSlide: 0,
        slides: slidesData,
        annotations: {}
      });
      updateTeacherUI();
      showAppNotification({
        type: "info",
        title: "Slides Reset",
        message: "Restored default welcome presentation slides."
      });
    });

    document.getElementById("btnEndClass").addEventListener("click", async () => {
      const confirmed = await showConfirmModal({
        title: "End Live Session?",
        message: "This will disconnect all students and permanently clear all presentation slides and annotations for this room.",
        confirmText: "End Class",
        cancelText: "Keep Active",
        danger: true
      });
      if (confirmed) {
        await remove(ref(db, `rooms/${currentRoom}`));
        location.reload();
      }
    });

    // Global Approve / Decline functions for Waiting Room
    window.approveStudentRequest = (reqId) => {
      update(ref(db, `rooms/${currentRoom}/requests/${reqId}`), { status: "approved" });
      document.querySelector(`[data-req-toast-id="${CSS.escape(reqId)}"]`)?.remove();
    };

    window.declineStudentRequest = (reqId) => {
      update(ref(db, `rooms/${currentRoom}/requests/${reqId}`), { status: "declined" });
      document.querySelector(`[data-req-toast-id="${CSS.escape(reqId)}"]`)?.remove();
    };

    document.getElementById("btnAcceptAll").addEventListener("click", () => {
      const count = pendingRequestsList.length;
      pendingRequestsList.forEach((reqItem) => {
        window.approveStudentRequest(reqItem.id);
      });
      if (count > 0) {
        showAppNotification({
          type: "success",
          title: "All Students Admitted",
          message: `Approved ${count} waiting student${count > 1 ? "s" : ""}.`
        });
      }
    });

    document.getElementById("btnAcceptFsFirst").addEventListener("click", () => {
      if (pendingRequestsList.length > 0) {
        window.approveStudentRequest(pendingRequestsList[0].id);
      }
    });

    document.getElementById("btnDeclineFsFirst").addEventListener("click", () => {
      if (pendingRequestsList.length > 0) {
        window.declineStudentRequest(pendingRequestsList[0].id);
      }
    });

    function listenJoinRequests() {
      const reqRef = ref(db, `rooms/${currentRoom}/requests`);

      onChildAdded(reqRef, (snapshot) => {
        const item = snapshot.val();
        if (item && item.status === "pending") {
          showTeacherToast({
            id: snapshot.key,
            title: "Join Request",
            name: item.name,
            subtitle: `Waiting for approval (${item.time || "now"})`,
            type: "join"
          });
        }
      });

      onValue(reqRef, (snapshot) => {
        const listEl = document.getElementById("joinRequestList");
        const badgeEl = document.getElementById("pendingCountBadge");
        const acceptAllBtn = document.getElementById("btnAcceptAll");
        const data = snapshot.val();

        pendingRequestsList = [];
        if (data) {
          Object.entries(data).forEach(([id, val]) => {
            if (val.status === "pending") {
              pendingRequestsList.push({ id, ...val });
            }
          });
        }

        updateFullscreenBanners();

        if (pendingRequestsList.length === 0) {
          badgeEl.classList.add("hidden");
          acceptAllBtn.classList.add("hidden");
          listEl.innerHTML = `<p class="text-xs text-slate-400 italic text-center py-4">No students waiting to join.</p>`;
          return;
        }

        badgeEl.textContent = pendingRequestsList.length;
        badgeEl.classList.remove("hidden");
        acceptAllBtn.classList.remove("hidden");

        listEl.innerHTML = pendingRequestsList.map((item) => `
          <div class="flex items-center justify-between bg-indigo-50 border border-indigo-200 px-3 py-2 rounded-xl gap-2">
            <div class="min-w-0 flex-1">
              <p class="font-bold text-indigo-950 text-xs truncate">${escapeHtml(item.name)}</p>
              <p class="text-[10px] text-indigo-600">${escapeHtml(item.time || "")}</p>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button onclick="approveStudentRequest('${escapeHtml(item.id)}')" title="Accept Student"
                class="w-7 h-7 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center text-xs shadow-sm transition">
                <i class="fa-solid fa-check"></i>
              </button>
              <button onclick="declineStudentRequest('${escapeHtml(item.id)}')" title="Decline Student"
                class="w-7 h-7 rounded-lg bg-rose-100 hover:bg-rose-600 text-rose-600 hover:text-white flex items-center justify-center text-xs transition">
                <i class="fa-solid fa-xmark"></i>
              </button>
            </div>
          </div>
        `).join("");
      });
    }

    function listenHandRaises() {
      const handsRef = ref(db, `rooms/${currentRoom}/hands`);

      onChildAdded(handsRef, (snapshot) => {
        const item = snapshot.val();
        if (item && item.name) {
          showTeacherToast({
            title: "Hand Raised",
            name: item.name,
            subtitle: `At ${item.time || ""}`,
            type: "hand"
          });
        }
      });

      onValue(handsRef, (snapshot) => {
        const listEl = document.getElementById("handRaiseList");
        const data = snapshot.val();
        if (!data) {
          activeHandsList = [];
          updateFullscreenBanners();
          listEl.innerHTML = `<p class="text-xs text-slate-400 italic text-center py-4">No students have raised their hands yet.</p>`;
          return;
        }
        activeHandsList = Object.values(data);
        updateFullscreenBanners();

        listEl.innerHTML = [...activeHandsList].reverse().map((item) => `
          <div class="flex items-center justify-between bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl">
            <div class="flex items-center gap-2 min-w-0">
              <i class="fa-solid fa-hand text-amber-500 text-xs shrink-0"></i>
              <span class="font-semibold text-amber-900 text-xs truncate">${escapeHtml(item.name)}</span>
            </div>
            <span class="text-[10px] text-amber-600 shrink-0 ml-2">${escapeHtml(item.time || "")}</span>
          </div>
        `).join("");
      });
    }

    document.getElementById("btnClearHands").addEventListener("click", () => {
      remove(ref(db, `rooms/${currentRoom}/hands`));
    });

    document.getElementById("btnClearHandsFs").addEventListener("click", () => {
      remove(ref(db, `rooms/${currentRoom}/hands`));
    });

    // ================= STUDENT MODE =================
    const studentStage = document.getElementById("studentStage");
    const studentFsFloatingBar = document.getElementById("studentFsFloatingBar");
    const studentBottomHint = document.getElementById("studentBottomHint");

    document.getElementById("btnStudentFullscreen").addEventListener("click", () => {
      enterFullscreen(studentStage, () => {
        studentFsFloatingBar.classList.remove("hidden");
        studentFsFloatingBar.classList.add("flex");
        studentBottomHint.classList.add("hidden");
      });
    });

    document.getElementById("btnExitStudentFs").addEventListener("click", () => {
      exitFullscreen(studentStage, () => {
        studentFsFloatingBar.classList.add("hidden");
        studentFsFloatingBar.classList.remove("flex");
        studentBottomHint.classList.remove("hidden");
      });
    });

    document.getElementById("btnJoinStudent").addEventListener("click", async () => {
      const codeInput = document.getElementById("inputRoomCode").value.trim().toUpperCase();
      const nameInput = document.getElementById("inputStudentName").value.trim();

      if (codeInput.length !== 6) {
        showAppNotification({
          type: "warning",
          title: "Invalid Room Code",
          message: "Please enter the 6-character room code provided by your teacher."
        });
        document.getElementById("inputRoomCode").focus();
        return;
      }

      if (!nameInput) {
        showAppNotification({
          type: "warning",
          title: "Name Required",
          message: "Please enter your full name before requesting to join."
        });
        document.getElementById("inputStudentName").focus();
        return;
      }

      const btnJoin = document.getElementById("btnJoinStudent");
      btnJoin.disabled = true;
      btnJoin.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Checking room...`;

      try {
        const roomSnap = await get(ref(db, `rooms/${codeInput}`));
        if (!roomSnap.exists()) {
          showAppNotification({
            type: "error",
            title: "Room Not Found",
            message: `No active classroom found with code "${codeInput}". Double-check with your teacher.`
          });
          btnJoin.disabled = false;
          btnJoin.innerHTML = `<i class="fa-solid fa-right-to-bracket"></i> Request to Join`;
          return;
        }

        currentRoom = codeInput;
        studentName = nameInput;
        const now = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });

        const newReqRef = push(ref(db, `rooms/${currentRoom}/requests`));
        studentRequestId = newReqRef.key;
        await set(newReqRef, {
          name: studentName,
          status: "pending",
          time: now
        });

        document.getElementById("landingView").classList.add("hidden");
        document.getElementById("studentWaitingView").classList.remove("hidden");
        document.getElementById("studentWaitingView").classList.add("flex");
        document.getElementById("waitingStudentNameDisplay").textContent = studentName;
        document.getElementById("waitingRoomCodeDisplay").textContent = currentRoom;

        let admitted = false;
        onValue(newReqRef, (reqSnap) => {
          const reqData = reqSnap.val();
          if (!reqData) {
            if (!admitted) {
              showAppNotification({
                type: "info",
                title: "Session Closed",
                message: "The session ended or your join request was removed."
              });
              setTimeout(() => location.reload(), 1600);
            }
            return;
          }

          if (reqData.status === "declined") {
            showAppNotification({
              type: "error",
              title: "Request Declined",
              message: "Your request to join this room was declined by the teacher."
            });
            remove(newReqRef);
            setTimeout(() => location.reload(), 1800);
          } else if (reqData.status === "approved" && !admitted) {
            admitted = true;
            showAppNotification({
              type: "success",
              title: "Admitted to Class!",
              message: `Welcome, ${studentName}. Your screen is now synced.`
            });
            startStudentLiveSync();
          }
        });
      } catch (err) {
        showAppNotification({
          type: "error",
          title: "Connection Error",
          message: "Failed to send join request. Please check your internet connection."
        });
        console.error(err);
        btnJoin.disabled = false;
        btnJoin.innerHTML = `<i class="fa-solid fa-right-to-bracket"></i> Request to Join`;
      }
    });

    document.getElementById("btnCancelJoinRequest").addEventListener("click", async () => {
      if (currentRoom && studentRequestId) {
        await remove(ref(db, `rooms/${currentRoom}/requests/${studentRequestId}`));
      }
      location.reload();
    });

    function startStudentLiveSync() {
      const roomRef = ref(db, `rooms/${currentRoom}`);
      let initialized = false;

      onValue(roomRef, (snapshot) => {
        const data = snapshot.val();
        if (!data) {
          showAppNotification({
            type: "info",
            title: "Class Ended",
            message: "The teacher has ended this presentation session."
          });
          setTimeout(() => location.reload(), 1700);
          return;
        }

        if (!initialized) {
          initialized = true;
          document.getElementById("studentWaitingView").classList.add("hidden");
          document.getElementById("studentWaitingView").classList.remove("flex");
          document.getElementById("studentView").classList.remove("hidden");
          document.getElementById("studentView").classList.add("flex");
          document.getElementById("navRoomBadge").classList.remove("hidden");
          document.getElementById("navRoomBadge").classList.add("flex");
          document.getElementById("displayRoomCode").textContent = currentRoom;
        }

        studentZoom.reset();
        const idx = data.currentSlide || 0;
        const slides = data.slides || defaultSlides;
        renderSlideContent(document.getElementById("studentSlideContainer"), slides[idx]);
        const slideAnnos = (data.annotations && data.annotations[idx]) ? data.annotations[idx] : [];
        window._lastStudentAnnotations = slideAnnos;
        requestAnimationFrame(() => {
          renderAnnotationsOnCanvas(studentAnnoCanvas, slideAnnos);
          requestAnimationFrame(() => renderAnnotationsOnCanvas(studentAnnoCanvas, slideAnnos));
        });
        document.getElementById("studentSlideNum").textContent = idx + 1;
        document.getElementById("studentTotalSlides").textContent = slides.length;
        if (typeof window.updateTrackedModule === "function") {
          window.updateTrackedModule(`Room ${currentRoom} • Slide ${idx + 1}`);
        }
      });
    }

    function triggerRaiseHand() {
      const btnNormal = document.getElementById("btnRaiseHand");
      const btnFloat = document.getElementById("btnFloatingRaiseHand");
      const now = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });

      push(ref(db, `rooms/${currentRoom}/hands`), {
        name: studentName,
        time: now
      });

      showAppNotification({
        type: "success",
        title: "Hand Raised",
        message: "Your teacher has been notified."
      });

      btnNormal.innerHTML = `<i class="fa-solid fa-check"></i> <span>Sent!</span>`;
      btnFloat.innerHTML = `<i class="fa-solid fa-check text-emerald-300"></i>`;
      btnNormal.disabled = true;
      btnFloat.disabled = true;

      setTimeout(() => {
        btnNormal.innerHTML = `<i class="fa-solid fa-hand"></i> <span>Raise Hand</span>`;
        btnFloat.innerHTML = `<i class="fa-solid fa-hand text-amber-200 group-hover:text-white transition-colors"></i>`;
        btnNormal.disabled = false;
        btnFloat.disabled = false;
      }, 4000);
    }

    document.getElementById("btnRaiseHand").addEventListener("click", triggerRaiseHand);
    document.getElementById("btnFloatingRaiseHand").addEventListener("click", triggerRaiseHand);

    window.copyRoomCode = () => {
      navigator.clipboard.writeText(currentRoom);
      showAppNotification({
        type: "success",
        title: "Room Code Copied",
        message: `Code "${currentRoom}" copied to clipboard.`
      });
    };
