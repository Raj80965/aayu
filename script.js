(() => {
  "use strict";

  const PHOTOS = [
    {
      src: "WhatsApp%20Image%202026-12-03%20at%204.27.21%20PM.jpeg",
      title: "Grace in Maroon",
      desc: "Effortless charm & that unforgettable smile",
    },
    {
      src: "WhatsApp%20Image%202026-12-03%20at%204.27.11%20PM.jpeg",
      title: "Midnight & Gold",
      desc: "City lights, starry vibes & main character energy",
    },
    {
      src: "WhatsApp%20Image%202026-12-03%20at%204.25.12%20PM.jpeg",
      title: "Celebration Ready",
      desc: "Boss vibes framed by rose-gold balloons",
    },
    {
      src: "WhatsApp%20Image%202026-12-03%20at%204.26.41%20PM.jpeg",
      title: "Daisy Daydream",
      desc: "A little bloom for someone endlessly special",
    },
    {
      src: "WhatsApp%20Image%202026-12-03%20at%204.32.14%20PM.jpeg",
      title: "Sky-Blue Elegance",
      desc: "Traditional grace & pure sunshine",
    },
  ];

  const STORAGE_KEYS = {
    love: "aayu_bday_love_count_v1",
    letter: "aayu_bday_letter_v1",
    wishes: "aayu_bday_wishes_v1",
  };

  // ==========================================
  // 1. Canvas Starfield & Confetti System
  // ==========================================
  const canvas = document.getElementById("fx-canvas");
  const ctx = canvas.getContext("2d");
  let stars = [];
  let confetti = [];
  let width = 0;
  let height = 0;

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initStars();
  }

  function initStars() {
    const count = Math.min(110, Math.floor((width * height) / 14000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.4,
      alpha: Math.random() * 0.7 + 0.2,
      speed: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function launchConfetti(originX = width / 2, originY = height * 0.35, count = 90) {
    const palette = ["#f6c492", "#f194b4", "#ffe4c4", "#8fd3ff", "#ffd166", "#ffffff"];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 7 + 2.5;
      confetti.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        size: Math.random() * 7 + 4,
        color: palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 10,
        life: 1,
        decay: Math.random() * 0.007 + 0.006,
      });
    }
  }

  function animateCanvas(time) {
    ctx.clearRect(0, 0, width, height);

    for (const s of stars) {
      const twinkle = 0.45 + 0.55 * Math.sin(time * s.speed * 0.1 + s.phase);
      ctx.fillStyle = `rgba(255, 240, 224, ${(s.alpha * twinkle).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    confetti = confetti.filter((p) => p.life > 0 && p.y < height + 40);
    for (const p of confetti) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.vx *= 0.99;
      p.rotation += p.vRot;
      p.life -= p.decay;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
      ctx.restore();
    }

    requestAnimationFrame(animateCanvas);
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  requestAnimationFrame(animateCanvas);

  // ==========================================
  // 2. Polyphonic Music Engine & Custom MP3
  // ==========================================
  const PITCH = {
    E2: 82.41, F2: 87.31, Fs2: 92.5, G2: 98.0, A2: 110.0, Bb2: 116.54, B2: 123.47,
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, Fs3: 185.0, G3: 196.0, A3: 220.0, Bb3: 233.08, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, A4: 440.0, Bb4: 466.16, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, A5: 880.0, B5: 987.77,
    C6: 1046.5, D6: 1174.66, E6: 1318.51, G6: 1567.98,
  };

  // Each step: [melodyNote, durationSec, optionalChordArray, optionalGuitarPattern]
  const TRACKS = {
    ehsaas: {
      label: "Tera Ehsaas (Romantic Song)",
      mode: "song",
      steps: [
        // Intro Guitar Arpeggio (Em9 -> Cmaj7 -> G -> D)
        [null, 0.78, ["E2", "B2", "E3", "G3"], ["E3", "B3", "Fs4", "G4"]],
        [null, 0.78, null, ["B3", "E4", "G4", "B4"]],
        [null, 0.78, ["C3", "G3", "B3", "E4"], ["C3", "G3", "B3", "E4"]],
        [null, 0.78, null, ["G3", "B3", "D4", "E4"]],
        // Verse 1: Soulful Flute / Violin Singing Melody
        ["B4", 0.39, ["E2", "B2", "E3", "G3"], ["E3", "B3", "G4", "B4"]],
        ["E5", 0.39, null, null],
        ["Fs5", 0.39, null, ["B3", "E4", "G4"]],
        ["G5", 1.17, null, ["E3", "B3", "G4"]],
        ["Fs5", 0.39, ["C3", "G3", "B3", "E4"], ["C3", "G3", "E4", "B4"]],
        ["E5", 0.39, null, null],
        ["D5", 0.39, null, ["G3", "C4", "E4"]],
        ["B4", 1.17, null, ["C3", "G3", "E4"]],
        ["C5", 0.39, ["G2", "D3", "G3", "B3"], ["G3", "D4", "B4", "D5"]],
        ["D5", 0.39, null, null],
        ["E5", 0.78, null, ["D4", "G4", "B4"]],
        ["D5", 0.39, ["D3", "A3", "D4", "Fs4"], ["D3", "A3", "Fs4", "A4"]],
        ["B4", 0.39, null, null],
        ["A4", 1.17, null, ["A3", "D4", "Fs4"]],
        // Emotional Chorus: High Soaring Expressive Melody
        ["B5", 0.39, ["E2", "B2", "G3", "B3"], ["E3", "B3", "G4", "E5"]],
        ["A5", 0.39, null, null],
        ["G5", 0.39, null, ["B3", "E4", "G4"]],
        ["Fs5", 0.39, null, null],
        ["G5", 1.17, null, ["E3", "B3", "G4"]],
        ["E5", 0.39, ["C3", "G3", "C4", "E4"], ["C3", "G3", "E4", "C5"]],
        ["G5", 0.39, null, null],
        ["A5", 0.39, null, ["G3", "C4", "E4"]],
        ["G5", 0.39, null, null],
        ["Fs5", 1.17, ["D3", "A3", "D4", "Fs4"], ["D3", "A3", "Fs4", "D5"]],
        ["D5", 0.39, ["G2", "D3", "B3", "D4"], ["G3", "D4", "B4"]],
        ["Fs5", 0.39, null, null],
        ["G5", 0.39, null, ["D4", "G4", "B4"]],
        ["A5", 0.39, null, null],
        ["B5", 0.95, ["C3", "G3", "E4"], ["C3", "G3", "E4", "B4"]],
        ["A5", 0.39, null, null],
        ["G5", 0.39, ["D3", "A3", "Fs4"], ["D3", "A3", "Fs4"]],
        ["Fs5", 0.39, null, null],
        ["E5", 1.56, ["E2", "B2", "E3", "G3", "B3"], ["E3", "B3", "G4", "B4"]],
      ],
    },
    cute: {
      label: "Cute Twinkle Ringtone",
      mode: "cute",
      steps: [
        // Bouncy cute glockenspiel + kalimba phrase 1 (C -> G -> Am -> F)
        ["G5", 0.18, ["C4", "E4", "G4"]], ["E5", 0.18, null], ["G5", 0.18, null], ["A5", 0.22, null], ["C6", 0.42, null],
        ["D6", 0.18, ["G3", "B3", "D4"]], ["C6", 0.18, null], ["A5", 0.22, null], ["G5", 0.42, null],
        ["E5", 0.18, ["A3", "C4", "E4"]], ["G5", 0.18, null], ["A5", 0.18, null], ["C6", 0.22, null], ["E6", 0.4, null],
        ["D6", 0.22, ["F3", "A3", "C4"]], ["C6", 0.22, null], ["A5", 0.5, null],
        // Bouncy cute phrase 2
        ["G5", 0.18, ["C4", "E4", "G4"]], ["C6", 0.18, null], ["B5", 0.18, null], ["C6", 0.22, null], ["E6", 0.4, null],
        ["G6", 0.2, ["G3", "D4", "B4"]], ["E6", 0.2, null], ["D6", 0.2, null], ["C6", 0.36, null],
        ["A5", 0.18, ["F3", "C4", "A4"]], ["C6", 0.18, null], ["D6", 0.22, null], ["E6", 0.28, null],
        ["D6", 0.22, ["G3", "B3", "D4"]], ["C6", 0.72, ["C4", "E4", "G4", "C5"]],
      ],
    },
    ringtone: {
      label: "Sweet Heartbeat Ringtone",
      mode: "ringtone",
      steps: [
        // Bar 1 - Am9
        ["E5", 0.24, ["A3", "E4", "B4"]], ["A5", 0.24, null], ["B5", 0.24, null], ["C6", 0.48, null],
        ["B5", 0.24, null], ["A5", 0.24, null], ["E5", 0.48, null],
        // Bar 2 - Fmaj7
        ["F5", 0.24, ["F3", "C4", "E4", "A4"]], ["A5", 0.24, null], ["C6", 0.24, null], ["E6", 0.48, null],
        ["D6", 0.24, null], ["C6", 0.24, null], ["A5", 0.48, null],
        // Bar 3 - Cmaj7
        ["G5", 0.24, ["C3", "G3", "B3", "E4"]], ["C6", 0.24, null], ["D6", 0.24, null], ["E6", 0.48, null],
        ["G6", 0.24, null], ["E6", 0.24, null], ["C6", 0.48, null],
        // Bar 4 - G6 resolve
        ["D6", 0.24, ["G3", "D4", "B4"]], ["B5", 0.24, null], ["G5", 0.24, null], ["A5", 0.36, null],
        ["B5", 0.28, null], ["G5", 0.72, null],
        // Bar 5 - Second phrase Am -> F -> G -> Am
        ["E5", 0.24, ["A3", "C4", "E4"]], ["C6", 0.24, null], ["B5", 0.24, null], ["A5", 0.48, null],
        ["G5", 0.24, null], ["E5", 0.24, null], ["D5", 0.48, null],
        ["C5", 0.24, ["F3", "A3", "C4"]], ["E5", 0.24, null], ["G5", 0.24, null], ["A5", 0.48, null],
        ["B5", 0.24, ["G3", "B3", "D4"]], ["C6", 0.24, null], ["A5", 0.9, ["A3", "E4", "C5"]],
      ],
    },
    piano: {
      label: "Romantic Birthday Piano",
      mode: "piano",
      steps: [
        ["C4", 0.42, ["F3", "A3", "C4"]], ["C4", 0.24, null],
        ["D4", 0.62, ["F2", "C3", "F3", "A3"]], ["C4", 0.62, null], ["F4", 0.62, null], ["E4", 1.15, ["C3", "G3", "Bb3", "E4"]],
        ["C4", 0.42, null], ["C4", 0.24, null],
        ["D4", 0.62, ["G2", "D3", "Bb3", "D4"]], ["C4", 0.62, null], ["G4", 0.62, ["C3", "G3", "Bb3", "E4"]], ["F4", 1.15, ["F2", "C3", "A3", "C4"]],
        ["C4", 0.42, null], ["C4", 0.24, null],
        ["C5", 0.62, ["F2", "C3", "A3", "F4"]], ["A4", 0.62, null], ["F4", 0.62, ["D3", "A3", "C4", "F4"]], ["E4", 0.58, null], ["D4", 1.15, ["Bb2", "F3", "D4", "F4"]],
        ["Bb4", 0.42, ["Bb2", "F3", "D4"]], ["Bb4", 0.24, null],
        ["A4", 0.62, ["C3", "F3", "A3", "C4"]], ["F4", 0.62, null], ["G4", 0.62, ["C3", "G3", "Bb3", "E4"]], ["F4", 1.5, ["F2", "C3", "A3", "C4"]],
      ],
    },
    ballad: {
      label: "Starlight Love Ballad",
      mode: "ballad",
      steps: [
        ["E5", 0.65, ["C3", "G3", "B3", "E4"]], ["D5", 0.65, null], ["C5", 0.95, null], ["G4", 0.95, null],
        ["C5", 0.65, ["A2", "E3", "G3", "C4"]], ["D5", 0.65, null], ["E5", 1.25, null],
        ["A4", 0.65, ["F2", "C3", "E3", "A3"]], ["C5", 0.65, null], ["F5", 0.95, null], ["E5", 0.95, null],
        ["D5", 0.75, ["G2", "D3", "B3", "D4"]], ["C5", 0.75, null], ["B3", 0.55, null], ["D5", 1.2, null],
        ["G5", 0.65, ["C3", "G3", "E4"]], ["E5", 0.65, null], ["D5", 0.95, null], ["C5", 0.95, null],
        ["E5", 0.65, ["A2", "E3", "C4"]], ["C5", 0.65, null], ["A4", 1.25, null],
        ["F4", 0.65, ["F2", "C3", "A3"]], ["A4", 0.65, null], ["C5", 0.65, null], ["E5", 0.95, null],
        ["D5", 1.5, ["G2", "D3", "G3", "B3"]],
      ],
    },
    chimes: {
      label: "Cheerful Music Box",
      mode: "chimes",
      steps: [
        ["C5", 0.34, ["F3", "A3", "C4"]], ["C5", 0.2, null],
        ["D5", 0.48, ["F3", "A3", "D4"]], ["C5", 0.48, null], ["F5", 0.48, null], ["E5", 0.9, ["C3", "G3", "C4"]],
        ["C5", 0.34, null], ["C5", 0.2, null],
        ["D5", 0.48, ["G3", "Bb3", "D4"]], ["C5", 0.48, null], ["G5", 0.48, ["C3", "E3", "G3"]], ["F5", 0.9, ["F3", "A3", "C4"]],
        ["C5", 0.34, null], ["C5", 0.2, null],
        ["A5", 0.48, ["F3", "A3", "C4"]], ["F5", 0.48, null], ["E5", 0.48, ["D3", "F3", "A3"]], ["D5", 0.9, ["Bb2", "D3", "F3"]],
        ["Bb4", 0.34, ["Bb2", "F3", "D4"]], ["Bb4", 0.2, null],
        ["A4", 0.48, ["C3", "F3", "A3"]], ["F4", 0.48, null], ["G4", 0.48, ["C3", "E3", "G3"]], ["F4", 1.05, ["F3", "A3", "C4"]],
      ],
    },
  };

  let audioCtx = null;
  let masterOut = null;
  let delayNode = null;
  let isMusicPlaying = false;
  let musicTimer = null;
  let melodyIndex = 0;
  let activeTrackKey = "ehsaas";
  let songBeatCounter = 0;
  let usingCustomAudio = false;
  let customObjectUrl = null;

  const musicToggleBtn = document.getElementById("music-toggle");
  const musicIcon = document.getElementById("music-icon");
  const musicLabel = document.getElementById("music-label");
  const musicMenuBtn = document.getElementById("music-menu-btn");
  const musicPopover = document.getElementById("music-popover");
  const uploadSongBtn = document.getElementById("upload-song-btn");
  const introUploadBtn = document.getElementById("intro-upload-btn");
  const songFileInput = document.getElementById("song-file-input");
  const bgAudio = document.getElementById("bg-audio");
  const currentSongName = document.getElementById("current-song-name");
  const trackButtons = Array.from(document.querySelectorAll(".track-option[data-track]"));

  function createReverbImpulse(ctx, seconds = 2.2, decay = 2.6) {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    return impulse;
  }

  function ensureAudioBus() {
    const AudioClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioClass) return false;
    if (!audioCtx) {
      audioCtx = new AudioClass();

      const compressor = audioCtx.createDynamicsCompressor();
      const warmthFilter = audioCtx.createBiquadFilter();
      warmthFilter.type = "lowpass";
      warmthFilter.frequency.value = 6800;

      const reverb = audioCtx.createConvolver();
      reverb.buffer = createReverbImpulse(audioCtx, 2.2, 2.7);
      const reverbWet = audioCtx.createGain();
      reverbWet.gain.value = 0.34;

      delayNode = audioCtx.createDelay(1.0);
      delayNode.delayTime.value = 0.28;
      const delayFeedback = audioCtx.createGain();
      delayFeedback.gain.value = 0.28;
      const delayWet = audioCtx.createGain();
      delayWet.gain.value = 0.22;

      masterOut = audioCtx.createGain();
      masterOut.gain.value = 0.95;

      masterOut.connect(warmthFilter);
      warmthFilter.connect(compressor);
      masterOut.connect(reverb);
      reverb.connect(reverbWet);
      reverbWet.connect(compressor);
      masterOut.connect(delayNode);
      delayNode.connect(delayFeedback);
      delayFeedback.connect(delayNode);
      delayNode.connect(delayWet);
      delayWet.connect(compressor);
      compressor.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return true;
  }

  function triggerPianoVoice(freq, duration, volume = 0.12) {
    if (!audioCtx || !masterOut) return;
    const now = audioCtx.currentTime;

    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const osc3 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);
    osc3.type = "sine";
    osc3.frequency.setValueAtTime(freq * 0.5, now);

    const g1 = audioCtx.createGain();
    const g2 = audioCtx.createGain();
    const g3 = audioCtx.createGain();
    g1.gain.value = 0.65;
    g2.gain.value = 0.16;
    g3.gain.value = 0.18;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(volume * 0.35, now + Math.min(0.4, duration * 0.45));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.9);

    osc1.connect(g1);
    osc2.connect(g2);
    osc3.connect(g3);
    g1.connect(gain);
    g2.connect(gain);
    g3.connect(gain);
    gain.connect(masterOut);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);
    const stopAt = now + duration + 0.95;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);
  }

  function triggerChimeVoice(freq, duration, volume = 0.08) {
    if (!audioCtx || !masterOut) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const bell = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    bell.type = "sine";
    bell.frequency.setValueAtTime(freq * 2.0, now);

    const bellGain = audioCtx.createGain();
    bellGain.gain.setValueAtTime(0.28, now);
    bellGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.7);

    osc.connect(gain);
    bell.connect(bellGain);
    bellGain.connect(gain);
    gain.connect(masterOut);

    osc.start(now);
    bell.start(now);
    osc.stop(now + duration + 0.75);
    bell.stop(now + duration + 0.75);
  }

  function triggerWarmPadChord(chordNotes, duration = 2.4) {
    if (!audioCtx || !masterOut || !Array.isArray(chordNotes)) return;
    const now = audioCtx.currentTime;
    chordNotes.forEach((noteName, i) => {
      const freq = PITCH[noteName];
      if (!freq) return;
      // Arpeggiated gentle piano chord hit + soft sustained pad
      window.setTimeout(() => {
        if (isMusicPlaying && !usingCustomAudio) {
          triggerPianoVoice(freq, duration * 0.85, 0.055);
        }
      }, i * 75);

      const padOsc = audioCtx.createOscillator();
      const padGain = audioCtx.createGain();
      padOsc.type = "sine";
      padOsc.frequency.setValueAtTime(freq, now);
      padGain.gain.setValueAtTime(0.0001, now);
      padGain.gain.linearRampToValueAtTime(0.022, now + 0.35);
      padGain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.8);
      padOsc.connect(padGain);
      padGain.connect(masterOut);
      padOsc.start(now);
      padOsc.stop(now + duration + 0.85);
    });
  }

  function triggerKalimbaVoice(freq, duration, volume = 0.2) {
    if (!audioCtx || !masterOut) return;
    const now = audioCtx.currentTime;

    const body = audioCtx.createOscillator();
    const shimmer = audioCtx.createOscillator();
    const click = audioCtx.createOscillator();
    const mainGain = audioCtx.createGain();
    const shimmerGain = audioCtx.createGain();
    const clickGain = audioCtx.createGain();

    body.type = "sine";
    body.frequency.setValueAtTime(freq, now);

    shimmer.type = "sine";
    shimmer.frequency.setValueAtTime(freq * 2, now);
    shimmerGain.gain.setValueAtTime(0.32, now);
    shimmerGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    // Gentle marimba/kalimba pluck transient
    click.type = "triangle";
    click.frequency.setValueAtTime(freq * 3, now);
    clickGain.gain.setValueAtTime(0.14, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    mainGain.gain.setValueAtTime(0.0001, now);
    mainGain.gain.linearRampToValueAtTime(volume, now + 0.009);
    mainGain.gain.exponentialRampToValueAtTime(volume * 0.28, now + Math.max(0.18, duration * 0.6));
    mainGain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.85);

    body.connect(mainGain);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(mainGain);
    click.connect(clickGain);
    clickGain.connect(mainGain);
    mainGain.connect(masterOut);

    body.start(now);
    shimmer.start(now);
    click.start(now);
    const stopAt = now + duration + 0.9;
    body.stop(stopAt);
    shimmer.stop(stopAt);
    click.stop(now + 0.06);
  }

  function triggerGuitarPluck(freq, duration = 0.9, volume = 0.085) {
    if (!audioCtx || !masterOut) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const body = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    body.type = "sine";
    body.frequency.setValueAtTime(freq * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2400, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 0.55);

    const bGain = audioCtx.createGain();
    bGain.gain.value = 0.22;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.65);

    osc.connect(filter);
    body.connect(bGain);
    bGain.connect(filter);
    filter.connect(gain);
    gain.connect(masterOut);

    osc.start(now);
    body.start(now);
    osc.stop(now + duration + 0.7);
    body.stop(now + duration + 0.7);
  }

  function triggerSingingLead(freq, duration = 0.7, volume = 0.16) {
    if (!audioCtx || !masterOut) return;
    const now = audioCtx.currentTime;

    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 1.002, now);

    // Expressive vibrato (flute / violin singing feel)
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(5.2, now);
    lfoGain.gain.setValueAtTime(0, now);
    lfoGain.gain.linearRampToValueAtTime(freq * 0.009, now + 0.18);
    lfo.connect(lfoGain);
    lfoGain.connect(osc1.frequency);
    lfoGain.connect(osc2.frequency);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2600, now);

    const mix2 = audioCtx.createGain();
    mix2.gain.value = 0.35;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.085);
    gain.gain.setValueAtTime(volume * 0.92, now + Math.max(0.1, duration * 0.7));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.45);

    osc1.connect(filter);
    osc2.connect(mix2);
    mix2.connect(filter);
    filter.connect(gain);
    gain.connect(masterOut);

    osc1.start(now);
    osc2.start(now);
    lfo.start(now);
    const stopAt = now + duration + 0.5;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    lfo.stop(stopAt);
  }

  function triggerHeartbeatKick() {
    if (!audioCtx || !masterOut) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(105, now);
    osc.frequency.exponentialRampToValueAtTime(44, now + 0.14);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    osc.connect(gain);
    gain.connect(masterOut);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  function triggerSoftBrush() {
    if (!audioCtx || !masterOut) return;
    const now = audioCtx.currentTime;
    const len = Math.floor(audioCtx.sampleRate * 0.07);
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const hp = audioCtx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 5000;
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.028, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
    src.connect(hp);
    hp.connect(gain);
    gain.connect(masterOut);
    src.start(now);
  }

  function scheduleNextNote() {
    if (!isMusicPlaying || usingCustomAudio) return;
    const track = TRACKS[activeTrackKey] || TRACKS.ehsaas;
    const [noteName, dur, chord, guitarArp] = track.steps[melodyIndex];
    const freq = noteName ? PITCH[noteName] : null;

    if (chord) {
      triggerWarmPadChord(chord, dur * 3.4);
    }

    if (track.mode === "song") {
      if (Array.isArray(guitarArp)) {
        guitarArp.forEach((gNote, idx) => {
          const gf = PITCH[gNote];
          if (!gf) return;
          window.setTimeout(() => {
            if (isMusicPlaying && !usingCustomAudio) triggerGuitarPluck(gf, 0.95, 0.09);
          }, idx * 185);
        });
      }
      if (songBeatCounter % 2 === 0) triggerHeartbeatKick();
      else triggerSoftBrush();
      songBeatCounter += 1;
      if (freq) {
        triggerSingingLead(freq, dur, 0.165);
      }
    } else if (freq) {
      if (track.mode === "cute") {
        triggerKalimbaVoice(freq, dur * 0.9, 0.2);
        triggerChimeVoice(freq * 2, dur * 0.65, 0.055);
      } else if (track.mode === "ringtone") {
        triggerKalimbaVoice(freq, dur, 0.21);
      } else if (track.mode === "chimes") {
        triggerChimeVoice(freq, dur, 0.14);
      } else if (track.mode === "ballad") {
        triggerPianoVoice(freq, dur, 0.15);
        triggerChimeVoice(freq * 2, dur * 0.8, 0.03);
      } else {
        triggerPianoVoice(freq, dur, 0.17);
        triggerChimeVoice(freq * 2, dur * 0.6, 0.025);
      }
    }

    melodyIndex = (melodyIndex + 1) % track.steps.length;
    const pauseExtra = track.mode === "song" ? 0 : (melodyIndex === 0 ? 550 : 25);
    musicTimer = window.setTimeout(scheduleNextNote, dur * 1000 + pauseExtra);
  }

  function updateMusicUI() {
    musicToggleBtn.setAttribute("aria-pressed", String(isMusicPlaying));
    musicIcon.textContent = isMusicPlaying ? "🎶" : "🎵";
    musicLabel.textContent = isMusicPlaying ? "Music On" : "Music Off";
  }

  function startMusic() {
    if (usingCustomAudio && bgAudio.src) {
      bgAudio.volume = 0.75;
      bgAudio.play().then(() => {
        isMusicPlaying = true;
        updateMusicUI();
      }).catch(() => {
        isMusicPlaying = false;
        updateMusicUI();
      });
      return;
    }

    try {
      if (!ensureAudioBus()) return;
      if (isMusicPlaying) return;
      isMusicPlaying = true;
      updateMusicUI();
      scheduleNextNote();
    } catch {
      isMusicPlaying = false;
      updateMusicUI();
    }
  }

  function stopMusic() {
    isMusicPlaying = false;
    window.clearTimeout(musicTimer);
    if (!bgAudio.paused) bgAudio.pause();
    updateMusicUI();
  }

  musicToggleBtn.addEventListener("click", () => {
    if (isMusicPlaying) stopMusic();
    else startMusic();
  });

  musicMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = musicPopover.hidden;
    musicPopover.hidden = !isHidden;
    musicMenuBtn.setAttribute("aria-expanded", String(isHidden));
  });

  document.addEventListener("click", (e) => {
    if (!musicPopover.hidden && !e.target.closest(".music-control-group")) {
      musicPopover.hidden = true;
      musicMenuBtn.setAttribute("aria-expanded", "false");
    }
  });

  trackButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.track;
      if (!TRACKS[key]) return;
      usingCustomAudio = false;
      if (!bgAudio.paused) bgAudio.pause();
      activeTrackKey = key;
      melodyIndex = 0;

      trackButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      uploadSongBtn.classList.remove("is-active");
      currentSongName.textContent = `Playing: ${TRACKS[key].label}`;
      musicPopover.hidden = true;
      musicMenuBtn.setAttribute("aria-expanded", "false");

      stopMusic();
      startMusic();
    });
  });

  uploadSongBtn.addEventListener("click", () => {
    songFileInput.click();
  });

  if (introUploadBtn) {
    introUploadBtn.addEventListener("click", () => {
      songFileInput.click();
    });
  }

  songFileInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (customObjectUrl) URL.revokeObjectURL(customObjectUrl);
    customObjectUrl = URL.createObjectURL(file);
    bgAudio.src = customObjectUrl;
    usingCustomAudio = true;

    trackButtons.forEach((b) => b.classList.remove("is-active"));
    uploadSongBtn.classList.add("is-active");
    currentSongName.textContent = `Custom Song: ${file.name}`;
    musicPopover.hidden = true;
    musicMenuBtn.setAttribute("aria-expanded", "false");

    window.clearTimeout(musicTimer);
    startMusic();
  });

  // ==========================================
  // 3. Intro Envelope & Confetti Actions
  // ==========================================
  const introOverlay = document.getElementById("intro-overlay");
  const unwrapBtn = document.getElementById("unwrap-btn");
  const confettiBtn = document.getElementById("confetti-btn");

  unwrapBtn.addEventListener("click", () => {
    introOverlay.classList.add("is-hidden");
    launchConfetti(width * 0.5, height * 0.45, 130);
    window.setTimeout(() => launchConfetti(width * 0.25, height * 0.35, 60), 260);
    window.setTimeout(() => launchConfetti(width * 0.75, height * 0.35, 60), 420);
    startMusic();
  });

  confettiBtn.addEventListener("click", () => {
    launchConfetti(width * 0.5, height * 0.28, 100);
  });

  // ==========================================
  // 4. 3D Hero Portrait Tilt
  // ==========================================
  const heroTiltCard = document.getElementById("hero-tilt-card");
  if (heroTiltCard) {
    heroTiltCard.addEventListener("mousemove", (e) => {
      const rect = heroTiltCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroTiltCard.style.transform = `rotateY(${x * 11}deg) rotateX(${-y * 11}deg)`;
    });
    heroTiltCard.addEventListener("mouseleave", () => {
      heroTiltCard.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  // ==========================================
  // 5. Birthday Love Counter & Floating Hearts
  // ==========================================
  const loveBtn = document.getElementById("love-btn");
  const loveCountEl = document.getElementById("love-count");
  let loveCount = Number(localStorage.getItem(STORAGE_KEYS.love) || 0);
  loveCountEl.textContent = String(loveCount);

  function spawnHearts(x, y) {
    const hearts = ["💖", "✨", "🌸", "💛", "🥳"];
    for (let i = 0; i < 6; i++) {
      const span = document.createElement("span");
      span.className = "floating-heart";
      span.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      span.style.left = `${x + (Math.random() - 0.5) * 40}px`;
      span.style.top = `${y - 10}px`;
      span.style.setProperty("--dx", `${(Math.random() - 0.5) * 110}px`);
      document.body.appendChild(span);
      window.setTimeout(() => span.remove(), 1550);
    }
  }

  loveBtn.addEventListener("click", (e) => {
    loveCount += 1;
    loveCountEl.textContent = String(loveCount);
    localStorage.setItem(STORAGE_KEYS.love, String(loveCount));
    const rect = loveBtn.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top;
    spawnHearts(x, y);
    if (loveCount % 5 === 0) {
      launchConfetti(x, y, 55);
    }
  });

  // ==========================================
  // 6. Scroll Reveal Observer
  // ==========================================
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // ==========================================
  // 7. Polaroid Gallery & Lightbox
  // ==========================================
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lb-title");
  const lbDesc = document.getElementById("lb-desc");
  const lbClose = document.getElementById("lb-close");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  let activeIndex = 0;

  function renderLightbox(index) {
    activeIndex = (index + PHOTOS.length) % PHOTOS.length;
    const photo = PHOTOS[activeIndex];
    lbImg.src = photo.src;
    lbImg.alt = photo.title;
    lbTitle.textContent = photo.title;
    lbDesc.textContent = photo.desc;
  }

  function openLightbox(index) {
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".polaroid-card").forEach((card) => {
    const idx = Number(card.dataset.index || 0);
    card.addEventListener("click", () => openLightbox(idx));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => renderLightbox(activeIndex - 1));
  lbNext.addEventListener("click", () => renderLightbox(activeIndex + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") renderLightbox(activeIndex - 1);
    if (e.key === "ArrowRight") renderLightbox(activeIndex + 1);
  });

  // ==========================================
  // 8. Flip Cards
  // ==========================================
  document.querySelectorAll(".flip-card").forEach((card) => {
    card.addEventListener("click", () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
    });
  });

  // ==========================================
  // 9. Interactive Birthday Cake Candles
  // ==========================================
  const candles = Array.from(document.querySelectorAll(".candle"));
  const blowAllBtn = document.getElementById("blow-all-btn");
  const relightBtn = document.getElementById("relight-btn");
  const wishBanner = document.getElementById("wish-reveal-banner");
  const cakeStatusText = document.getElementById("cake-status-text");

  function extinguishCandle(candle) {
    if (candle.dataset.lit === "false") return;
    candle.dataset.lit = "false";
    candle.classList.add("just-blown");
    candle.setAttribute("aria-label", "Candle blown out");
    window.setTimeout(() => candle.classList.remove("just-blown"), 1200);
  }

  function checkAllCandlesOut() {
    const allOut = candles.every((c) => c.dataset.lit === "false");
    if (allOut) {
      wishBanner.hidden = false;
      blowAllBtn.hidden = true;
      relightBtn.hidden = false;
      cakeStatusText.textContent = "All candles blown out! Wishing you the happiest year ahead, Aayu!";
      launchConfetti(width * 0.5, height * 0.5, 130);
      window.setTimeout(() => launchConfetti(width * 0.3, height * 0.35, 70), 240);
      window.setTimeout(() => launchConfetti(width * 0.7, height * 0.35, 70), 420);
    }
  }

  candles.forEach((candle) => {
    candle.addEventListener("click", () => {
      extinguishCandle(candle);
      checkAllCandlesOut();
    });
  });

  blowAllBtn.addEventListener("click", () => {
    candles.forEach((candle, idx) => {
      window.setTimeout(() => {
        extinguishCandle(candle);
        if (idx === candles.length - 1) checkAllCandlesOut();
      }, idx * 90);
    });
  });

  relightBtn.addEventListener("click", () => {
    candles.forEach((candle, idx) => {
      candle.dataset.lit = "true";
      candle.setAttribute("aria-label", `Candle ${idx + 1}, lit. Tap to blow out.`);
    });
    wishBanner.hidden = true;
    blowAllBtn.hidden = false;
    relightBtn.hidden = true;
    cakeStatusText.textContent =
      "Tap each candle — or press the button below — to blow out the candles and launch your birthday wish!";
  });

  // ==========================================
  // 10. Customizable Birthday Letter
  // ==========================================
  const DEFAULT_LETTER = {
    greeting: "Meri Pyari Aayu,",
    body: [
      "Happy, Happy Birthday Aayu! ❤️ Aaj tumhara din hai, aur dil se bas yahi dua hai ki tumhari zindagi hamesha khushiyon, sukoon aur tumhari is pyari si muskurahat se bhari rahe.",
      "Tumse ek dil ki baat kehni thi — bhale hi main tumse door rahun, lekin main tumhe kabhi nahi bhulunga. Ho sakta hai waqt ke saath tum bhul jaogi, lekin mujhe tum aur tumhare saath bitaya har ek pal hamesha yaad rahegi.",
      "Hamari bhale hi saath me koi photo nahi hai, lekin yaadein bahut hain — aur woh har ek yaad mere dil ke sabse kareeb hai.",
      "Aur haan, agar kabhi zindagi me tum kisi bhi sankat ya mushkil me raho, aur agar mujhse contact na bhi ho paaye, to bas mujhe dil se yaad karna — mujhe zaroor yaad karna.",
      "Chahe dooriyan kitni bhi hon, meri taraf se tumhare liye duayein aur yeh khoobsurat yaadein hamesha saath rahengi. Apna khayal rakhna, hamesha aise hi chamakti rehna — Happy Birthday once again! ✨",
    ].join("\n\n"),
    signoff: "Hamesha yaad rakhne wala ✨",
  };

  const letterDisplay = document.getElementById("letter-display");
  const letterEditor = document.getElementById("letter-editor");
  const editLetterBtn = document.getElementById("edit-letter-btn");
  const cancelEditBtn = document.getElementById("cancel-edit-btn");
  const resetLetterBtn = document.getElementById("reset-letter-btn");

  const greetingEl = document.getElementById("letter-greeting-text");
  const bodyEl = document.getElementById("letter-body-text");
  const signoffEl = document.getElementById("letter-signoff-text");

  const inputGreeting = document.getElementById("input-greeting");
  const inputBody = document.getElementById("input-body");
  const inputSignoff = document.getElementById("input-signoff");

  function loadLetterData() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.letter) || "null");
      if (saved && saved.greeting && saved.body && saved.signoff) return saved;
    } catch {
      // Ignore invalid JSON
    }
    return DEFAULT_LETTER;
  }

  function renderLetter(data) {
    greetingEl.textContent = data.greeting;
    bodyEl.innerHTML = "";
    data.body
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean)
      .forEach((paragraph) => {
        const pEl = document.createElement("p");
        pEl.textContent = paragraph;
        bodyEl.appendChild(pEl);
      });
    signoffEl.textContent = data.signoff;
  }

  let currentLetter = loadLetterData();
  renderLetter(currentLetter);

  editLetterBtn.addEventListener("click", () => {
    inputGreeting.value = currentLetter.greeting;
    inputBody.value = currentLetter.body;
    inputSignoff.value = currentLetter.signoff;
    letterDisplay.hidden = true;
    letterEditor.hidden = false;
  });

  cancelEditBtn.addEventListener("click", () => {
    letterEditor.hidden = true;
    letterDisplay.hidden = false;
  });

  letterEditor.addEventListener("submit", (e) => {
    e.preventDefault();
    currentLetter = {
      greeting: inputGreeting.value.trim() || DEFAULT_LETTER.greeting,
      body: inputBody.value.trim() || DEFAULT_LETTER.body,
      signoff: inputSignoff.value.trim() || DEFAULT_LETTER.signoff,
    };
    localStorage.setItem(STORAGE_KEYS.letter, JSON.stringify(currentLetter));
    renderLetter(currentLetter);
    letterEditor.hidden = true;
    letterDisplay.hidden = false;
  });

  resetLetterBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEYS.letter);
    currentLetter = { ...DEFAULT_LETTER };
    renderLetter(currentLetter);
    letterEditor.hidden = true;
    letterDisplay.hidden = false;
  });

  // ==========================================
  // 11. Wish Jar
  // ==========================================
  const DEFAULT_WISHES = [
    {
      author: "Dil Se Wish",
      message: "Happy Birthday Aayu! Bhale hi main door rahun, par tumhe kabhi nahi bhulunga — mujhe har pal yaad rahegi.",
    },
    {
      author: "Hamesha Saath",
      message: "Agar kabhi kisi bhi sankat me raho aur mujhse contact na ho paaye, to mujhe dil se zaroor yaad karna.",
    },
    {
      author: "Birthday Blessings",
      message: "Hamesha khush raho, muskurati raho, aur tumhara har sapna poora ho!",
    },
    {
      author: "Anmol Yaadein",
      message: "Hamari bhale hi saath me photo nahi hai, lekin yaadein bahut hain — aur woh hamesha saath rahengi.",
    },
    {
      author: "Starlight Note",
      message: "Dooriyan chahe jitni bhi hon, meri duayein aur yaadein hamesha tumhare saath rahengi, Aayu!",
    },
  ];

  const wishForm = document.getElementById("wish-form");
  const wishAuthorInput = document.getElementById("wish-author");
  const wishMessageInput = document.getElementById("wish-message");
  const wishesGrid = document.getElementById("wishes-grid");

  function loadWishes() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.wishes) || "null");
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {
      // Ignore invalid JSON
    }
    return DEFAULT_WISHES;
  }

  function renderWishes(wishes) {
    wishesGrid.innerHTML = "";
    wishes.forEach((wish) => {
      const card = document.createElement("article");
      card.className = "wish-card";

      const msg = document.createElement("p");
      msg.textContent = `"${wish.message}"`;

      const author = document.createElement("span");
      author.className = "wish-author-tag";
      author.textContent = `— ${wish.author}`;

      card.appendChild(msg);
      card.appendChild(author);
      wishesGrid.appendChild(card);
    });
  }

  let wishesList = loadWishes();
  renderWishes(wishesList);

  wishForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = wishAuthorInput.value.trim();
    const message = wishMessageInput.value.trim();
    if (!author || !message) return;

    wishesList = [{ author, message }, ...wishesList];
    localStorage.setItem(STORAGE_KEYS.wishes, JSON.stringify(wishesList));
    renderWishes(wishesList);
    wishAuthorInput.value = "";
    wishMessageInput.value = "";
    launchConfetti(width * 0.5, height * 0.6, 65);
  });
})();
