// =============================================================
// Group 6 - AR Storybook (English is the language this page OPENS in)
// Tutorial 4 (background sound of each page) + Tutorial 8 (drag to turn, pinch to zoom)
// + narrator voice + Draco-compressed models.
// All 12 pages are inside ONE .mind file. Scan a page and:
//   - once the 3D character appears, the narrator reads and the page's background sound plays
//   - if the page/model is lost, the sound PAUSES; when found again, the sound RESUMES
//   - TAP a character to start its animation (every page has its own tap)   (Tutorial 9)
//   - DRAG turns the character, PINCH / mouse wheel zooms           (Tutorial 8)
//   - top-right buttons: LANGUAGE (screen text + narrator voice), REPLAY (narrator + background
//     sound from the start) and MUTE (all sound)
// Everything for this page is in this one file.
// =============================================================

// 1. IMPORTS ---------------------------------------------------
// loader.js (loadGLTF / loadAudio) is NOT used: loadGLTF cannot read Draco files, and loadAudio
// never reports a missing file. We use GLTFLoader + DRACOLoader and THREE.AudioLoader instead.
import * as T from "/group-6/libs/three.js-r132/build/three.module.js";
import { GLTFLoader } from "/group-6/libs/three.js-r132/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "/group-6/libs/three.js-r132/examples/jsm/loaders/DRACOLoader.js";
const THREE = window.MINDAR.IMAGE.THREE; // use MindAR's own copy of three.js
const $ = (sel) => document.querySelector(sel);

// 2. CONFIGURATION & FILE PATHS --------------------------------
const TARGET_FILE = "/group-6/assets/targets/jambatanTamparuli.mind";
const DRACO_PATH = "/group-6/libs/three.js-r132/examples/js/libs/draco/gltf/";
const DEFAULT_LANG = "en";   // "ms" = Bahasa Melayu, "en" = English, "kdz" = Kadazandusun

const PAGE_COUNT = 12;   // pictures inside the .mind file -> target index 0 to 11
// MAX_TRACK = how many pictures are tracked AT THE SAME TIME (not how many exist). 1 = fastest.
const MAX_TRACK = 1;
const MIN_ZOOM = 0.5;    // smallest: half the starting size
const MAX_ZOOM = 3;      // biggest: three times the starting size
const TURN_SPEED = 0.01; // radians turned per pixel dragged
const HEAD_TAP_SIZE = 1.0;   // size of the tappable area around the head (bigger = easier to hit)
const FADE_TIME = 0.3;   // seconds to blend from one animation to the next (Tutorial 9)
// DEBUG_TAP = true: the screen shows the name of the part you tapped, and the browser console (F12)
// lists the character names and animation names of every model. Use it to fill in PAGEn_TAPS below,
// then set it to false.
const DEBUG_TAP = false;

// VOLUME: 0 = silent, 1 = full volume. Make the narrator smaller or the background bigger
// if the voice is too loud compared with the background sound.
const NARRATOR_VOLUME = 1.0;    // narrator voice
const BACKGROUND_VOLUME = 0.3;    // background sounds of the pages (PAGEn_AUDIO)
const BACKGROUND_LOOP = false;  // false = play once each time the page is found, true = repeat while it is scanned

// Words shown on screen, in the 3 languages (the LANGUAGE button switches between them)
const LANG_TEXT = {
  ms: {
    name: "BM", page: "Halaman", scan: "Halakan kamera ke gambar buku", hint: "Ketik watak · seret untuk putar · cubit untuk zum",
    loading: "memuatkan model...", noModel: "(belum ada model 3D)", noAudio: "audio tidak dijumpai", start: "Mula AR ▶",
    mute: "Senyapkan bunyi", unmute: "Buka bunyi", language: "Tukar bahasa", home: "Laman utama", replay: "Ulang bunyi",
  },
  en: {
    name: "EN", page: "Page", scan: "Point the camera at a book picture", hint: "Tap the character · drag to turn · pinch to zoom",
    loading: "loading model...", noModel: "(no 3D model yet)", noAudio: "audio not found", start: "Start AR ▶",
    mute: "Mute sound", unmute: "Unmute sound", language: "Change language", home: "Home", replay: "Replay sound",
  },
  kdz: {   // TODO: replace these English texts with Kadazandusun
    name: "KDZ", page: "Page", scan: "Point the camera at a book picture", hint: "Tap the character · drag to turn · pinch to zoom",
    loading: "loading model...", noModel: "(no 3D model yet)", noAudio: "audio not found", start: "Start AR ▶",
    mute: "Mute sound", unmute: "Unmute sound", language: "Change language", home: "Home", replay: "Replay sound",
  },
};

