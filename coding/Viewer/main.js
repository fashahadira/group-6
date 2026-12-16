// 1. Imports
import * as THREE from "../../libs/three.js-r132/build/three.module.js";
import { GLTFLoader } from "../../libs/three.js-r132/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "../../libs/three.js-r132/examples/jsm/loaders/DRACOLoader.js";
import { OrbitControls } from "../../libs/three.js-r132/examples/jsm/controls/OrbitControls.js";

// Keep downloaded .glb files in memory, so a page never downloads twice.
THREE.Cache.enabled = true;

// 2. Shortcut ($ selector)
const $ = (sel) => document.querySelector(sel);

// 3. Settings: model path, volume, default language and start page
const DRACO_PATH = "../../libs/three.js-r132/examples/js/libs/draco/gltf/";
const NARRATOR_VOLUME = 1.0;
const BACKGROUND_VOLUME = 0.3;
const SFX_VOLUME = 0.3;
const SFX2_VOLUME = 0.1;
const DEFAULT_LANG = "en";
const START_PAGE = 1;

// 4. Page helper (default model, sound and narrator files)
const page = (n, o = {}) => ({
  model: `../../assets/models/page ${n}.glb`,
  clips: null,
  audio: null,
  narrator: {
    ms: `../../assets/sounds/malay/page ${n}.mp3`,
    en: `../../assets/sounds/english/page ${n}.mp3`,
    kdz: `../../assets/sounds/kadazandusun/Page-${n}.mp3`,
  },
  ...o,
});

