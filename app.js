import * as THREE from 'three';
import { GLTFLoader } from './vendor/loaders/GLTFLoader.js';
import { OrbitControls } from './vendor/controls/OrbitControls.js';
import { RoomEnvironment } from './vendor/environments/RoomEnvironment.js';

/* ==================== Konfig & Paletten ==================== */
const SKIN_SWATCHES = ['#F6D4B8', '#F3C6A0', '#E6A578', '#C98A5C', '#9A623C', '#6E4329'];
const HAIR_SWATCHES = ['#4B2816', '#241C19', '#24304D', '#B87124', '#DFB64C', '#8C311A', '#9A3454', '#CFD5E0'];

const ANIME_PALETTES = [
  { name: 'KREVIO Classic', colors: { hemd: '#222530', aermel: '#DE2B33', jacke: '#DE2B33', saum: '#FFC72C', hose: '#26345C', bund: '#B51D28', schuh: '#FAFAFA', streif: '#DE2B33', akzent: '#FFC72C', extra1: '#FFC72C', extra2: '#26345C' } },
  { name: 'Cyber-Teal', colors: { hemd: '#F4F6FA', aermel: '#1E2433', jacke: '#1E2433', saum: '#2CD6C4', hose: '#171C28', bund: '#2CD6C4', schuh: '#1E2433', streif: '#2CD6C4', akzent: '#2CD6C4', extra1: '#2CD6C4', extra2: '#1E2433' } },
  { name: 'Solar-Dojo', colors: { hemd: '#2B4BA8', aermel: '#1D2B54', jacke: '#2B4BA8', saum: '#FAFAFA', hose: '#1E3168', bund: '#F5B727', schuh: '#FAFAFA', streif: '#F5B727', akzent: '#F5B727', extra1: '#DE2B33', extra2: '#1E3168' } },
  { name: 'Nacht-Haori', colors: { hemd: '#1E1B2E', aermel: '#4A2C7A', jacke: '#4A2C7A', saum: '#7CEAD7', hose: '#171624', bund: '#7CEAD7', schuh: '#1E1B2E', streif: '#7CEAD7', akzent: '#7CEAD7', extra1: '#7CEAD7', extra2: '#2E1E4A' } },
  { name: 'Himmels-Flieger', colors: { hemd: '#F6F0E4', aermel: '#4B97D8', jacke: '#4B97D8', saum: '#F6EEDC', hose: '#26345C', bund: '#7A4C2A', schuh: '#8A5A3C', streif: '#FFC72C', akzent: '#FFC72C', extra1: '#F6EEDC', extra2: '#7A4C2A' } },
  { name: 'Smaragd-Läufer', colors: { hemd: '#F4F5F0', aermel: '#1F9E64', jacke: '#1F9E64', saum: '#D7EC45', hose: '#252B36', bund: '#16784B', schuh: '#FAFAFA', streif: '#1F9E64', akzent: '#D7EC45', extra1: '#15754A', extra2: '#252B36' } },
  { name: 'Lumi Original', colors: { hemd: '#2FBFAE', aermel: '#2FBFAE', jacke: '#F6C330', saum: '#FFF6E6', hose: '#F6C330', bund: '#E5A91E', schuh: '#FFFFFF', streif: '#2FBFAE', akzent: '#FF7FB0', extra1: '#FF7FB0', extra2: '#2FBFAE' } },
  { name: 'Sternen-Lavendel', colors: { hemd: '#2E3B66', aermel: '#F4EFE4', jacke: '#A78BFA', saum: '#FFC72C', hose: '#2E3B66', bund: '#2E3B66', schuh: '#2A2A33', streif: '#A78BFA', akzent: '#FFC72C', extra1: '#FFC72C', extra2: '#2E3B66' } },
  { name: 'Pfirsich-Haori', colors: { hemd: '#1E6F78', aermel: '#F5989D', jacke: '#F5989D', saum: '#F6D365', hose: '#1E6F78', bund: '#F6D365', schuh: '#2A2A33', streif: '#F5989D', akzent: '#F6D365', extra1: '#F6D365', extra2: '#2A2A33' } },
  { name: 'Beeren-Tech', colors: { hemd: '#232836', aermel: '#232836', jacke: '#E8437F', saum: '#4CE8E0', hose: '#1B202C', bund: '#E8437F', schuh: '#232836', streif: '#E8437F', akzent: '#4CE8E0', extra1: '#E8437F', extra2: '#232836' } },
];

const COLOR_FIELDS = [
  { role: 'haut', label: 'Haut', swatches: SKIN_SWATCHES },
  { role: 'haar', label: 'Haare', swatches: HAIR_SWATCHES },
  { role: 'jacke', label: 'Jacke / Haori / Rock', swatches: ['#DE2B33', '#4B97D8', '#1F9E64', '#4A2C7A', '#F6C330', '#F5989D', '#A78BFA', '#222530', '#E8437F', '#D96B27'] },
  { role: 'hemd', label: 'Shirt innen', swatches: ['#222530', '#DE2B33', '#FAFAFA', '#2FBFAE', '#2B4BA8', '#1E6F78', '#2E3B66', '#F6C330'] },
  { role: 'aermel', label: 'Ärmel', swatches: ['#DE2B33', '#222530', '#4B97D8', '#1F9E64', '#4A2C7A', '#2FBFAE', '#F5989D', '#F4EFE4'] },
  { role: 'hose', label: 'Hose', swatches: ['#26345C', '#1B202C', '#3A3F4C', '#2B4BA8', '#2E5E57', '#6B4A32', '#F6C330', '#4A6A8C'] },
  { role: 'saum', label: 'Saum / Kragen', swatches: ['#FFC72C', '#FAFAFA', '#2CD6C4', '#DE2B33', '#FF7A59', '#D7EC45', '#1B202C'] },
  { role: 'extra1', label: 'Schal / Cape / Schleife', swatches: ['#FFC72C', '#DE2B33', '#2CD6C4', '#FF7A59', '#F6EEDC', '#1F9E64', '#A78BFA', '#E8437F'] },
  { role: 'extra2', label: 'Gürtel / Stiefel / Handschuhe', swatches: ['#26345C', '#6B4423', '#1B202C', '#DE2B33', '#2FBFAE', '#8A5A3C', '#FAFAFA'] },
  { role: 'schuh', label: 'Schuhe', swatches: ['#FAFAFA', '#23232B', '#DE2B33', '#7A4C2A', '#26345C', '#FF7A59'] },
  { role: 'akzent', label: 'Akzent / K-Zeichen', swatches: ['#FFC72C', '#FAFAFA', '#2CD6C4', '#DE2B33', '#FF7FB0', '#D7EC45'] },
];

const EXCLUSIVE_GROUPS = [
  ['stirnband', 'zauberhut', 'helm'],
  ['helm', 'brille', 'maske'],
  ['umhang', 'halbumhang'],
  ['schal', 'pelzkragen'],
  ['fliegerbrille', 'kragenschleife'],
  ['guertel', 'guertel_tasche'],
  ['schulter_links', 'schulter_beide'],
];

const HAIR_FORCE_PRIORITY = { glatze: 3, hut_kurz: 2, strubbel_band: 1 };