// Each page has lines below (Tutorial 4 style):
//   PAGEn_MODEL     the 3D character (.glb). A page without a .glb yet just says "no 3D model yet"
//   PAGEn_AUDIO     BACKGROUND SOUND: plays by itself when this page is scanned. null = no sound
//   PAGEn_NARRATOR  NARRATOR VOICE of this page in each language (plays once). null = no voice
//   PAGEn_SCALE     size of the model. Bigger number = bigger. (x, y, z are usually the same number)
//   PAGEn_POSITION  where the MIDDLE of the model sits on the picture
//                   x: left (-) / right (+)   y: down (-) / up (+), 0 = middle of the picture
//                   z: behind (-) / in front of (+) the picture (raise it to pop out of the page)
//   PAGEn_IDLE      animation clips that play from the start, BEFORE any tap, e.g. ["idle", "rWalking"].
//                   null = play ALL clips of the .glb (use this while the page has no taps)
//   PAGEn_TAPS      what happens when the reader TAPS a character (a list, [] = no tap on this page):
//                     { hit: "name", play: ["clip"], stop: ["idle"], loop: false }
//                     hit  = name of the character to tap (a mesh / object name inside the .glb, not
//                            case-sensitive, part of the name is enough). null = any part of the model
//                     play = the clip(s) that start when it is tapped (e.g. ["peek out"])
//                     stop = the idle clip(s) that switch off. Leave it out to switch off ALL idle clips
//                     loop = false: plays once, then goes back to idle (tap again to repeat)
//                            true: keeps repeating
//                     body: true  = tap ANY part of the character that the "play" clip(s) move (no "hit" needed)
//                     head: true  = only the HEAD can be tapped (needs a bone named "...Head")
//                     sfx   = a sound that plays when this tap happens
//                   If the idle clip does not exist (yet), the character waits in the FIRST FRAME of
//                   its tap clip until it is tapped.
// (These lines are the same in the 3 language pages: if you change a page, copy it to the other two.)
// Page 1 (Target Index 0)
const PAGE1_MODEL = "/group-6/assets/models/page1/page1.glb";
const PAGE1_AUDIO = "/group-6/assets/sounds/sfx/village-sound.mp3";
const PAGE1_NARRATOR = { ms: "/group-6/assets/sounds/malay/page 1.mp3", en: "/group-6/assets/sounds/english/page 1.mp3", kdz: "/group-6/assets/sounds/kadazandusun/Page-1.mp3" };
const PAGE1_SCALE = { x: 0.045, y: 0.045, z: 0.045 };
const PAGE1_POSITION = { x: 0, y: -0.4, z: 0.1 };
const PAGE1_IDLE = ["rIdle1", "1Idle", "2Idle", "3Idle"];   // the idle clips that play from the start (one per character)
const PAGE1_TAP_HINT = { ms: "Ketik Robinson untuk lihat animasi", en: "Tap Robinson to see the animation", kdz: "Tap Robinson to see the animation" };   // text at the top once the model is shown
const PAGE1_TAPS = [{ body: true, play: ["rTalking"], stop: ["rIdle1"], loop: false }];   // tap Robinson (the character rTalking moves): only his idle switches off

// Page 2 (Target Index 1)
const PAGE2_MODEL = "/group-6/assets/models/page2/page2.glb";
const PAGE2_AUDIO = "/group-6/assets/sounds/sfx/village-sound.mp3";
const PAGE2_NARRATOR = { ms: "/group-6/assets/sounds/malay/page 2.mp3", en: "/group-6/assets/sounds/english/page 2.mp3", kdz: "/group-6/assets/sounds/kadazandusun/Page-2.mp3" };
const PAGE2_SCALE = { x: 0.045, y: 0.045, z: 0.045 };
const PAGE2_POSITION = { x: 0, y: 0, z: 0 };
const PAGE2_IDLE = ["rIdle2", "sIdle"];
const PAGE2_TAP_HINT = { ms: "Ketik mana-mana watak untuk lihat animasi", en: "Tap any character to see the animation", kdz: "Tap any character to see the animation" };   // text at the top once the model is shown
const PAGE2_TAPS = [{ body: true, play: ["rHappyWalk", "sWalk"], stop: ["rIdle2", "sIdle"], loop: false }];   // body: true = tap ANY part of EITHER character (no hit = any character): both leave idle

// Page 3 (Target Index 2)
const PAGE3_MODEL = "/group-6/assets/models/page3/page3.glb";
const PAGE3_AUDIO = "/group-6/assets/sounds/sfx/relaxing_river.mp3";   // no background sound: the rustling bushes now play when Intang is TAPPED (see sfx below)
const PAGE3_NARRATOR = { ms: "/group-6/assets/sounds/malay/page 3.mp3", en: "/group-6/assets/sounds/english/page 3.mp3", kdz: "/group-6/assets/sounds/kadazandusun/Page-3.mp3" };
const PAGE3_SCALE = { x: 0.045, y: 0.045, z: 0.045 };
const PAGE3_POSITION = { x: 0, y: 0, z: 0 };
const PAGE3_IDLE = ["iIdle", "rWalking", "sWalk3"];   // the idle clips that play from the start (one per character)
const PAGE3_TAP_HINT = { ms: "Ketik Intang untuk lihat animasi", en: "Tap Intang to see the animation", kdz: "Tap Intang to see the animation" };   // text at the top once the model is shown
const PAGE3_TAPS = [
  { body: true, play: ["iLooking"], stop: ["iIdle"], loop: false,   // tap Intang (the character iLooking moves)
    sfx: "/group-6/assets/sounds/sfx/rustling_bushes.mp3" },   // sfx = sound that plays when this tap happens
];

// Page 4 (Target Index 3)
const PAGE4_MODEL = "/group-6/assets/models/page4/page4.glb";
const PAGE4_AUDIO = null;
const PAGE4_NARRATOR = { ms: "/group-6/assets/sounds/malay/page 4.mp3", en: "/group-6/assets/sounds/english/page 4.mp3", kdz: "/group-6/assets/sounds/kadazandusun/Page-4.mp3" };
const PAGE4_SCALE = { x: 0.045, y: 0.045, z: 0.045 };
const PAGE4_POSITION = { x: 0, y: 0, z: 0 };
const PAGE4_IDLE = null;
const PAGE4_TAPS = [];

// Page 5 (Target Index 4)
const PAGE5_MODEL = "/group-6/assets/models/page5/page5.glb";
const PAGE5_AUDIO = null;
const PAGE5_NARRATOR = { ms: "/group-6/assets/sounds/malay/page 5.mp3", en: "/group-6/assets/sounds/english/page 5.mp3", kdz: "/group-6/assets/sounds/kadazandusun/Page-5.mp3" };
const PAGE5_SCALE = { x: 0.045, y: 0.045, z: 0.045 };
const PAGE5_POSITION = { x: 0, y: 0, z: 0 };
const PAGE5_IDLE = null;
const PAGE5_TAPS = [];

