import * as THREE from "three";

const $ = (selector) => document.querySelector(selector);
const canvas = $("#scene");
const feedback = $("#feedback");
const payloadCount = $("#payload-count");
const refCount = $("#texture-refs");
const geometryCount = $("#geometries");
const textureCount = $("#textures");
const callCount = $("#calls");
const resourceMap = $("#resource-map");
const eventLog = $("#event-log");
const capacityFill = $(".capacity-track i");
const createOneButton = $("#create-one");
const createFiveButton = $("#create-five");
const disposeOneButton = $("#dispose-one");
const disposeAllButton = $("#dispose-all");
const MAX_CONSUMERS = 8;
const MAX_EVENTS = 7;

let renderer = null;
let webglAvailable = true;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
} catch (error) {
  webglAvailable = false;
  const fallback = document.createElement("p");
  fallback.className = "webgl-fallback";
  fallback.textContent = "WebGL is unavailable in this browser or device. The interactive 3D scene is disabled; resource controls cannot run.";
  canvas.parentElement.append(fallback);
  setText(feedback, "WebGL unavailable: " + error.message);
  addEvent("WEBGL UNAVAILABLE", error.message, "warning");
}

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
camera.position.set(0, 6.2, 10.8);
camera.lookAt(0, 0, 0);
scene.add(new THREE.HemisphereLight(0xcbd8ff, 0x20202a, 2.0));
const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
keyLight.position.set(4, 7, 5);
scene.add(keyLight);

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(30, 30),
  new THREE.MeshStandardMaterial({ color: 0x101722, roughness: 0.94 }),
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.12;
scene.add(floor);

const grid = new THREE.GridHelper(18, 18, 0x343d4a, 0x202936);
grid.position.y = -0.105;
scene.add(grid);

const consumers = [];
let nextId = 1;
let sharedTexture = null;
let sharedTextureReferences = 0;
let pageDisposed = false;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setText(element, value) {
  const next = String(value);
  if (element.textContent !== next) element.textContent = next;
}

function addEvent(title, detail, tone = "neutral") {
  const item = document.createElement("li");
  item.className = `event event--${tone}`;
  const heading = document.createElement("strong");
  const body = document.createElement("span");
  heading.textContent = title;
  body.textContent = detail;
  item.append(heading, body);
  eventLog.prepend(item);
  while (eventLog.children.length > MAX_EVENTS) eventLog.lastElementChild.remove();
}

function makeSharedTexture() {
  const source = document.createElement("canvas");
  source.width = 256;
  source.height = 256;
  const context = source.getContext("2d");
  if (!context) throw new Error("Canvas 2D context is unavailable.");

  context.fillStyle = "#171e29";
  context.fillRect(0, 0, 256, 256);
  context.strokeStyle = "#e95b65";
  context.lineWidth = 12;
  context.strokeRect(12, 12, 232, 232);
  context.fillStyle = "#f2f4f7";
  context.font = "800 42px system-ui";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("MATUDI", 128, 112);
  context.fillStyle = "#e95b65";
  context.font = "700 22px system-ui";
  context.fillText("SHARED ASSET", 128, 158);

  const texture = new THREE.CanvasTexture(source);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function acquireTexture() {
  if (!sharedTexture) sharedTexture = makeSharedTexture();
  sharedTextureReferences += 1;
  return sharedTexture;
}

function releaseTexture() {
  if (sharedTextureReferences <= 0) {
    throw new Error("Reference count underflow: release without acquire.");
  }
  sharedTextureReferences -= 1;
  if (sharedTextureReferences === 0) {
    sharedTexture.dispose();
    sharedTexture = null;
  }
}

function positionConsumer(group, index) {
  const columns = 4;
  const x = (index % columns - 1.5) * 2.25;
  const z = Math.floor(index / columns) * 2.35 - 1.15;
  group.position.set(x, 0.62, z);
}

function createConsumer() {
  if (consumers.length >= MAX_CONSUMERS) {
    setText(feedback, `Capacity reached: maximum ${MAX_CONSUMERS} consumers.`);
    addEvent("CAPACITY LIMIT", "Remove a consumer before creating another.", "warning");
    return false;
  }

  const id = nextId++;
  let geometry = null;
  let texture = null;
  let material = null;
  let group = null;
  let acquired = false;

  try {
    geometry = new THREE.BoxGeometry(1.08, 1.08, 1.08);
    texture = acquireTexture();
    acquired = true;
    material = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.42,
      metalness: 0.16,
    });
    const mesh = new THREE.Mesh(geometry, material);
    group = new THREE.Group();
    group.add(mesh);
    group.userData.consumerId = id;
    group.userData.rotationSpeed = 0.28 + (id % 4) * 0.08;
    group.userData.released = false;
    positionConsumer(group, consumers.length);
    scene.add(group);
    consumers.push(group);
  } catch (error) {
    if (group) scene.remove(group);
    if (material) material.dispose();
    if (geometry) geometry.dispose();
    if (acquired) releaseTexture();
    throw error;
  }

  addEvent("ACQUIRE", `Consumer #${id} acquired shared texture · refs ${sharedTextureReferences}.`, "acquire");
  setText(feedback, `Consumer #${id} connected to the shared texture.`);
  refreshUI();
  return true;
}