/* ==================== State ==================== */
let catalog = null;
const glbCache = new Map();
const loader = new GLTFLoader();

const state = {
  mode: 'studio', // 'studio' | 'jury'
  juryStep: 1,    // 1 = KREVI, 2 = Lumi, 3 = Ergebnis
  mood: 'studio',
  camPreset: 'front',
  presetId: 'krevi_street_shonen',
  body: 'krevi',
  kurz: false,
  hair: 'strubbel',
  savedHairBeforeForce: null,
  top: 'jacke',
  emblem: 'k_print',
  extras: new Set(['schal', 'guertel_tasche', 'handschuhe']),
  colors: {
    haut: '#E6A578', haar: '#5E3520', hemd: '#222530', aermel: '#DE2B33',
    jacke: '#DE2B33', saum: '#FFC72C', hose: '#26345C', bund: '#1B2233',
    schuh: '#FAFAFA', sohle: '#23232B', streif: '#DE2B33', akzent: '#FFC72C',
    extra1: '#FFC72C', extra2: '#26345C',
  },
};

const juryResult = {
  krevi: null, // { state, snapshotDataUrl, img }
  lumi: null,  // { state, snapshotDataUrl, img }
};

/* ==================== Draft-Speicher (behaelt KREVI & Lumi beim Wechseln + Reload) ==================== */
const DRAFTS_KEY = 'krevio_studio_drafts_v1';
const drafts = { krevi: null, lumi: null };

function serializeCharState() {
  return {
    presetId: state.presetId,
    body: state.body,
    kurz: state.kurz,
    hair: state.hair,
    savedHairBeforeForce: state.savedHairBeforeForce,
    top: state.top,
    emblem: state.emblem,
    extras: [...state.extras],
    colors: { ...state.colors },
  };
}

function saveActiveDraft() {
  if (!state.body) return;
  drafts[state.body] = serializeCharState();
  try {
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
  } catch {}
}

function loadSavedDrafts() {
  try {
    const raw = JSON.parse(localStorage.getItem(DRAFTS_KEY) || '{}');
    if (raw && raw.krevi) drafts.krevi = raw.krevi;
    if (raw && raw.lumi) drafts.lumi = raw.lumi;
  } catch {}
}

function restoreDraftOrPreset(bodyId, fallbackPresetId) {
  const saved = drafts[bodyId];
  if (!saved) {
    applyPreset(fallbackPresetId);
    return;
  }
  const bodyChanged = state.body !== bodyId;
  state.presetId = saved.presetId ?? null;
  state.body = bodyId;
  state.kurz = !!saved.kurz;
  state.hair = saved.hair || (bodyId === 'lumi' ? 'dutt' : 'strubbel');
  state.savedHairBeforeForce = saved.savedHairBeforeForce || null;
  state.top = saved.top || 'clean';
  state.emblem = saved.emblem || 'none';
  state.extras = new Set(saved.extras || []);
  state.colors = { ...state.colors, ...(saved.colors || {}) };
  if (bodyChanged) setCameraPreset(state.camPreset);
  renderUI();
  rebuildCharacter();
}

/* ==================== Three.js Scene Setup ==================== */
const canvas = document.getElementById('sceneCanvas');
const stageBox = document.getElementById('stageBox');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 0.94;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();

const pmrem = new THREE.PMREMGenerator(renderer);
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = envTex;
scene.environmentIntensity = 0.28;

const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.enablePan = false;
controls.minDistance = 4.2;
controls.maxDistance = 16;
controls.maxPolarAngle = Math.PI * 0.53;
controls.minPolarAngle = Math.PI * 0.15;

// KREVIO 3-Point Studio Lighting (abgestimmt auf Blender-Standardqualitaet: satt, weich, kein Ausbrennen)
const hemiLight = new THREE.HemisphereLight('#d6ecff', '#d6bc93', 0.68);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight('#fff5e4', 1.65);
keyLight.position.set(5.2, 9.2, 7.2);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.near = 1;
keyLight.shadow.camera.far = 24;
const d = 3.8;
keyLight.shadow.camera.left = -d;
keyLight.shadow.camera.right = d;
keyLight.shadow.camera.top = d;
keyLight.shadow.camera.bottom = -d;
keyLight.shadow.bias = -0.0002;
keyLight.shadow.normalBias = 0.018;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight('#b9dcff', 0.42);
fillLight.position.set(-6, 5, 4);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight('#ffe4b5', 0.55);
rimLight.position.set(-2.5, 6.5, -7);
scene.add(rimLight);

// Clean Studio Pedestal + weicher AO-Kontaktschatten unter beiden Schuhsohlen
const stageGroup = new THREE.Group();
scene.add(stageGroup);

const pedestalGeo = new THREE.CylinderGeometry(2.35, 2.55, 0.18, 64);
const pedestalMat = new THREE.MeshStandardMaterial({ color: '#ece1ce', roughness: 0.82, metalness: 0.0 });
const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
pedestal.position.y = -0.09;
pedestal.receiveShadow = true;
stageGroup.add(pedestal);

const aoCanvas = document.createElement('canvas');
aoCanvas.width = 256; aoCanvas.height = 256;
const aoCtx = aoCanvas.getContext('2d');
const aoGrad = aoCtx.createRadialGradient(128, 128, 12, 128, 128, 120);
aoGrad.addColorStop(0, 'rgba(38, 28, 16, 0.42)');
aoGrad.addColorStop(0.5, 'rgba(38, 28, 16, 0.20)');
aoGrad.addColorStop(1, 'rgba(38, 28, 16, 0)');
aoCtx.fillStyle = aoGrad;
aoCtx.fillRect(0, 0, 256, 256);
const aoTex = new THREE.CanvasTexture(aoCanvas);
const aoPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(3.2, 2.5),
  new THREE.MeshBasicMaterial({ map: aoTex, transparent: true, depthWrite: false })
);
aoPlane.rotation.x = -Math.PI / 2;
aoPlane.position.y = 0.006;
stageGroup.add(aoPlane);

const ringGeo = new THREE.RingGeometry(2.26, 2.34, 64);
const ringMat = new THREE.MeshBasicMaterial({ color: '#de2b33', side: THREE.DoubleSide, transparent: true, opacity: 0.24 });
const ring = new THREE.Mesh(ringGeo, ringMat);
ring.rotation.x = -Math.PI / 2;
ring.position.y = 0.004;
stageGroup.add(ring);

const characterRoot = new THREE.Group();
scene.add(characterRoot);

let currentBodyScene = null;
let loadedParts = [];
let buildCounter = 0;

/* ==================== Helpers ==================== */
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2400);
}

function lightenHex(hex, amount = 0.16) {
  const c = new THREE.Color(hex);
  const hsl = {};
  c.getHSL(hsl);
  c.setHSL(hsl.h, Math.min(1, hsl.s * 1.05), Math.min(0.92, hsl.l + amount));
  return '#' + c.getHexString();
}

function darkenHex(hex, amount = 0.12) {
  const c = new THREE.Color(hex);
  const hsl = {};
  c.getHSL(hsl);
  c.setHSL(hsl.h, hsl.s, Math.max(0.05, hsl.l - amount));
  return '#' + c.getHexString();
}

