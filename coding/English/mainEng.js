// 1. Imports
import * as T from "../../libs/three.js-r132/build/three.module.js";
import { GLTFLoader } from "../../libs/three.js-r132/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "../../libs/three.js-r132/examples/jsm/loaders/DRACOLoader.js";

// 2. Shortcuts (THREE and $ selector)
const THREE = window.MINDAR.IMAGE.THREE;

// Keep downloaded .glb files in memory, so a page never downloads twice.
T.Cache.enabled = true;
const $ = (sel) => document.querySelector(sel);

// 3. Settings: file paths and default language
const TARGET_FILE = "../../assets/targets/jambatanTamparuli.mind";
const DRACO_PATH = "../../libs/three.js-r132/examples/js/libs/draco/gltf/";
const DEFAULT_LANG = "en";

// 4. Settings: tracking, zoom, turn speed and tap size
const PAGE_COUNT = 12;

const MAX_TRACK = 1;
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const TURN_SPEED = 0.01;
const HEAD_TAP_SIZE = 1.0;
const FADE_TIME = 0.3;

const DEBUG_TAP = false;

// 5. Settings: sound volume
const NARRATOR_VOLUME = 1.0;
const BACKGROUND_VOLUME = 0.3;
const SFX_VOLUME = 0.3;
const SFX2_VOLUME = 0.3;
const BACKGROUND_LOOP = false;

// 6. Screen text in 3 languages
const LANG_TEXT = {
  ms: {
    name: "BM",
    page: "Halaman",
    scan: "Halakan kamera ke gambar buku",
    hint: "Ketik watak · seret untuk putar · cubit untuk zum",
    loading: "memuatkan model...",
    noModel: "(belum ada model 3D)",
    noAudio: "audio tidak dijumpai",
    start: "Mula AR ▶",
    mute: "Senyapkan bunyi",
    unmute: "Buka bunyi",
    language: "Tukar bahasa",
    home: "Laman utama",
    replay: "Ulang semula",
  },
  en: {
    name: "EN",
    page: "Page",
    scan: "Point the camera at a book picture",
    hint: "Tap the character · drag to turn · pinch to zoom",
    loading: "loading model...",
    noModel: "(no 3D model yet)",
    noAudio: "audio not found",
    start: "Start AR ▶",
    mute: "Mute sound",
    unmute: "Unmute sound",
    language: "Change language",
    home: "Home",
    replay: "Replay",
  },
  kdz: {
    name: "KDZ",
    page: "Page",
    scan: "Point the camera at a book picture",
    hint: "Tap the character · drag to turn · pinch to zoom",
    loading: "loading model...",
    noModel: "(no 3D model yet)",
    noAudio: "audio not found",
    start: "Start AR ▶",
    mute: "Mute sound",
    unmute: "Unmute sound",
    language: "Change language",
    home: "Home",
    replay: "Replay",
  },
};

// 7. Page 1 (target index 0)
const PAGE1_MODEL = "../../assets/models/page1/page1.glb";
const PAGE1_AUDIO = "../../assets/sounds/sfx/morning_birds.mp3";
const PAGE1_NARRATOR = {
  ms: "../../assets/sounds/malay/page 1.mp3",
  en: "../../assets/sounds/english/page 1.mp3",
  kdz: "../../assets/sounds/kadazandusun/Page-1.mp3",
};
const PAGE1_SCALE = { x: 0.035, y: 0.035, z: 0.035 };
const PAGE1_POSITION = { x: 0, y: 0, z: 0 };
const PAGE1_IDLE = ["rIdle1", "1Idle", "2Idle", "3Idle"];
const PAGE1_TAP_HINT = {
  ms: "Ketik Robinson untuk lihat animasi",
  en: "Tap Robinson to see the animation",
  kdz: "Tap Robinson to see the animation",
};
const PAGE1_TAPS = [{ body: true, play: ["rTalking"], stop: ["rIdle1"], loop: false }];

// 8. Page 2 (target index 1)
const PAGE2_MODEL = "../../assets/models/page2/page2.glb";
const PAGE2_AUDIO = "../../assets/sounds/sfx/village-sound.mp3";
const PAGE2_NARRATOR = {
  ms: "../../assets/sounds/malay/page 2.mp3",
  en: "../../assets/sounds/english/page 2.mp3",
  kdz: "../../assets/sounds/kadazandusun/Page-2.mp3",
};
const PAGE2_SCALE = { x: 0.035, y: 0.035, z: 0.035 };
const PAGE2_POSITION = { x: 0, y: 0, z: 0 };
const PAGE2_IDLE = ["rIdle2", "sIdle"];
const PAGE2_TAP_HINT = {
  ms: "Ketik mana-mana watak untuk lihat animasi",
  en: "Tap any character to see the animation",
  kdz: "Tap any character to see the animation",
};
const PAGE2_TAPS = [
  { 
    body: true, 
    play: ["rHappyWalk", "sWalk"],
    keep: ["rHappyWalk", "sWalk"],
    stop: ["rIdle2", "sIdle"], 
    loop: false },
];

// 9. Page 3 (target index 2)
const PAGE3_MODEL = "../../assets/models/page3/page3.glb";
const PAGE3_AUDIO = "../../assets/sounds/sfx/relaxing_river.mp3";
const PAGE3_NARRATOR = {
  ms: "../../assets/sounds/malay/page 3.mp3",
  en: "../../assets/sounds/english/page 3.mp3",
  kdz: "../../assets/sounds/kadazandusun/Page-3.mp3",
};
const PAGE3_SCALE = { x: 0.035, y: 0.035, z: 0.035 };
const PAGE3_POSITION = { x: 0, y: 0, z: 0 };
const PAGE3_IDLE = ["Jealous", "rWalking", "sWalk3"];
const PAGE3_TAP_HINT = {
  ms: "Ketik Intang untuk lihat animasi",
  en: "Tap Intang to see the animation",
  kdz: "Tap Intang to see the animation",
};
const PAGE3_TAPS = [
  {
    body: true,
    play: ["Peek"],
    stop: ["Jealous"],
    loop: false,
    sfx: "../../assets/sounds/sfx/rustling_bushes.mp3",
  },
];

