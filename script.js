/**
 * ============================================================================
 * TEMA LUXURY 01 (VIDEO BACKGROUND) - SCRIPT & GOOGLE SPREADSHEET RSVP
 * ============================================================================
 *
 * CARA MENGHUBUNGKAN RSVP KE GOOGLE SPREADSHEET:
 * 1. Buka file `google-apps-script.js` di folder ini dan ikuti petunjuk singkat
 *    untuk Deploy sebagai Web App di Google Spreadsheet Anda.
 * 2. Paste URL Web App Google Apps Script Anda (`https://script.google.com/macros/s/.../exec`)
 *    ke variabel `GOOGLE_SHEETS_WEBAPP_URL` di bawah ini.
 * 3. Selama URL belum diisi (atau saat testing offline), ucapan & RSVP tetap
 *    tersimpan otomatis di browser (localStorage) + langsung tampil di daftar ucapan.
 */

const GOOGLE_SHEETS_WEBAPP_URL = ""; // <-- PASTE URL WEB APP GOOGLE SPREADSHEET DI SINI

// Initial 10 comments from https://zaavitme.my.id/l01-vb/?to=Tamu+Undangan
const INITIAL_COMMENTS = [
  { nama: "Awaa", ucapan: "Bagus banget😍 & admin nya gercep bangett", kehadiran: "Hadir" },
  { nama: "Nira", ucapan: "Bagus ya deesainnya simple mewah elegan", kehadiran: "Hadir" },
  { nama: "kiki", ucapan: "responsif tidak berat loadingnya", kehadiran: "Hadir" },
  { nama: "syara", ucapan: "cakeup🥹", kehadiran: "Hadir" },
  { nama: "Citra", ucapan: "Bagus banget", kehadiran: "Hadir" },
  { nama: "Milla", ucapan: "Cakep banget undangan digital nya", kehadiran: "Hadir" },
  { nama: "Syifa", ucapan: "bagus bgt", kehadiran: "Hadir" },
  { nama: "Anto&Widia", ucapan: "Semoga yang mau nikah jadi keluarga yg samawa yaa aamiin🙏", kehadiran: "Hadir" },
  { nama: "Alfa dan dwi", ucapan: "Minta doanya yahh🙏", kehadiran: "Hadir" },
  { nama: "Aiii", ucapan: "Bagus banget", kehadiran: "Hadir" }
];

