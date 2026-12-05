// =============================================================
// Group 6 - 3D VIEWER ("No book? View in 3D")
// Pick a page, turn the 3D character with your finger / mouse, zoom, hear the narrator.
// Uses OrbitControls (drag = turn, pinch / wheel = zoom). No camera or book needed.
// Buttons (top right): LANGUAGE (screen text + narrator voice) and MUTE.
// =============================================================
import * as THREE from "/group-6/libs/three.js-r132/build/three.module.js";
import { GLTFLoader } from "/group-6/libs/three.js-r132/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "/group-6/libs/three.js-r132/examples/jsm/loaders/DRACOLoader.js";
import { OrbitControls } from "/group-6/libs/three.js-r132/examples/jsm/controls/OrbitControls.js";
const $ = (sel) => document.querySelector(sel);

// 1. SETTINGS (same idea as the AR pages) ----------------------
const DRACO_PATH = "/group-6/libs/three.js-r132/examples/js/libs/draco/gltf/";
const NARRATOR_VOLUME = 1.0;
const BACKGROUND_VOLUME = 0.3;
const DEFAULT_LANG = "en";
const START_PAGE = 1;   // the page the 3D viewer opens on

// One entry per page: model (.glb), clips (null = play all, or ["name", "name"]),
// audio (background sound, null = none) and narrator voice of each language.
// tap = what happens when the character's head is tapped:
//   { hit: "name", head: true, play: ["clip"], stop: ["idleClip"], sfx: "sound.mp3" }
//   stop = the idle clip(s) that switch off while the tap clip plays. Leave it out to switch off ALL idle clips.
//          (the other idle clips, e.g. "rWalking", keep playing)
// The model is resized automatically to fit the screen, so no scale is needed here.
const page = (n, o = {}) => ({
  model: `/group-6/assets/models/page ${n}.glb`, clips: null, audio: null,
  narrator: { ms: `/group-6/assets/sounds/malay/page ${n}.mp3`, en: `/group-6/assets/sounds/english/page ${n}.mp3`, kdz: `/group-6/assets/sounds/kadazandusun/Page-${n}.mp3` },
  ...o,
});
const PAGES = [
  page(1, { 
    model: "/group-6/assets/models/page1/page1.glb",
    clips: ["rIdle1", "1Idle", "2Idle", "3Idle"],   // every character's idle clip: all play from the start
    tap: { body: true, play: ["rTalking"], stop: ["rIdle1"] },   // tap Robinson (the character rTalking moves): only his idle switches off
    tapHint: { ms: "Ketik Robinson untuk lihat animasi", en: "Tap Robinson to see the animation", kdz: "Tap Robinson to see the animation" },
    audio: "/group-6/assets/sounds/sfx/village-sound.mp3" }),
  page(2, {
    model: "/group-6/assets/models/page2/page2.glb",
    clips: ["rIdle2", "sIdle"],
    tap: { body: true, play: ["rHappyWalk", "sWalk"], stop: ["rIdle2", "sIdle"] },   // body: true = tap ANY part of EITHER character: both leave idle
    tapHint: { ms: "Ketik mana-mana watak untuk lihat animasi", en: "Tap any character to see the animation", kdz: "Tap any character to see the animation" },
    audio: "/group-6/assets/sounds/sfx/village-sound.mp3"}),
  page(3, { 
    model: "/group-6/assets/models/page3/page3.glb", 
    clips: ["iIdle", "rWalking", "sWalk3"], 
    tap: { body: true, play: ["iLooking"], stop: ["iIdle"],   // tap Intang (the character iLooking moves); only iIdle stops: rWalking keeps playing
    sfx: "/group-6/assets/sounds/sfx/rustling_bushes.mp3" },
    tapHint: { ms: "Ketik Intang untuk lihat animasi", en: "Tap Intang to see the animation", kdz: "Tap Intang to see the animation" },
    audio: "/group-6/assets/sounds/sfx/relaxing_river.mp3" }),
  page(4),
  page(5),
  page(6),
  page(7),
  page(8),
  page(9),
  page(10),
  page(11),
  page(12),
];