// 10. Page 4 (target index 3)
const PAGE4_MODEL = "../../assets/models/page4/page4.glb";
const PAGE4_AUDIO = null;
const PAGE4_NARRATOR = {
  ms: "../../assets/sounds/malay/page 4.mp3",
  en: "../../assets/sounds/english/page 4.mp3",
  kdz: "../../assets/sounds/kadazandusun/Page-4.mp3",
};
const PAGE4_SCALE = { x: 0.035, y: 0.035, z: 0.035 };
const PAGE4_POSITION = { x: 0, y: 0, z: 0 };
const PAGE4_IDLE = ["idleR4"];
const PAGE4_TAP_HINT = {
  ms: "Ketik Robinson untuk lihat animasi",
  en: "Tap Robinson to see the animation",
  kdz: "Tap Robinson to see the animation",
};
const PAGE4_TAPS = [
  {
    body: true,
    play: ["focus", "rain", "lightning"],
    keep: ["focus","rain", "lightning"],
    stop: ["idleR4"],
    loop: false,
    sfx: "../../assets/sounds/sfx/rain_thunder.mp3",
    sfx2: "../../assets/sounds/sfx/sigh.mp3",
  },
];

// 11. Page 5 (target index 4)
const PAGE5_MODEL = "../../assets/models/page5/page5.glb";
const PAGE5_AUDIO = null;
const PAGE5_NARRATOR = {
  ms: "../../assets/sounds/malay/page 5.mp3",
  en: "../../assets/sounds/english/page 5.mp3",
  kdz: "../../assets/sounds/kadazandusun/Page-5.mp3",
};
const PAGE5_SCALE = { x: 0.035, y: 0.035, z: 0.035 };
const PAGE5_POSITION = { x: 0, y: 0, z: 0 };
const PAGE5_IDLE = ["iP5", "Rp5", "Odu_Idle"];
const PAGE5_TAP_HINT = {
  ms: "Ketik Odu untuk lihat animasi",
  en: "Tap Odu to see the animation",
  kdz: "Tap Odu to see the animation",
};
const PAGE5_TAPS = [
  {
    body: true,
    play: ["Odu_Raise Hand", "Scene"],
    keep: ["Odu_Raise Hand", "Scene"],
    stop: ["Odu_Idle"],
    loop: false,
    sfx: "../../assets/sounds/sfx/whisper.mp3",
  }
];

// 12. Page 6 (target index 5)
const PAGE6_MODEL = "../../assets/models/page6/page6.glb";
const PAGE6_AUDIO = "../../assets/sounds/sfx/cricket.mp3";
const PAGE6_NARRATOR = {
  ms: "../../assets/sounds/malay/page 6.mp3",
  en: "../../assets/sounds/english/page 6.mp3",
  kdz: "../../assets/sounds/kadazandusun/Page-6.mp3",
};
const PAGE6_SCALE = { x: 0.035, y: 0.035, z: 0.035 };
const PAGE6_POSITION = { x: 0, y: 0, z: 0 };
const PAGE6_IDLE = ["Idle", "IdleO"];
const PAGE6_TAP_HINT = {
  ms: "Ketik mana-mana watak untuk lihat animasi",
  en: "Tap any character to see the animation",
  kdz: "Tap any character to see the animation",
};
const PAGE6_TAPS = [
  {
    body: true,
    play: ["Give", "Accept"],
    keep: ["Give", "Accept"],
    stop: ["Idle", "IdleO"],
    loop: false,
  }
];

// 13. Page 7 (target index 6)
const PAGE7_MODEL = "../../assets/models/page7/page7.glb";
const PAGE7_AUDIO = null;
const PAGE7_NARRATOR = {
  ms: "../../assets/sounds/malay/page 7.mp3",
  en: "../../assets/sounds/english/page 7.mp3",
  kdz: "../../assets/sounds/kadazandusun/Page-7.mp3",
};
const PAGE7_SCALE = { x: 0.035, y: 0.035, z: 0.035 };
const PAGE7_POSITION = { x: 0, y: 0, z: 0 };
const PAGE7_IDLE = ["rP7"];
const PAGE7_TAP_HINT = {
  ms: "Ketik Robinson untuk lihat animasi",
  en: "Tap Robinson to see the animation",
  kdz: "Tap Robinson to see the animation",
};
const PAGE7_TAPS = [
  {
    body: true,
    play: ["rStress5"],
    stop: ["rP7"],
    loop: false,
    sfx: "../../assets/sounds/sfx/sigh.mp3",
  }
];

// 14. Page 8 (target index 7)
const PAGE8_MODEL = "../../assets/models/page8/page8.glb";
const PAGE8_AUDIO = "../../assets/sounds/sfx/relaxing_river.mp3";
const PAGE8_NARRATOR = {
  ms: "../../assets/sounds/malay/page 8.mp3",
  en: "../../assets/sounds/english/page 8.mp3",
  kdz: "../../assets/sounds/kadazandusun/Page-8.mp3",
};
const PAGE8_SCALE = { x: 0.035, y: 0.035, z: 0.035 };
const PAGE8_POSITION = { x: 0, y: 0, z: 0 };
const PAGE8_IDLE = ["sleep8", "idleR8"];
const PAGE8_TAP_HINT = {
  ms: "Ketik mana-mana watak untuk lihat animasi",
  en: "Tap any character to see the animation",
  kdz: "Tap any character to see the animation",
};
const PAGE8_TAPS = [
  {
    body: true,
    play: ["struggle8", "sadP8"],
    keep: ["struggle8", "sadP8"],
    stop: ["sleep8", "idleR8"],
    loop: false,
    sfx: "../../assets/sounds/sfx/girl_cry1.mp3",
  }
];

// 15. Page 9 (target index 8)
const PAGE9_MODEL = "../../assets/models/page9/page9.glb";
const PAGE9_AUDIO = null;
const PAGE9_NARRATOR = {
  ms: "../../assets/sounds/malay/page 9.mp3",
  en: "../../assets/sounds/english/page 9.mp3",
  kdz: "../../assets/sounds/kadazandusun/Page-9.mp3",
};
const PAGE9_SCALE = { x: 0.035, y: 0.035, z: 0.035 };
const PAGE9_POSITION = { x: 0, y: 0, z: 0 };
const PAGE9_IDLE = ["idle9", "lightning", "rain"];
const PAGE9_TAP_HINT = {
  ms: "Ketik Solungkoi untuk lihat animasi",
  en: "Tap Solungkoi to see the animation",
  kdz: "Tap Solungkoi to see the animation",
};
const PAGE9_TAPS = [
  {
    body: true, 
    play: ["shake9", "lightning", "rain"], 
    keep: ["lightning", "rain", "shake9"], 
    stop: ["idle9"], 
    loop: false,
    sfx: "../../assets/sounds/sfx/rain_thunder.mp3",
    sfx2: "../../assets/sounds/sfx/girl_cry.mp3",
}];