async function loadGlb(url) {
  if (!glbCache.has(url)) {
    const p = new Promise((resolve, reject) => {
      loader.load(url, (gltf) => resolve(gltf.scene), undefined, reject);
    });
    glbCache.set(url, p);
  }
  const tpl = await glbCache.get(url);
  const clone = tpl.clone(true);
  // Clone materials so recoloring never mutates cached templates
  clone.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
      if (Array.isArray(obj.material)) {
        obj.material = obj.material.map((m) => m.clone());
      } else if (obj.material) {
        obj.material = obj.material.clone();
      }
    }
  });
  return clone;
}

function effectiveHairId() {
  let forced = null;
  let bestPrio = -1;
  for (const ex of catalog.extras) {
    if (state.extras.has(ex.id) && ex.forcesHair) {
      const p = HAIR_FORCE_PRIORITY[ex.forcesHair] || 0;
      if (p > bestPrio) {
        bestPrio = p;
        forced = ex.forcesHair;
      }
    }
  }
  return forced || state.hair;
}

function hairFileFor(hairId) {
  if (hairId === 'glatze') return null;
  if (catalog.extraHairs && catalog.extraHairs[hairId]) return catalog.extraHairs[hairId];
  const h = catalog.hairs.find((x) => x.id === hairId);
  return h ? h.file : null;
}

/* ==================== Build & Recolor 3D Character ==================== */
function applyColors() {
  const hasGloves = state.extras.has('handschuhe');
  const hasBoots = state.extras.has('stiefel');
  const c = state.colors;
  const derived = {
    haut: c.haut,
    hand: hasGloves ? c.extra2 : c.haut,
    haar: c.haar,
    haar2: lightenHex(c.haar, 0.045),
    rumpf: ['hoodie', 'clean', 'jacke', 'stehkragen'].includes(state.top) ? c.jacke : c.hemd,
    hemd: c.hemd,
    aermel: c.aermel,
    jacke: c.jacke,
    saum: c.saum,
    hose: c.hose,
    bund: state.top === 'hoodie' || state.top === 'clean' ? darkenHex(c.jacke, 0.08) : c.bund,
    schuh: hasBoots ? c.extra2 : c.schuh,
    sohle: c.sohle || '#23232B',
    streif: c.streif,
    akzent: c.akzent,
    extra1: c.extra1,
    extra2: c.extra2,
    metall: '#D5DDE6',
    wangen: '#F0987A',
    augen: '#181820',
    weiss: '#FFFFFF',
    glas: '#5FC6EE',
  };

  characterRoot.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    let isSneakerStripe = false;
    for (const m of mats) {
      if (!m.name || !m.name.startsWith('role__')) continue;
      const role = m.name.slice(6).replace(/\.\d+$/, '');
      if (role === 'streif') isSneakerStripe = true;
      if (derived[role]) {
        m.color.set(derived[role]);
        // Weiches Toy-Satin-Finish wie im KREVIO-Blender-Render (kein ueberbelichtetes Plastik)
        if (role === 'haut' || role === 'hand') { m.roughness = 0.56; m.metalness = 0.0; }
        else if (role === 'haar' || role === 'haar2') { m.roughness = 0.52; m.metalness = 0.0; }
        else if (role === 'schuh' || role === 'sohle') { m.roughness = 0.48; m.metalness = 0.0; }
        else if (role === 'glas') { m.roughness = 0.14; m.metalness = 0.15; }
        else if (role === 'metall') { m.roughness = 0.30; m.metalness = 0.50; }
        else if (role === 'akzent') { m.roughness = 0.44; m.metalness = 0.15; }
        else if (role === 'augen' || role === 'weiss' || role === 'wangen') { m.roughness = 0.50; m.metalness = 0.0; }
        else { m.roughness = 0.62; m.metalness = 0.0; }
      }
    }
    // Bei aktiven Stiefeln den schraegen Basis-Sneaker-Streifen ausblenden (0 Clipping!)
    if (isSneakerStripe) obj.visible = !hasBoots;
  });

  // Kontaktschatten an Figur-Groesse anpassen
  aoPlane.scale.setScalar(state.body === 'lumi' ? 0.65 : 1.0);
  saveActiveDraft();
}

async function rebuildCharacter() {
  const myId = ++buildCounter;
  const bodyMeta = catalog.bodies.find((b) => b.id === state.body);
  const bodyUrl = state.kurz ? bodyMeta.kurz : bodyMeta.lang;

  // Prepare list of parts to load in parallel
  const jobs = [{ kind: 'body', url: bodyUrl }];

  const effHair = effectiveHairId();
  const hUrl = hairFileFor(effHair);
  if (hUrl) jobs.push({ kind: 'part', anchor: 'ANCHOR_kopf', url: hUrl });

  const topMeta = catalog.tops.find((t) => t.id === state.top);
  if (topMeta && topMeta.file) jobs.push({ kind: 'part', anchor: topMeta.anchor, url: topMeta.file });

  const embMeta = catalog.emblems.find((e) => e.id === state.emblem);
  if (embMeta && embMeta.file) jobs.push({ kind: 'part', anchor: embMeta.anchor, url: embMeta.file });

  for (const exId of state.extras) {
    const ex = catalog.extras.find((x) => x.id === exId);
    if (!ex) continue;
    if (ex.files) {
      for (const [anc, url] of Object.entries(ex.files)) {
        jobs.push({ kind: 'part', anchor: anc, url });
      }
    } else if (ex.file) {
      jobs.push({ kind: 'part', anchor: ex.anchor, url: ex.file });
    }
  }

  const results = await Promise.all(jobs.map(async (j) => ({ ...j, obj: await loadGlb(j.url) })));
  if (myId !== buildCounter) return; // stale rebuild

  // Clear previous character
  while (characterRoot.children.length) {
    characterRoot.remove(characterRoot.children[0]);
  }
  loadedParts = [];

  const bodyRes = results.find((r) => r.kind === 'body');
  currentBodyScene = bodyRes.obj;
  // Blender Figur schaut nach -Y, in Three.js Y-up ist das +Z (direkt zur Kamera!)
  characterRoot.add(currentBodyScene);

  for (const r of results) {
    if (r.kind !== 'part') continue;
    const anchor = currentBodyScene.getObjectByName(r.anchor);
    if (anchor) {
      anchor.add(r.obj);
      loadedParts.push(r.obj);
    } else {
      currentBodyScene.add(r.obj);
    }
  }

  applyColors();
  saveActiveDraft();
  document.getElementById('loadingOverlay').classList.add('hidden');
  document.getElementById('charPill').textContent = `${bodyMeta.label} · ${bodyMeta.sub}`;
}

/* ==================== Camera & Moods ==================== */
function setCameraPreset(preset, instant = false) {
  state.camPreset = preset;
  document.querySelectorAll('.cam-bar .hud-chip').forEach((b) => b.classList.toggle('active', b.dataset.cam === preset));
  const bodyMeta = catalog ? catalog.bodies.find((b) => b.id === state.body) : { camY: 2.75, camDist: 9.6 };
  const y = bodyMeta.camY;
  const dist = bodyMeta.camDist;

  const targets = {
    front: [0, y + 0.15, dist],
    hero: [dist * 0.42, y - 0.15, dist * 0.88],
    side: [dist * 0.96, y + 0.1, dist * 0.18],
    back: [0, y + 0.25, -dist],
  };
  const p = targets[preset] || targets.front;
  camera.position.set(p[0], p[1], p[2]);
  controls.target.set(0, y, 0);
  controls.update();
  if (instant) renderer.render(scene, camera);
}