// 5. List of all pages
const PAGES = [
  // 1. Page 1
  page(1, {
    model: "../../assets/models/page1/page1.glb",
    clips: ["rIdle1", "1Idle", "2Idle", "3Idle"],
    tap: { body: true, play: ["rTalking"], stop: ["rIdle1"] },
    tapHint: {
      ms: "Ketik Robinson untuk lihat animasi",
      en: "Tap Robinson to see the animation",
      kdz: "Tap Robinson to see the animation",
    },
    audio: "../../assets/sounds/sfx/morning_birds.mp3",
  }),
  // 2. Page 2
  page(2, {
    model: "../../assets/models/page2/page2.glb",
    clips: ["rIdle2", "sIdle"],
    tap: { 
      body: true, 
      play: ["rHappyWalk", "sWalk"], 
      keep: ["rHappyWalk", "sWalk"],
      stop: ["rIdle2", "sIdle"] },
    tapHint: {
      ms: "Ketik mana-mana watak untuk lihat animasi",
      en: "Tap any character to see the animation",
      kdz: "Tap any character to see the animation",
    },
    audio: "../../assets/sounds/sfx/village-sound.mp3",
  }),
  // 3. Page 3
  page(3, {
    model: "../../assets/models/page3/page3.glb",
    clips: ["Jealous", "rWalking", "sWalk3"],
    tap: {
      body: true,
      play: ["Peek"],
      stop: ["Jealous"],
      sfx: "../../assets/sounds/sfx/rustling_bushes.mp3",
    },
    tapHint: {
      ms: "Ketik Intang untuk lihat animasi",
      en: "Tap Intang to see the animation",
      kdz: "Tap Intang to see the animation",
    },
    audio: "../../assets/sounds/sfx/relaxing_river.mp3",
  }),
  // 4. Page 4
  page(4, {
    model: "../../assets/models/page4/page4.glb",
    clips: ["idleR4"],
    tap: {
      body: true,
      play: ["focus", "rain", "lightning"],
      keep: ["focus","rain", "lightning"],
      stop: ["idleR4"],
      sfx: "../../assets/sounds/sfx/rain_thunder.mp3",
      sfx2: "../../assets/sounds/sfx/sigh.mp3",
    },
    tapHint: {
      ms: "Ketik Robinson untuk lihat animasi",
      en: "Tap Robinson to see the animation",
      kdz: "Tap Robinson to see the animation",
    },
    audio: null,
  }),
  // 5. Page 5
  page(5, {
    model: "../../assets/models/page5/page5.glb",
    clips: ["iP5", "Rp5", "Odu_Idle"],
    tap: { 
      body: true, 
      play: ["Odu_Raise Hand", "Scene"],
      keep: ["Odu_Raise Hand", "Scene"], 
      stop: ["Odu_Idle"],
      sfx: "../../assets/sounds/sfx/whisper.mp3",
    },
    tapHint: {
      ms: "Ketik Odu untuk lihat animasi",
      en: "Tap Odu to see the animation",
      kdz: "Tap Odu to see the animation",
    },
    audio: null,
  }),
  // 6. Page 6
  page(6, {
    model: "../../assets/models/page6/page6.glb",
    clips: ["Idle", "IdleO"],
    tap: { 
      body: true, 
      play: ["Give", "Accept"],
      keep: ["Give", "Accept"], 
      stop: ["Idle", "IdleO"] },
    tapHint: {
      ms: "Ketik mana-mana watak untuk lihat animasi",
      en: "Tap any character to see the animation",
      kdz: "Tap any character to see the animation",
    },
    audio:  "../../assets/sounds/sfx/cricket.mp3",
  }),
  // 7. Page 7
  page(7, {
    model: "../../assets/models/page7/page7.glb",
    clips: ["rP7"],
    tap: { 
      body: true, 
      play: ["rStress5"], 
      stop: ["rP7"],
      sfx: "../../assets/sounds/sfx/sigh.mp3",
    },
    tapHint: {
      ms: "Ketik Robinson untuk lihat animasi",
      en: "Tap Robinson to see the animation",
      kdz: "Tap Robinson to see the animation",
    },
    audio: null,
  }),
  // 8. Page 8
  page(8, {
    model: "../../assets/models/page8/page8.glb",
    clips: ["sleep8", "idleR8"],
    tap: { 
      body: true, 
      play: ["struggle8", "sadP8"],
      keep: ["struggle8", "sadP8"],
      stop: ["sleep8", "idleR8"],
      loop: false,
      sfx: "../../assets/sounds/sfx/girl_cry1.mp3",
    },
    tapHint: {
      ms: "Ketik mana-mana watak untuk lihat animasi",
      en: "Tap any character to see the animation",
      kdz: "Tap any character to see the animation",
    },
    audio: "../../assets/sounds/sfx/relaxing_river.mp3",
  }),
  // 9. Page 9
  page(9, {
    model: "../../assets/models/page9/page9.glb",
    clips: ["idle9"],
    tap: { 
      body: true, 
      play: ["shake9", "rain", "lightning"],
      keep: ["rain", "lightning", "shake9"], 
      stop: ["idle9"],
      sfx: "../../assets/sounds/sfx/rain_thunder.mp3",
      sfx2: "../../assets/sounds/sfx/girl_cry.mp3",
    },
    tapHint: {
      ms: "Ketik Solungkoi untuk lihat animasi",
      en: "Tap Solungkoi to see the animation",
      kdz: "Tap Solungkoi to see the animation",
    },
    audio: null,
  }),
  // 10. Page 10
  page(10, {
    model: "../../assets/models/page10/page10.glb",
    clips: ["idleR10", "sPose" ],
    tap: {
      body: true,
      play: ["kneelingR10", "rain", "lightning"],
      keep: ["rain", "lightning"],
      stop: ["idleR10"],
      sfx: "../../assets/sounds/sfx/rain_thunder.mp3",
      sfx2: "../../assets/sounds/sfx/man-cry.mp3",
    },
    tapHint: {
      ms: "Ketik Robinson untuk lihat animasi",
      en: "Tap Robinson to see the animation",
      kdz: "Tap Robinson to see the animation",
    },
    audio: null,
  }),
  // 11. Page 11
  page(11, {
    model: "../../assets/models/page11/page11.glb",
    clips: ["idleR11"],
    tap: { 
      body: true, 
      play: ["fall"], 
      stop: ["idleR11"],
      sfx: "../../assets/sounds/sfx/jump-in-to-water.mp3",},
    tapHint: {
      ms: "Ketik Robinson untuk lihat animasi",
      en: "Tap Robinson to see the animation",
      kdz: "Tap Robinson to see the animation",
    },
    audio: "../../assets/sounds/sfx/peaceful.mp3",
  }),
  // 12. Page 12
  page(12, {
    model: "../../assets/models/page12/page12.glb",
    clips: ["budakIdle12", "polisIdle12", "m1p12", "m3p12", "idle"],
    tap: { 
      body: true, 
      play: ["talk", "budakGrab12", "polisGrab12"],
      keep: ["talk", "budakGrab12", "polisGrab12"],
      stop: ["idle", "budakIdle12", "polisIdle12"],
      sfx: "../../assets/sounds/sfx/man_cry1.mp3",
    },
    tapHint: {
      ms: "Ketik polis atau Intang untuk lihat animasi",
      en: "Tap Police or Intang to see the animation",
      kdz: "Tap Police or Intang to see the animation",
    },
    audio: "../../assets/sounds/sfx/sabah.mp3",
  }),
];