const LANG_TEXT = {
  ms: { name: "BM", title: "Pilih halaman", loading: "memuatkan model...", noModel: "Belum ada model 3D untuk halaman ini", hint: "Seret untuk putar · cubit untuk zum", start: "Mula 3D ▶", mute: "Senyapkan bunyi", unmute: "Buka bunyi", language: "Tukar bahasa", home: "Laman utama", replay: "Ulang bunyi", page: "Halaman" },
  en: { name: "EN", title: "Choose a page", loading: "loading model...", noModel: "No 3D model for this page yet", hint: "Drag to turn · pinch to zoom", start: "Start 3D ▶", mute: "Mute sound", unmute: "Unmute sound", language: "Change language", home: "Home", replay: "Replay sound", page: "Page" },
  kdz: { name: "KDZ", title: "Choose a page", loading: "loading model...", noModel: "No 3D model for this page yet", hint: "Drag to turn · pinch to zoom", start: "Start 3D ▶", mute: "Mute sound", unmute: "Unmute sound", language: "Change language", home: "Home", replay: "Replay sound", page: "Page" }, // TODO: Kadazandusun
};
const urlLang = new URLSearchParams(location.search).get("lang");
let lang = LANG_TEXT[urlLang] ? urlLang : DEFAULT_LANG;
let TEXT = LANG_TEXT[lang];

// 2. AUDIO -----------------------------------------------------
const SILENT = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAA=";
const narrator = new Audio();
const background = new Audio();
const sfx = new Audio();                       // sound of a TAP (e.g. Intang's rustling bushes)
background.volume = BACKGROUND_VOLUME;
let soundOn = true;
let current = null;   // page number shown now
let statusKey = "loading";   // "loading" | "ready" | "noModel": what the status line says

const playSounds = () => {
  const p = PAGES[current - 1];
  narrator.pause();
  background.pause();
  if (p.narrator[lang]) { narrator.src = encodeURI(p.narrator[lang]); narrator.volume = NARRATOR_VOLUME; narrator.play().catch(() => {}); }
  if (p.audio) { background.src = encodeURI(p.audio); background.play().catch(() => {}); }
};
const applyMute = () => {
  narrator.muted = background.muted = sfx.muted = !soundOn;
  $("#mute-btn").classList.toggle("muted", !soundOn);
  $("#mute-btn").setAttribute("aria-label", soundOn ? TEXT.mute : TEXT.unmute);
};

// 3. THREE.JS SCENE --------------------------------------------
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
$("#stage").appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
scene.add(new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1.1));
const sun = new THREE.DirectionalLight(0xffffff, 0.8);
sun.position.set(3, 5, 4);
scene.add(sun);

const controls = new OrbitControls(camera, renderer.domElement);   // drag = turn, pinch / wheel = zoom
controls.enableDamping = true;
controls.autoRotate = true;                                        // slowly turns until you touch it
controls.autoRotateSpeed = 1.5;
controls.enablePan = false;
controls.addEventListener("start", () => { controls.autoRotate = false; });

// TAP ON THE CHARACTER: a short touch that did not drag. A ray is shot through the point and tested
// against a box around each part (same idea as the AR page).
const raycaster = new THREE.Raycaster(), tapPointer = new THREE.Vector2(), partBox = new THREE.Box3(), hitPoint = new THREE.Vector3();
let downX = 0, downY = 0, downTime = 0;
renderer.domElement.addEventListener("pointerdown", (e) => { downX = e.clientX; downY = e.clientY; downTime = Date.now(); });
renderer.domElement.addEventListener("pointerup", (e) => {
  if (!tapState || Math.hypot(e.clientX - downX, e.clientY - downY) > 8 || Date.now() - downTime > 400) return;
  const rect = renderer.domElement.getBoundingClientRect();
  tapPointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
  raycaster.setFromCamera(tapPointer, camera);
  tapState.scene.updateWorldMatrix(true, false);
  const wanted = tapState.hit == null ? null : [].concat(tapState.hit).map((w) => String(w).toLowerCase());   // null = any character
  let found;
  if (tapState.bodyOnly) {                               // the whole BODY counts (any character, or the ones named in "hit")
    found = tapState.bodies.some((b) => (wanted ? b.names.some((n) => wanted.some((w) => n.includes(w))) : (tapState.clipNodes.size === 0 || b.bones.some((x) => tapState.clipNodes.has(x.name)))) && rayHitsBody(raycaster.ray, b, THREE));
  } else if (tapState.headOnly) {                               // only a HEAD counts: a sphere around EACH character's head
    found = tapState.heads.some((h) => {
      const center = h.center.clone().applyMatrix4(h.bone.matrixWorld);
      const radius = h.radius * h.bone.getWorldScale(new THREE.Vector3()).x * HEAD_TAP_SIZE;
      return raycaster.ray.intersectsSphere(new THREE.Sphere(center, radius));
    });
  } else found = tapState.parts.some((part) => {
    if (wanted && !part.names.some((n) => wanted.some((w) => n.includes(w)))) return false;
    partBox.copy(part.box).applyMatrix4(tapState.scene.matrixWorld);
    return raycaster.ray.intersectBox(partBox, hitPoint) !== null;
  });
  if (!found) return;
  tapState.stopActions.forEach((a) => a.fadeOut(FADE_TIME));          // only the "stop" clips switch off (others keep playing)
  tapState.tapActions.forEach((a) => a.reset().fadeIn(FADE_TIME).play());
  if (tapState.sfx) { sfx.src = encodeURI(tapState.sfx); sfx.currentTime = 0; sfx.play().catch(() => {}); }   // the tap's own sound
});