function setMood(mood) {
  state.mood = mood;
  stageBox.classList.remove('mood-tag', 'mood-nacht');
  if (mood === 'tag') {
    stageBox.classList.add('mood-tag');
    keyLight.color.set('#fff8eb'); keyLight.intensity = 1.95;
    hemiLight.color.set('#cceeff'); hemiLight.groundColor.set('#cdb68c'); hemiLight.intensity = 0.80;
    rimLight.color.set('#ffffff'); rimLight.intensity = 0.55;
    pedestalMat.color.set('#e5d7be');
  } else if (mood === 'nacht') {
    stageBox.classList.add('mood-nacht');
    keyLight.color.set('#d8e6ff'); keyLight.intensity = 1.65;
    hemiLight.color.set('#5876c4'); hemiLight.groundColor.set('#1a2038'); hemiLight.intensity = 0.85;
    rimLight.color.set('#ffc72c'); rimLight.intensity = 2.2;
    pedestalMat.color.set('#222a45');
  } else {
    keyLight.color.set('#fff5e4'); keyLight.intensity = 1.65;
    hemiLight.color.set('#d6ecff'); hemiLight.groundColor.set('#d6bc93'); hemiLight.intensity = 0.68;
    rimLight.color.set('#ffe4b5'); rimLight.intensity = 0.55;
    pedestalMat.color.set('#ece1ce');
  }
  document.querySelectorAll('.mood-bar .hud-chip').forEach((b) => b.classList.toggle('active', b.dataset.mood === mood));
}

function resizeRenderer() {
  const w = stageBox.clientWidth || 600;
  const h = stageBox.clientHeight || 500;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  // Sanftes lebendiges Atmen (ohne unruhig zu wirken)
  characterRoot.position.y = Math.sin(t * 2.1) * 0.018;
  controls.update();
  renderer.render(scene, camera);
}

/* ==================== Presets & State Actions ==================== */
function applyPreset(presetId) {
  const p = catalog.presets.find((x) => x.id === presetId);
  if (!p) return;
  const bodyChanged = state.body !== p.body;
  state.presetId = p.id;
  state.body = p.body;
  state.kurz = !!p.kurz;
  state.hair = p.hair;
  state.top = p.top;
  state.emblem = p.emblem;
  state.extras = new Set(p.extras);
  state.colors = { ...state.colors, ...p.colors };
  if (bodyChanged) setCameraPreset(state.camPreset);
  renderUI();
  rebuildCharacter();
}

function toggleExtra(exId) {
  if (state.extras.has(exId)) {
    state.extras.delete(exId);
    if (state.savedHairBeforeForce && !catalog.extras.some((x) => state.extras.has(x.id) && x.forcesHair)) {
      state.hair = state.savedHairBeforeForce;
      state.savedHairBeforeForce = null;
    }
  } else {
    for (const grp of EXCLUSIVE_GROUPS) {
      if (grp.includes(exId)) grp.forEach((other) => state.extras.delete(other));
    }
    const meta = catalog.extras.find((x) => x.id === exId);
    if (meta && meta.forcesHair && !state.savedHairBeforeForce) {
      state.savedHairBeforeForce = state.hair;
    }
    state.extras.add(exId);
  }
  state.presetId = null;
  renderUI();
  rebuildCharacter();
}

function randomizeLook() {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const pal = pick(ANIME_PALETTES);
  state.presetId = null;
  state.hair = pick(catalog.hairs.filter((h) => h.id !== 'glatze')).id;
  state.top = pick(catalog.tops).id;
  state.emblem = state.body === 'krevi' ? pick(['none', 'k_print', 'k_wappen']) : 'none';
  state.kurz = Math.random() < 0.25;
  state.extras = new Set();
  const pool = catalog.extras.filter((e) => !['helm', 'zauberhut', 'robe'].includes(e.id));
  const count = 1 + Math.floor(Math.random() * 3);
  for (let i = 0; i < count; i++) {
    const ex = pick(pool);
    toggleExtra(ex.id);
  }
  state.colors = { ...state.colors, ...pal.colors };
  renderUI();
  rebuildCharacter();
  showToast(`Zufallslook: ${pal.name}`);
}