// 6. Screen text in 3 languages
const LANG_TEXT = {
  ms: {
    name: "BM",
    title: "Pilih halaman",
    loading: "memuatkan model...",
    noModel: "Belum ada model 3D untuk halaman ini",
    hint: "Ketik watak · seret untuk putar · cubit untuk zum",
    start: "Mula 3D ▶",
    mute: "Senyapkan bunyi",
    unmute: "Buka bunyi",
    language: "Tukar bahasa",
    home: "Laman utama",
    replay: "Ulang semula",
    page: "Halaman",
  },
  en: {
    name: "EN",
    title: "Choose a page",
    loading: "loading model...",
    noModel: "No 3D model for this page yet",
    hint: "Tap the character · drag to turn · pinch to zoom",
    start: "Start 3D ▶",
    mute: "Mute sound",
    unmute: "Unmute sound",
    language: "Change language",
    home: "Home",
    replay: "Replay",
    page: "Page",
  },
  kdz: {
    name: "KDZ",
    title: "Choose a page",
    loading: "loading model...",
    noModel: "No 3D model for this page yet",
    hint: "Tap the character · drag to turn · pinch to zoom",
    start: "Start 3D ▶",
    mute: "Mute sound",
    unmute: "Unmute sound",
    language: "Change language",
    home: "Home",
    replay: "Replay",
    page: "Page",
  },
};

// 7. Current language
const urlLang = new URLSearchParams(location.search).get("lang");
let lang = LANG_TEXT[urlLang] ? urlLang : DEFAULT_LANG;
let TEXT = LANG_TEXT[lang];

// 8. Audio elements and sound state
const SILENT =
  "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAA=";
const narrator = new Audio();
const background = new Audio();
const sfx2 = new Audio();
const sfx = new Audio();
background.volume = BACKGROUND_VOLUME;
let soundOn = true;
let current = null;
let statusKey = "loading";

// 9. Play narrator and background sound
const playSounds = () => {
  const p = PAGES[current - 1];
  narrator.pause();
  background.pause();
  if (p.narrator[lang]) {
    narrator.src = encodeURI(p.narrator[lang]);
    narrator.volume = NARRATOR_VOLUME;
    narrator.play().catch(() => {});
  }
  if (p.audio) {
    background.src = encodeURI(p.audio);
    background.play().catch(() => {});
  }
};

// 10. Mute: apply mute
const applyMute = () => {
  narrator.muted = background.muted = sfx.muted = sfx2.muted = !soundOn;

  // 1. Mute button
  $("#mute-btn").classList.toggle("muted", !soundOn);
  $("#mute-btn").setAttribute("aria-label", soundOn ? TEXT.mute : TEXT.unmute);
};