// 16. Page 10 (target index 9)
const PAGE10_MODEL = "../../assets/models/page10/page10.glb";
const PAGE10_AUDIO = null;
const PAGE10_NARRATOR = {
  ms: "../../assets/sounds/malay/page 10.mp3",
  en: "../../assets/sounds/english/page 10.mp3",
  kdz: "../../assets/sounds/kadazandusun/Page-10.mp3",
};
const PAGE10_SCALE = { x: 0.035, y: 0.035, z: 0.035 };
const PAGE10_POSITION = { x: 0, y: 0, z: 0 };
const PAGE10_IDLE = ["idleR10", "sPose"];
const PAGE10_TAP_HINT = {
  ms: "Ketik Robinson untuk lihat animasi",
  en: "Tap Robinson to see the animation",
  kdz: "Tap Robinson to see the animation",
};
const PAGE10_TAPS = [
  {
    body: true,
    play: ["kneelingR10", "rain", "lightning"],
    keep: ["rain", "lightning"],
    stop: ["idleR10"],
    loop: false,
    sfx: "../../assets/sounds/sfx/rain_thunder.mp3",
    sfx2: "../../assets/sounds/sfx/man-cry.mp3",
  },
];

// 17. Page 11 (target index 10)
const PAGE11_MODEL = "../../assets/models/page11/page11.glb";
const PAGE11_AUDIO = "../../assets/sounds/sfx/peaceful.mp3";
const PAGE11_NARRATOR = {
  ms: "../../assets/sounds/malay/page 11.mp3",
  en: "../../assets/sounds/english/page 11.mp3",
  kdz: "../../assets/sounds/kadazandusun/Page-11.mp3",
};
const PAGE11_SCALE = { x: 0.035, y: 0.035, z: 0.035 };
const PAGE11_POSITION = { x: 0, y: 0, z: 0 };
const PAGE11_IDLE = ["idleR11"];
const PAGE11_TAP_HINT = {
  ms: "Ketik Robinson untuk lihat animasi",
  en: "Tap Robinson to see the animation",
  kdz: "Tap Robinson to see the animation",
};
const PAGE11_TAPS = [
  { 
    body: true, 
    play: ["fall"], 
    stop: ["idleR11"], 
    loop: false,
    sfx: "../../assets/sounds/sfx/jump-in-to-water.mp3",
  },
];

// 18. Page 12 (target index 11)
const PAGE12_MODEL = "../../assets/models/page12/page12.glb";
const PAGE12_AUDIO = "../../assets/sounds/sfx/sabah.mp3";
const PAGE12_NARRATOR = {
  ms: "../../assets/sounds/malay/page 12.mp3",
  en: "../../assets/sounds/english/page 12.mp3",
  kdz: "../../assets/sounds/kadazandusun/Page-12.mp3",
};
const PAGE12_SCALE = { x: 0.035, y: 0.035, z: 0.035 };
const PAGE12_POSITION = { x: 0, y: 0, z: 0 };
const PAGE12_IDLE = ["budakIdle12", "polisIdle12", "m1p12", "m3p12", "idle"];
const PAGE12_TAP_HINT = {
  ms: "Ketik polis atau Intang untuk lihat animasi",
  en: "Tap Police or Intang to see the animation",
  kdz: "Tap Police or Intang to see the animation",
};
const PAGE12_TAPS = [
  { 
    body: true, 
    play: ["talk", "budakGrab12", "polisGrab12"],
    keep: ["talk", "budakGrab12", "polisGrab12"],
    stop: ["idle", "budakIdle12", "polisIdle12"], 
    loop: false,
    sfx: "../../assets/sounds/sfx/man_cry1.mp3",
  },
];

// 19. List of all pages in order
const PAGES = [
  {
    model: PAGE1_MODEL,
    audio: PAGE1_AUDIO,
    narrator: PAGE1_NARRATOR,
    scale: PAGE1_SCALE,
    position: PAGE1_POSITION,
    idle: PAGE1_IDLE,
    taps: PAGE1_TAPS,
    tapHint: PAGE1_TAP_HINT,
  },
  {
    model: PAGE2_MODEL,
    audio: PAGE2_AUDIO,
    narrator: PAGE2_NARRATOR,
    scale: PAGE2_SCALE,
    position: PAGE2_POSITION,
    idle: PAGE2_IDLE,
    taps: PAGE2_TAPS,
    tapHint: PAGE2_TAP_HINT,
  },
  {
    model: PAGE3_MODEL,
    audio: PAGE3_AUDIO,
    narrator: PAGE3_NARRATOR,
    scale: PAGE3_SCALE,
    position: PAGE3_POSITION,
    idle: PAGE3_IDLE,
    taps: PAGE3_TAPS,
    tapHint: PAGE3_TAP_HINT,
  },
  {
    model: PAGE4_MODEL,
    audio: PAGE4_AUDIO,
    narrator: PAGE4_NARRATOR,
    scale: PAGE4_SCALE,
    position: PAGE4_POSITION,
    idle: PAGE4_IDLE,
    taps: PAGE4_TAPS,
    tapHint: PAGE4_TAP_HINT,
  },
  {
    model: PAGE5_MODEL,
    audio: PAGE5_AUDIO,
    narrator: PAGE5_NARRATOR,
    scale: PAGE5_SCALE,
    position: PAGE5_POSITION,
    idle: PAGE5_IDLE,
    taps: PAGE5_TAPS,
    tapHint: PAGE5_TAP_HINT,
  },
  {
    model: PAGE6_MODEL,
    audio: PAGE6_AUDIO,
    narrator: PAGE6_NARRATOR,
    scale: PAGE6_SCALE,
    position: PAGE6_POSITION,
    idle: PAGE6_IDLE,
    taps: PAGE6_TAPS,
    tapHint: PAGE6_TAP_HINT,
  },
  {
    model: PAGE7_MODEL,
    audio: PAGE7_AUDIO,
    narrator: PAGE7_NARRATOR,
    scale: PAGE7_SCALE,
    position: PAGE7_POSITION,
    idle: PAGE7_IDLE,
    taps: PAGE7_TAPS,
    tapHint: PAGE7_TAP_HINT,
  },
  {
    model: PAGE8_MODEL,
    audio: PAGE8_AUDIO,
    narrator: PAGE8_NARRATOR,
    scale: PAGE8_SCALE,
    position: PAGE8_POSITION,
    idle: PAGE8_IDLE,
    taps: PAGE8_TAPS,
    tapHint: PAGE8_TAP_HINT,
  },
  {
    model: PAGE9_MODEL,
    audio: PAGE9_AUDIO,
    narrator: PAGE9_NARRATOR,
    scale: PAGE9_SCALE,
    position: PAGE9_POSITION,
    idle: PAGE9_IDLE,
    taps: PAGE9_TAPS,
    tapHint: PAGE9_TAP_HINT,
  },
  {
    model: PAGE10_MODEL,
    audio: PAGE10_AUDIO,
    narrator: PAGE10_NARRATOR,
    scale: PAGE10_SCALE,
    position: PAGE10_POSITION,
    idle: PAGE10_IDLE,
    taps: PAGE10_TAPS,
    tapHint: PAGE10_TAP_HINT,
  },
  {
    model: PAGE11_MODEL,
    audio: PAGE11_AUDIO,
    narrator: PAGE11_NARRATOR,
    scale: PAGE11_SCALE,
    position: PAGE11_POSITION,
    idle: PAGE11_IDLE,
    taps: PAGE11_TAPS,
    tapHint: PAGE11_TAP_HINT,
  },
  {
    model: PAGE12_MODEL,
    audio: PAGE12_AUDIO,
    narrator: PAGE12_NARRATOR,
    scale: PAGE12_SCALE,
    position: PAGE12_POSITION,
    idle: PAGE12_IDLE,
    taps: PAGE12_TAPS,
    tapHint: PAGE12_TAP_HINT,
  },
];