/* ==================== UI Rendering ==================== */
function renderUI() {
  // Body cards
  const bodyGrid = document.getElementById('bodyGrid');
  bodyGrid.innerHTML = catalog.bodies.map((b) => `
    <button type="button" class="body-card ${state.body === b.id ? 'active' : ''}" data-body="${b.id}">
      <strong>${b.label}</strong>
      <span>${b.sub}</span>
    </button>
  `).join('');
  bodyGrid.querySelectorAll('.body-card').forEach((btn) => {
    btn.onclick = () => {
      if (state.body === btn.dataset.body) return;
      saveActiveDraft();
      const fallback = btn.dataset.body === 'lumi' ? 'lumi_classic' : 'krevi_street_shonen';
      restoreDraftOrPreset(btn.dataset.body, fallback);
    };
  });

  document.getElementById('chkKurz').checked = state.kurz;
  document.getElementById('chkKurzJury').checked = state.kurz;

  // Presets (in Jury mode, filter to active character!)
  const visiblePresets = state.mode === 'jury'
    ? catalog.presets.filter((p) => p.body === state.body)
    : catalog.presets;
  const presetGrid = document.getElementById('presetGrid');
  presetGrid.innerHTML = visiblePresets.map((p) => `
    <button type="button" class="preset-card ${state.presetId === p.id ? 'active' : ''}" data-preset="${p.id}">
      <span class="preset-title">${p.label}</span>
      <span class="preset-dots">
        <i style="background:${p.colors.jacke}"></i>
        <i style="background:${p.colors.hemd}"></i>
        <i style="background:${p.colors.saum}"></i>
        <i style="background:${p.colors.hose}"></i>
      </span>
    </button>
  `).join('');
  presetGrid.querySelectorAll('.preset-card').forEach((btn) => {
    btn.onclick = () => applyPreset(btn.dataset.preset);
  });

  // Hair
  const effHair = effectiveHairId();
  const hairLocked = effHair !== state.hair;
  document.getElementById('hairLockNote').textContent = hairLocked ? 'Automatisch an Kopfbedeckung angepasst' : '';
  const hairGrid = document.getElementById('hairGrid');
  hairGrid.innerHTML = catalog.hairs.map((h) => `
    <button type="button" class="choice-btn ${effHair === h.id ? 'active' : ''}" data-hair="${h.id}">${h.label}</button>
  `).join('');
  hairGrid.querySelectorAll('.choice-btn').forEach((btn) => {
    btn.onclick = () => {
      // Remove any forcing headgear if user manually picks hair
      catalog.extras.forEach((x) => { if (x.forcesHair) state.extras.delete(x.id); });
      state.savedHairBeforeForce = null;
      state.hair = btn.dataset.hair;
      state.presetId = null;
      renderUI();
      rebuildCharacter();
    };
  });

  // Quick hair color swatches
  const qHair = document.getElementById('quickHairSwatches');
  qHair.innerHTML = HAIR_SWATCHES.map((hex) => `
    <button type="button" class="swatch ${state.colors.haar.toLowerCase() === hex.toLowerCase() ? 'active' : ''}" style="background:${hex}" data-hex="${hex}" aria-label="Haarfarbe ${hex}"></button>
  `).join('');
  qHair.querySelectorAll('.swatch').forEach((btn) => {
    btn.onclick = () => {
      state.colors.haar = btn.dataset.hex;
      applyColors();
      renderUI();
    };
  });

  // Tops
  const topGrid = document.getElementById('topGrid');
  topGrid.innerHTML = catalog.tops.map((t) => `
    <button type="button" class="choice-btn ${state.top === t.id ? 'active' : ''}" data-top="${t.id}">${t.label}</button>
  `).join('');
  topGrid.querySelectorAll('.choice-btn').forEach((btn) => {
    btn.onclick = () => {
      state.top = btn.dataset.top;
      state.presetId = null;
      renderUI();
      rebuildCharacter();
    };
  });

  // Emblems
  const emblemGrid = document.getElementById('emblemGrid');
  emblemGrid.innerHTML = catalog.emblems.map((e) => `
    <button type="button" class="choice-btn ${state.emblem === e.id ? 'active' : ''}" data-emblem="${e.id}">${e.label}</button>
  `).join('');
  emblemGrid.querySelectorAll('.choice-btn').forEach((btn) => {
    btn.onclick = () => {
      state.emblem = btn.dataset.emblem;
      state.presetId = null;
      renderUI();
      rebuildCharacter();
    };
  });

  // Extras grouped by category
  const cats = [...new Set(catalog.extras.map((e) => e.cat))];
  const exContainer = document.getElementById('extrasContainer');
  exContainer.innerHTML = cats.map((cat) => {
    const items = catalog.extras.filter((e) => e.cat === cat);
    return `
      <div class="extra-cat-title">${cat}</div>
      <div class="choice-grid">
        ${items.map((e) => `<button type="button" class="choice-btn ${state.extras.has(e.id) ? 'active' : ''}" data-extra="${e.id}">${e.label}</button>`).join('')}
      </div>
    `;
  }).join('');
  exContainer.querySelectorAll('.choice-btn').forEach((btn) => {
    btn.onclick = () => toggleExtra(btn.dataset.extra);
  });

  // Palettes
  const palGrid = document.getElementById('paletteGrid');
  palGrid.innerHTML = ANIME_PALETTES.map((pal, idx) => `
    <button type="button" class="palette-btn" data-pal="${idx}">
      <span>${pal.name}</span>
      <div class="palette-strip">
        <i style="background:${pal.colors.jacke}"></i>
        <i style="background:${pal.colors.hemd}"></i>
        <i style="background:${pal.colors.saum}"></i>
        <i style="background:${pal.colors.hose}"></i>
        <i style="background:${pal.colors.extra1}"></i>
      </div>
    </button>
  `).join('');
  palGrid.querySelectorAll('.palette-btn').forEach((btn) => {
    btn.onclick = () => {
      const pal = ANIME_PALETTES[Number(btn.dataset.pal)];
      state.colors = { ...state.colors, ...pal.colors };
      state.presetId = null;
      applyColors();
      renderUI();
      showToast(`Palette „${pal.name}“ angewendet`);
    };
  });

  // Individual color rows
  const colorBox = document.getElementById('colorControls');
  colorBox.innerHTML = COLOR_FIELDS.map((f) => {
    const cur = (state.colors[f.role] || '#cccccc').toUpperCase();
    return `
      <div class="color-row">
        <div class="color-row-top">
          <span>${f.label}</span>
          <label class="color-picker-wrap">
            <span>${cur}</span>
            <input type="color" value="${cur}" data-role="${f.role}" />
          </label>
        </div>
        <div class="swatch-row">
          ${f.swatches.map((hex) => `<button type="button" class="swatch ${cur === hex.toUpperCase() ? 'active' : ''}" style="background:${hex}" data-role="${f.role}" data-hex="${hex}"></button>`).join('')}
        </div>
      </div>
    `;
  }).join('');

  colorBox.querySelectorAll('.swatch').forEach((btn) => {
    btn.onclick = () => {
      state.colors[btn.dataset.role] = btn.dataset.hex;
      applyColors();
      renderUI();
    };
  });
  colorBox.querySelectorAll('input[type="color"]').forEach((inp) => {
    inp.oninput = () => {
      state.colors[inp.dataset.role] = inp.value;
      applyColors();
      inp.previousElementSibling.textContent = inp.value.toUpperCase();
    };
  });
}

/* ==================== Snapshot & Kit-Code Export ==================== */
function captureCleanSnapshot(cam = 'front') {
  const prevPos = camera.position.clone();
  const prevTarget = controls.target.clone();
  const prevY = characterRoot.position.y;
  characterRoot.position.y = 0;
  setCameraPreset(cam, true);
  const dataUrl = renderer.domElement.toDataURL('image/png');
  camera.position.copy(prevPos);
  controls.target.copy(prevTarget);
  characterRoot.position.y = prevY;
  controls.update();
  return dataUrl;
}

function downloadDataUrl(dataUrl, filename) {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  a.click();
}

function summarizeState(st) {
  const h = catalog.hairs.find((x) => x.id === st.hair)?.label || st.hair;
  const t = catalog.tops.find((x) => x.id === st.top)?.label || st.top;
  const emb = catalog.emblems.find((x) => x.id === st.emblem)?.label || 'Keins';
  const ex = [...st.extras].map((id) => catalog.extras.find((x) => x.id === id)?.label || id);
  return {
    hair: h,
    top: t,
    emblem: emb,
    extras: ex.length ? ex.join(', ') : 'Keine',
    kurz: st.kurz ? 'Kurze Ärmel' : 'Lange Ärmel',
    colors: st.colors,
  };
}