// Page 6 (Target Index 5)
const PAGE6_MODEL = "/group-6/assets/models/page6/page6.glb";
const PAGE6_AUDIO = null;
const PAGE6_NARRATOR = { ms: "/group-6/assets/sounds/malay/page 6.mp3", en: "/group-6/assets/sounds/english/page 6.mp3", kdz: "/group-6/assets/sounds/kadazandusun/Page-6.mp3" };
const PAGE6_SCALE = { x: 0.045, y: 0.045, z: 0.045 };
const PAGE6_POSITION = { x: 0, y: 0, z: 0 };
const PAGE6_IDLE = null;
const PAGE6_TAPS = [];

// Page 7 (Target Index 6)
const PAGE7_MODEL = "/group-6/assets/models/page7/page7.glb";
const PAGE7_AUDIO = null;
const PAGE7_NARRATOR = { ms: "/group-6/assets/sounds/malay/page 7.mp3", en: "/group-6/assets/sounds/english/page 7.mp3", kdz: "/group-6/assets/sounds/kadazandusun/Page-7.mp3" };
const PAGE7_SCALE = { x: 0.045, y: 0.045, z: 0.045 };
const PAGE7_POSITION = { x: 0, y: 0, z: 0 };
const PAGE7_IDLE = null;
const PAGE7_TAPS = [];

// Page 8 (Target Index 7)
const PAGE8_MODEL = "/group-6/assets/models/page8/page8.glb";
const PAGE8_AUDIO = null;
const PAGE8_NARRATOR = { ms: "/group-6/assets/sounds/malay/page 8.mp3", en: "/group-6/assets/sounds/english/page 8.mp3", kdz: "/group-6/assets/sounds/kadazandusun/Page-8.mp3" };
const PAGE8_SCALE = { x: 0.045, y: 0.045, z: 0.045 };
const PAGE8_POSITION = { x: 0, y: 0, z: 0 };
const PAGE8_IDLE = null;
const PAGE8_TAPS = [];

// Page 9 (Target Index 8)
const PAGE9_MODEL = "/group-6/assets/models/page9/page9.glb";
const PAGE9_AUDIO = null;
const PAGE9_NARRATOR = { ms: "/group-6/assets/sounds/malay/page 9.mp3", en: "/group-6/assets/sounds/english/page 9.mp3", kdz: "/group-6/assets/sounds/kadazandusun/Page-9.mp3" };
const PAGE9_SCALE = { x: 0.045, y: 0.045, z: 0.045 };
const PAGE9_POSITION = { x: 0, y: 0, z: 0 };
const PAGE9_IDLE = null;
const PAGE9_TAPS = [];

// Page 10 (Target Index 9)
const PAGE10_MODEL = "/group-6/assets/models/page10/page10.glb";
const PAGE10_AUDIO = null;
const PAGE10_NARRATOR = { ms: "/group-6/assets/sounds/malay/page 10.mp3", en: "/group-6/assets/sounds/english/page 10.mp3", kdz: "/group-6/assets/sounds/kadazandusun/Page-10.mp3" };
const PAGE10_SCALE = { x: 0.045, y: 0.045, z: 0.045 };
const PAGE10_POSITION = { x: 0, y: 0, z: 0 };
const PAGE10_IDLE = null;
const PAGE10_TAPS = [];

// Page 11 (Target Index 10)
const PAGE11_MODEL = "/group-6/assets/models/page11/page11.glb";
const PAGE11_AUDIO = null;
const PAGE11_NARRATOR = { ms: "/group-6/assets/sounds/malay/page 11.mp3", en: "/group-6/assets/sounds/english/page 11.mp3", kdz: "/group-6/assets/sounds/kadazandusun/Page-11.mp3" };
const PAGE11_SCALE = { x: 0.045, y: 0.045, z: 0.045 };
const PAGE11_POSITION = { x: 0, y: 0, z: 0 };
const PAGE11_IDLE = null;
const PAGE11_TAPS = [];

// Page 12 (Target Index 11)
const PAGE12_MODEL = "/group-6/assets/models/page12/page12.glb";
const PAGE12_AUDIO = null;
const PAGE12_NARRATOR = { ms: "/group-6/assets/sounds/malay/page 12.mp3", en: "/group-6/assets/sounds/english/page 12.mp3", kdz: "/group-6/assets/sounds/kadazandusun/Page-12.mp3" };
const PAGE12_SCALE = { x: 0.045, y: 0.045, z: 0.045 };
const PAGE12_POSITION = { x: 0, y: 0, z: 0 };
const PAGE12_IDLE = null;
const PAGE12_TAPS = [];