// 20. Initialize MindAR
const initializeMindAR = () => {
  return new window.MINDAR.IMAGE.MindARThree({
    container: $("#ar-container"),
    imageTargetSrc: TARGET_FILE,
    maxTrack: MAX_TRACK,
  });
};

// 21. Lighting
const addLighting = (scene) => {
  const light = new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1);
  scene.add(light);
};

// 22. Audio elements and sound state
const SILENT =
  "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAA=";
const narrator = new Audio();
let listener = null;
let narratorGain = null;
let narratorPage = null;
let soundOn = true;

// 23. Current language
const urlLang = new URLSearchParams(location.search).get("lang");
let lang = LANG_TEXT[urlLang] ? urlLang : DEFAULT_LANG;
let TEXT = LANG_TEXT[lang];

// 24. Show text on screen
const showText = (text) => {
  $("#clip-name").textContent = text;
};

// 25. Page label text
const pageLabel = (page) =>
  (PAGES[page - 1].tapHint && PAGES[page - 1].tapHint[lang]) || `${TEXT.page} ${page}`;

// 26. Unlock audio on phones
const unlockAudio = () => {
  narrator.src = SILENT;
  narrator.play().catch(() => {});
  if (listener) listener.context.resume();
};

// 27. Narrator: start or resume
const startOrResumeNarrator = (page) => {
  const file = PAGES[page - 1].narrator[lang];
  if (!file) {
    narrator.pause();
    return;
  }
  const encodedSrc = encodeURI(file);

  if (
    narratorPage === page &&
    narrator.src.endsWith(encodedSrc) &&
    narrator.paused &&
    narrator.currentTime > 0 &&
    !narrator.ended
  ) {
    narrator.play().catch(() => {});
    return;
  }
  narratorPage = page;
  narrator.onerror = () => showText(`${TEXT.page} ${page}: ${TEXT.noAudio}`);
  narrator.src = encodedSrc;
  narrator.currentTime = 0;
  narrator.play().catch(() => {});
};

// 28. Narrator: pause
const pauseNarrator = () => {
  if (!narrator.paused) narrator.pause();
};

// 29. Background sound: start or resume
const startOrResumeBackground = (state) => {
  const audio = state.audio;
  if (!audio || !audio.buffer || audio.isPlaying) return;

  if (!state.audioPaused && audio.source) audio.stop();
  state.audioPaused = false;
  audio.play();
};

// 30. Background sound: pause
const pauseBackground = (state) => {
  const audio = state.audio;
  if (audio && audio.isPlaying) {
    audio.pause();
    state.audioPaused = true;
  }
};

// 31. Play narrator and background sound of a page
const playPageAudio = (page) => {
  const state = states.get(page);
  if (!state || currentPage !== page) return;
  startOrResumeNarrator(page);
  startOrResumeBackground(state);
};

// 32. Mute button: apply mute
const applyMute = () => {
  if (listener) listener.setMasterVolume(soundOn ? 1 : 0);
  if (narratorGain) narratorGain.gain.value = soundOn ? NARRATOR_VOLUME : 0;
  else narrator.volume = soundOn ? NARRATOR_VOLUME : 0;
  narrator.muted = !soundOn;
  $("#mute-btn").classList.toggle("muted", !soundOn);
  $("#mute-btn").setAttribute("aria-label", soundOn ? TEXT.mute : TEXT.unmute);
};

// 33. Replay button: reset animations and view
const replayScene = (state) => {
  if (state.mixer) {
    state.mixer.stopAllAction();
    if (state.idle) state.idle.forEach((a) => a.reset().setEffectiveWeight(1).play());
    if (state.holding)
      state.taps.forEach((t) =>
        t.actions.forEach((a) => {
          a.reset().play();
          a.paused = true;
        }),
      );
    state.taps.forEach((t) =>
      [t.sound, t.sound2].forEach((x) => {
        if (x && x.isPlaying) x.stop();
      }),
    );
    state.mixer.update(0);
  }
  if (state.model) {
    const base = PAGES[currentPage - 1].scale,
      scene = state.model.scene;
    state.zoom = 1;
    scene.rotation.y = 0;
    scene.rotation.x = Math.PI / 2; // undo up/down tilt
    scene.scale.set(base.x, base.y, base.z);
    scene.position.z = PAGES[currentPage - 1].position.z + scene.userData.half * base.y;
  }
};