function releaseConsumer(group) {
  if (!group || group.userData.released) return false;
  group.userData.released = true;
  scene.remove(group);

  group.traverse((object) => {
    if (!object.isMesh) return;
    object.geometry?.dispose();
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    for (const material of materials) material?.dispose();
  });

  releaseTexture();
  addEvent(
    "RELEASE",
    `Consumer #${group.userData.consumerId} released · refs ${sharedTextureReferences}.`,
    sharedTextureReferences === 0 ? "dispose" : "release",
  );
  return true;
}

function relayoutConsumers() {
  consumers.forEach((group, index) => positionConsumer(group, index));
}

function disposeOne() {
  if (!consumers.length) {
    setText(feedback, "No active consumers to release.");
    return;
  }
  const group = consumers.shift();
  releaseConsumer(group);
  relayoutConsumers();
  setText(feedback, `Consumer #${group.userData.consumerId} released. Remaining: ${consumers.length}.`);
  refreshUI();
}

function disposeAll() {
  if (!consumers.length) {
    setText(feedback, "No active consumers. Shared resource is already released.");
    refreshUI();
    return;
  }
  let releasedCount = 0;
  while (consumers.length) {
    const group = consumers[0];
    releaseConsumer(group);
    consumers.shift();
    releasedCount += 1;
  }
  setText(feedback, `Released ${releasedCount} consumers. Shared texture disposed after final release.`);
  refreshUI();
}

function refreshResourceMap() {
  resourceMap.replaceChildren();
  const sharedNode = document.createElement("div");
  sharedNode.className = "resource-node resource-node--shared";
  const kicker = document.createElement("span");
  kicker.className = "node-kicker";
  kicker.textContent = "ONE SHARED ASSET";
  const assetName = document.createElement("strong");
  assetName.textContent = "Texture_01";
  const ownerState = document.createElement("span");
  ownerState.className = "node-state";
  ownerState.textContent = "Managed by asset owner";
  sharedNode.append(kicker, assetName, ownerState);
  const consumersNode = document.createElement("div");
  consumersNode.className = "consumer-nodes";

  for (const group of consumers) {
    const node = document.createElement("div");
    node.className = "consumer-node";
    const label = document.createElement("strong");
    const state = document.createElement("span");
    label.textContent = `Consumer #${group.userData.consumerId}`;
    state.textContent = "1 lease";
    node.append(label, state);
    consumersNode.append(node);
  }

  if (!consumers.length) {
    const empty = document.createElement("p");
    empty.className = "empty-map";
    empty.textContent = "No active consumers. The shared texture is unallocated.";
    consumersNode.append(empty);
  }
  resourceMap.append(sharedNode, consumersNode);
}

function refreshDiagnostics() {
  if (!renderer) {
    setText(geometryCount, "N/A");
    setText(textureCount, "N/A");
    setText(callCount, "N/A");
    return;
  }
  setText(geometryCount, renderer.info.memory.geometries);
  setText(textureCount, renderer.info.memory.textures);
  setText(callCount, renderer.info.render.calls);
}