const resize = () => {
  const w = $("#stage").clientWidth, h = $("#stage").clientHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
};
addEventListener("resize", resize);

// 4. LOAD + SHOW ONE PAGE'S MODEL -------------------------------
const loader = new GLTFLoader();
loader.setDRACOLoader(new DRACOLoader().setDecoderPath(DRACO_PATH));
let holder = null, mixer = null, token = 0, tapState = null;
const HEAD_TAP_SIZE = 1.0;   // size of the tappable area around the head (bigger = easier to hit)
const FADE_TIME = 0.3;   // seconds to blend between idle and tap animation

// real size of a rigged model in its first pose (the normal Box3 ignores the skeleton)
const measureModel = (root, clips) => {
  const m = new THREE.AnimationMixer(root);
  if (clips.length) m.clipAction(clips[0]).play();
  m.update(0);
  root.updateMatrixWorld(true);
  const box = new THREE.Box3(), v = new THREE.Vector3(), parts = [];
  root.traverse((mesh) => {
    if (!mesh.isMesh || !mesh.geometry.attributes.position) return;
    const pos = mesh.geometry.attributes.position, step = Math.max(1, Math.floor(pos.count / 20000));
    if (mesh.isSkinnedMesh) mesh.skeleton.update();
    const partBox = new THREE.Box3();
    for (let i = 0; i < pos.count; i += step) {
      if (mesh.isSkinnedMesh) mesh.boneTransform(i, v); else v.fromBufferAttribute(pos, i);
      partBox.expandByPoint(v.applyMatrix4(mesh.matrixWorld));
    }
    box.union(partBox);
    const names = [];                                      // mesh name + names of its parents
    for (let o = mesh; o; o = o.parent) if (o.name) names.push(o.name.toLowerCase());
    parts.push({ names, box: partBox });
  });
  m.stopAllAction(); m.uncacheRoot(root);
  box.parts = parts;
  return box;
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
    const box = new THREE.Box3(), v = new THREE.Vector3();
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
    const size = box.getSize(new THREE.Vector3());
    heads.push({ bone: bones[idx], center: box.getCenter(new THREE.Vector3()), radius: Math.max(size.x, size.y, size.z) / 2 });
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

// the status line is written again whenever the language changes
const renderStatus = () => {
  if (!current) { $("#status").textContent = ""; return; }
  const t = { loading: `${TEXT.page} ${current}: ${TEXT.loading}`, ready: (PAGES[current - 1].tapHint && PAGES[current - 1].tapHint[lang]) || `${TEXT.page} ${current}`, noModel: `${TEXT.page} ${current} - ${TEXT.noModel}` };
  $("#status").textContent = t[statusKey];
};

const showPage = (n) => {
  current = n;
  const myToken = ++token;
  narrator.pause(); background.pause(); sfx.pause();
  if (holder) { scene.remove(holder); holder = null; mixer = null; tapState = null; }
  document.querySelectorAll("#chips button").forEach((b) => b.classList.toggle("on", +b.dataset.n === n));
  statusKey = "loading"; renderStatus();
  const p = PAGES[n - 1];
  loader.load(encodeURI(p.model), (gltf) => {
    if (myToken !== token) return;                         // user already picked another page
    const box = measureModel(gltf.scene, gltf.animations);
    const size = box.getSize(new THREE.Vector3()), center = box.getCenter(new THREE.Vector3());
    const k = 2.6 / Math.max(size.x, size.y, size.z, 0.001);   // fit to ~2.6 units
    gltf.scene.traverse((o) => { o.frustumCulled = false; });   // skinned characters vanish on rotate/zoom if culled
    gltf.scene.position.sub(center);
    holder = new THREE.Group();
    holder.add(gltf.scene);
    holder.scale.setScalar(k);
    scene.add(holder);
    mixer = new THREE.AnimationMixer(holder);
    const wanted = Array.isArray(p.clips) && p.clips.length ? p.clips.map((c) => THREE.AnimationClip.findByName(gltf.animations, c)).filter(Boolean) : gltf.animations;
    console.log("idle clips playing on this page:", wanted.map((c) => c.name));
    wanted.forEach((clip) => mixer.clipAction(clip).play());   // idle clips play from the start
    if (p.tap) {                                           // tap the character -> play another clip once, then back to idle
      const idleActions = wanted.map((c) => mixer.clipAction(c));
      // the idle clips that switch off on tap: the "stop" list (no "stop" given = all idle clips)
      const stopNames = p.tap.stop || wanted.map((c) => c.name);
      const stopActions = wanted.filter((c) => stopNames.includes(c.name)).map((c) => mixer.clipAction(c));
      const tapActions = (p.tap.play || []).map((c) => THREE.AnimationClip.findByName(gltf.animations, c)).filter(Boolean).map((c) => {
        const a = mixer.clipAction(c); a.setLoop(THREE.LoopOnce, Infinity); a.clampWhenFinished = true; return a;
      });
      const heads = findHeads(gltf.scene);                   // one tappable head per character (works for any rig)
      const bodies = findBodies(gltf.scene, heads);          // one tappable body per character
      console.log("heads you can tap:", heads.length, "| bodies you can tap:", bodies.length);
      const clipNodes = new Set();                           // bones moved by the tap clips: tells WHICH character this tap belongs to
      (p.tap.play || []).map((c) => THREE.AnimationClip.findByName(gltf.animations, c)).filter(Boolean).forEach((clip) => clip.tracks.forEach((t) => clipNodes.add(THREE.PropertyBinding.parseTrackName(t.name).nodeName)));
      tapState = { clipNodes, stopActions, sfx: p.tap.sfx, hit: p.tap.hit, headOnly: !!p.tap.head && heads.length > 0, heads, bodyOnly: !!p.tap.body, bodies, idleActions, tapActions, parts: box.parts, scene: gltf.scene };
      mixer.addEventListener("finished", (e) => {
        if (!tapActions.includes(e.action)) return;
        if (tapActions.some((a) => a.isRunning())) return;     // several clips: wait until ALL of them have finished
        tapActions.forEach((a) => a.fadeOut(FADE_TIME));
        stopActions.forEach((a) => a.reset().fadeIn(FADE_TIME).play());   // only the clips that were stopped come back
      });
    }
    camera.position.set(0, 1.2, 5.2);
    controls.target.set(0, 0, 0);
    controls.autoRotate = true;
    controls.minDistance = 2; controls.maxDistance = 10;
    statusKey = "ready"; renderStatus();
    playSounds();                                          // sounds start AFTER the model has appeared
  }, undefined, () => {
    if (myToken !== token) return;
    statusKey = "noModel"; renderStatus();
    playSounds();                                          // page without a model still tells its story
  });
};

// 5. BUTTONS + TEXT ---------------------------------------------
const applyText = () => {
  document.documentElement.lang = lang === "ms" ? "ms" : "en";
  $("#lang-label").textContent = TEXT.name;
  $("#hint").textContent = TEXT.hint;
  $("#chips-title").textContent = TEXT.title;
  $("#go").textContent = TEXT.start;
  $("#lang-btn").setAttribute("aria-label", TEXT.language);
  $("#home-btn").setAttribute("aria-label", TEXT.home);
  $("#replay-btn").setAttribute("aria-label", TEXT.replay);
  document.querySelectorAll("#lang-menu button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  applyMute();
  renderStatus();
};

const init = () => {
  $("#chips").innerHTML = PAGES.map((_, i) => `<button data-n="${i + 1}" aria-label="Page ${i + 1}">${i + 1}</button>`).join("");
  $("#chips").onclick = (e) => { const b = e.target.closest("button"); if (b) showPage(+b.dataset.n); };

  const menu = $("#lang-menu"), langBtn = $("#lang-btn");
  const closeMenu = () => { menu.hidden = true; langBtn.setAttribute("aria-expanded", "false"); };
  langBtn.onclick = () => { menu.hidden = !menu.hidden; langBtn.setAttribute("aria-expanded", String(!menu.hidden)); };
  menu.querySelectorAll("button").forEach((b) => {
    b.onclick = () => {
      lang = b.dataset.lang; TEXT = LANG_TEXT[lang]; applyText(); closeMenu();
      if (current) { narrator.pause(); const p = PAGES[current - 1]; if (p.narrator[lang]) { narrator.src = encodeURI(p.narrator[lang]); narrator.play().catch(() => {}); } }
    };
  });
  document.addEventListener("pointerdown", (e) => { if (!e.target.closest(".langwrap")) closeMenu(); });
  $("#replay-btn").onclick = () => { if (!current) return; if (!soundOn) { soundOn = true; applyMute(); } playSounds(); };   // narrator + background from the start
  $("#mute-btn").onclick = () => { soundOn = !soundOn; applyMute(); };

  $("#go").onclick = () => {
    narrator.src = SILENT; narrator.play().catch(() => {});      // phones need one tap before sound
    $("#start").hidden = true;
    resize();
    showPage(START_PAGE);
  };
  applyText();
  resize();
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    if (mixer) mixer.update(clock.getDelta()); else clock.getDelta();
    controls.update();
    renderer.render(scene, camera);
  });
};
document.addEventListener("DOMContentLoaded", init);