// 34. Replay button: restart sounds
const replaySounds = () => {
  if (!currentPage) return;
  const state = states.get(currentPage);
  if (state.status !== "ready" && state.status !== "error") return;
  if (!soundOn) {
    soundOn = true;
    applyMute();
  }
  narratorPage = null;
  narrator.pause();
  startOrResumeNarrator(currentPage);
  if (state.audio && state.audio.buffer) {
    if (state.audio.isPlaying || state.audio.source) state.audio.stop();
    state.audioPaused = false;
    state.audio.play();
  }
  replayScene(state);
};

// 35. Language: update screen text
const applyLanguageText = () => {
  document.documentElement.lang = lang === "ms" ? "ms" : "en";
  $("#lang-label").textContent = TEXT.name;
  $("#hint").textContent = TEXT.hint;
  $("#go").textContent = TEXT.start;
  $("#lang-btn").setAttribute("aria-label", TEXT.language);
  $("#home-btn").setAttribute("aria-label", TEXT.home);
  $("#replay-btn").setAttribute("aria-label", TEXT.replay);
  $("#mute-btn").setAttribute("aria-label", soundOn ? TEXT.mute : TEXT.unmute);
  document
    .querySelectorAll("#lang-menu button")
    .forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  const state = states.get(currentPage);
  if (!currentPage) showText(TEXT.scan);
  else if (state.status === "loading" || state.status === "new")
    showText(`${TEXT.page} ${currentPage}: ${TEXT.loading}`);
  else if (state.status === "error") showText(`${TEXT.page} ${currentPage} ${TEXT.noModel}`);
  else showText(pageLabel(currentPage));
};

// 36. Language: change language
const setLanguage = (code) => {
  if (!LANG_TEXT[code] || code === lang) return;
  lang = code;
  TEXT = LANG_TEXT[lang];
  applyLanguageText();
  pauseNarrator();
  if (currentPage) {
    const state = states.get(currentPage);
    if (state.status === "ready" || state.status === "error") startOrResumeNarrator(currentPage);
  }
};

// 37. Buttons: language, replay and mute
const setupButtons = () => {
  const menu = $("#lang-menu");
  const langBtn = $("#lang-btn");
  const closeMenu = () => {
    menu.hidden = true;
    langBtn.setAttribute("aria-expanded", "false");
  };
  langBtn.onclick = () => {
    menu.hidden = !menu.hidden;
    langBtn.setAttribute("aria-expanded", String(!menu.hidden));
  };
  menu.querySelectorAll("button").forEach((b) => {
    b.onclick = () => {
      setLanguage(b.dataset.lang);
      closeMenu();
    };
  });
  document.addEventListener("pointerdown", (e) => {
    if (!e.target.closest(".langwrap")) closeMenu();
  });
  $("#replay-btn").onclick = replaySounds;
  $("#mute-btn").onclick = () => {
    soundOn = !soundOn;
    applyMute();
  };
  applyMute();
};

// 38. Draco model loader
const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(new DRACOLoader().setDecoderPath(DRACO_PATH));

// 38b. Preload: download .glb files into the cache before they are needed.
// Only the file is downloaded (cheap). Missing files are ignored.
const fetchBytes = (file) =>
  new Promise((resolve) => {
    new T.FileLoader()
      .setResponseType("arraybuffer")
      .load(encodeURI(file), resolve, undefined, resolve);
  });
const fetchBytesInOrder = async (pages) => {
  for (const p of pages) await fetchBytes(p.model);   // one at a time, so tracking is not starved
};

// 39. Model: measure size and parts
const measureModel = (root, clips) => {
  const mixer = new T.AnimationMixer(root);
  if (clips.length > 0) mixer.clipAction(clips[0]).play();
  mixer.update(0);
  root.updateMatrixWorld(true);
  const box = new T.Box3();
  const parts = [];
  const v = new T.Vector3();
  root.traverse((mesh) => {
    if (!mesh.isMesh || !mesh.geometry.attributes.position) return;
    const pos = mesh.geometry.attributes.position;
    const step = Math.max(1, Math.floor(pos.count / 20000));
    if (mesh.isSkinnedMesh) mesh.skeleton.update();
    const partBox = new T.Box3();
    for (let i = 0; i < pos.count; i += step) {
      if (mesh.isSkinnedMesh) mesh.boneTransform(i, v);
      else v.fromBufferAttribute(pos, i);
      v.applyMatrix4(mesh.matrixWorld);
      partBox.expandByPoint(v);
    }
    box.union(partBox);
    const names = [];
    for (let o = mesh; o; o = o.parent) if (o.name) names.push(o.name.toLowerCase());
    parts.push({ names, box: partBox });
  });
  mixer.stopAllAction();
  mixer.uncacheRoot(root);
  return { box, parts };
};

// 40. Model: find heads (tap area)
const findHeads = (root) => {
  const heads = [];
  root.traverse((o) => {
    if (!o.isSkinnedMesh || !o.geometry.attributes.skinIndex) return;
    const bones = o.skeleton.bones;
    const idx = bones.findIndex((b) => /head\d*$/i.test(b.name));
    if (idx < 0) return;
    const pos = o.geometry.attributes.position,
      si = o.geometry.attributes.skinIndex,
      sw = o.geometry.attributes.skinWeight;
    const step = Math.max(1, Math.floor(pos.count / 40000));
    const box = new T.Box3(),
      v = new T.Vector3();
    for (let i = 0; i < pos.count; i += step) {
      const ji = [si.getX(i), si.getY(i), si.getZ(i), si.getW(i)],
        jw = [sw.getX(i), sw.getY(i), sw.getZ(i), sw.getW(i)];
      for (let k = 0; k < 4; k++) {
        if (ji[k] === idx && jw[k] >= 0.5) {
          v.fromBufferAttribute(pos, i)
            .applyMatrix4(o.bindMatrix)
            .applyMatrix4(o.skeleton.boneInverses[idx]);
          box.expandByPoint(v);
        }
      }
    }
    if (box.isEmpty()) return;
    const size = box.getSize(new T.Vector3());
    heads.push({
      bone: bones[idx],
      center: box.getCenter(new T.Vector3()),
      radius: Math.max(size.x, size.y, size.z) / 2,
    });
  });
  return heads;
};