// All pages in order: PAGES[0] = page 1 = target index 0 ... PAGES[11] = page 12 = target index 11
const PAGES = [
  { model: PAGE1_MODEL, audio: PAGE1_AUDIO, narrator: PAGE1_NARRATOR, scale: PAGE1_SCALE, position: PAGE1_POSITION, idle: PAGE1_IDLE, taps: PAGE1_TAPS, tapHint: PAGE1_TAP_HINT },
  { model: PAGE2_MODEL, audio: PAGE2_AUDIO, narrator: PAGE2_NARRATOR, scale: PAGE2_SCALE, position: PAGE2_POSITION, idle: PAGE2_IDLE, taps: PAGE2_TAPS, tapHint: PAGE2_TAP_HINT },
  { model: PAGE3_MODEL, audio: PAGE3_AUDIO, narrator: PAGE3_NARRATOR, scale: PAGE3_SCALE, position: PAGE3_POSITION, idle: PAGE3_IDLE, taps: PAGE3_TAPS, tapHint: PAGE3_TAP_HINT },
  { model: PAGE4_MODEL, audio: PAGE4_AUDIO, narrator: PAGE4_NARRATOR, scale: PAGE4_SCALE, position: PAGE4_POSITION, idle: PAGE4_IDLE, taps: PAGE4_TAPS },
  { model: PAGE5_MODEL, audio: PAGE5_AUDIO, narrator: PAGE5_NARRATOR, scale: PAGE5_SCALE, position: PAGE5_POSITION, idle: PAGE5_IDLE, taps: PAGE5_TAPS },
  { model: PAGE6_MODEL, audio: PAGE6_AUDIO, narrator: PAGE6_NARRATOR, scale: PAGE6_SCALE, position: PAGE6_POSITION, idle: PAGE6_IDLE, taps: PAGE6_TAPS },
  { model: PAGE7_MODEL, audio: PAGE7_AUDIO, narrator: PAGE7_NARRATOR, scale: PAGE7_SCALE, position: PAGE7_POSITION, idle: PAGE7_IDLE, taps: PAGE7_TAPS },
  { model: PAGE8_MODEL, audio: PAGE8_AUDIO, narrator: PAGE8_NARRATOR, scale: PAGE8_SCALE, position: PAGE8_POSITION, idle: PAGE8_IDLE, taps: PAGE8_TAPS },
  { model: PAGE9_MODEL, audio: PAGE9_AUDIO, narrator: PAGE9_NARRATOR, scale: PAGE9_SCALE, position: PAGE9_POSITION, idle: PAGE9_IDLE, taps: PAGE9_TAPS },
  { model: PAGE10_MODEL, audio: PAGE10_AUDIO, narrator: PAGE10_NARRATOR, scale: PAGE10_SCALE, position: PAGE10_POSITION, idle: PAGE10_IDLE, taps: PAGE10_TAPS },
  { model: PAGE11_MODEL, audio: PAGE11_AUDIO, narrator: PAGE11_NARRATOR, scale: PAGE11_SCALE, position: PAGE11_POSITION, idle: PAGE11_IDLE, taps: PAGE11_TAPS },
  { model: PAGE12_MODEL, audio: PAGE12_AUDIO, narrator: PAGE12_NARRATOR, scale: PAGE12_SCALE, position: PAGE12_POSITION, idle: PAGE12_IDLE, taps: PAGE12_TAPS },
];

// 3. INITIALIZE MINDAR -----------------------------------------
const initializeMindAR = () => {
  return new window.MINDAR.IMAGE.MindARThree({
    container: $("#ar-container"),
    imageTargetSrc: TARGET_FILE,
    maxTrack: MAX_TRACK,
  });
};

// 4. LIGHTING --------------------------------------------------
const addLighting = (scene) => {
  const light = new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1);
  scene.add(light);
};

// 5. LANGUAGE, MUTE, NARRATOR & BACKGROUND AUDIO ---------------
// ONE audio element is reused for every page, because phones only allow sound from an
// element that was started by a tap (the Start button).
const SILENT = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAA=";
const narrator = new Audio();
let listener = null;      // Tutorial 4: the "ears" on the camera, used by the page background sounds
let narratorGain = null;  // volume control of the narrator voice
let narratorPage = null;  // which page currently owns the narrator element
let soundOn = true;       // false = muted (MUTE button)

// Language: the page opens in DEFAULT_LANG; "?lang=ms|en|kdz" in the address overrides it
const urlLang = new URLSearchParams(location.search).get("lang");
let lang = LANG_TEXT[urlLang] ? urlLang : DEFAULT_LANG;
let TEXT = LANG_TEXT[lang];

const showText = (text) => { $("#clip-name").textContent = text; };
// text at the top when a page is shown: the page's tapHint (if it has one) or "Page N"
const pageLabel = (page) => (PAGES[page - 1].tapHint && PAGES[page - 1].tapHint[lang]) || `${TEXT.page} ${page}`;

const unlockAudio = () => {                       // called from the Start tap
  narrator.src = SILENT;
  narrator.play().catch(() => {});
  if (listener) listener.context.resume();        // lets the background sounds start
};

const startOrResumeNarrator = (page) => {
  const file = PAGES[page - 1].narrator[lang];
  if (!file) { narrator.pause(); return; }
  const encodedSrc = encodeURI(file);

  // Same page, same language, paused: continue where it stopped
  if (narratorPage === page && narrator.src.endsWith(encodedSrc) && narrator.paused && narrator.currentTime > 0 && !narrator.ended) {
    narrator.play().catch(() => {});
    return;
  }
  narratorPage = page;
  narrator.onerror = () => showText(`${TEXT.page} ${page}: ${TEXT.noAudio}`);
  narrator.src = encodedSrc;                      // encodeURI: file names with spaces work
  narrator.currentTime = 0;
  narrator.play().catch(() => {});
};

const pauseNarrator = () => {
  if (!narrator.paused) narrator.pause();
};

const startOrResumeBackground = (state) => {
  const audio = state.audio;
  if (!audio || !audio.buffer || audio.isPlaying) return;
  // If it finished earlier, start again from the beginning (paused sounds just continue)
  if (!state.audioPaused && audio.source) audio.stop();
  state.audioPaused = false;
  audio.play();
};

const pauseBackground = (state) => {
  const audio = state.audio;
  if (audio && audio.isPlaying) {
    audio.pause();
    state.audioPaused = true;
  }
};

// Starts/resumes narrator and background sound of a page (called after the model is ready or failed)
const playPageAudio = (page) => {
  const state = states.get(page);
  if (!state || currentPage !== page) return;
  startOrResumeNarrator(page);
  startOrResumeBackground(state);
};