function refreshUI() {
  setText(payloadCount, String(consumers.length).padStart(2, "0"));
  capacityFill.style.width = `${(consumers.length / MAX_CONSUMERS) * 100}%`;
  setText(refCount, String(sharedTextureReferences).padStart(2, "0"));
  refreshDiagnostics();
  createOneButton.disabled = !webglAvailable || consumers.length >= MAX_CONSUMERS;
  createFiveButton.disabled = !webglAvailable || consumers.length >= MAX_CONSUMERS;
  disposeOneButton.disabled = !webglAvailable || consumers.length === 0;
  disposeAllButton.disabled = !webglAvailable || consumers.length === 0;
  refreshResourceMap();
}

function renderFrame(time = 0) {
  if (!renderer) return;
  if (!reducedMotion.matches) {
    for (const group of consumers) {
      group.rotation.y = time * 0.00022 * group.userData.rotationSpeed;
      group.rotation.x = Math.sin(time * 0.00016) * 0.07;
    }
  }
  renderer.render(scene, camera);
}

function resize() {
  if (!renderer) return;
  const width = Math.max(1, canvas.clientWidth);
  const height = Math.max(1, canvas.clientHeight);
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderFrame(performance.now());
  refreshDiagnostics();
}

const resizeObserver = new ResizeObserver(resize);
resizeObserver.observe(canvas);

function handleMotionPreferenceChange() {
  if (!renderer) return;
  renderer.setAnimationLoop(reducedMotion.matches ? null : renderFrame);
  renderFrame();
  refreshDiagnostics();
}
reducedMotion.addEventListener("change", handleMotionPreferenceChange);

createOneButton.addEventListener("click", () => {
  try { createConsumer(); }
  catch (error) {
    setText(feedback, `Creation failed: ${error.message}`);
    addEvent("CREATE FAILED", error.message, "warning");
    refreshUI();
  }
  renderFrame(performance.now());
  refreshDiagnostics();
});

createFiveButton.addEventListener("click", () => {
  const available = MAX_CONSUMERS - consumers.length;
  const amount = Math.min(5, available);
  if (!amount) return;
  const existingIds = new Set(consumers.map((group) => group.userData.consumerId));
  let created = 0;
  try {
    for (let index = 0; index < amount; index += 1) {
      if (createConsumer()) created += 1;
    }
    setText(feedback, `Created ${created} consumers. All use the same Texture_01.`);
  } catch (error) {
    // Roll back only consumers created by this batch; preserve earlier scene state.
    for (let index = consumers.length - 1; index >= 0; index -= 1) {
      const group = consumers[index];
      if (existingIds.has(group.userData.consumerId)) continue;
      consumers.splice(index, 1);
      releaseConsumer(group);
    }
    relayoutConsumers();
    setText(feedback, `Batch rolled back: ${error.message}`);
    addEvent("BATCH ROLLBACK", error.message, "warning");
  }
  refreshUI();
  renderFrame(performance.now());
  refreshDiagnostics();
});

disposeOneButton.addEventListener("click", () => {
  disposeOne();
  renderFrame(performance.now());
  refreshDiagnostics();
});
disposeAllButton.addEventListener("click", () => {
  disposeAll();
  renderFrame(performance.now());
  refreshDiagnostics();
});

function cleanup() {
  if (pageDisposed) return;
  pageDisposed = true;
  renderer?.setAnimationLoop(null);
  resizeObserver.disconnect();
  reducedMotion.removeEventListener("change", handleMotionPreferenceChange);
  disposeAll();
  floor.geometry.dispose();
  floor.material.dispose();
  grid.geometry.dispose();
  if (Array.isArray(grid.material)) grid.material.forEach((material) => material.dispose());
  else grid.material.dispose();
  renderer?.dispose();
}
window.addEventListener("pagehide", cleanup, { once: true });

resize();
refreshUI();
addEvent("SYSTEM READY", "Waiting for the first consumer. Shared texture is not allocated.", "neutral");
if (renderer && !reducedMotion.matches) renderer.setAnimationLoop(renderFrame);