function generatePythonKitCode() {
  const c = state.colors;
  const effHair = effectiveHairId();
  const teile = [];

  if (state.top === 'haori') teile.push(`("haori", dict(farbe="${c.jacke}", saum="${c.saum}", futter="${c.saum}"))`);
  if (state.top === 'wickel_gi') teile.push(`("wickel_gi", dict(farbe="${c.jacke}", rand="${c.saum}", obi="${c.akzent}"))`);
  if (state.top === 'stehkragen') teile.push(`("stehkragen", dict(farbe="${c.jacke}", innen="${c.saum}", knoepfe="${c.akzent}"))`);
  if (state.top === 'brustpanzer') teile.push(`("brustpanzer", dict(farbe="${c.jacke}", rand="${c.saum}", zeichen=None))`);
  if (state.emblem === 'k_wappen') teile.push(`("wappen", dict(zeichen="K", farbe="${c.akzent}", grund="${c.extra2}", rand="${c.akzent}", form="rund"))`);

  const mapTeil = {
    schal: `("schal", dict(farbe="${c.extra1}", lang=1.45, enden=2))`,
    umhang: `("umhang", dict(farbe="${c.extra1}", futter="${c.extra2}", saum="${c.akzent}"))`,
    halbumhang: `("umhang", dict(farbe="${c.extra1}", futter="${c.extra2}", oben=0.50, unten=1.0, mitte=0.32, lang=2.65, spangen="${c.akzent}", passe=False))`,
    pelzkragen: `("pelzkragen", dict(farbe="${c.extra1}", dick=1.0))`,
    fliegerbrille: `("fliegerbrille", dict(farbe="${c.extra2}", rand="${c.akzent}"))`,
    kragenschleife: `("kragenschleife", dict(farbe="${c.extra1}", rand="${c.akzent}"))`,
    schaerpe: `("schaerpe", dict(farbe="${c.extra1}", rand="${c.akzent}"))`,
    guertel: `("guertel", dict(farbe="${c.extra2}", schnalle="${c.akzent}"))`,
    guertel_tasche: `("guertel", dict(farbe="${c.extra2}", schnalle="${c.akzent}", tasche="${c.extra2}"))`,
    schulter_links: `("schulterpanzer", dict(farbe="${c.extra2}", rand="${c.akzent}", gross=1.05, lagen=2, seiten="L"))`,
    schulter_beide: `("schulterpanzer", dict(farbe="${c.extra2}", rand="${c.akzent}", gross=0.85, lagen=1, seiten="LR"))`,
    handschuhe: `("handschuhe", dict(farbe="${c.extra2}", rand="${c.akzent}"))`,
    stiefel: `("stiefel", dict(farbe="${c.extra2}", rand="${c.akzent}", hoch=0.44))`,
    robe: `("robe", dict(farbe="${c.extra1}", saum="${c.akzent}", futter="${c.extra2}"))`,
    stirnband: `("stirnband", dict(farbe="${c.extra1}", lang=1.45))`,
    maske: `("maske", dict(farbe="${c.extra2}"))`,
    zauberhut: `("zauberhut", dict(farbe="${c.extra1}", band="${c.akzent}", stern="${c.akzent}"))`,
    helm: `("helm", dict(farbe="#C9D3DE", rand="${c.akzent}", busch="${c.extra1}"))`,
  };
  for (const id of state.extras) {
    if (mapTeil[id]) teile.push(mapTeil[id]);
  }

  const lines = [
    `# KREVIO Character Studio Export (${state.body.toUpperCase()})`,
    `FIGUR_ENTWURF = dict(`,
    `    name="${state.body === 'lumi' ? 'Lumi_Neu' : 'KREVI_Neu'}",`,
    `    haut="${c.haut}", haar="${c.haar}", haar2="${lightenHex(c.haar, 0.10)}",`,
    `    kopf="${effHair}",`,
    `    hemd="${state.top === 'hoodie' || state.top === 'clean' ? c.jacke : c.hemd}",`,
    `    aermel="${c.aermel}", hose="${c.hose}", bund="${c.bund}",`,
    `    schuh="${c.schuh}", sohle="${c.sohle || '#23232B'}", streif="${c.streif}",`,
    `    kurz=${state.kurz ? 'True' : 'False'}, kapuze=${state.top === 'hoodie' ? 'True' : 'False'},`,
    `    wangen="#F0987A", druck=None,`,
  ];
  if (state.top === 'jacke') lines.push(`    jacke="${c.jacke}", saum="${c.saum}",`);
  if (state.top === 'streifen') lines.push(`    streifen="${c.jacke}",`);
  if (state.top === 'latz') lines.push(`    latz="${c.jacke}",`);
  if (state.top === 'schuerze') lines.push(`    schuerze="${c.jacke}",`);
  if (state.top === 'rock') lines.push(`    rock="${c.jacke}",`);
  if (state.emblem === 'k_print') lines.push(`    abzeichen="K", abz_farbe="${c.akzent}", abz_groesse=1.35, abz_pos=(0, 1.02),`);
  if (state.extras.has('brille')) lines.push(`    brille="${c.extra2}",`);
  if (state.body === 'lumi') lines.push(`    wimpern=True,  # mit familie.FamFigur(..., rolle="lumi")`);
  if (teile.length) {
    lines.push(`    teile=[`);
    for (const t of teile) lines.push(`        ${t},`);
    lines.push(`    ],`);
  }
  lines.push(`)`);
  return lines.join('\n');
}

/* ==================== Kinder-Jury Modus ==================== */
function setMode(mode, fromInit = false) {
  state.mode = mode;
  document.getElementById('btnModeStudio').classList.toggle('active', mode === 'studio');
  document.getElementById('btnModeJury').classList.toggle('active', mode === 'jury');
  document.querySelectorAll('.studio-only').forEach((el) => el.classList.toggle('hidden', mode !== 'studio'));
  document.querySelectorAll('.jury-only').forEach((el) => el.classList.toggle('hidden', mode !== 'jury'));
  document.getElementById('juryBanner').classList.toggle('hidden', mode !== 'jury');
  document.getElementById('modeSubtitle').textContent = mode === 'jury'
    ? 'Kinder-Jury: Bau deinen Lieblings-KREVI und deine Lieblings-Lumi!'
    : '3D Baukasten direkt aus dem Blender-Kit';

  if (mode === 'jury') {
    if (!fromInit) saveActiveDraft();
    startJuryStep(state.body === 'lumi' && juryResult.krevi ? 2 : 1);
  } else {
    document.getElementById('juryModal').classList.add('hidden');
    renderUI();
  }
}

function setModeSwitchVisible(visible) {
  const sw = document.querySelector('.mode-switch');
  if (sw) sw.classList.toggle('hidden', !visible);
}

function captureCurrentForJury(slot, onDone) {
  saveActiveDraft();
  const dataUrl = captureCleanSnapshot('hero');
  const img = new Image();
  img.onload = () => {
    juryResult[slot] = { state: snapshotCurrentStateClone(), dataUrl, img };
    if (onDone) onDone();
  };
  img.src = dataUrl;
}

function startJuryStep(step) {
  state.juryStep = step;
  const p1 = document.getElementById('juryPill1');
  const p2 = document.getElementById('juryPill2');
  const p3 = document.getElementById('juryPill3');
  const hint = document.getElementById('juryHint');
  const btn = document.getElementById('btnJuryNext');
  const backBtn = document.getElementById('btnJuryBack');

  p1.className = 'jury-pill' + (step === 1 ? ' active' : ' done');
  p2.className = 'jury-pill' + (step === 2 ? ' active' : (step > 2 || juryResult.lumi) ? ' done' : '');
  p3.className = 'jury-pill' + (step === 3 ? ' active' : '');
  backBtn.classList.toggle('hidden', step !== 2);

  if (step === 1) {
    document.getElementById('juryModal').classList.add('hidden');
    hint.textContent = 'Schritt 1: Bau dir deinen coolsten KREVI zusammen!';
    btn.textContent = 'KREVI fertig → Weiter zu Lumi';
    restoreDraftOrPreset('krevi', 'krevi_street_shonen');
  } else if (step === 2) {
    document.getElementById('juryModal').classList.add('hidden');
    hint.textContent = 'Schritt 2: Jetzt bau deine coolste kleine Schwester (Lumi)!';
    btn.textContent = 'Lumi fertig → Jury-Karte zeigen';
    restoreDraftOrPreset('lumi', 'lumi_akademie');
  } else if (step === 3) {
    openJuryModal();
  }
}