// MUTE button: silences the narrator AND the background sounds (they keep their place)
const applyMute = () => {
  if (listener) listener.setMasterVolume(soundOn ? 1 : 0);
  if (narratorGain) narratorGain.gain.value = soundOn ? NARRATOR_VOLUME : 0;
  else narrator.volume = soundOn ? NARRATOR_VOLUME : 0;
  narrator.muted = !soundOn;
  $("#mute-btn").classList.toggle("muted", !soundOn);
  $("#mute-btn").setAttribute("aria-label", soundOn ? TEXT.mute : TEXT.unmute);
};

// REPLAY button: the narrator voice AND the page's background sound start again from the beginning
const replaySounds = () => {
  if (!currentPage) return;
  const state = states.get(currentPage);
  if (state.status !== "ready" && state.status !== "error") return;   // sounds wait for the model
  if (!soundOn) { soundOn = true; applyMute(); }                      // replaying also un-mutes
  narratorPage = null;                                                // forget the old position
  narrator.pause();
  startOrResumeNarrator(currentPage);
  if (state.audio && state.audio.buffer) {
    if (state.audio.isPlaying || state.audio.source) state.audio.stop();
    state.audioPaused = false;
    state.audio.play();
  }
};

// LANGUAGE button: changes the screen text and the narrator voice, without reloading the camera
const applyLanguageText = () => {
  document.documentElement.lang = lang === "ms" ? "ms" : "en";
  $("#lang-label").textContent = TEXT.name;
  $("#hint").textContent = TEXT.hint;
  $("#go").textContent = TEXT.start;
  $("#lang-btn").setAttribute("aria-label", TEXT.language);
  $("#home-btn").setAttribute("aria-label", TEXT.home);
  $("#replay-btn").setAttribute("aria-label", TEXT.replay);
  $("#mute-btn").setAttribute("aria-label", soundOn ? TEXT.mute : TEXT.unmute);
  document.querySelectorAll("#lang-menu button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  const state = states.get(currentPage);
  if (!currentPage) showText(TEXT.scan);
  else if (state.status === "loading" || state.status === "new") showText(`${TEXT.page} ${currentPage}: ${TEXT.loading}`);
  else if (state.status === "error") showText(`${TEXT.page} ${currentPage} ${TEXT.noModel}`);
  else showText(pageLabel(currentPage));
};

const setLanguage = (code) => {
  if (!LANG_TEXT[code] || code === lang) return;
  lang = code;
  TEXT = LANG_TEXT[lang];
  applyLanguageText();
  pauseNarrator();                                // the voice of the new language starts from the beginning
  if (currentPage) {
    const state = states.get(currentPage);
    if (state.status === "ready" || state.status === "error") startOrResumeNarrator(currentPage);
  }
};

const setupButtons = () => {
  const menu = $("#lang-menu");
  const langBtn = $("#lang-btn");
  const closeMenu = () => { menu.hidden = true; langBtn.setAttribute("aria-expanded", "false"); };
  langBtn.onclick = () => {
    menu.hidden = !menu.hidden;
    langBtn.setAttribute("aria-expanded", String(!menu.hidden));
  };
  menu.querySelectorAll("button").forEach((b) => {
    b.onclick = () => { setLanguage(b.dataset.lang); closeMenu(); };
  });
  document.addEventListener("pointerdown", (e) => { if (!e.target.closest(".langwrap")) closeMenu(); });
  $("#replay-btn").onclick = replaySounds;
  $("#mute-btn").onclick = () => { soundOn = !soundOn; applyMute(); };
  applyMute();
};

// 6. LOAD A DRACO MODEL ----------------------------------------
const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(new DRACOLoader().setDecoderPath(DRACO_PATH));

// The real size of the model in its starting pose, plus a box around EACH part (character, ground,
// ...) so we know which character was tapped. (three.js's normal Box3.setFromObject ignores the
// skeleton, so for a rigged character it gives a wrong size and middle.)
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
    const step = Math.max(1, Math.floor(pos.count / 20000));   // ~20000 points: fast and accurate enough
    if (mesh.isSkinnedMesh) mesh.skeleton.update();
    const partBox = new T.Box3();
    for (let i = 0; i < pos.count; i += step) {
      if (mesh.isSkinnedMesh) mesh.boneTransform(i, v); else v.fromBufferAttribute(pos, i);
      v.applyMatrix4(mesh.matrixWorld);
      partBox.expandByPoint(v);
    }
    box.union(partBox);
    const names = [];                                           // the mesh name and the names of its parents
    for (let o = mesh; o; o = o.parent) if (o.name) names.push(o.name.toLowerCase());
    parts.push({ names, box: partBox });
  });
  mixer.stopAllAction();
  mixer.uncacheRoot(root);
  return { box, parts };
};

// HEADS: for each character, a sphere around the vertices that belong to its head bone. The sphere moves with the
// bone, so it follows the animation, and it does not need a "HeadTop" bone.
// one {bone, center, radius} per character: a sphere around the vertices that belong to the head bone
const findHeads = (root) => {
  const heads = [];
  root.traverse((o) => {
    if (!o.isSkinnedMesh || !o.geometry.attributes.skinIndex) return;
    const bones = o.skeleton.bones;
    const idx = bones.findIndex((b) => /head\d*$/i.test(b.name));          // "Head", "mixamorigHead", "mixamorigHead001"
    if (idx < 0) return;
    const pos = o.geometry.attributes.position, si = o.geometry.attributes.skinIndex, sw = o.geometry.attributes.skinWeight;
    const step = Math.max(1, Math.floor(pos.count / 40000));
    const box = new T.Box3(), v = new T.Vector3();
    for (let i = 0; i < pos.count; i += step) {
      const ji = [si.getX(i), si.getY(i), si.getZ(i), si.getW(i)], jw = [sw.getX(i), sw.getY(i), sw.getZ(i), sw.getW(i)];
      for (let k = 0; k < 4; k++) {
        if (ji[k] === idx && jw[k] >= 0.5) {   // vertex belongs mostly to the head bone
          v.fromBufferAttribute(pos, i).applyMatrix4(o.bindMatrix).applyMatrix4(o.skeleton.boneInverses[idx]);   // into the bone's own space
          box.expandByPoint(v);
        }
      }
    }
    if (box.isEmpty()) return;
    const size = box.getSize(new T.Vector3());
    heads.push({ bone: bones[idx], center: box.getCenter(new T.Vector3()), radius: Math.max(size.x, size.y, size.z) / 2 });
  });
  return heads;
};

