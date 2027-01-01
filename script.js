(function () {
  const CFG = window.GIFT_CONFIG || {};

  // ==========================================================================
  // 1. POPULATE FAIRY BULBS & FLOATING 3D BALLOONS
  // ==========================================================================
  const bulbsWrap = document.getElementById("fairy-bulbs");
  const bulbColors = ["pink", "cyan", "gold", "violet"];
  for (let i = 0; i < 18; i++) {
    const b = document.createElement("span");
    b.className = "bulb " + bulbColors[i % bulbColors.length];
    bulbsWrap.appendChild(b);
  }

  const balloonsWrap = document.getElementById("balloons-layer");
  const balloonSpecs = [
    { left: "4%", size: 42, dur: 19, delay: 0, tone: "ruby" },
    { left: "13%", size: 34, dur: 23, delay: 5, tone: "amethyst" },
    { left: "78%", size: 36, dur: 21, delay: 2, tone: "amethyst" },
    { left: "89%", size: 52, dur: 17, delay: 1, tone: "ruby" },
    { left: "93%", size: 38, dur: 24, delay: 9, tone: "amethyst" },
    { left: "8%", size: 48, dur: 22, delay: 12, tone: "ruby" }
  ];
  balloonSpecs.forEach((s) => {
    const el = document.createElement("div");
    el.className = "floating-balloon " + s.tone;
    el.style.left = s.left;
    el.style.setProperty("--b-size", s.size + "px");
    el.style.setProperty("--b-dur", s.dur + "s");
    el.style.setProperty("--b-delay", s.delay + "s");
    balloonsWrap.appendChild(el);
  });

  // ==========================================================================
  // 2. HYDRATE CONTENT FROM config.js
  // ==========================================================================
  if (CFG.intro) {
    document.getElementById("intro-heading").textContent = CFG.intro.heading;
    document.getElementById("intro-prompt").textContent = CFG.intro.prompt;
    document.getElementById("intro-garland").style.display = CFG.intro.showEmojiGarland ? "block" : "none";
  }

  if (CFG.hub) {
    document.getElementById("hub-eyebrow").textContent = CFG.hub.eyebrow;
    document.getElementById("hub-heading").textContent = CFG.hub.heading;
    document.getElementById("hub-year").textContent = CFG.hub.year;
    document.getElementById("hub-prompt").textContent = CFG.hub.prompt;
    if (CFG.hub.tabs) {
      document.getElementById("label-tab-letter").textContent = CFG.hub.tabs.letter;
      document.getElementById("label-tab-memories").textContent = CFG.hub.tabs.memories;
      document.getElementById("label-tab-flower").textContent = CFG.hub.tabs.flower;
      document.getElementById("label-tab-song").textContent = CFG.hub.tabs.song;
    }
  }

  if (CFG.letter) {
    document.getElementById("letter-page-title").textContent = CFG.letter.pageTitle;
    document.getElementById("letter-salutation").textContent = CFG.letter.salutation;
    const pWrap = document.getElementById("letter-paragraphs");
    pWrap.innerHTML = "";
    (CFG.letter.paragraphs || []).forEach((txt) => {
      const p = document.createElement("p");
      p.textContent = txt;
      pWrap.appendChild(p);
    });
    document.getElementById("letter-signoff").textContent = CFG.letter.signOff;
  }

  if (CFG.flower) {
    document.getElementById("flower-page-title").textContent = CFG.flower.pageTitle;
    if (CFG.flower.bouquetImage) {
      document.getElementById("flower-hero-img").src = CFG.flower.bouquetImage;
      document.getElementById("hub-flower-thumb").src = CFG.flower.bouquetImage;
    }
    const leftCol = document.getElementById("flower-left-notes");
    const rightCol = document.getElementById("flower-right-notes");
    (CFG.flower.leftNotes || []).forEach((note) => {
      const d = document.createElement("div");
      d.className = "flower-note-card";
      d.textContent = note;
      leftCol.appendChild(d);
    });
    (CFG.flower.rightNotes || []).forEach((note) => {
      const d = document.createElement("div");
      d.className = "flower-note-card";
      d.textContent = note;
      rightCol.appendChild(d);
    });
  }

  if (CFG.song) {
    document.getElementById("song-page-title").textContent = CFG.song.pageTitle;
    document.getElementById("song-card-heading").textContent = CFG.song.cardHeading;
    document.getElementById("song-card-sub").textContent = CFG.song.cardSubheading;
    document.getElementById("song-pill-label").textContent =
      CFG.song.songTitle + " — " + CFG.song.artist;
    document.getElementById("song-footer-note").textContent = CFG.song.footerNote;
    if (CFG.song.albumCover) {
      document.getElementById("song-album-img").src = CFG.song.albumCover;
      document.getElementById("hub-song-thumb").src = CFG.song.albumCover;
    }
  }

  // ==========================================================================
  // 3. MUSIC PLAYER (REAL TRACK AUDIO -> YOUTUBE STREAM -> D-MAJOR FALLBACK)
  // ==========================================================================
  const bgAudio = document.getElementById("bg-audio");
  const musicBtn = document.getElementById("music-toggle-btn");
  const musicText = document.getElementById("music-toggle-text");
  const musicIcon = document.getElementById("music-toggle-icon");

  // Our Song section player controls
  const albumCoverTrigger = document.getElementById("album-cover-play-trigger");
  const albumBadgeIcon = document.getElementById("album-badge-icon");
  const songMainPlayBtn = document.getElementById("btn-song-main-play");
  const songMainPlayIcon = document.getElementById("song-main-play-icon");
  const songMainPlayLabel = document.getElementById("song-main-play-label");
  const songPlayToggleBtn = document.getElementById("btn-song-play-toggle");
  const songPillIcon = document.getElementById("song-pill-icon");
  const songPlayerTime = document.getElementById("song-player-time");
  const songProgressSlider = document.getElementById("song-progress-slider");

  let isMusicPlaying = false;
  let audioCtx = null;
  let chimeTimer = null;
  let ytPlayer = null;
  let ytReady = false;
  let ytFailed = false;

  const activeAudioSrc =
    (CFG.song && (CFG.song.audioFile || CFG.song.previewAudioFile)) || "";

  if (activeAudioSrc) {
    bgAudio.src = activeAudioSrc;
  } else if (CFG.song && CFG.song.youtubeEmbedId) {
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
    window.onYouTubeIframeAPIReady = function () {
      ytPlayer = new window.YT.Player("yt-bg-player", {
        height: "1",
        width: "1",
        videoId: CFG.song.youtubeEmbedId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: CFG.song.youtubeEmbedId,
          start: CFG.song.youtubeStartSeconds || 0
        },
        events: {
          onReady: function () {
            ytReady = true;
            ytPlayer.setVolume(85);
            if (isMusicPlaying && !ytFailed) {
              stopRomanticChimeFallback();
              ytPlayer.playVideo();
            }
          },
          onError: function () {
            ytFailed = true;
            ytReady = false;
            if (isMusicPlaying) startRomanticChimeFallback();
          }
        }
      });
    };
  }

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function syncPlayerUI(playing) {
    musicText.textContent = playing ? "Playing ♪" : "Paused";
    musicIcon.textContent = playing ? "🔊" : "🎵";
    if (albumCoverTrigger) albumCoverTrigger.classList.toggle("is-playing", playing);
    if (albumBadgeIcon) albumBadgeIcon.textContent = playing ? "❚❚" : "▶";
    if (songMainPlayBtn) songMainPlayBtn.classList.toggle("is-playing", playing);
    if (songMainPlayIcon) songMainPlayIcon.textContent = playing ? "❚❚" : "▶";
    if (songMainPlayLabel) songMainPlayLabel.textContent = playing ? "Pause Song" : "Play Song";
    if (songPlayToggleBtn) songPlayToggleBtn.classList.toggle("is-playing", playing);
    if (songPillIcon) songPillIcon.textContent = playing ? "❚❚" : "▶";
  }

  bgAudio.addEventListener("timeupdate", () => {
    if (!bgAudio.duration) return;
    const pct = (bgAudio.currentTime / bgAudio.duration) * 100;
    if (songProgressSlider) songProgressSlider.value = String(pct);
    if (songPlayerTime) {
      songPlayerTime.textContent =
        formatTime(bgAudio.currentTime) + " / " + formatTime(bgAudio.duration);
    }
  });

  bgAudio.addEventListener("loadedmetadata", () => {
    if (songPlayerTime && bgAudio.duration) {
      songPlayerTime.textContent = "0:00 / " + formatTime(bgAudio.duration);
    }
  });

  if (songProgressSlider) {
    songProgressSlider.addEventListener("input", () => {
      if (bgAudio.duration) {
        bgAudio.currentTime = ( Number(songProgressSlider.value) / 100 ) * bgAudio.duration;
      }
    });
  }

  function startRomanticChimeFallback() {
    if (chimeTimer) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    // Dreamy D-major ambient progression inspired by "fallingforyou" — The 1975
    const melody = [293.66, 369.99, 440.0, 587.33, 554.37, 493.88, 440.0, 369.99];
    let step = 0;

    function playNote() {
      if (!isMusicPlaying || !audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(melody[step % melody.length], now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.65);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.7);
      step++;
    }
    playNote();
    chimeTimer = setInterval(playNote, 840);
  }

  function stopRomanticChimeFallback() {
    if (chimeTimer) {
      clearInterval(chimeTimer);
      chimeTimer = null;
    }
  }

  function setMusicState(play) {
    isMusicPlaying = play;
    syncPlayerUI(play);
    if (play) {
      if (activeAudioSrc) {
        stopRomanticChimeFallback();
        bgAudio.volume = 0.88;
        bgAudio.play().catch(() => {
          startRomanticChimeFallback();
        });
      } else if (ytReady && !ytFailed && ytPlayer && ytPlayer.playVideo) {
        stopRomanticChimeFallback();
        ytPlayer.playVideo();
      } else {
        startRomanticChimeFallback();
      }
    } else {
      bgAudio.pause();
      if (ytReady && ytPlayer && ytPlayer.pauseVideo) {
        ytPlayer.pauseVideo();
      }
      stopRomanticChimeFallback();
    }
  }

  function toggleMusic() {
    setMusicState(!isMusicPlaying);
  }

  musicBtn.addEventListener("click", toggleMusic);
  if (songPlayToggleBtn) songPlayToggleBtn.addEventListener("click", toggleMusic);
  if (songMainPlayBtn) songMainPlayBtn.addEventListener("click", toggleMusic);
  if (albumCoverTrigger) {
    albumCoverTrigger.addEventListener("click", toggleMusic);
    albumCoverTrigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleMusic();
      }
    });
  }

  // ==========================================================================
  // 4. SCREEN NAVIGATION
  // ==========================================================================
  const screens = document.querySelectorAll(".screen");
  let memoriesTimer = null;
  let songSlideTimer = null;

  function showScreen(id) {
    clearInterval(memoriesTimer);
    document.body.classList.remove("slideshow-dark");
    screens.forEach((s) => s.classList.toggle("active", s.id === id));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-back-hub]").forEach((btn) => {
    btn.addEventListener("click", () => showScreen("screen-hub"));
  });

  // Screen 1 Intro Envelope -> Opens & Reveals Screen 2 Hub (manual music control in Our Song)
  const introEnvTrigger = document.getElementById("intro-envelope-trigger");
  const introEnvBox = document.getElementById("intro-envelope-box");
  let introOpened = false;

  function openIntroEnvelope() {
    if (introOpened) return;
    introOpened = true;
    introEnvBox.classList.add("is-open");
    setTimeout(() => {
      showScreen("screen-hub");
    }, 750);
  }
  introEnvTrigger.addEventListener("click", openIntroEnvelope);
  introEnvTrigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") openIntroEnvelope();
  });

  // ==========================================================================
  // 5. TAB 1: MY LETTER (3-Stage Reveal)
  // ==========================================================================
  const letterEnvStage = document.getElementById("letter-envelope-stage");
  const letterEnvBox = document.getElementById("letter-envelope-box");
  const letterEnvTrigger = document.getElementById("letter-envelope-trigger");
  const letterPrompt = document.getElementById("letter-stage-prompt");
  const letterParchment = document.getElementById("letter-parchment-stage");
  let letterStep = 0; // 0 = closed, 1 = flap open & peeking, 2 = full parchment

  function resetLetterTab() {
    letterStep = 0;
    letterEnvBox.classList.remove("is-open");
    letterEnvStage.style.display = "block";
    letterParchment.style.display = "none";
    letterPrompt.textContent =
      (CFG.letter && CFG.letter.closedPrompt) || "Tap the envelope to open it";
  }

  document.getElementById("btn-open-letter").addEventListener("click", () => {
    resetLetterTab();
    showScreen("screen-letter");
  });

  function advanceLetterStage() {
    if (letterStep === 0) {
      letterStep = 1;
      letterEnvBox.classList.add("is-open");
      letterPrompt.textContent =
        (CFG.letter && CFG.letter.openPrompt) || "A little message, from my heart ♡ — tap paper to read";
    } else if (letterStep === 1) {
      letterStep = 2;
      letterEnvStage.style.display = "none";
      letterParchment.style.display = "block";
    }
  }

  letterEnvTrigger.addEventListener("click", advanceLetterStage);
  letterEnvTrigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") advanceLetterStage();
  });

  // ==========================================================================
  // 6. TAB 2: MEMORIES (Auto-Slideshow -> 10-Polaroid Gallery Wall + Lightbox)
  // ==========================================================================
  const memItems = (CFG.memories && CFG.memories.items) || [];
  const slideshowView = document.getElementById("memories-slideshow-view");
  const wallView = document.getElementById("memories-wall-view");
  const featuredImg = document.getElementById("featured-polaroid-img");
  const featuredCaption = document.getElementById("featured-polaroid-caption");
  const featuredCard = document.getElementById("featured-polaroid-card");
  const wallGrid = document.getElementById("memories-wall-grid");
  const lightbox = document.getElementById("polaroid-lightbox");
  let currentMemIdx = 0;

  if (CFG.memories) {
    document.getElementById("memories-page-title").textContent = CFG.memories.pageTitle;
    document.getElementById("memories-subtitle").textContent = CFG.memories.subtitle;
  }

  // Build 10-Polaroid Gallery Wall once
  memItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "polaroid-card";
    card.innerHTML = `
      <div class="washi-tape"></div>
      <div class="polaroid-photo-frame">
        <img src="${item.src}" alt="${item.caption}" loading="lazy" />
      </div>
      <p class="polaroid-caption">${item.caption} ♡</p>
    `;
    card.addEventListener("click", () => {
      document.getElementById("lightbox-img").src = item.src;
      document.getElementById("lightbox-caption").textContent = item.caption + " ♡";
      lightbox.classList.add("open");
    });
    wallGrid.appendChild(card);
  });

  lightbox.addEventListener("click", () => lightbox.classList.remove("open"));

  function renderFeaturedSlide(idx) {
    const item = memItems[idx];
    if (!item) return;
    featuredCard.style.opacity = "0.25";
    const tilt = (idx % 2 === 0 ? -1.6 : 1.6) + "deg";
    setTimeout(() => {
      featuredImg.src = item.src;
      featuredCaption.textContent = item.caption;
      featuredCard.style.transform = `rotate(${tilt})`;
      featuredCard.style.opacity = "1";
    }, 160);
  }

  function finishSlideshowToWall() {
    clearInterval(memoriesTimer);
    document.body.classList.remove("slideshow-dark");
    slideshowView.style.display = "none";
    wallView.style.display = "flex";
  }

  function startMemoriesSlideshow() {
    clearInterval(memoriesTimer);
    currentMemIdx = 0;
    slideshowView.style.display = "flex";
    wallView.style.display = "none";
    document.body.classList.add("slideshow-dark");
    renderFeaturedSlide(0);

    const dur = (CFG.memories && CFG.memories.slideDurationMs) || 2200;
    memoriesTimer = setInterval(() => {
      currentMemIdx++;
      if (currentMemIdx >= memItems.length) {
        finishSlideshowToWall();
      } else {
        renderFeaturedSlide(currentMemIdx);
      }
    }, dur);
  }

  featuredCard.addEventListener("click", () => {
    currentMemIdx++;
    if (currentMemIdx >= memItems.length) {
      finishSlideshowToWall();
    } else {
      renderFeaturedSlide(currentMemIdx);
    }
  });

  document.getElementById("btn-skip-slideshow").addEventListener("click", finishSlideshowToWall);
  document.getElementById("btn-replay-slideshow").addEventListener("click", startMemoriesSlideshow);

  document.getElementById("btn-open-memories").addEventListener("click", () => {
    showScreen("screen-memories");
    startMemoriesSlideshow();
  });

  // ==========================================================================
  // 7. TAB 3: PURPLE FLOWERS
  // ==========================================================================
  document.getElementById("btn-open-flower").addEventListener("click", () => {
    showScreen("screen-flower");
  });

  // ==========================================================================
  // 8. TAB 4: OUR SONG + WATCH MV + COUPLE PHOTO SLIDESHOW
  // ==========================================================================
  const songSlides = (CFG.song && CFG.song.slideshowPhotos) || [];
  const songSlideImg = document.getElementById("song-slideshow-img");
  let songSlideIdx = 0;

  function cycleSongPhoto() {
    if (!songSlides.length) return;
    songSlideIdx = (songSlideIdx + 1) % songSlides.length;
    songSlideImg.style.opacity = "0.2";
    setTimeout(() => {
      songSlideImg.src = songSlides[songSlideIdx];
      songSlideImg.style.opacity = "1";
    }, 240);
  }

  document.getElementById("song-slideshow-frame").addEventListener("click", cycleSongPhoto);

  document.getElementById("btn-open-song").addEventListener("click", () => {
    showScreen("screen-song");
    if (songSlides.length) {
      songSlideIdx = 0;
      songSlideImg.src = songSlides[0];
      clearInterval(songSlideTimer);
      songSlideTimer = setInterval(
        cycleSongPhoto,
        (CFG.song && CFG.song.slideshowIntervalMs) || 3000
      );
    }
  });

  document.getElementById("btn-watch-mv").addEventListener("click", () => {
    if (CFG.song && CFG.song.mvUrl) {
      if (isMusicPlaying) setMusicState(false);
      window.open(CFG.song.mvUrl, "_blank", "noopener,noreferrer");
    } else {
      setMusicState(!isMusicPlaying);
    }
  });

  // ==========================================================================
  // 9. LIVE FIREWORKS (DOTTED ROCKET TRAILS + STARBURSTS) & CONFETTI CANVAS
  // ==========================================================================
  const canvas = document.getElementById("celebration-canvas");
  const ctx = canvas.getContext("2d");
  let cw = (canvas.width = window.innerWidth);
  let ch = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    cw = canvas.width = window.innerWidth;
    ch = canvas.height = window.innerHeight;
  });

  const fireworkPalettes = [
    ["#fde047", "#facc15", "#fef08a"], // Warm Gold
    ["#d8b4fe", "#c084fc", "#a855f7"], // Purple / Lavender
    ["#f9a8d4", "#f472b6", "#e879f9"], // Rose / Magenta
    ["#93c5fd", "#c4b5fd", "#fde68a"]  // Starlight Blue-Violet
  ];

  const rockets = [];
  const sparks = [];
  const confetti = [];
  const confettiColors = ["#c084fc", "#fde047", "#f472b6", "#60a5fa", "#34d399", "#fb923c"];

  for (let i = 0; i < 42; i++) {
    confetti.push({
      x: Math.random() * cw,
      y: Math.random() * ch,
      w: 4 + Math.random() * 4,
      h: 6 + Math.random() * 5,
      vy: 0.45 + Math.random() * 0.85,
      vx: (Math.random() - 0.5) * 0.5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.06,
      color: confettiColors[i % confettiColors.length]
    });
  }

  function spawnRocket() {
    const palette = fireworkPalettes[Math.floor(Math.random() * fireworkPalettes.length)];
    rockets.push({
      x: cw * (0.12 + Math.random() * 0.76),
      y: ch + 10,
      targetY: ch * (0.14 + Math.random() * 0.36),
      vy: -(4.2 + Math.random() * 2.2),
      trail: [],
      palette
    });
  }

  function explodeRocket(r) {
    const count = 38 + Math.floor(Math.random() * 22);
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
      const speed = 1.4 + Math.random() * 3.4;
      sparks.push({
        x: r.x,
        y: r.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.012,
        color: r.palette[i % r.palette.length]
      });
    }
  }

  let frame = 0;
  function animateCelebration() {
    ctx.clearRect(0, 0, cw, ch);
    frame++;

    if (frame % 75 === 0 || (rockets.length === 0 && sparks.length < 12)) {
      spawnRocket();
    }

    // Draw Confetti
    for (let i = 0; i < confetti.length; i++) {
      const c = confetti[i];
      c.y += c.vy;
      c.x += c.vx + Math.sin(frame * 0.02 + i) * 0.25;
      c.angle += c.spin;
      if (c.y > ch + 15) {
        c.y = -12;
        c.x = Math.random() * cw;
      }
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.angle);
      ctx.fillStyle = c.color;
      ctx.globalAlpha = 0.78;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    }

    // Draw Dotted Rising Rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 14) r.trail.shift();
      r.y += r.vy;

      r.trail.forEach((pt, idx) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = r.palette[0];
        ctx.globalAlpha = (idx + 1) / r.trail.length;
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      if (r.y <= r.targetY) {
        explodeRocket(r);
        rockets.splice(i, 1);
      }
    }

    // Draw Starburst Firework Rays
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      const prevX = s.x;
      const prevY = s.y;
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.032; // subtle gravity
      s.vx *= 0.985;
      s.vy *= 0.985;
      s.alpha -= s.decay;

      if (s.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = s.alpha;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(prevX, prevY);
      ctx.lineTo(s.x - s.vx * 2.2, s.y - s.vy * 2.2);
      ctx.stroke();
      ctx.restore();
    }

    requestAnimationFrame(animateCelebration);
  }

  spawnRocket();
  setTimeout(spawnRocket, 500);
  animateCelebration();
})();
