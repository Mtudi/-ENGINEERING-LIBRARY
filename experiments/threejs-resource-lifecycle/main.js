import * as THREE from "three";

const canvas = document.querySelector("#scene");
const feedback = document.querySelector("#feedback");
const objectCount = document.querySelector("#object-count");
const geometryCount = document.querySelector("#geometries");
const textureCount = document.querySelector("#textures");
const callCount = document.querySelector("#calls");
const textureRefCount = document.querySelector("#texture-refs");

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
camera.position.set(0, 2.8, 8.5);
camera.lookAt(0, 0, 0);

scene.add(new THREE.HemisphereLight(0xcbd8ff, 0x20202a, 2.1));
const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
keyLight.position.set(4, 6, 5);
scene.add(keyLight);

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(30, 30),
  new THREE.MeshStandardMaterial({ color: 0x111722, roughness: 0.92 }),
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -1.45;
scene.add(floor);

const payloads = [];
let nextId = 1;
let disposed = false;
let sharedTexture = null;
let sharedTextureReferences = 0;

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setTextIfChanged(element, value) {
  const next = String(value);
  if (element.textContent !== next) element.textContent = next;
}

function updateDiagnostics() {
  setTextIfChanged(geometryCount, renderer.info.memory.geometries);
  setTextIfChanged(textureCount, renderer.info.memory.textures);
  setTextIfChanged(callCount, renderer.info.render.calls);
  setTextIfChanged(textureRefCount, sharedTextureReferences);
}

function updateStatus(message) {
  setTextIfChanged(
    objectCount,
    `${payloads.length} PAYLOAD${payloads.length === 1 ? "" : "S"}`,
  );
  setTextIfChanged(feedback, message);
  updateDiagnostics();
}

function renderFrame(time = 0) {
  if (!reducedMotion.matches) {
    for (const group of payloads) {
      group.rotation.y = time * 0.00025 * group.userData.rotationSpeed;
      group.rotation.x = Math.sin(time * 0.00018) * 0.12;
    }
  }
  renderer.render(scene, camera);
  updateDiagnostics();
}

function createSharedLabelTexture() {
  const labelCanvas = document.createElement("canvas");
  labelCanvas.width = 256;
  labelCanvas.height = 256;
  const context = labelCanvas.getContext("2d");
  context.fillStyle = "#171d29";
  context.fillRect(0, 0, 256, 256);
  context.strokeStyle = "#ef626d";
  context.lineWidth = 14;
  context.strokeRect(12, 12, 232, 232);
  context.fillStyle = "#f5f6f8";
  context.font = "bold 48px system-ui";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("SHARED", 128, 128);

  const texture = new THREE.CanvasTexture(labelCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// The manager owns one texture. Each payload acquires one reference.
// The texture is disposed only after the final consumer releases it.
function acquireSharedTexture() {
  if (!sharedTexture) sharedTexture = createSharedLabelTexture();
  sharedTextureReferences += 1;
  return sharedTexture;
}

function releaseSharedTexture() {
  if (sharedTextureReferences <= 0) {
    throw new Error("Shared texture reference count underflow.");
  }

  sharedTextureReferences -= 1;
  if (sharedTextureReferences === 0) {
    sharedTexture.dispose();
    sharedTexture = null;
  }
}

function createPayload() {
  const id = nextId++;
  const geometry = new THREE.BoxGeometry(1.05, 1.05, 1.05);
  const texture = acquireSharedTexture();
  let material;

  try {
    material = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.38,
      metalness: 0.18,
    });
  } catch (error) {
    geometry.dispose();
    releaseSharedTexture();
    throw error;
  }

  const mesh = new THREE.Mesh(geometry, material);
  const group = new THREE.Group();
  group.add(mesh);

  const index = payloads.length;
  const columns = 4;
  group.position.set(
    ((index % columns) - 1.5) * 1.65,
    Math.floor(index / columns) * 1.65 - 0.2,
    0,
  );
  group.userData.rotationSpeed = 0.35 + (id % 5) * 0.09;
  group.userData.sharedTextureReference = true;

  scene.add(group);
  payloads.push(group);
  return id;
}

function createPayloads(amount) {
  const createdIds = [];
  for (let i = 0; i < amount; i += 1) {
    createdIds.push(createPayload());
  }

  const message = amount === 1
    ? `Payload #${createdIds[0]} acquired the shared texture.`
    : `Created ${amount} payloads. All consumers share one texture.`;

  updateStatus(message);
  renderFrame(performance.now());
}

function disposePayload(group) {
  scene.remove(group);

  group.traverse((child) => {
    if (!child.isMesh) return;
    child.geometry?.dispose();

    const materials = Array.isArray(child.material)
      ? child.material
      : [child.material];

    for (const material of materials) {
      if (material) material.dispose();
    }
  });

  if (group.userData.sharedTextureReference) {
    group.userData.sharedTextureReference = false;
    releaseSharedTexture();
  }
}

function disposeAll() {
  const count = payloads.length;
  for (const group of payloads) disposePayload(group);
  payloads.length = 0;

  updateStatus(
    count
      ? `Disposed ${count} payload(s). Final release disposes the shared texture.`
      : "Nothing to dispose.",
  );
  renderFrame(performance.now());
}

function resize() {
  const width = Math.max(1, canvas.clientWidth);
  const height = Math.max(1, canvas.clientHeight);
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderFrame(performance.now());
}

const resizeObserver = new ResizeObserver(resize);
resizeObserver.observe(canvas);

if (!reducedMotion.matches) {
  renderer.setAnimationLoop(renderFrame);
} else {
  renderFrame();
}

function handleMotionPreferenceChange() {
  if (reducedMotion.matches) {
    renderer.setAnimationLoop(null);
    renderFrame();
  } else {
    renderer.setAnimationLoop(renderFrame);
  }
}

reducedMotion.addEventListener("change", handleMotionPreferenceChange);

document.querySelector("#create-one").addEventListener("click", () => {
  createPayloads(1);
});
document.querySelector("#create-five").addEventListener("click", () => {
  createPayloads(5);
});
document.querySelector("#dispose-all").addEventListener("click", disposeAll);

function cleanup() {
  if (disposed) return;
  disposed = true;
  renderer.setAnimationLoop(null);
  resizeObserver.disconnect();
  reducedMotion.removeEventListener("change", handleMotionPreferenceChange);
  disposeAll();
  floor.geometry.dispose();
  floor.material.dispose();
  renderer.dispose();
}

window.addEventListener("pagehide", cleanup, { once: true });
resize();
updateStatus("Ready. Create consumers and watch the shared texture reference count.");