// BODIES: one entry per character (skinned mesh): the bones that move it. A box around the bones is tested at tap time,
// so it follows the animation (walking, turning). "head" (if found) gives a margin that covers the head and the body width.
const findBodies = (root, heads) => {
  const bodies = [];
  root.traverse((o) => {
    if (!o.isSkinnedMesh) return;
    const names = [];                                           // mesh name + names of its parents, lower case
    for (let p = o; p; p = p.parent) if (p.name) names.push(p.name.toLowerCase());
    bodies.push({ names, bones: o.skeleton.bones, head: heads.find((h) => o.skeleton.bones.includes(h.bone)) });
  });
  return bodies;
};
// does the ray hit this character's body? (box around its bones, a little bigger than the bones)
const rayHitsBody = (ray, body, THREE) => {
  const box = new THREE.Box3().setFromPoints(body.bones.map((b) => b.getWorldPosition(new THREE.Vector3())));
  const size = box.getSize(new THREE.Vector3());
  let margin = 0.12 * Math.max(size.x, size.y, size.z);
  if (body.head) margin = Math.max(margin, body.head.radius * body.head.bone.getWorldScale(new THREE.Vector3()).x);
  return ray.intersectsBox(box.expandByScalar(margin));
};


const loadModel = (page) => {
  return new Promise((resolve, reject) => {

    gltfLoader.load(
      encodeURI(page.model),

      // MODEL DOWNLOADED SUCCESSFULLY
      (gltf) => {
        try {
          console.log("Downloaded model:", page.model);

          const { box, parts } = measureModel(
            gltf.scene,
            gltf.animations
          );

          const center = box.getCenter(new T.Vector3());

          gltf.scene.traverse((o) => {
            o.frustumCulled = false;
          });

          gltf.scene.position.sub(center);

          parts.forEach((p) => {
            const size = p.box.getSize(new T.Vector3());

            p.box
              .translate(center.clone().negate())
              .expandByVector(size.multiplyScalar(0.12));
          });

          const holder = new T.Group();

          holder.add(gltf.scene);

          holder.scale.set(
            page.scale.x,
            page.scale.y,
            page.scale.z
          );

          holder.rotation.x = Math.PI / 2;

          const halfHeight = (box.max.y - box.min.y) / 2;

          holder.userData.half = halfHeight;

          holder.position.set(
            page.position.x,
            page.position.y,
            page.position.z + halfHeight * page.scale.y
          );

          const heads = findHeads(gltf.scene);
          const bodies = findBodies(gltf.scene, heads);

          console.log("Model processed successfully:", page.model);
          console.log("Meshes:", parts.length);
          console.log("Heads:", heads.length);
          console.log("Bodies:", bodies.length);

          resolve({
            scene: holder,
            animations: gltf.animations,
            parts,
            heads,
            bodies
          });

        } catch (error) {
          console.error(
            "MODEL PROCESSING FAILED:",
            page.model,
            error
          );

          reject(error);
        }
      },

      // DOWNLOAD PROGRESS
      (xhr) => {
        if (xhr.total) {
          console.log(
            "Model download:",
            Math.round((xhr.loaded / xhr.total) * 100) + "%"
          );
        }
      },

      // DOWNLOAD ERROR
      (error) => {
        console.error(
          "MODEL DOWNLOAD FAILED:",
          page.model,
          error
        );

        reject(error);
      }
    );
  });
};


