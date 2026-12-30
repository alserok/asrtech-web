/**
 * Interactive 3D key visual for the Lightrail product page.
 *
 * An abstract "governed boundary": a gimbal of steel and neon-green rings
 * around a glowing core, with streams of request particles orbiting through
 * it — green ones flow, red ones are denied. The sculpture floats in deep
 * space with an enclosing star sphere (a different treatment from the home
 * page's flat parallax starfield). Rendered like a product shot: image-based
 * lighting (RoomEnvironment), ACES tone mapping and a restrained bloom pass.
 *
 * Lives in its own module so three.js is loaded lazily via dynamic import
 * and never blocks the initial page paint. The accent color follows the
 * site's --accent variable, so the scene re-tints on theme change.
 * With prefers-reduced-motion the scene renders a single static frame.
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

/** Soft radial glow sprite texture (white — tinted by material color). */
function glowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('2d context unavailable');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.5)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

interface Orbit {
  group: THREE.Group;
  speed: number;
  colors: Float32Array;
  geometry: THREE.BufferGeometry;
}

export function initLightrailScene(
  canvas: HTMLCanvasElement,
  reduced: boolean,
): void {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;

  /* ---- image-based lighting for premium PBR materials ------------------- */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const scene = new THREE.Scene();
  scene.environment = environment;
  const STAGE = 0x060a0c;
  scene.background = new THREE.Color(STAGE);

  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);

  /* ---- theme ------------------------------------------------------------ */
  const readTheme = () => {
    const cs = getComputedStyle(document.documentElement);
    return {
      accent: cs.getPropertyValue('--accent').trim() || '#22c55e',
    };
  };

  /* ---- materials ---------------------------------------------------------- */
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xd7dcda,
    metalness: 1,
    roughness: 0.28,
    envMapIntensity: 0.9,
  });
  const steelMatDark = new THREE.MeshStandardMaterial({
    color: 0x9aa5a1,
    metalness: 1,
    roughness: 0.35,
    envMapIntensity: 0.8,
  });
  const neonMat = new THREE.MeshStandardMaterial({
    roughness: 0.3,
    metalness: 0.2,
    emissiveIntensity: 1.6,
  });
  const coreMat = new THREE.MeshStandardMaterial({
    roughness: 0.4,
    emissiveIntensity: 1.8,
  });
  const shellMat = new THREE.MeshPhysicalMaterial({
    color: 0xbcfff0,
    transparent: true,
    opacity: 0.16,
    roughness: 0.08,
    metalness: 0.1,
    envMapIntensity: 1.6,
  });

  /* ---- deep-space backdrop (a star sphere — unlike the home page's flat
     parallax layers, these stars enclose the sculpture and drift with it) -- */
  const glow = glowTexture();

  const STAR_COUNT = 620;
  const starPositions = new Float32Array(STAR_COUNT * 3);
  const starColors = new Float32Array(STAR_COUNT * 3);
  const starKinds = new Uint8Array(STAR_COUNT); // 1 = accent
  for (let i = 0; i < STAR_COUNT; i++) {
    // random point on a shell, radius biased outward
    const r = 16 + Math.pow(Math.random(), 0.7) * 22;
    const u = Math.random() * 2 - 1;
    const a = Math.random() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    starPositions[i * 3] = Math.cos(a) * s * r;
    starPositions[i * 3 + 1] = u * r;
    starPositions[i * 3 + 2] = Math.sin(a) * s * r;
    starKinds[i] = Math.random() < 0.12 ? 1 : 0;
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const starMat = new THREE.PointsMaterial({
    size: 0.16,
    map: glow,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
    sizeAttenuation: true,
  });
  const stars = new THREE.Points(starGeometry, starMat);
  scene.add(stars);

  // faint distant nebulae
  const nebulaMat = new THREE.SpriteMaterial({
    map: glow,
    transparent: true,
    depthWrite: false,
    opacity: 0.09,
    blending: THREE.AdditiveBlending,
  });
  const nebulae = [
    { position: new THREE.Vector3(-14, 6, -22), scale: 30 },
    { position: new THREE.Vector3(16, -8, -26), scale: 36 },
  ].map(({ position, scale }) => {
    const sprite = new THREE.Sprite(nebulaMat.clone());
    sprite.position.copy(position);
    sprite.scale.setScalar(scale);
    scene.add(sprite);
    return sprite;
  });

  /* ---- the boundary: gimbal rings + core ---------------------------------- */
  const sculpture = new THREE.Group();
  scene.add(sculpture);

  const ringA = new THREE.Mesh(
    new THREE.TorusGeometry(2.35, 0.14, 32, 140),
    steelMat,
  );
  sculpture.add(ringA);

  const ringB = new THREE.Mesh(
    new THREE.TorusGeometry(2.0, 0.05, 24, 140),
    neonMat,
  );
  ringB.rotation.x = 0.14;
  sculpture.add(ringB);

  const ringC = new THREE.Mesh(
    new THREE.TorusGeometry(1.55, 0.05, 24, 120),
    steelMatDark,
  );
  ringC.rotation.x = Math.PI / 2;
  sculpture.add(ringC);

  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.52, 3), coreMat);
  sculpture.add(core);
  const shell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.78, 3),
    shellMat,
  );
  sculpture.add(shell);

  /* ---- particle streams: green flows, red is denied ------------------------ */
  const orbits: Orbit[] = [];
  const DENIED = 0.14;

  function makeOrbit(
    radius: number,
    count: number,
    tiltX: number,
    tiltZ: number,
    speed: number,
    size: number,
  ): Orbit {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + Math.random() * 0.12;
      const r = radius + (Math.random() - 0.5) * 0.3;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.16;
      positions[i * 3 + 2] = Math.sin(a) * r;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      size,
      map: glow,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(geometry, material);
    const group = new THREE.Group();
    group.rotation.set(tiltX, Math.random() * Math.PI * 2, tiltZ);
    group.add(points);
    sculpture.add(group);
    return { group, speed, colors, geometry };
  }

  orbits.push(makeOrbit(3.1, 90, 0.42, 0.1, 0.16, 0.085));
  orbits.push(makeOrbit(3.45, 70, -0.55, -0.28, -0.11, 0.07));
  orbits.push(makeOrbit(2.75, 55, 1.15, 0.35, 0.22, 0.065));

  /* ---- lights ---------------------------------------------------------------- */
  const accentLight = new THREE.PointLight(0xffffff, 7, 12, 2);
  accentLight.position.set(0, 0, 0);
  scene.add(accentLight);
  const key = new THREE.DirectionalLight(0xffffff, 0.55);
  key.position.set(5, 7, 3);
  scene.add(key);
  scene.add(new THREE.AmbientLight(0xffffff, 0.14));

  /* ---- post-processing: bloom for the emissive glow --------------------------- */
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.5, 0.4, 0.75);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  /* ---- theme application -------------------------------------------------------- */
  const cAccent = new THREE.Color();
  const cStar = new THREE.Color(0xdfe9e4);
  const cDeny = new THREE.Color(0xef4444);
  function applyTheme() {
    const { accent } = readTheme();
    cAccent.set(accent);
    neonMat.color.set(accent);
    neonMat.emissive.set(accent);
    coreMat.color.set(accent);
    coreMat.emissive.set(accent);
    accentLight.color.set(accent);
    // stars: dim white field, a few accent-tinted
    for (let i = 0; i < STAR_COUNT; i++) {
      const c = starKinds[i] === 1 ? cAccent : cStar;
      const b = starKinds[i] === 1 ? 0.75 : 0.4 + (i % 5) * 0.07;
      starColors[i * 3] = c.r * b;
      starColors[i * 3 + 1] = c.g * b;
      starColors[i * 3 + 2] = c.b * b;
    }
    const starAttr = starGeometry.getAttribute('color');
    if (starAttr instanceof THREE.BufferAttribute) starAttr.needsUpdate = true;
    for (const sprite of nebulae) {
      if (sprite.material instanceof THREE.SpriteMaterial) {
        sprite.material.color.set(accent);
      }
    }
    for (const orbit of orbits) {
      const attr = orbit.geometry.getAttribute('color');
      for (let i = 0; i < orbit.colors.length / 3; i++) {
        const denied = Math.random() < DENIED;
        const c = denied ? cDeny : cAccent;
        orbit.colors[i * 3] = c.r;
        orbit.colors[i * 3 + 1] = c.g;
        orbit.colors[i * 3 + 2] = c.b;
      }
      if (attr instanceof THREE.BufferAttribute) attr.needsUpdate = true;
    }
    if (reduced) renderStatic();
  }
  applyTheme();
  new MutationObserver(applyTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  /* ---- camera orbit (drag) + zoom (wheel) ---------------------------------------- */
  const target = new THREE.Vector3(0, 0, 0);
  let yaw = 0.9;
  let pitch = 1.12;
  let dist = 8;

  function updateCamera() {
    camera.position.set(
      target.x + dist * Math.sin(pitch) * Math.cos(yaw),
      target.y + dist * Math.cos(pitch),
      target.z + dist * Math.sin(pitch) * Math.sin(yaw),
    );
    camera.lookAt(target);
  }
  updateCamera();

  if (!reduced) {
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    canvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      yaw -= (e.clientX - lastX) * 0.005;
      pitch = clamp(pitch - (e.clientY - lastY) * 0.004, 0.6, 1.38);
      lastX = e.clientX;
      lastY = e.clientY;
    });
    const release = () => { dragging = false; };
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      dist = clamp(dist + e.deltaY * 0.008, 5, 13);
    }, { passive: false });
  }

  /* ---- sizing ---------------------------------------------------------------------- */
  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (reduced) renderStatic();
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  /* ---- animation ---------------------------------------------------------------------- */
  function step(dt: number, t: number) {
    ringA.rotation.y = t * 0.07;
    ringB.rotation.y = -t * 0.11;
    ringB.rotation.z = Math.sin(t * 0.13) * 0.1;
    ringC.rotation.z = t * 0.16;
    core.rotation.y = t * 0.3;
    const pulse = 1 + Math.sin(t * 1.4) * 0.04;
    core.scale.setScalar(pulse);
    shell.scale.setScalar(1 + Math.sin(t * 1.4) * 0.02);
    stars.rotation.y = t * 0.008;
    for (const orbit of orbits) {
      orbit.group.rotation.y += dt * orbit.speed;
    }
  }

  function renderStatic() {
    step(0, 2.4);
    updateCamera();
    composer.render();
  }

  if (reduced) {
    renderStatic();
    return;
  }

  let running = false;
  let rafId = 0;
  let last = performance.now();
  const loop = () => {
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 0.05);
    const t = now / 1000;
    last = now;
    step(dt, t);
    yaw += dt * 0.05; // slow auto-orbit; drag overrides additively
    updateCamera();
    composer.render();
    if (running) rafId = requestAnimationFrame(loop);
  };
  const start = () => {
    if (running) return;
    running = true;
    last = performance.now();
    rafId = requestAnimationFrame(loop);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(rafId);
  };

  let visible = true;
  new IntersectionObserver((entries) => {
    const entry = entries[0];
    if (!entry) return;
    visible = entry.isIntersecting;
    visible ? start() : stop();
  }).observe(canvas);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden || !visible) stop();
    else start();
  });

  start();
}