// 11. Three.js renderer
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setClearColor(0x000000, 0);
$("#stage").appendChild(renderer.domElement);

// 12. Scene, camera and lights
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
scene.add(new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1.1));
const sun = new THREE.DirectionalLight(0xffffff, 0.8);
sun.position.set(3, 5, 4);
scene.add(sun);

// 13. Orbit controls (drag to turn, pinch or wheel to zoom)
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.autoRotate = true;
controls.autoRotateSpeed = 1.5;
controls.enablePan = false;
controls.addEventListener("start", () => {
  controls.autoRotate = false;
});

// 14. Tap detection variables
const raycaster = new THREE.Raycaster(),
  tapPointer = new THREE.Vector2(),
  partBox = new THREE.Box3(),
  hitPoint = new THREE.Vector3();
let downX = 0,
  downY = 0,
  downTime = 0,
  wasRotating = false;

// 15. Remember if the model was rotating
window.addEventListener(
  "pointerdown",
  () => {
    wasRotating = controls.autoRotate;
  },
  true,
);

// 16. Pointer down on the model
renderer.domElement.addEventListener("pointerdown", (e) => {
  downX = e.clientX;
  downY = e.clientY;
  downTime = Date.now();
});

// 17. Pointer up: tap on a character starts its animation
renderer.domElement.addEventListener("pointerup", (e) => {
  if (window.controlsAutoHide?.isWakeTap()) {
    if (Math.hypot(e.clientX - downX, e.clientY - downY) <= 8) controls.autoRotate = wasRotating;
    return;
  }
  if (
    !tapState ||
    Math.hypot(e.clientX - downX, e.clientY - downY) > 8 ||
    Date.now() - downTime > 400
  )
    return;
  const rect = renderer.domElement.getBoundingClientRect();
  tapPointer.set(
    ((e.clientX - rect.left) / rect.width) * 2 - 1,
    -((e.clientY - rect.top) / rect.height) * 2 + 1,
  );
  raycaster.setFromCamera(tapPointer, camera);
  tapState.scene.updateWorldMatrix(true, false);
  const wanted =
    tapState.hit == null ? null : [].concat(tapState.hit).map((w) => String(w).toLowerCase());
  let found;
  if (tapState.bodyOnly) {
    found = tapState.bodies.some(
      (b) =>
        (wanted
          ? b.names.some((n) => wanted.some((w) => n.includes(w)))
          : tapState.clipNodes.size === 0 || b.bones.some((x) => tapState.clipNodes.has(x.name))) &&
        rayHitsBody(raycaster.ray, b, THREE),
    );
  } else if (tapState.headOnly) {
    found = tapState.heads.some((h) => {
      const center = h.center.clone().applyMatrix4(h.bone.matrixWorld);
      const radius = h.radius * h.bone.getWorldScale(new THREE.Vector3()).x * HEAD_TAP_SIZE;
      return raycaster.ray.intersectsSphere(new THREE.Sphere(center, radius));
    });
  } else
    found = tapState.parts.some((part) => {
      if (wanted && !part.names.some((n) => wanted.some((w) => n.includes(w)))) return false;
      partBox.copy(part.box).applyMatrix4(tapState.scene.matrixWorld);
      return raycaster.ray.intersectBox(partBox, hitPoint) !== null;
    });
  if (!found) return;
  tapState.stopActions.forEach((a) => a.fadeOut(FADE_TIME));
  tapState.tapActions.forEach((a) => a.reset().fadeIn(FADE_TIME).play());
  sfx.volume = Math.min(tapState.sfxVolume ?? SFX_VOLUME, 1);
  sfx2.volume = Math.min(tapState.sfx2Volume ?? SFX2_VOLUME, 1);
  if (tapState.sfx) {
    sfx.src = encodeURI(tapState.sfx);
    sfx.currentTime = 0;
    sfx.play().catch(() => {});
  }
  if (tapState.sfx2) {
    sfx2.src = encodeURI(tapState.sfx2);
    sfx2.currentTime = 0;
    sfx2.play().catch(() => {});
  }
});