// ANIMATIONS OF ONE PAGE (Tutorial 9: idle clip, tap -> another clip, blended with fadeOut / fadeIn)
const setupAnimations = (state, config, model) => {
  const mixer = new THREE.AnimationMixer(model.scene);
  const clips = model.animations;
  const clipOf = (name) => {
    const clip = THREE.AnimationClip.findByName(clips, name);
    if (!clip) console.warn(`Clip "${name}" not found. Clips in this model:`, clips.map((c) => c.name));
    return clip;
  };
  state.mixer = mixer;
  state.idle = new Map();   // idle clip name -> its action
  state.taps = [];

  // 1) idle clips: they play from the start. No taps and no idle list = play every clip.
  const idleClips = config.idle ? config.idle.map(clipOf).filter(Boolean) : (config.taps.length ? [] : clips);
  console.log(`idle clips playing on this page:`, idleClips.map((c) => c.name));
  idleClips.forEach((clip) => {
    const action = mixer.clipAction(clip);
    action.play();
    state.idle.set(clip.name, action);
  });

  // 2) tap interactions
  config.taps.forEach((tap) => {
    const actions = (tap.play || []).map(clipOf).filter(Boolean).map((clip) => {
      const action = mixer.clipAction(clip);
      action.setLoop(tap.loop ? THREE.LoopRepeat : THREE.LoopOnce, Infinity);
      action.clampWhenFinished = !tap.loop;
      return action;
    });
    const stopNames = tap.stop || [...state.idle.keys()];      // no "stop" given = switch off all idle clips
    let sound = null;                                          // sound that belongs to this tap (optional)
    if (tap.sfx) {
      sound = new THREE.Audio(listener);
      new THREE.AudioLoader().load(encodeURI(tap.sfx), (buffer) => {
        sound.setBuffer(buffer); sound.setLoop(false); sound.setVolume(1);
      }, undefined, () => console.warn(`Tap sound not found: ${tap.sfx}`));
    }
    const clipNodes = new Set();                               // bones moved by the tap clips: tells WHICH character this tap belongs to
    (tap.play || []).map(clipOf).filter(Boolean).forEach((clip) => clip.tracks.forEach((t) => clipNodes.add(THREE.PropertyBinding.parseTrackName(t.name).nodeName)));
    state.taps.push({ ...tap, actions, stopNames, sound, clipNodes });
  });

  // 3) no idle clip: wait in the first frame of the tap animation (e.g. hidden behind the bush)
  state.holding = config.taps.length > 0 && state.idle.size === 0;
  if (state.holding) state.taps.forEach((t) => t.actions.forEach((a) => { a.play(); a.paused = true; }));
  mixer.update(0);

  // 4) a tap animation that plays once: when it ends, go back to idle (or to the waiting pose)
  mixer.addEventListener("finished", (e) => {
    const tap = state.taps.find((t) => t.actions.includes(e.action));
    if (!tap || tap.loop) return;
    if (tap.actions.some((a) => a.isRunning())) return;       // several clips: wait until ALL of them have finished
    if (state.holding) tap.actions.forEach((a) => { a.reset().play(); a.paused = true; });
    else {
      tap.actions.forEach((a) => a.fadeOut(FADE_TIME));
      tap.stopNames.forEach((n) => { const a = state.idle.get(n); if (a) a.reset().fadeIn(FADE_TIME).play(); });
    }
  });
};

// The reader tapped a character: switch off its idle clip(s) and blend into the tap clip(s)
const playTap = (state, tap) => {
  tap.stopNames.forEach((n) => { const a = state.idle.get(n); if (a) a.fadeOut(FADE_TIME); });
  tap.actions.forEach((a) => {
    if (state.holding) a.reset().play();                       // reset() also un-freezes the waiting pose
    else a.reset().fadeIn(FADE_TIME).play();
  });
  if (tap.sound && tap.sound.buffer) { if (tap.sound.isPlaying) tap.sound.stop(); tap.sound.play(); }   // the tap's own sound
};

// 7. ONE ANCHOR PER PAGE PICTURE (Tutorial 4 helper) -----------
// states = Map: page number -> { anchor, audio, model, mixer, zoom, status, audioPaused }
// A model is loaded the first time its picture is found (12 models at start-up is too heavy).
const states = new Map();
let currentPage = null;   // page the camera is looking at now

const createPage = (mindarThree, targetIndex) => {
  const page = targetIndex + 1;
  const config = PAGES[targetIndex];
  const anchor = mindarThree.addAnchor(targetIndex);           // A. anchor for this target index
  const state = { anchor, status: "new", zoom: 1, audio: null, audioPaused: false };
  states.set(page, state);


// B. Background sound (non-positional)
if (config.audio) {
    const audio = new THREE.Audio(listener);
    anchor.group.add(audio);

    new THREE.AudioLoader().load(encodeURI(config.audio), (buffer) => {
      audio.setBuffer(buffer);
      audio.setLoop(BACKGROUND_LOOP);
      audio.setVolume(BACKGROUND_VOLUME);

      state.audio = audio;

      if (currentPage === page &&
          (state.status === "ready" || state.status === "error")) {
        startOrResumeBackground(state);
      }
    }, undefined, () => {
      console.warn(`Page ${page}: background sound not found: ${config.audio}`);
    });
}


  // C. Independent target event callbacks
  anchor.onTargetFound = () => {
    currentPage = page;

    if (state.status === "ready") {
      showText(pageLabel(page));
      playPageAudio(page);
    } else if (state.status === "error") {
      showText(`${TEXT.page} ${page} ${TEXT.noModel}`);
      playPageAudio(page);
    } else {
      // Model is "new" or still "loading": the sounds wait until the model has appeared
      showText(`${TEXT.page} ${page}: ${TEXT.loading}`);
      prepareModel(page);
    }
  };

  anchor.onTargetLost = () => {
    if (currentPage !== page) return;
    currentPage = null;
    pauseNarrator();
    pauseBackground(state);
    (state.taps || []).forEach((t) => { if (t.sound && t.sound.isPlaying) t.sound.stop(); });
    showText(TEXT.scan);
  };
};