// 41. Model: find bodies (tap area)
const findBodies = (root, heads) => {
  const bodies = [];
  root.traverse((o) => {
    if (!o.isSkinnedMesh) return;
    const names = [];
    for (let p = o; p; p = p.parent) if (p.name) names.push(p.name.toLowerCase());
    bodies.push({
      names,
      bones: o.skeleton.bones,
      head: heads.find((h) => o.skeleton.bones.includes(h.bone)),
    });
  });
  return bodies;
};

// 42. Model: check if a tap hits a body
const rayHitsBody = (ray, body, THREE) => {
  const box = new THREE.Box3().setFromPoints(
    body.bones.map((b) => b.getWorldPosition(new THREE.Vector3())),
  );
  const size = box.getSize(new THREE.Vector3());
  let margin = 0.12 * Math.max(size.x, size.y, size.z);
  if (body.head)
    margin = Math.max(
      margin,
      body.head.radius * body.head.bone.getWorldScale(new THREE.Vector3()).x,
    );
  return ray.intersectsBox(box.expandByScalar(margin));
};

// 43. Model: load a model
const loadModel = (page) => {
  return new Promise((resolve, reject) => {
    gltfLoader.load(
      encodeURI(page.model),
      (gltf) => {
        const { box, parts } = measureModel(gltf.scene, gltf.animations);
        const center = box.getCenter(new T.Vector3());
        gltf.scene.traverse((o) => {
          o.frustumCulled = false;
        });
        gltf.scene.position.sub(center);
        parts.forEach((p) => {
          const size = p.box.getSize(new T.Vector3());
          p.box.translate(center.clone().negate()).expandByVector(size.multiplyScalar(0.12));
        });
        const holder = new T.Group();
        holder.add(gltf.scene);
        holder.scale.set(page.scale.x, page.scale.y, page.scale.z);
        holder.rotation.x = Math.PI / 2;
        const halfHeight = (box.max.y - box.min.y) / 2;
        holder.userData.half = halfHeight;
        holder.position.set(
          page.position.x,
          page.position.y,
          page.position.z + halfHeight * page.scale.y,
        );
        console.log(
          `${page.model}\n  parts you can tap (use as "hit"):`,
          parts.map((p) => p.names[0]),
          "\n  animation clips:",
          gltf.animations.map((c) => c.name),
        );
        const heads = findHeads(gltf.scene);
        const bodies = findBodies(gltf.scene, heads);
        console.log("heads you can tap:", heads.length, "| bodies you can tap:", bodies.length);
        resolve({ scene: holder, animations: gltf.animations, parts, heads, bodies });
      },
      undefined,
      reject,
    );
  });
};

// 44. Animations of one page (idle and tap)
const setupAnimations = (state, config, model) => {
  const mixer = new THREE.AnimationMixer(model.scene);
  const clips = model.animations;
  const clipOf = (name) => {
    const clip = THREE.AnimationClip.findByName(clips, name);
    if (!clip)
      console.warn(
        `Clip "${name}" not found. Clips in this model:`,
        clips.map((c) => c.name),
      );
    return clip;
  };
  state.mixer = mixer;
  state.idle = new Map();
  state.taps = [];

  const idleClips = config.idle
    ? config.idle.map(clipOf).filter(Boolean)
    : config.taps.length
      ? []
      : clips;
  console.log(
    `idle clips playing on this page:`,
    idleClips.map((c) => c.name),
  );
  idleClips.forEach((clip) => {
    const action = mixer.clipAction(clip);
    action.play();
    state.idle.set(clip.name, action);
  });

  config.taps.forEach((tap) => {
    const actions = (tap.play || [])
      .map(clipOf)
      .filter(Boolean)
      .map((clip) => {
        const action = mixer.clipAction(clip);
        const forever = !!tap.loop || (tap.keep || []).includes(clip.name);
        action.setLoop(forever ? THREE.LoopRepeat : THREE.LoopOnce, Infinity);
        action.clampWhenFinished = !forever;
        action.keepGoing = (tap.keep || []).includes(clip.name);
        return action;
      });
    const stopNames = tap.stop || [...state.idle.keys()];
    const loadSound = (file, volume = 1) => {
      if (!file) return null;
      const audio = new THREE.Audio(listener);
      new THREE.AudioLoader().load(
        encodeURI(file),
        (buffer) => {
          audio.setBuffer(buffer);
          audio.setLoop(false);
          audio.setVolume(volume);
        },
        undefined,
        () => console.warn(`Tap sound not found: ${file}`),
      );
      return audio;
    };
    const sound = loadSound(tap.sfx, tap.sfxVolume ?? SFX_VOLUME),
      sound2 = loadSound(tap.sfx2, tap.sfx2Volume ?? SFX2_VOLUME);
    const clipNodes = new Set();
    (tap.play || [])
      .map(clipOf)
      .filter(Boolean)
      .forEach((clip) =>
        clip.tracks.forEach((t) =>
          clipNodes.add(THREE.PropertyBinding.parseTrackName(t.name).nodeName),
        ),
      );
    state.taps.push({ ...tap, actions, stopNames, sound, sound2, clipNodes });
  });

  state.holding = config.taps.length > 0 && state.idle.size === 0;
  if (state.holding)
    state.taps.forEach((t) =>
      t.actions.forEach((a) => {
        a.play();
        a.paused = true;
      }),
    );
  mixer.update(0);

  mixer.addEventListener("finished", (e) => {
    const tap = state.taps.find((t) => t.actions.includes(e.action));
    if (!tap || tap.loop) return;
    const once = tap.actions.filter((a) => !a.keepGoing);
    if (once.some((a) => a.isRunning())) return;
    if (state.holding)
      once.forEach((a) => {
        a.reset().play();
        a.paused = true;
      });
    else {
      once.forEach((a) => a.fadeOut(FADE_TIME));
      tap.stopNames.forEach((n) => {
        const a = state.idle.get(n);
        if (a) a.reset().fadeIn(FADE_TIME).play();
      });
    }
  });
};

// 45. Play the animation of a tap
const playTap = (state, tap) => {
  tap.stopNames.forEach((n) => {
    const a = state.idle.get(n);
    if (a) a.fadeOut(FADE_TIME);
  });
  tap.actions.forEach((a) => {
    if (state.holding) a.reset().play();
    else a.reset().fadeIn(FADE_TIME).play();
  });
  if (tap.sound && tap.sound.buffer) {
    if (tap.sound.isPlaying) tap.sound.stop();
    tap.sound.play();
  }
  if (tap.sound2 && tap.sound2.buffer) {
    if (tap.sound2.isPlaying) tap.sound2.stop();
    tap.sound2.play();
  }
};