// 18. Resize the 3D stage
const resize = () => {
  const w = $("#stage").clientWidth,
    h = $("#stage").clientHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
};
addEventListener("resize", resize);

// 19. Draco model loader and model state
const loader = new GLTFLoader();
loader.setDRACOLoader(new DRACOLoader().setDecoderPath(DRACO_PATH));

// Preload: download .glb files into the cache before they are needed (missing files are ignored).
const fetchBytes = (file) =>
  new Promise((resolve) => {
    new THREE.FileLoader()
      .setResponseType("arraybuffer")
      .load(encodeURI(file), resolve, undefined, resolve);
  });
let preloading = false;
const preloadOtherPages = async () => {
  if (preloading) return;
  preloading = true;
  // start from the page after the one on screen, so the likely next tap is ready first
  const order = PAGES.map((p, i) => PAGES[(current + i) % PAGES.length]);
  for (const p of order) await fetchBytes(p.model);
};
let holder = null,
  mixer = null,
  token = 0,
  tapState = null,
  idleActs = [];

// 20. Settings: tap size and fade time
const HEAD_TAP_SIZE = 1.0;
const FADE_TIME = 0.3;

// 21. Model: measure size and parts
const measureModel = (root, clips) => {
  const m = new THREE.AnimationMixer(root);
  if (clips.length) m.clipAction(clips[0]).play();
  m.update(0);
  root.updateMatrixWorld(true);
  const box = new THREE.Box3(),
    v = new THREE.Vector3(),
    parts = [];
  root.traverse((mesh) => {
    if (!mesh.isMesh || !mesh.geometry.attributes.position) return;
    const pos = mesh.geometry.attributes.position,
      step = Math.max(1, Math.floor(pos.count / 20000));
    if (mesh.isSkinnedMesh) mesh.skeleton.update();
    const partBox = new THREE.Box3();
    for (let i = 0; i < pos.count; i += step) {
      if (mesh.isSkinnedMesh) mesh.boneTransform(i, v);
      else v.fromBufferAttribute(pos, i);
      partBox.expandByPoint(v.applyMatrix4(mesh.matrixWorld));
    }
    box.union(partBox);
    const names = [];
    for (let o = mesh; o; o = o.parent) if (o.name) names.push(o.name.toLowerCase());
    parts.push({ names, box: partBox });
  });
  m.stopAllAction();
  m.uncacheRoot(root);
  box.parts = parts;
  return box;
};

// 22. Model: find heads (tap area)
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
    const box = new THREE.Box3(),
      v = new THREE.Vector3();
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
    const size = box.getSize(new THREE.Vector3());
    heads.push({
      bone: bones[idx],
      center: box.getCenter(new THREE.Vector3()),
      radius: Math.max(size.x, size.y, size.z) / 2,
    });
  });
  return heads;
};

// 23. Model: find bodies (tap area)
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

// 24. Model: check if a tap hits a body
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

// 25. Status line text
const renderStatus = () => {
  if (!current) {
    $("#status").textContent = "";
    return;
  }
  const t = {
    loading: `${TEXT.page} ${current}: ${TEXT.loading}`,
    ready:
      (PAGES[current - 1].tapHint && PAGES[current - 1].tapHint[lang]) || `${TEXT.page} ${current}`,
    noModel: `${TEXT.page} ${current} - ${TEXT.noModel}`,
  };
  $("#status").textContent = t[statusKey];
};

// 26. Free memory: dispose a scene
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