// D. Load the page's model once, attach it to the anchor, start its animation (Tutorial 8),
//    and then start the page's audio once the model has appeared.
const prepareModel = async (page) => {
  const state = states.get(page);
  const config = PAGES[page - 1];
  if (state.status === "loading") return;
  if (state.status === "ready" || state.status === "error") {
    playPageAudio(page);
    return;
  }

  state.status = "loading";
  try {
    const model = await loadModel(config);
    state.anchor.group.add(model.scene);          // the anchor shows/hides it with the image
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
};

// 8. TOUCH / MOUSE CONTROLS: TAP (Tutorial 9) + DRAG and PINCH (Tutorial 8) ---------
// In AR the camera is moved by the tracking, so OrbitControls cannot be used.
// Instead we turn and resize the MODEL itself (the page you are looking at).
const setupGestures = (renderer, camera) => {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const box = new T.Box3();
  const point = new THREE.Vector3();
  const pointers = new Map(); // fingers (or the mouse) touching the screen
  let lastX = 0;
  let lastDistance = 0;
  let startX = 0, startY = 0, startTime = 0;
  let wasGesture = false;     // true if this touch became a drag or pinch (so it is not a tap)

  const readyState = () => {
    const s = states.get(currentPage);
    return s && s.status === "ready" ? s : null;
  };

  const setZoom = (s, value) => {
    s.zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));
    const base = PAGES[currentPage - 1].scale;
    s.model.scene.scale.set(base.x * s.zoom, base.y * s.zoom, base.z * s.zoom);
        s.model.scene.position.z = PAGES[currentPage - 1].position.z + s.model.scene.userData.half * base.y * s.zoom;
  };

  const distance = () => {
    const [a, b] = [...pointers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };

  // Tutorial 9 tap: shoot an invisible ray through the tapped point and see which part it hits.
  // (We test a box around each part instead of every triangle: this model has over a million.)
  const tapOnModel = (event, s) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    s.model.scene.updateWorldMatrix(true, false);

    const hits = [];                                           // parts under the finger, nearest first
    s.model.parts.forEach((p) => {
      box.copy(p.box).applyMatrix4(s.model.scene.matrixWorld);
      if (raycaster.ray.intersectBox(box, point)) hits.push({ part: p, distance: point.distanceTo(raycaster.ray.origin) });
    });
    hits.sort((a, b) => a.distance - b.distance);

    if (DEBUG_TAP) {
      console.log("Tapped parts (nearest first):", hits.map((h) => h.part.names[0]));
      showText(`${TEXT.page} ${currentPage} - tap: ${hits.length ? hits[0].part.names[0] : "-"}`);
      setTimeout(applyLanguageText, 1800);
    }
    // the first tap rule that matches a tapped part starts its animation
    for (const tap of s.taps) {
      const wanted = tap.hit == null ? null : [].concat(tap.hit).map((w) => String(w).toLowerCase());
      let found;
      if (tap.body) {                                          // the whole BODY counts: of the character(s) the tap clips move (or the ones named in "hit")
        found = s.model.bodies.some((b) => (wanted ? b.names.some((n) => wanted.some((w) => n.includes(w))) : (!tap.clipNodes.size || b.bones.some((x) => tap.clipNodes.has(x.name)))) && rayHitsBody(raycaster.ray, b, T));
      } else if (tap.head && s.model.heads.length) {                  // only a HEAD counts: a sphere around EACH character's head
        found = s.model.heads.some((h) => {
          const center = h.center.clone().applyMatrix4(h.bone.matrixWorld);
          const radius = h.radius * h.bone.getWorldScale(new T.Vector3()).x * HEAD_TAP_SIZE;
          return raycaster.ray.intersectsSphere(new T.Sphere(center, radius));
        });
      } else found = hits.some((h) => !wanted || h.part.names.some((n) => wanted.some((w) => n.includes(w))));
      if (found) { playTap(s, tap); return; }
    }
  };

  window.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".ui")) return;          // touches on the buttons are not model touches
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) { startX = e.clientX; startY = e.clientY; startTime = Date.now(); wasGesture = false; }
    lastX = e.clientX;
    if (pointers.size === 2) { lastDistance = distance(); wasGesture = true; }
  });

  window.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const s = readyState();
    if (!s) return;

    if (pointers.size === 1) {
      // one finger: drag left/right to turn the model
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 10) wasGesture = true;
      s.model.scene.rotation.y += (e.clientX - lastX) * TURN_SPEED;
      lastX = e.clientX;
    } else if (pointers.size === 2) {
      // two fingers: pinch to zoom
      const d = distance();
      setZoom(s, s.zoom * (d / lastDistance));
      lastDistance = d;
    }
  });

  const release = (e) => {
    const s = readyState();
    // a short touch that did not move = a TAP
    if (e.type === "pointerup" && s && pointers.size === 1 && !wasGesture && Date.now() - startTime < 400) tapOnModel(e, s);
    pointers.delete(e.pointerId);
    if (pointers.size === 1) lastX = [...pointers.values()][0].x;
  };
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);

  // mouse wheel zoom on a laptop
  window.addEventListener("wheel", (e) => {
    const s = readyState();
    if (s) setZoom(s, s.zoom * (e.deltaY < 0 ? 1.1 : 0.9));
  });
};

// 9. RENDER LOOP ----------------------------------------------
const startRenderingLoop = (renderer, scene, camera) => {
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    const delta = clock.getDelta();                            // seconds since last frame
    states.forEach((s) => s.mixer && s.mixer.update(delta));   // advance every loaded animation
    renderer.render(scene, camera);
  });
};

// 10. BOOTSTRAP ------------------------------------------------
const start = async () => {
  const mindarThree = initializeMindAR();
  const { renderer, scene, camera } = mindarThree;

  addLighting(scene);

  // Shared audio listener on the camera (Tutorial 4)
  listener = new THREE.AudioListener();
  camera.add(listener);
  listener.context.resume();

  // Narrator volume: the voice is sent through the same audio system as the background
  // sounds, so NARRATOR_VOLUME (and MUTE) also work on iPhones (the plain audio volume does not).
  try {
    narratorGain = listener.context.createGain();
    narratorGain.gain.value = NARRATOR_VOLUME;
    listener.context.createMediaElementSource(narrator).connect(narratorGain);
    narratorGain.connect(listener.context.destination);
  } catch (error) {
    narratorGain = null;
    narrator.volume = NARRATOR_VOLUME;            // fallback
  }

  for (let targetIndex = 0; targetIndex < PAGE_COUNT; targetIndex++) createPage(mindarThree, targetIndex);
  setupGestures(renderer, camera);
  applyMute();

  await mindarThree.start();
  startRenderingLoop(renderer, scene, camera);
};

// Phones only allow sound after a tap, so AR starts when the Start button is tapped.
document.addEventListener("DOMContentLoaded", () => {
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