// 46. Page states
const states = new Map();
let currentPage = null;
let lastPage = null;          // last page the camera has seen (kept when the picture is lost)
const KEEP_MODELS = 1;        // only the page being read (saves phone memory)

// Keep only the page being read and the next page(s) in memory; free the rest.
const trimModels = () => {
  const focus = currentPage || lastPage || 1;
  states.forEach((s, p) => {
    if (p < focus || p >= focus + KEEP_MODELS) releaseModel(s);
  });
};

// Is this still the page the reader wants?
const isWanted = (page) => page === (currentPage || lastPage || 1);
let loadQueue = Promise.resolve(); // load only ONE model at a time

// 47. Create the anchor of one page
const createPage = (mindarThree, targetIndex) => {
  const page = targetIndex + 1;
  const config = PAGES[targetIndex];
  const anchor = mindarThree.addAnchor(targetIndex);
  const state = { anchor, status: "new", zoom: 1, audio: null, audioPaused: false };
  states.set(page, state);

  if (config.audio) {
    const audio = new THREE.Audio(listener);
    anchor.group.add(audio);

    new THREE.AudioLoader().load(
      encodeURI(config.audio),
      (buffer) => {
        audio.setBuffer(buffer);
        audio.setLoop(BACKGROUND_LOOP);
        audio.setVolume(BACKGROUND_VOLUME);

        state.audio = audio;

        if (currentPage === page && (state.status === "ready" || state.status === "error")) {
          startOrResumeBackground(state);
        }
      },
      undefined,
      () => {
        console.warn(`Page ${page}: background sound not found: ${config.audio}`);
      },
    );
  }

  anchor.onTargetFound = () => {
    currentPage = page;
    lastPage = page;
    trimModels();

    if (state.status === "ready") {
      showText(pageLabel(page));
      playPageAudio(page);
    } else if (state.status === "error") {
      showText(`${TEXT.page} ${page} ${TEXT.noModel}`);
      playPageAudio(page);
    } else {
      showText(`${TEXT.page} ${page}: ${TEXT.loading}`);
      prepareModel(page);
    }
  };

  anchor.onTargetLost = () => {
    if (currentPage !== page) return;
    currentPage = null;
    pauseNarrator();
    pauseBackground(state);
    (state.taps || []).forEach((t) =>
      [t.sound, t.sound2].forEach((x) => {
        if (x && x.isPlaying) x.stop();
      }),
    );
    showText(TEXT.scan);
  };
};

// 48. Free memory: dispose a scene
const disposeScene = (root) => {
  root.traverse((o) => {
    if (!o.isMesh) return;
    if (o.geometry) o.geometry.dispose();
    if (o.skeleton) o.skeleton.dispose();
    (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => {
      if (!m) return;
      for (const key in m) {
        const v = m[key];
        if (v && v.isTexture) {
          v.dispose();
          if (v.image && typeof v.image.close === "function") v.image.close();
        }
      }
      m.dispose();
    });
  });
};

// 49. Free memory: release a model
const releaseModel = (state) => {
  if (!state || !state.model) return;
  (state.taps || []).forEach((t) =>
    [t.sound, t.sound2].forEach((x) => {
      if (x && x.isPlaying) x.stop();
    }),
  );
  if (state.mixer) {
    state.mixer.stopAllAction();
    state.mixer.uncacheRoot(state.model.scene);
  }
  state.anchor.group.remove(state.model.scene);
  disposeScene(state.model.scene);
  state.model = null;
  state.mixer = null;
  state.idle = null;
  state.taps = [];
  state.holding = false;
  state.status = "new";
};

// 50. Prepare (load) the model of a page
const prepareModel = (page) => {
  const state = states.get(page);
  const config = PAGES[page - 1];
  if (state.status === "loading") return;
  if (state.status === "ready" || state.status === "error") {
    playPageAudio(page);
    return;
  }

  state.status = "loading";
  loadQueue = loadQueue.then(async () => {
  // The reader already flipped away: do not load it.
  if (!isWanted(page)) {
    state.status = "new";
    return;
  }
  try {
    const model = await loadModel(config);
    // Flipped away while loading: free it at once.
    if (!isWanted(page)) {
      disposeScene(model.scene);
      state.status = "new";
      return;
    }
    state.anchor.group.add(model.scene);
    state.model = model;
    setupAnimations(state, config, model);
    state.status = "ready";
    if (currentPage === page) {
      showText(pageLabel(page));
      playPageAudio(page);
    }
  } catch (error) {
    console.warn(`Page ${page}: no model (${config.model})`, error);
    state.status = "error";
    if (currentPage === page) {
      showText(`${TEXT.page} ${page} ${TEXT.noModel}`);
      playPageAudio(page);
    }
  }
  });
  return loadQueue;
};