document.addEventListener("DOMContentLoaded", () => {
  // ---------------------------------------------------------------------------
  // 1. PARSE GUEST NAME FROM URL QUERY (?to=Nama+Tamu)
  // ---------------------------------------------------------------------------
  const params = new URLSearchParams(window.location.search);
  const guestParam = params.get("to");
  const guestName = guestParam && guestParam.trim() !== "" ? guestParam.trim() : "Tamu Undangan";

  const guestDisplay = document.getElementById("guest-name-display");
  const rsvpNameInput = document.getElementById("rsvp-name");
  if (guestDisplay) guestDisplay.textContent = guestName;
  if (rsvpNameInput) rsvpNameInput.value = guestName;

  // Lock page scrolling while cover is closed
  document.body.classList.add("locked");

  // ---------------------------------------------------------------------------
  // 2. "BUKA UNDANGAN" COVER TRANSITION & VIDEO/AUDIO AUTOPLAY
  // ---------------------------------------------------------------------------
  const coverSection = document.getElementById("cover");
  const openBtn = document.getElementById("open-invitation-btn");
  const audioContainer = document.getElementById("wds-audio-container");
  const muteSoundWrapper = document.getElementById("mute-sound");
  const bgVideo = document.getElementById("bg-video");
  const bgMusic = document.getElementById("bg-music");

  // Perlambat video latar agar terasa sinematik dan pas dengan lagu.
  // Ubah angka ini untuk menyetel kecepatan (1 = normal, 0.5 = setengah).
  const BG_VIDEO_RATE = 1.0;
  if (bgVideo) {
    const applyVideoRate = () => { bgVideo.playbackRate = BG_VIDEO_RATE; };
    applyVideoRate();
    bgVideo.addEventListener("loadedmetadata", applyVideoRate);
    bgVideo.addEventListener("play", applyVideoRate);
  }

  function syncAudioControl() {
    if (!audioContainer || !bgMusic || !muteSoundWrapper) return;
    const playing = !bgMusic.paused && !bgMusic.error;
    muteSoundWrapper.classList.toggle("paused", !playing);
    audioContainer.setAttribute("aria-pressed", String(playing));
    const label = playing ? "Jeda musik" : "Putar musik";
    audioContainer.setAttribute("aria-label", label);
    audioContainer.title = label;
  }
  if (bgMusic) {
    ["play", "pause", "error"].forEach((event) => bgMusic.addEventListener(event, syncAudioControl));
    syncAudioControl();
  }

  if (openBtn && coverSection) {
    let opening = false;
    openBtn.addEventListener("click", () => {
      if (opening) return;
      opening = true;
      coverSection.classList.add("untying");
      animateRibbon();
      setTimeout(() => {
        coverSection.classList.add("opened");
        document.body.classList.remove("locked");
        openBtn.disabled = true;
        const heading = document.querySelector("#sec-hero h1, #sec-hero h2");
        if (heading) {
          heading.setAttribute("tabindex", "-1");
          heading.focus({ preventScroll: true });
        }
        checkScrollAnimations();
      }, 1000);

      // Slide in floating audio disc
      if (audioContainer) {
        audioContainer.classList.remove("slide-right");
        audioContainer.classList.add("slide-left");
      }

      // Ensure background video plays
      if (bgVideo) {
        bgVideo.play().catch(() => {});
      }

      // Play background audio if src is configured
      if (bgMusic && bgMusic.getAttribute("src")) {
        bgMusic.play().catch(syncAudioControl);
      }

      // Trigger scroll animations in Hero immediately
      setTimeout(checkScrollAnimations, 150);
    });
  }

  function animateRibbon() {
    // Pull one free end through the knot; the loops collapse into loose strands.
    const frames = [
      { at: 0, left: [225,75,200,33,141,22,143,52,145,84,197,85,225,75], right: [225,75,250,33,309,22,307,52,305,84,253,85,225,75], tail: [225,75,252,91,251,119,273,142] },
      { at: .22, left: [225,75,203,38,150,28,151,55,153,81,200,84,225,75], right: [225,75,244,44,282,39,281,58,280,79,248,81,225,75], tail: [225,75,263,85,286,108,316,116] },
      { at: .5, left: [225,75,211,50,179,44,180,61,181,79,208,80,225,75], right: [225,75,229,65,240,62,241,68,242,76,231,77,225,75], tail: [225,75,285,73,321,89,363,92] },
      { at: .69, left: [225,75,218,66,205,61,205,70,207,77,220,78,225,75], right: [225,75,241,72,261,69,278,73,302,78,334,81,366,86], tail: [225,75,286,69,345,77,401,80] },
      { at: 1, left: [210,75,183,69,158,68,132,75,107,85,69,83,32,91], right: [239,75,263,69,289,67,313,73,341,82,379,81,418,90], tail: [239,75,298,68,361,72,422,78] }
    ];
    const start = performance.now();
    const draw = (now) => {
      const progress = Math.min((now - start) / 950, 1);
      const index = Math.min(frames.findIndex((frame) => frame.at > progress), frames.length - 1);
      const next = frames[index < 0 ? frames.length - 1 : index];
      const previous = frames[Math.max(0, frames.indexOf(next) - 1)];
      const fraction = Math.min(1, (progress - previous.at) / (next.at - previous.at));
      // Time-aware Hermite tangents keep velocity continuous through each pose.
      const segment = frames.indexOf(next) - 1;
      const before = frames[Math.max(0, segment - 1)];
      const after = frames[Math.min(frames.length - 1, segment + 2)];
      const t = fraction;
      const duration = next.at - previous.at;
      for (const [key, id] of [['left','bow-loop-left'], ['right','bow-loop-right'], ['tail','bow-tail-right']]) {
        const values = previous[key].map((value, i) => {
          const incoming = segment === 0 ? 0 : (next[key][i] - before[key][i]) / (next.at - before.at);
          const outgoing = segment === frames.length - 2 ? 0 : (after[key][i] - value) / (after.at - previous.at);
          return (2*t*t*t - 3*t*t + 1)*value + (t*t*t - 2*t*t + t)*duration*incoming
            + (-2*t*t*t + 3*t*t)*next[key][i] + (t*t*t - t*t)*duration*outgoing;
        });
        // The free fabric lags behind the pull, then settles as the knot releases.
        const flutter = Math.sin(progress * Math.PI * 3.2) * Math.sin(progress * Math.PI) * 6;
        for (let i = 3; i < values.length; i += 2) values[i] += flutter * (i / values.length);
        const pairs = [];
        for (let i = 0; i < values.length; i += 2) pairs.push(`${values[i]},${values[i + 1]}`);
        document.getElementById(id).setAttribute('d', `M ${pairs[0]} C ${pairs.slice(1,4).join(' ')}${pairs.length > 4 ? ' C ' + pairs.slice(4).join(' ') : ''}`);
      }
      const sway = Math.sin(progress * Math.PI * 2.5) * Math.sin(progress * Math.PI);
      document.getElementById('bow-tail-left').setAttribute('d',
        `M 225 75 C ${201 - progress * 12} ${88 + sway * 9} ${202 - progress * 25} ${117 + sway * 13} ${181 - progress * 42} ${143 - progress * 18}`);
      if (progress < 1) requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  // Floating Audio Disc Toggle
  if (audioContainer && muteSoundWrapper) {
    audioContainer.addEventListener("click", () => {
      if (!bgMusic || !bgMusic.getAttribute("src")) return;
      if (bgMusic.paused) bgMusic.play().catch(syncAudioControl);
      else bgMusic.pause();
    });
    audioContainer.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        audioContainer.click();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 3. COUNTDOWN TIMERS (Target: 28 December 2027 08:00:00 WIB)
  // ---------------------------------------------------------------------------
  const targetDate = new Date("2026-12-27T14:00:00+07:00").getTime();

  function updateCountdowns() {
    const now = Date.now();
    const diff = Math.max(0, targetDate - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.querySelectorAll(".cd-days").forEach((el) => (el.textContent = days));
    document.querySelectorAll(".cd-hours").forEach((el) => (el.textContent = String(hours).padStart(2, "0")));
    document.querySelectorAll(".cd-minutes").forEach((el) => (el.textContent = String(minutes).padStart(2, "0")));
    document.querySelectorAll(".cd-seconds").forEach((el) => (el.textContent = String(seconds).padStart(2, "0")));
  }

  updateCountdowns();
  setInterval(updateCountdowns, 1000);

  // ---------------------------------------------------------------------------
  // 4. BACKGROUND SLIDESHOWS & PHOTO CAROUSELS
  // ---------------------------------------------------------------------------
  function initSlideshow(containerId, selector, intervalMs) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const slides = container.querySelectorAll(selector);
    if (slides.length <= 1) return;
    let idx = 0;
    setInterval(() => {
      slides[idx].classList.remove("active");
      idx = (idx + 1) % slides.length;
      slides[idx].classList.add("active");
    }, intervalMs);
  }

  initSlideshow("desktop-slideshow", ".kb-slide", 4500);
  initSlideshow("save-date-slideshow", ".sd-slide", 4000);
  initSlideshow("thanks-slideshow", ".kb-slide", 4500);

  // Couple & Event 2-photo carousels
  document.querySelectorAll(".person-carousel").forEach((carousel) => {
    const imgs = carousel.querySelectorAll(".carousel-img");
    if (imgs.length <= 1) return;
    let idx = 0;
    setInterval(() => {
      imgs[idx].classList.remove("active");
      idx = (idx + 1) % imgs.length;
      imgs[idx].classList.add("active");
    }, 3500);
  });

  // ---------------------------------------------------------------------------
  // 5. UNITE GALLERY SLIDER & LIGHTBOX (Momen Bahagia)
  // ---------------------------------------------------------------------------
  const mainImg = document.getElementById("ug-main-img");
  const thumbs = Array.from(document.querySelectorAll(".ug-thumb"));
  const prevBtn = document.getElementById("ug-prev");
  const nextBtn = document.getElementById("ug-next");
  const stripToggle = document.getElementById("ug-strip-toggle");
  const thumbStrip = document.getElementById("ug-thumb-strip");
  const fullscreenBtn = document.getElementById("ug-fullscreen-btn");
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  let selectedTile;
  const momentTiles = Array.from(document.querySelectorAll('.moment-tile'));
  const momentsGrid = document.querySelector('.moments-grid');
  let momentIndex = 0;
  let momentsVisible = false;
  let momentsTimer;
  function showMoment(index) {
    if (!momentTiles.length) return;
    momentIndex = (index + momentTiles.length) % momentTiles.length;
    momentTiles.forEach((tile, i) => {
      const featured = i === momentIndex;
      if (tile.classList.contains('is-featured') && !featured) {
        tile.classList.add('is-leaving');
        setTimeout(() => tile.classList.remove('is-leaving'), 2600);
      }
      tile.dataset.slot = String((i % 6) + 1);
      tile.classList.toggle('is-featured', featured);
    });
  }
  function scheduleMoments() {
    clearTimeout(momentsTimer);
    if (!momentsVisible || document.hidden || document.body.classList.contains('gallery-open')) return;
    momentsTimer = setTimeout(() => { showMoment(momentIndex + 1); scheduleMoments(); }, 4500);
  }
  if (momentsGrid && momentTiles.length) {
    // Load the small web images before they move from the background to the front.
    momentTiles.forEach((tile) => { tile.querySelector('img').loading = 'eager'; });
    momentsGrid.classList.add('is-slideshow');
    showMoment(0);
    new IntersectionObserver(([entry]) => {
      momentsVisible = entry.isIntersecting;
      scheduleMoments();
    }, { threshold: .15 }).observe(momentsGrid);
    document.addEventListener('visibilitychange', scheduleMoments);
    momentsGrid.addEventListener('focusin', () => clearTimeout(momentsTimer));
    momentsGrid.addEventListener('focusout', scheduleMoments);
    momentsGrid.addEventListener('pointerenter', () => clearTimeout(momentsTimer));
    momentsGrid.addEventListener('pointerleave', scheduleMoments);
  }
  document.querySelectorAll('.moment-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      if (!lightboxModal || !lightboxImg) return;
      selectedTile = tile;
      const image = tile.querySelector('img');
      lightboxImg.src = image.src;
      lightboxImg.alt = image.alt;
      lightboxModal.classList.add('open');
      document.body.classList.add('gallery-open');
      clearTimeout(momentsTimer);
      lightboxClose.focus();
    });
  });
  function restoreGalleryFocus() {
    document.body.classList.remove('gallery-open');
    if (selectedTile) selectedTile.focus({ preventScroll: true });
    scheduleMoments();
  }
  document.addEventListener('keydown', (event) => {
    if (!lightboxModal || !lightboxModal.classList.contains('open')) return;
    if (event.key === 'Escape') lightboxClose.click();
    if (event.key === 'Tab') { event.preventDefault(); lightboxClose.focus(); }
  });

  let currentGalIndex = 0;

  function showGalleryImage(index) {
    if (!thumbs.length || !mainImg) return;
    currentGalIndex = (index + thumbs.length) % thumbs.length;
    const targetThumb = thumbs[currentGalIndex];
    const src = targetThumb.getAttribute("data-src");

    mainImg.style.opacity = "0.25";
    setTimeout(() => {
      mainImg.src = src;
      mainImg.style.opacity = "1";
    }, 150);

    thumbs.forEach((t) => t.classList.remove("active"));
    targetThumb.classList.add("active");
    targetThumb.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  thumbs.forEach((thumb, idx) => {
    thumb.addEventListener("click", () => showGalleryImage(idx));
  });

  if (prevBtn) prevBtn.addEventListener("click", () => showGalleryImage(currentGalIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => showGalleryImage(currentGalIndex + 1));

  if (stripToggle && thumbStrip) {
    stripToggle.addEventListener("click", () => {
      thumbStrip.classList.toggle("collapsed");
    });
  }

  if (fullscreenBtn && lightboxModal && lightboxImg && mainImg) {
    fullscreenBtn.addEventListener("click", () => {
      lightboxImg.src = mainImg.src;
      lightboxModal.classList.add("open");
    });
  }

  if (lightboxClose && lightboxModal) {
    lightboxClose.addEventListener("click", () => {
      lightboxModal.classList.remove("open");
      restoreGalleryFocus();
    });
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove("open");
        restoreGalleryFocus();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 6. WEDDING GIFT COLLAPSIBLE & COPY REKENING
  // ---------------------------------------------------------------------------
  const btnToggleGift = document.getElementById("btn-toggle-gift");
  const secGift = document.getElementById("sec_gift");

  if (btnToggleGift && secGift) {
    btnToggleGift.addEventListener("click", () => {
      secGift.classList.toggle("expanded");
    });
  }

  document.querySelectorAll(".btn-copy").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const textToCopy = btn.getAttribute("data-copy");
      if (!textToCopy) return;
      const span = btn.querySelector("span");
      const originalLabel = span ? span.textContent : "Salin";

      try {
        await navigator.clipboard.writeText(textToCopy);
      } catch {
        const tempInput = document.createElement("textarea");
        tempInput.value = textToCopy;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      if (span) {
        span.textContent = "Tersalin!";
        setTimeout(() => {
          span.textContent = originalLabel;
        }, 1800);
      }
    });
  });

  // ---------------------------------------------------------------------------
  // 7. SCROLL-TRIGGERED ANIMATIONS (.inv-*)
  // ---------------------------------------------------------------------------
  const animatedEls = document.querySelectorAll(
    ".inv-atas, .inv-bawah, .inv-kiri, .inv-kanan, .inv-zoom-in, .inv-zoom-out"
  );

  function checkScrollAnimations() {
    const triggerBottom = window.innerHeight * 0.92;
    animatedEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < triggerBottom && rect.bottom > 0) {
        el.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", checkScrollAnimations, { passive: true });
  checkScrollAnimations();

  // ---------------------------------------------------------------------------
  // 8. RSVP & UCAPAN -> GOOGLE SPREADSHEET INTEGRATION
  // ---------------------------------------------------------------------------
  const optPresent = document.getElementById("optPresent");
  const optNotpresent = document.getElementById("optNotpresent");
  const attendanceInput = document.getElementById("rsvp-attendance");
  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpSubmitBtn = document.getElementById("rsvp-submit-btn");
  const rsvpStatusMsg = document.getElementById("rsvp-status-msg");
  const commentsListEl = document.getElementById("rsvp-comments-list");

  const LOCAL_STORAGE_KEY = "ari_wedding_rsvp_comments_v1";

  // Toggle Hadir / Tidak Hadir buttons
  if (optPresent && optNotpresent && attendanceInput) {
    optPresent.addEventListener("click", () => {
      optPresent.classList.add("active");
      optNotpresent.classList.remove("active");
      attendanceInput.value = "Hadir";
    });

    optNotpresent.addEventListener("click", () => {
      optNotpresent.classList.add("active");
      optPresent.classList.remove("active");
      attendanceInput.value = "Tidak Hadir";
    });
  }

  function getSavedLocalComments() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [];
  }

  function saveLocalComment(entry) {
    try {
      const current = getSavedLocalComments();
      current.unshift(entry);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(current));
    } catch {}
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderComments(list) {
    if (!commentsListEl) return;
    commentsListEl.innerHTML = list
      .map(
        (item) => `
        <li class="saic-comment-item">
          <div class="saic-commenter-header">
            <span class="saic-commenter-name">${escapeHtml(item.nama)}</span>
            ${
              item.kehadiran
                ? `<span class="saic-badge-attendance">${escapeHtml(item.kehadiran)}</span>`
                : ""
            }
          </div>
          <p class="saic-comment-text">${escapeHtml(item.ucapan)}</p>
        </li>
      `
      )
      .join("");
  }

  async function loadAllComments() {
    try {
      const entries = await window.weddingRsvp.list();
      renderComments(entries);
      if (commentsListEl && entries.length === 0) {
        commentsListEl.innerHTML = '<li class="saic-comment-item">Belum ada ucapan. Jadilah yang pertama memberikan doa.</li>';
      }
    } catch (error) {
      console.error('Gagal memuat ucapan:', error);
      if (commentsListEl) commentsListEl.innerHTML = '<li class="saic-comment-item">Ucapan belum dapat dimuat. Silakan coba lagi nanti.</li>';
    }
  }

  loadAllComments();

  if (rsvpForm) {
    rsvpForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (rsvpSubmitBtn.disabled) return;
      const nama = document.getElementById("rsvp-name").value.trim();
      const messageInput = document.getElementById("rsvp-message");
      const ucapan = messageInput.value.trim();
      const kehadiran = attendanceInput ? attendanceInput.value : "Hadir";
      if (!nama || nama.length > 100 || ucapan.length > 2000 || !["Hadir", "Tidak Hadir"].includes(kehadiran)) {
        rsvpStatusMsg.textContent = "Isi nama maksimal 100 karakter dan ucapan maksimal 2.000 karakter.";
        return;
      }
      rsvpSubmitBtn.disabled = true;
      rsvpSubmitBtn.textContent = "Mengirim...";
      rsvpStatusMsg.textContent = "";
      try {
        await window.weddingRsvp.send({ nama, ucapan, kehadiran });
        rsvpStatusMsg.textContent = "Terima kasih! Konfirmasi kehadiran dan ucapan Anda berhasil tersimpan.";
        messageInput.value = "";
        await loadAllComments();
      } catch (error) {
        console.error('Gagal mengirim RSVP:', error);
        rsvpStatusMsg.textContent = "Belum berhasil dikirim. Periksa koneksi lalu coba lagi. Isian Anda tetap tersedia.";
      } finally {
        rsvpSubmitBtn.disabled = false;
        rsvpSubmitBtn.textContent = "Kirim";
      }
    });
  }
});