// 27. Show one page's model
const showPage = (n) => {
  current = n;
  const myToken = ++token;
  narrator.pause();
  background.pause();
  sfx.pause();
  sfx2.pause();
  if (holder) {
    if (mixer) {
      mixer.stopAllAction();
      mixer.uncacheRoot(holder);
    }
    scene.remove(holder);
    disposeScene(holder);
    holder = null;
    mixer = null;
    tapState = null;
    idleActs = [];
  }

  // 1. Highlight the selected page button
  document
    .querySelectorAll("#chips button")
    .forEach((b) => b.classList.toggle("on", +b.dataset.n === n));
  statusKey = "loading";
  renderStatus();
  const p = PAGES[n - 1];

  // 2. Load the model and start its animations
  loader.load(
    encodeURI(p.model),
    (gltf) => {
      if (myToken !== token) {
        disposeScene(gltf.scene);
        return;
      }
      const box = measureModel(gltf.scene, gltf.animations);
      const size = box.getSize(new THREE.Vector3()),
        center = box.getCenter(new THREE.Vector3());
      const k = 2.6 / Math.max(size.x, size.y, size.z, 0.001);
      gltf.scene.traverse((o) => {
        o.frustumCulled = false;
      });
      gltf.scene.position.sub(center);
      holder = new THREE.Group();
      holder.add(gltf.scene);
      holder.scale.setScalar(k);
      scene.add(holder);
      mixer = new THREE.AnimationMixer(holder);
      const wanted =
        Array.isArray(p.clips) && p.clips.length
          ? p.clips.map((c) => THREE.AnimationClip.findByName(gltf.animations, c)).filter(Boolean)
          : gltf.animations;
      console.log(
        "idle clips playing on this page:",
        wanted.map((c) => c.name),
      );
      wanted.forEach((clip) => mixer.clipAction(clip).play());
      idleActs = wanted.map((c) => mixer.clipAction(c));
      if (p.tap) {
        const idleActions = wanted.map((c) => mixer.clipAction(c));

        const stopNames = p.tap.stop || wanted.map((c) => c.name);
        const stopActions = wanted
          .filter((c) => stopNames.includes(c.name))
          .map((c) => mixer.clipAction(c));
        const tapActions = (p.tap.play || [])
          .map((c) => THREE.AnimationClip.findByName(gltf.animations, c))
          .filter(Boolean)
          .map((c) => {
            const a = mixer.clipAction(c),
              forever = (p.tap.keep || []).includes(c.name);
            a.setLoop(forever ? THREE.LoopRepeat : THREE.LoopOnce, Infinity);
            a.clampWhenFinished = !forever;
            a.keepGoing = forever;
            return a;
          });
        const heads = findHeads(gltf.scene);
        const bodies = findBodies(gltf.scene, heads);
        console.log("heads you can tap:", heads.length, "| bodies you can tap:", bodies.length);
        const clipNodes = new Set();
        (p.tap.play || [])
          .map((c) => THREE.AnimationClip.findByName(gltf.animations, c))
          .filter(Boolean)
          .forEach((clip) =>
            clip.tracks.forEach((t) =>
              clipNodes.add(THREE.PropertyBinding.parseTrackName(t.name).nodeName),
            ),
          );
        tapState = {
          clipNodes,
          stopActions,
          sfx: p.tap.sfx,
          sfx2: p.tap.sfx2,
          sfxVolume: p.tap.sfxVolume,
          sfx2Volume: p.tap.sfx2Volume,
          hit: p.tap.hit,
          headOnly: !!p.tap.head && heads.length > 0,
          heads,
          bodyOnly: !!p.tap.body,
          bodies,
          idleActions,
          tapActions,
          parts: box.parts,
          scene: gltf.scene,
        };
        mixer.addEventListener("finished", (e) => {
          if (!tapActions.includes(e.action)) return;
          const once = tapActions.filter((a) => !a.keepGoing);
          if (once.some((a) => a.isRunning())) return;
          once.forEach((a) => a.fadeOut(FADE_TIME));
          stopActions.forEach((a) => a.reset().fadeIn(FADE_TIME).play());
        });
      }
      camera.position.set(0, 1.2, 5.2);
      controls.target.set(0, 0, 0);
      controls.autoRotate = true;
      controls.minDistance = 2;
      controls.maxDistance = 10;
      statusKey = "ready";
      renderStatus();
      playSounds();
      preloadOtherPages();
    },
    undefined,
    () => {
      if (myToken !== token) return;
      statusKey = "noModel";
      renderStatus();
      playSounds();
    },
  );
};