// 51. Touch and mouse controls (tap, drag, pinch, wheel)
const setupGestures = (renderer, camera) => {
  // 1. Gesture variables
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const box = new T.Box3();
  const point = new THREE.Vector3();
  const pointers = new Map();
  let lastX = 0;
  let lastY = 0;
  let lastDistance = 0;
  let startX = 0,
    startY = 0,
    startTime = 0;
  let wasGesture = false;

  // 2. Get the page that is ready
  const readyState = () => {
    const s = states.get(currentPage);
    return s && s.status === "ready" ? s : null;
  };

  // 3. Set zoom
  const setZoom = (s, value) => {
    s.zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));
    const base = PAGES[currentPage - 1].scale;
    s.model.scene.scale.set(base.x * s.zoom, base.y * s.zoom, base.z * s.zoom);
    s.model.scene.position.z =
      PAGES[currentPage - 1].position.z + s.model.scene.userData.half * base.y * s.zoom;
  };

  // 4. Distance between two fingers
  const distance = () => {
    const [a, b] = [...pointers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };

  // 5. Tap on the model
  const tapOnModel = (event, s) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    s.model.scene.updateWorldMatrix(true, false);

    const hits = [];
    s.model.parts.forEach((p) => {
      box.copy(p.box).applyMatrix4(s.model.scene.matrixWorld);
      if (raycaster.ray.intersectBox(box, point))
        hits.push({ part: p, distance: point.distanceTo(raycaster.ray.origin) });
    });
    hits.sort((a, b) => a.distance - b.distance);

    if (DEBUG_TAP) {
      console.log(
        "Tapped parts (nearest first):",
        hits.map((h) => h.part.names[0]),
      );
      showText(`${TEXT.page} ${currentPage} - tap: ${hits.length ? hits[0].part.names[0] : "-"}`);
      setTimeout(applyLanguageText, 1800);
    }

    for (const tap of s.taps) {
      const wanted =
        tap.hit == null ? null : [].concat(tap.hit).map((w) => String(w).toLowerCase());
      let found;
      if (tap.body) {
        found = s.model.bodies.some(
          (b) =>
            (wanted
              ? b.names.some((n) => wanted.some((w) => n.includes(w)))
              : !tap.clipNodes.size || b.bones.some((x) => tap.clipNodes.has(x.name))) &&
            rayHitsBody(raycaster.ray, b, T),
        );
      } else if (tap.head && s.model.heads.length) {
        found = s.model.heads.some((h) => {
          const center = h.center.clone().applyMatrix4(h.bone.matrixWorld);
          const radius = h.radius * h.bone.getWorldScale(new T.Vector3()).x * HEAD_TAP_SIZE;
          return raycaster.ray.intersectsSphere(new T.Sphere(center, radius));
        });
      } else
        found = hits.some(
          (h) => !wanted || h.part.names.some((n) => wanted.some((w) => n.includes(w))),
        );
      if (found) {
        playTap(s, tap);
        return;
      }
    }
  };

  // 6. Pointer down (finger or mouse starts)
  window.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".ui")) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      startX = e.clientX;
      startY = e.clientY;
      startTime = Date.now();
      wasGesture = false;
    }
    lastX = e.clientX;
    lastY = e.clientY;
    if (pointers.size === 2) {
      lastDistance = distance();
      wasGesture = true;
    }
  });

  // 7. Pointer move (drag to turn, pinch to zoom)
  window.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const s = readyState();
    if (!s) return;

    if (pointers.size === 1) {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 10) wasGesture = true;
      s.model.scene.rotation.y += (e.clientX - lastX) * TURN_SPEED;
      // Up/down drag: tilt only, the position does not change.
      // Math.PI / 2 is the normal pose; allow half a turn each way.
      const tilt = s.model.scene.rotation.x + (e.clientY - lastY) * TURN_SPEED;
      s.model.scene.rotation.x = Math.min(Math.PI * 1.5, Math.max(-Math.PI / 2, tilt));
      lastX = e.clientX;
      lastY = e.clientY;
    } else if (pointers.size === 2) {
      const d = distance();
      setZoom(s, s.zoom * (d / lastDistance));
      lastDistance = d;
    }
  });

  // 8. Pointer up or cancel (finish gesture, detect tap)
  const release = (e) => {
    const s = readyState();

    if (
      e.type === "pointerup" &&
      s &&
      pointers.size === 1 &&
      !wasGesture &&
      !window.controlsAutoHide?.isWakeTap() &&
      Date.now() - startTime < 400
    )
      tapOnModel(e, s);
    pointers.delete(e.pointerId);
    if (pointers.size === 1) {
      const [rest] = [...pointers.values()];
      lastX = rest.x;
      lastY = rest.y;
    }
  };
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);

  // 9. Mouse wheel zoom
  window.addEventListener("wheel", (e) => {
    const s = readyState();
    if (s) setZoom(s, s.zoom * (e.deltaY < 0 ? 1.1 : 0.9));
  });
};

// 52. Render loop
const startRenderingLoop = (renderer, scene, camera) => {
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    const delta = clock.getDelta();
    states.forEach((s) => s.mixer && s.anchor.group.visible && s.mixer.update(delta));
    renderer.render(scene, camera);
  });
};

// 52b. Recover when the phone takes away the camera or graphics memory
const recoverFromWhiteScreen = (renderer) => {
  const reload = () => location.reload();
  renderer.domElement.addEventListener("webglcontextlost", reload);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    const video = document.querySelector("#ar-container video");
    const track = video && video.srcObject && video.srcObject.getVideoTracks()[0];
    if (!track || track.readyState === "ended") reload();
    else video.play().catch(reload);
  });
};

// Coming back with the Back button can restore a dead page: load it fresh.
window.addEventListener("pageshow", (e) => {
  if (e.persisted) location.reload();
});

// 53. Start AR
const start = async () => {
  const mindarThree = initializeMindAR();
  const { renderer, scene, camera } = mindarThree;

  addLighting(scene);

  listener = new THREE.AudioListener();
  camera.add(listener);
  listener.context.resume();

  try {
    narratorGain = listener.context.createGain();
    narratorGain.gain.value = NARRATOR_VOLUME;
    listener.context.createMediaElementSource(narrator).connect(narratorGain);
    narratorGain.connect(listener.context.destination);
  } catch (error) {
    narratorGain = null;
    narrator.volume = NARRATOR_VOLUME;
  }

  for (let targetIndex = 0; targetIndex < PAGE_COUNT; targetIndex++)
    createPage(mindarThree, targetIndex);
  setupGestures(renderer, camera);
  applyMute();

  await mindarThree.start();

  // Draw fewer pixels on high-density screens (less GPU memory and heat).
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  window.dispatchEvent(new Event("resize"));
  recoverFromWhiteScreen(renderer);
  startRenderingLoop(renderer, scene, camera);

  // Warm up while the reader is still looking for the first picture:
  // build page 1 now, then download the other pages' files one by one.
  prepareModel(1).then(() => fetchBytesInOrder(PAGES));
};

// 54. Start when the page is loaded (Start button)
document.addEventListener("DOMContentLoaded", () => {
  // The Start screen is waiting for a tap: use this time to get ready.
  gltfLoader.dracoLoader.preload();
  fetchBytes(PAGES[0].model);
  setupButtons();
  applyLanguageText();
  $("#go").onclick = () => {
    unlockAudio();
    $("#start").hidden = true;
    start().catch((error) => {
      console.error("AR failed to start:", error);
      alert("AR could not start. Ensure HTTPS/localhost and camera permissions are active.");
    });
  };
});