function snapshotCurrentStateClone() {
  return {
    body: state.body,
    kurz: state.kurz,
    hair: effectiveHairId(),
    top: state.top,
    emblem: state.emblem,
    extras: new Set(state.extras),
    colors: { ...state.colors },
  };
}

function renderJuryCardCanvas() {
  const c = document.getElementById('juryCardCanvas');
  const ctx = c.getContext('2d');
  const W = c.width, H = c.height;
  const kidName = (document.getElementById('juryNameInput').value || '').trim() || 'Geheimer Designer';
  const idea = (document.getElementById('juryIdeaInput').value || '').trim();

  // Warm Studio Card Background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#fbf6ec');
  bg.addColorStop(1, '#eee2cc');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Top red bar
  ctx.fillStyle = '#de2b33';
  ctx.fillRect(0, 0, W, 112);

  // K badge
  ctx.fillStyle = '#f5b727';
  ctx.beginPath();
  ctx.roundRect(34, 24, 64, 64, 16);
  ctx.fill();
  ctx.fillStyle = '#de2b33';
  ctx.font = '900 40px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('K', 66, 70);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 34px "Segoe UI", sans-serif';
  ctx.fillText(`ANIME-JURY-KARTE · ${kidName.toUpperCase()}`, 120, 62);
  ctx.fillStyle = '#ffe5b0';
  ctx.font = '700 20px "Segoe UI", sans-serif';
  ctx.fillText('Meine Lieblings-Outfits für KREVI & Lumi', 120, 92);

  const drawSlot = (entry, x, title) => {
    const cardW = 640, cardH = 620, y = 140;
    ctx.fillStyle = '#fffdf8';
    ctx.strokeStyle = '#dfd0b8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 24);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1b202c';
    ctx.font = '900 26px "Segoe UI", sans-serif';
    ctx.fillText(title, x + 26, y + 44);

    if (entry && entry.img) {
      const img = entry.img;
      const boxW = cardW - 44, boxH = 420;
      const scale = Math.min(boxW / img.width, boxH / img.height);
      const dw = img.width * scale, dh = img.height * scale;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x + 22, y + 60, boxW, boxH, 16);
      ctx.clip();
      ctx.fillStyle = '#f3eadb';
      ctx.fillRect(x + 22, y + 60, boxW, boxH);
      ctx.drawImage(img, x + 22 + (boxW - dw) / 2, y + 60 + (boxH - dh) / 2, dw, dh);
      ctx.restore();
    }

    if (entry) {
      const sum = summarizeState(entry.state);
      ctx.fillStyle = '#1b202c';
      ctx.font = '800 19px "Segoe UI", sans-serif';
      ctx.fillText(`Outfit: ${sum.top} · Frisur: ${sum.hair}`, x + 26, y + 518);
      ctx.fillStyle = '#5e6678';
      ctx.font = '700 17px "Segoe UI", sans-serif';
      const exText = `Extras: ${sum.extras}`;
      ctx.fillText(exText.length > 62 ? exText.slice(0, 59) + '…' : exText, x + 26, y + 548);

      // Color dots
      const dots = [sum.colors.jacke, sum.colors.hemd, sum.colors.saum, sum.colors.hose, sum.colors.extra1, sum.colors.extra2];
      dots.forEach((hex, idx) => {
        ctx.fillStyle = hex;
        ctx.beginPath();
        ctx.arc(x + 38 + idx * 34, y + 584, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.2)';
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    }
  };

  drawSlot(juryResult.krevi, 40, 'KREVI (Protagonist)');
  drawSlot(juryResult.lumi, 720, 'LUMI (Kleine Schwester)');

  // Footer / Idea
  ctx.fillStyle = '#1b202c';
  ctx.font = '800 20px "Segoe UI", sans-serif';
  ctx.fillText(idea ? `Extra-Idee: „${idea}“` : 'Erstellt mit dem KREVIO 3D Character Studio', 42, 816);
}

function buildJurySummaryText() {
  const kidName = (document.getElementById('juryNameInput').value || '').trim() || 'Kind';
  const idea = (document.getElementById('juryIdeaInput').value || '').trim();
  const k = juryResult.krevi ? summarizeState(juryResult.krevi.state) : null;
  const l = juryResult.lumi ? summarizeState(juryResult.lumi.state) : null;
  const lines = [`⭐ Anime-Jury von ${kidName}:`];
  if (k) {
    lines.push(`• KREVI: ${k.top} (${k.kurz}), Frisur: ${k.hair}, Zeichen: ${k.emblem}, Extras: ${k.extras}`);
    lines.push(`  Farben: Jacke ${k.colors.jacke}, Shirt ${k.colors.hemd}, Hose ${k.colors.hose}, Extra ${k.colors.extra1}`);
  }
  if (l) {
    lines.push(`• LUMI: ${l.top} (${l.kurz}), Frisur: ${l.hair}, Extras: ${l.extras}`);
    lines.push(`  Farben: Outfit ${l.colors.jacke}, Shirt ${l.colors.hemd}, Hose ${l.colors.hose}, Extra ${l.colors.extra1}`);
  }
  if (idea) lines.push(`• Extra-Idee: ${idea}`);
  return lines.join('\n');
}

function loadSavedVotes() {
  try { return JSON.parse(localStorage.getItem('krevio_jury_votes') || '[]'); }
  catch { return []; }
}

function saveCurrentVoteLocally() {
  const txt = buildJurySummaryText();
  const kidName = (document.getElementById('juryNameInput').value || '').trim() || 'Kind';
  const votes = loadSavedVotes();
  votes.push({ name: kidName, text: txt, time: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) });
  localStorage.setItem('krevio_jury_votes', JSON.stringify(votes));
  renderSavedVotes();
}

function renderSavedVotes() {
  const votes = loadSavedVotes();
  const box = document.getElementById('savedEntriesBox');
  const list = document.getElementById('savedEntriesList');
  if (!votes.length) {
    box.classList.add('hidden');
    return;
  }
  box.classList.remove('hidden');
  document.getElementById('savedEntriesTitle').textContent = `Gesammelte Stimmen auf diesem Gerät (${votes.length})`;
  list.innerHTML = votes.map((v) => `<div class="saved-item"><strong>${v.name}</strong> (${v.time}): ${v.text.replace(/\n/g, ' | ')}</div>`).join('');
}

function openJuryModal() {
  document.getElementById('juryModal').classList.remove('hidden');
  renderJuryCardCanvas();
  renderSavedVotes();
}