// 28. Language: update screen text
const applyText = () => {
  document.documentElement.lang = lang === "ms" ? "ms" : "en";
  $("#lang-label").textContent = TEXT.name;
  $("#hint").textContent = TEXT.hint;
  $("#chips-title").textContent = TEXT.title;

  // 1. Start button
  $("#go").textContent = TEXT.start;
  $("#lang-btn").setAttribute("aria-label", TEXT.language);
  $("#home-btn").setAttribute("aria-label", TEXT.home);

  // 2. Replay button
  $("#replay-btn").setAttribute("aria-label", TEXT.replay);
  document
    .querySelectorAll("#lang-menu button")
    .forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  applyMute();
  renderStatus();
};

// 29. Camera background
const startCamera = () => {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
  navigator.mediaDevices
    .getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false })
    .then((stream) => {
      const v = $("#cam");
      v.srcObject = stream;
      v.style.display = "block";
      v.play().catch(() => {});
    })
    .catch(() => {});
};

// 30. Initialize buttons and render loop
const init = () => {
  // 1. Page buttons
  $("#chips").innerHTML = PAGES.map(
    (_, i) => `<button data-n="${i + 1}" aria-label="Page ${i + 1}">${i + 1}</button>`,
  ).join("");
  $("#chips").onclick = (e) => {
    const b = e.target.closest("button");
    if (b) showPage(+b.dataset.n);
  };

  // 2. Language menu
  const menu = $("#lang-menu"),
    langBtn = $("#lang-btn");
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
      lang = b.dataset.lang;
      TEXT = LANG_TEXT[lang];
      applyText();
      closeMenu();
      if (current) {
        narrator.pause();
        const p = PAGES[current - 1];
        if (p.narrator[lang]) {
          narrator.src = encodeURI(p.narrator[lang]);
          narrator.play().catch(() => {});
        }
      }
    };
  });
  document.addEventListener("pointerdown", (e) => {
    if (!e.target.closest(".langwrap")) closeMenu();
  });

  $("#replay-btn").onclick = () => {
    if (!current) return;
    if (!soundOn) {
      soundOn = true;
      applyMute();
    }
    sfx.pause();
    sfx2.pause();
    if (mixer) {
      mixer.stopAllAction();
      idleActs.forEach((a) => a.reset().setEffectiveWeight(1).play());
      mixer.update(0);
    }
    camera.position.set(0, 1.2, 5.2);
    controls.target.set(0, 0, 0);
    controls.autoRotate = true;
    playSounds();
  };
  $("#mute-btn").onclick = () => {
    soundOn = !soundOn;
    applyMute();
  };

  $("#go").onclick = () => {
    narrator.src = SILENT;
    narrator.play().catch(() => {});
    startCamera();
    $("#start").hidden = true;
    resize();
    showPage(START_PAGE);
  };

  // 3. The Start screen waits for a tap: get the decoder and page 1 ready meanwhile
  loader.dracoLoader.preload();
  fetchBytes(PAGES[START_PAGE - 1].model);

  // 4. First text and size
  applyText();
  resize();

  // 4. Render loop
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    if (mixer) mixer.update(clock.getDelta());
    else clock.getDelta();
    controls.update();
    renderer.render(scene, camera);
  });
};

// 31. Start when the page is loaded
document.addEventListener("DOMContentLoaded", init);
