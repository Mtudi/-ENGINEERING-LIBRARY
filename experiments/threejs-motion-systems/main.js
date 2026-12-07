import * as THREE from "three";
const $=s=>document.querySelector(s);
const canvas=$("#scene"),feedback=$("#feedback"),statusLabel=$("#motion-status"),modeTag=$("#mode-tag"),modeDescription=$("#mode-description"),speedInput=$("#speed"),speedValue=$("#speed-value"),playButton=$("#play-toggle"),scrollValue=$("#scroll-value"),scrollFill=$("#scroll-fill"),modeButtons=[...document.querySelectorAll("[data-mode]")];
const MODES={
rotation:{label:"01 / ROTATION",description:"Each object rotates around its own local axes using elapsed time."},
float:{label:"02 / FLOAT",description:"A sine function offsets each object vertically. Different phase values stagger their movement."},
orbit:{label:"03 / ORBIT",description:"Objects travel around a shared center using sine and cosine to describe circular paths."},
wave:{label:"04 / WAVE",description:"A travelling wave offsets object height. Position along the row determines its phase."},
scroll:{label:"05 / SCROLL-DRIVEN",description:"Page scroll progress controls rotation and depth. This mode renders on input instead of running a continuous loop."}
};
const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
let renderer=null,mode="rotation",speed=Number(speedInput.value),running=!reducedMotion.matches,elapsed=0,previousTimestamp=null,scrollProgress=0,disposed=false;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.1,100);
camera.position.set(0,4.8,11.8);camera.lookAt(0,.35,0);
scene.add(new THREE.HemisphereLight(0xdce5ff,0x20202a,1.9));
const key=new THREE.DirectionalLight(0xffffff,2.7);key.position.set(4,7,5);scene.add(key);
const rim=new THREE.PointLight(0xe65360,30,16);rim.position.set(-4,2,-3);scene.add(rim);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(24,16),new THREE.MeshStandardMaterial({color:0x101722,roughness:.95}));floor.rotation.x=-Math.PI/2;floor.position.y=-1.05;scene.add(floor);
const grid=new THREE.GridHelper(18,18,0x343d4a,0x202936);grid.position.y=-1.04;scene.add(grid);
const geometries=[new THREE.IcosahedronGeometry(.72,1),new THREE.TorusKnotGeometry(.48,.17,96,12),new THREE.BoxGeometry(1.05,1.05,1.05),new THREE.OctahedronGeometry(.78,0),new THREE.DodecahedronGeometry(.75,0)];
const materials=[0xe65360,0xc5d0df,0x8999ad,0xff858d,0x687b92].map(color=>new THREE.MeshStandardMaterial({color,metalness:.48,roughness:.3}));
const objects=[];
for(let i=0;i<5;i++){const mesh=new THREE.Mesh(geometries[i],materials[i]);mesh.position.set((i-2)*2.15,0,0);mesh.userData.baseX=mesh.position.x;mesh.userData.phase=i*.82;mesh.userData.radius=2.1+(i%2)*.42;scene.add(mesh);objects.push(mesh);}
try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;}
catch(error){const fallback=document.createElement("p");fallback.className="webgl-fallback";fallback.textContent="WebGL is unavailable in this browser or device. The interactive motion scene cannot run here.";canvas.parentElement.append(fallback);feedback.textContent="WebGL unavailable: "+error.message;statusLabel.textContent="WEBGL UNAVAILABLE";playButton.disabled=true;modeButtons.forEach(b=>b.disabled=true);}
function render(){if(renderer)renderer.render(scene,camera);}
function applyMotion(time){const t=time*speed;for(let i=0;i<objects.length;i++){const o=objects[i],phase=o.userData.phase,baseX=o.userData.baseX,r=o.userData.radius;
if(mode==="rotation"){o.position.set(baseX,0,0);o.rotation.set(t*(.22+i*.025),t*(.52+i*.04),Math.sin(t*.45+phase)*.12);}
else if(mode==="float"){o.position.set(baseX,Math.sin(t*1.25+phase)*.62,0);o.rotation.set(.12,phase*.12,Math.sin(t*.8+phase)*.08);}
else if(mode==="orbit"){const a=t*.7+phase;o.position.set(Math.cos(a)*r,Math.sin(a*1.3)*.22,Math.sin(a)*r*.55);o.rotation.set(t*.18,-a,t*.1);}
else if(mode==="wave"){o.position.set(baseX,Math.sin(t*1.5-i*.72)*.72,0);o.rotation.set(0,t*.18+phase*.2,Math.cos(t*1.5-i*.72)*.22);}
else{const p=scrollProgress;o.position.set(baseX*(1-p*.22),Math.sin(p*Math.PI*2+phase)*.42,-p*(i+1)*.28);o.rotation.set(p*Math.PI*1.4+phase*.08,p*Math.PI*2+phase,p*.45);}}
render();}
function tick(timestamp){if(!running||disposed||mode==="scroll")return;if(previousTimestamp!==null)elapsed+=Math.min((timestamp-previousTimestamp)/1000,.05);previousTimestamp=timestamp;applyMotion(elapsed);}
function syncLoop(){if(!renderer)return;if(mode==="scroll"){renderer.setAnimationLoop(null);previousTimestamp=null;applyMotion(elapsed);statusLabel.textContent="INPUT-DRIVEN";playButton.disabled=true;playButton.textContent="↕ Scroll drives motion";return;}playButton.disabled=false;if(!running){renderer.setAnimationLoop(null);previousTimestamp=null;applyMotion(elapsed);}else{previousTimestamp=null;renderer.setAnimationLoop(tick);}statusLabel.textContent=running?"RUNNING":"PAUSED";playButton.textContent=running?"Ⅱ Pause motion":"▶ Play motion";playButton.setAttribute("aria-label",running?"Pause motion":"Play motion");}
function selectMode(next){if(!MODES[next]||next===mode)return;mode=next;modeButtons.forEach(b=>{const active=b.dataset.mode===mode;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});modeTag.textContent=MODES[mode].label;modeDescription.textContent=MODES[mode].description;feedback.textContent=mode==="scroll"?"Scroll-driven mode selected. Scroll the page to move the objects; no continuous loop is needed.":MODES[mode].description;syncLoop();}
function updateScroll(){const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);scrollProgress=Math.min(1,Math.max(0,window.scrollY/max));scrollValue.textContent=Math.round(scrollProgress*100)+"%";scrollFill.style.width=(scrollProgress*100)+"%";if(mode==="scroll")applyMotion(elapsed);}
function resize(){if(!renderer)return;const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=w<520?16.5:11.8;camera.lookAt(0,.35,0);camera.updateProjectionMatrix();applyMotion(elapsed);}
const resizeObserver=new ResizeObserver(resize);if(renderer)resizeObserver.observe(canvas);
modeButtons.forEach(b=>b.addEventListener("click",()=>selectMode(b.dataset.mode)));
speedInput.addEventListener("input",()=>{speed=Number(speedInput.value);speedValue.textContent=speed.toFixed(1)+"×";if(!running||mode==="scroll")applyMotion(elapsed);});
playButton.addEventListener("click",()=>{if(!renderer)return;running=!running;syncLoop();feedback.textContent=running?"Motion loop running.":"Motion paused. The current frame is preserved.";});
$("#reset").addEventListener("click",()=>{elapsed=0;window.scrollTo({top:0,behavior:reducedMotion.matches?"auto":"smooth"});updateScroll();applyMotion(0);feedback.textContent="Motion state reset to its initial position.";});
window.addEventListener("scroll",updateScroll,{passive:true});window.addEventListener("resize",updateScroll,{passive:true});
function onMotionPreferenceChange(event){if(event.matches){running=false;syncLoop();feedback.textContent="Reduced-motion preference detected. Motion is paused; press Play to opt in.";}}
reducedMotion.addEventListener("change",onMotionPreferenceChange);
function cleanup(){if(disposed)return;disposed=true;renderer?.setAnimationLoop(null);resizeObserver.disconnect();window.removeEventListener("scroll",updateScroll);window.removeEventListener("resize",updateScroll);reducedMotion.removeEventListener("change",onMotionPreferenceChange);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());floor.geometry.dispose();floor.material.dispose();grid.geometry.dispose();if(Array.isArray(grid.material))grid.material.forEach(m=>m.dispose());else grid.material.dispose();renderer?.dispose();}
window.addEventListener("pagehide",cleanup,{once:true});
if(renderer){resize();updateScroll();applyMotion(0);syncLoop();}else{modeButtons.forEach(b=>b.disabled=true);playButton.disabled=true;}