/* ==================== Event Wiring ==================== */
function wireEvents() {
  // Tabs
  document.querySelectorAll('#panelTabs .tab-btn').forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll('#panelTabs .tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-pane').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    };
  });

  // Modes
  document.getElementById('btnModeStudio').onclick = () => setMode('studio');
  document.getElementById('btnModeJury').onclick = () => setMode('jury');

  // Sleeves checkbox
  const onKurz = (val) => { state.kurz = val; state.presetId = null; renderUI(); rebuildCharacter(); };
  document.getElementById('chkKurz').onchange = (e) => onKurz(e.target.checked);
  document.getElementById('chkKurzJury').onchange = (e) => onKurz(e.target.checked);

  // Clear extras
  document.getElementById('btnClearExtras').onclick = () => {
    state.extras.clear();
    if (state.savedHairBeforeForce) { state.hair = state.savedHairBeforeForce; state.savedHairBeforeForce = null; }
    state.presetId = null;
    renderUI();
    rebuildCharacter();
  };

  // Camera & Mood
  document.querySelectorAll('.cam-bar .hud-chip').forEach((b) => {
    b.onclick = () => setCameraPreset(b.dataset.cam);
  });
  document.querySelectorAll('.mood-bar .hud-chip').forEach((b) => {
    b.onclick = () => setMood(b.dataset.mood);
  });

  // Topbar Studio actions
  document.getElementById('btnRandom').onclick = randomizeLook;
  document.getElementById('btnSnapshot').onclick = () => {
    const url = captureCleanSnapshot(state.camPreset);
    downloadDataUrl(url, `krevio_${state.body}_${Date.now()}.png`);
    showToast('3D-Foto gespeichert!');
  };
  document.getElementById('btnCode').onclick = () => {
    document.getElementById('codeOutput').textContent = generatePythonKitCode();
    document.getElementById('codeModal').classList.remove('hidden');
  };
  document.getElementById('btnCopyCode').onclick = async () => {
    await navigator.clipboard.writeText(document.getElementById('codeOutput').textContent);
    showToast('Kit-Code in die Zwischenablage kopiert!');
  };
  document.getElementById('btnDownloadJson').onclick = () => {
    const blob = new Blob([JSON.stringify({ ...state, extras: [...state.extras] }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    downloadDataUrl(url, `krevio_${state.body}_entwurf.json`);
    URL.revokeObjectURL(url);
  };

  // Jury flow (mit Zurueck-Navigation & automatischem Zwischenspeichern!)
  document.getElementById('btnJuryNext').onclick = () => {
    if (state.juryStep === 1) {
      captureCurrentForJury('krevi', () => startJuryStep(2));
    } else if (state.juryStep === 2) {
      captureCurrentForJury('lumi', () => startJuryStep(3));
    }
  };

  document.getElementById('btnJuryBack').onclick = () => {
    captureCurrentForJury('lumi', () => startJuryStep(1));
  };

  document.getElementById('juryPill1').onclick = () => {
    if (state.juryStep === 1) return;
    if (state.body === 'lumi') captureCurrentForJury('lumi', () => startJuryStep(1));
    else startJuryStep(1);
  };

  document.getElementById('juryPill2').onclick = () => {
    if (state.juryStep === 2) return;
    if (state.body === 'krevi') captureCurrentForJury('krevi', () => startJuryStep(2));
    else startJuryStep(2);
  };

  document.getElementById('juryPill3').onclick = () => {
    if (state.body === 'krevi') {
      captureCurrentForJury('krevi', () => {
        if (!juryResult.lumi) {
          showToast('Erst noch kurz Lumi anschauen oder fertig machen!');
          startJuryStep(2);
        } else {
          startJuryStep(3);
        }
      });
    } else {
      captureCurrentForJury('lumi', () => {
        if (!juryResult.krevi) {
          showToast('Erst noch kurz KREVI fertig machen!');
          startJuryStep(1);
        } else {
          startJuryStep(3);
        }
      });
    }
  };

  document.getElementById('btnEditKreviFromModal').onclick = () => startJuryStep(1);
  document.getElementById('btnEditLumiFromModal').onclick = () => startJuryStep(2);

  document.getElementById('juryNameInput').oninput = renderJuryCardCanvas;
  document.getElementById('juryIdeaInput').oninput = renderJuryCardCanvas;

  document.getElementById('btnDownloadJuryCard').onclick = () => {
    const kidName = (document.getElementById('juryNameInput').value || 'jury').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_');
    downloadDataUrl(document.getElementById('juryCardCanvas').toDataURL('image/png'), `krevio_jury_${kidName}.png`);
    showToast('Jury-Karte gespeichert!');
  };

  document.getElementById('btnShareWhatsApp').onclick = () => {
    const txt = buildJurySummaryText();
    window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
  };

  document.getElementById('btnCopyJuryText').onclick = async () => {
    await navigator.clipboard.writeText(buildJurySummaryText());
    showToast('Auswahl kopiert!');
  };

  document.getElementById('btnNextKid').onclick = () => {
    saveCurrentVoteLocally();
    drafts.krevi = null;
    drafts.lumi = null;
    juryResult.krevi = null;
    juryResult.lumi = null;
    try { localStorage.removeItem(DRAFTS_KEY); } catch {}
    document.getElementById('juryNameInput').value = '';
    document.getElementById('juryIdeaInput').value = '';
    document.getElementById('juryModal').classList.add('hidden');
    startJuryStep(1);
    showToast('Gespeichert! Nächstes Kind ist dran!');
  };

  document.getElementById('btnCopyAllVotes').onclick = async () => {
    const all = loadSavedVotes().map((v) => v.text).join('\n\n---\n\n');
    await navigator.clipboard.writeText(all);
    showToast('Alle Kinder-Stimmen kopiert!');
  };

  // Close modals
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.onclick = () => document.getElementById(btn.dataset.close).classList.add('hidden');
  });

  // Geheimer Entwickler-Shortcut: 5x schnell aufs rote K-Logo tippen schaltet Studio frei
  let logoTaps = 0, logoTimer = null;
  const badge = document.querySelector('.brand-badge');
  if (badge) {
    badge.style.cursor = 'pointer';
    badge.onclick = () => {
      logoTaps += 1;
      clearTimeout(logoTimer);
      logoTimer = setTimeout(() => { logoTaps = 0; }, 1600);
      if (logoTaps >= 5) {
        logoTaps = 0;
        setModeSwitchVisible(true);
        setMode('studio');
        showToast('Studio-Modus freigeschaltet');
      }
    };
  }

  window.addEventListener('resize', resizeRenderer);
}

/* ==================== Init ==================== */
async function init() {
  resizeRenderer();
  wireEvents();
  const res = await fetch('assets/katalog.json');
  catalog = await res.json();

  const params = new URLSearchParams(window.location.search);
  const modusParam = params.get('modus');
  const isLocal = ['127.0.0.1', 'localhost', ''].includes(window.location.hostname);

  // Gast-Standard fuer oeffentliche Links: 100 % gesperrter Kinder-Jury-Modus ohne Umschalter.
  // Studio-Modus nur lokal (start.cmd) oder ueber deinen eigenen Link ?modus=studio.
  const openStudio = modusParam === 'studio' || (isLocal && modusParam !== 'jury');
  const allowSwitch = openStudio;

  setModeSwitchVisible(allowSwitch);
  setMood('studio');
  setCameraPreset('hero', true);
  loadSavedDrafts();
  if (!openStudio) {
    setMode('jury', true);
  } else {
    setMode('studio', true);
    restoreDraftOrPreset('krevi', 'krevi_street_shonen');
  }

  animate();
}

init().catch((err) => {
  console.error(err);
  document.getElementById('loadingOverlay').innerHTML = `<span>Fehler beim Laden: ${err.message}</span>`;
});
