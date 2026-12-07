import * as THREE from "three";

const canvas = document.querySelector("#scene");
const feedback = document.querySelector("#feedback");
const objectCount = document.querySelector("#object-count");
const geometryCount = document.querySelector("#geometries");
const textureCount = document.querySelector("#textures");
const callCount = document.querySelector("#calls");

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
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

function makeLabelTexture(id) {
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
  context.font = "bold 78px system-ui";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(String(id).padStart(2, "0"), 128, 128);
  const texture = new THREE.CanvasTexture(labelCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createPayload() {
  const id = nextId++;
  const geometry = new THREE.BoxGeometry(1.05, 1.05, 1.05);
  const texture = makeLabelTexture(id);
  const material = new THREE.MeshStandardMaterial({
    map: texture,
    roughness: 0.38,
    metalness: 0.18,
  });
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
  group.userData.resources = { geometry, material, texture };
  scene.add(group);
  payloads.push(group);
  updateUI(`Payload #${id} created. Its geometry, material, and texture are independently owned.`);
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
      if (!material) continue;
      // This lab creates one unique map per payload. Shared textures need
      // reference counting or a separate owner and must not be disposed here.
      material.map?.dispose();
      material.dispose();
    }
  });
}

function disposeAll() {
  const count = payloads.length;
  for (const group of payloads) disposePayload(group);
  payloads.length = 0;
  updateUI(count ? `Disposed ${count} payload(s). Renderer counters may update after the next render.` : "Nothing to dispose.");
}

function updateUI(message) {
  objectCount.textContent = `${payloads.length} PAYLOAD${payloads.length === 1 ? "" : "S"}`;
  feedback.textContent = message;
  geometryCount.textContent = renderer.info.memory.geometries;
  textureCount.textContent = renderer.info.memory.textures;
  callCount.textContent = renderer.info.render.calls;
}

function resize() {
  const width = Math.max(1, canvas.clientWidth);
  const height = Math.max(1, canvas.clientHeight);
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}

const resizeObserver = new ResizeObserver(resize);
resizeObserver.observe(canvas);

renderer.setAnimationLoop((time) => {
  for (const group of payloads) {
    group.rotation.y = time * 0.00025 * group.userData.rotationSpeed;
    group.rotation.x = Math.sin(time * 0.00018) * 0.12;
  }
  renderer.render(scene, camera);
  updateUI(feedback.textContent);
});

document.querySelector("#create-one").addEventListener("click", createPayload);
document.querySelector("#create-five").addEventListener("click", () => {
  for (let i = 0; i < 5; i++) createPayload();
  feedback.textContent = "Created five independent payloads.";
});
document.querySelector("#dispose-all").addEventListener("click", disposeAll);

window.addEventListener("beforeunload", () => {
  if (disposed) return;
  disposed = true;
  renderer.setAnimationLoop(null);
  resizeObserver.disconnect();
  disposeAll();
  floor.geometry.dispose();
  floor.material.dispose();
  renderer.dispose();
});
resize();
updateUI("Ready. Create payloads, then dispose them and observe the counters.");
