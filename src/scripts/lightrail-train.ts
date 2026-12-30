/**
 * Interactive 3D light-rail scene for the Lightrail product page.
 *
 * A low-poly tram loops on an oval track and passes through a glowing green
 * gate — the sidecar. Request packets ride the same line just above the
 * train: green ones pass the gate and keep flowing, red ones are denied and
 * drop out. Drag orbits the camera, the wheel zooms.
 *
 * Lives in its own module so three.js is loaded lazily via dynamic import
 * and never blocks the initial page paint. Colors are driven by the site's
 * CSS custom properties, so the scene re-tints itself on theme change.
 * With prefers-reduced-motion the scene renders a single static frame.
 */
import * as THREE from 'three';

interface Packet {
  mesh: THREE.Mesh<THREE.BoxGeometry, THREE.MeshStandardMaterial>;
  t: number;
  speed: number;
  allowed: boolean;
  /** 'ride' = on the line, 'deny' = shrinking at the gate, 'gone' = waiting */
  phase: 'ride' | 'deny' | 'gone';
  /** phase progress 0..1 */
  f: number;
}

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

/** Smooth closed ellipse curve on the XZ plane. */
function ellipseCurve(rx: number, ry: number): THREE.CatmullRomCurve3 {
  const pts: THREE.Vector3[] = [];
  const N = 96;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * rx, 0, Math.sin(a) * ry));
  }
  return new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.5);
}

export function initLightrailTrain(
  canvas: HTMLCanvasElement,
  reduced: boolean,
): void {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);

  /* ---- theme ---------------------------------------------------------- */
  const readTheme = () => {
    const cs = getComputedStyle(document.documentElement);
    return {
      accent: cs.getPropertyValue('--accent').trim() || '#22c55e',
      bgSoft: cs.getPropertyValue('--bg-soft').trim() || '#f4f7f4',
      surface: cs.getPropertyValue('--surface').trim() || '#ffffff',
      muted: cs.getPropertyValue('--muted').trim() || '#6b7280',
      dark: document.documentElement.dataset.theme === 'dark',
    };
  };

  /* ---- materials (recolored on theme change) --------------------------- */
  const groundMat = new THREE.MeshStandardMaterial({ roughness: 1 });
  const railMat = new THREE.MeshStandardMaterial({
    roughness: 0.4,
    metalness: 0.6,
  });
  const sleeperMat = new THREE.MeshStandardMaterial({ roughness: 0.9 });
  const bodyMat = new THREE.MeshStandardMaterial({ roughness: 0.35 });
  const roofMat = new THREE.MeshStandardMaterial({ roughness: 0.5 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0d1614,
    roughness: 0.15,
    metalness: 0.2,
  });
  const wheelMat = new THREE.MeshStandardMaterial({
    color: 0x232a26,
    roughness: 0.6,
  });
  const stripeMat = new THREE.MeshStandardMaterial({
    roughness: 0.4,
    emissiveIntensity: 0.45,
  });
  const gateMat = new THREE.MeshStandardMaterial({
    roughness: 0.4,
    emissiveIntensity: 0.7,
  });
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
  });
  const packetOkMat = new THREE.MeshStandardMaterial({
    roughness: 0.3,
    emissiveIntensity: 1,
  });
  const packetDenyMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    roughness: 0.3,
    emissive: 0xef4444,
    emissiveIntensity: 1,
  });

  /* ---- ground ---------------------------------------------------------- */
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(17, 48),
    groundMat,
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  /* ---- track: center path, two rails, sleepers -------------------------- */
  const RX = 10;
  const RY = 6;
  const track = ellipseCurve(RX, RY);

  for (const rail of [ellipseCurve(RX + 0.3, RY + 0.3), ellipseCurve(RX - 0.3, RY - 0.3)]) {
    scene.add(
      new THREE.Mesh(new THREE.TubeGeometry(rail, 160, 0.055, 6, true), railMat),
    );
  }

  const sleeperGeom = new THREE.BoxGeometry(0.85, 0.06, 0.2);
  const SLEEPERS = 64;
  const sleepers = new THREE.InstancedMesh(sleeperGeom, sleeperMat, SLEEPERS);
  {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const pos = new THREE.Vector3();
    const tan = new THREE.Vector3();
    for (let i = 0; i < SLEEPERS; i++) {
      const t = i / SLEEPERS;
      track.getPointAt(t, pos);
      track.getTangentAt(t, tan);
      q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan.clone().normalize());
      // sleepers lie across the track: local x is their long axis, so align
      // local z with the tangent
      m.compose(new THREE.Vector3(pos.x, 0.03, pos.z), q, new THREE.Vector3(1, 1, 1));
      sleepers.setMatrixAt(i, m);
    }
    sleepers.instanceMatrix.needsUpdate = true;
  }
  scene.add(sleepers);

  /* ---- gate: the sidecar, at track param 0 ------------------------------ */
  const padMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0.3,
    side: THREE.DoubleSide,
  });
  const gate = new THREE.Group();
  {
    const pillarGeom = new THREE.BoxGeometry(0.34, 3.1, 0.34);
    for (const z of [-1.35, 1.35]) {
      const pillar = new THREE.Mesh(pillarGeom, gateMat);
      pillar.position.set(RX, 1.55, z);
      gate.add(pillar);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.42, 3.4), gateMat);
    beam.position.set(RX, 3.05, 0);
    gate.add(beam);
    const pad = new THREE.Mesh(new THREE.RingGeometry(1.5, 1.9, 40), padMat);
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(RX, 0.02, 0);
    gate.add(pad);
  }
  scene.add(gate);

  /* ---- train: 3 cars following the track -------------------------------- */
  function makeCar(front: boolean): THREE.Group {
    const car = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.85, 4.4), bodyMat);
    body.position.y = 0.78;
    car.add(body);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.16, 4.0), roofMat);
    roof.position.y = 1.28;
    car.add(roof);
    const windows = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.34, 3.5), glassMat);
    windows.position.y = 0.98;
    car.add(windows);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.12, 4.44), stripeMat);
    stripe.position.y = 0.52;
    car.add(stripe);
    const wheelGeom = new THREE.CylinderGeometry(0.23, 0.23, 0.18, 12);
    for (const z of [-1.45, 1.45]) {
      for (const x of [-0.82, 0.82]) {
        const wheel = new THREE.Mesh(wheelGeom, wheelMat);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(x, 0.23, z);
        car.add(wheel);
      }
    }
    if (front) {
      for (const x of [-0.55, 0.55]) {
        const light = new THREE.Mesh(
          new THREE.SphereGeometry(0.09, 10, 10),
          new THREE.MeshBasicMaterial({ color: 0xfffbe8 }),
        );
        light.position.set(x, 0.68, 2.21);
        car.add(light);
      }
    }
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(1.35, 20), shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.012;
    shadow.scale.set(1, 1.5, 1);
    car.add(shadow);
    return car;
  }

  const cars = [makeCar(true), makeCar(false), makeCar(false)];
  for (const car of cars) scene.add(car);
  const CAR_GAP_T = 0.1; // arc-length fraction between car centers

  /* ---- packets: requests riding the line -------------------------------- */
  const packets: Packet[] = [];
  const packetGeom = new THREE.BoxGeometry(0.3, 0.3, 0.3);
  const PACKET_COUNT = 16;
  for (let i = 0; i < PACKET_COUNT; i++) {
    const allowed = Math.random() > 0.22;
    const mesh = new THREE.Mesh(
      packetGeom,
      allowed ? packetOkMat : packetDenyMat,
    );
    mesh.scale.setScalar(0.001); // spawn tiny, grows in on first frames
    scene.add(mesh);
    packets.push({
      mesh,
      t: i / PACKET_COUNT,
      speed: 0.028 + Math.random() * 0.02,
      allowed,
      phase: 'ride',
      f: 0,
    });
  }

  /* ---- lights ------------------------------------------------------------ */
  const ambient = new THREE.AmbientLight(0xffffff, 1.1);
  const dir = new THREE.DirectionalLight(0xffffff, 1.3);
  dir.position.set(6, 12, 4);
  scene.add(ambient, dir);

  /* ---- theme application -------------------------------------------------- */
  const cAccent = new THREE.Color();
  function applyTheme() {
    const { accent, bgSoft, surface, muted, dark } = readTheme();
    cAccent.set(accent);
    scene.fog = new THREE.Fog(new THREE.Color(bgSoft), 26, 46);
    groundMat.color.set(bgSoft);
    bodyMat.color.set(surface);
    roofMat.color.set(muted);
    railMat.color.set(muted);
    sleeperMat.color.set(muted);
    sleeperMat.color.multiplyScalar(dark ? 1.6 : 0.9);
    stripeMat.color.set(accent);
    stripeMat.emissive.set(accent);
    gateMat.color.set(accent);
    gateMat.emissive.set(accent);
    padMat.color.set(accent);
    packetOkMat.color.set(accent);
    packetOkMat.emissive.set(accent);
    ambient.intensity = dark ? 0.9 : 1.15;
    dir.intensity = dark ? 0.75 : 1.35;
    if (reduced) renderStatic();
  }
  applyTheme();
  new MutationObserver(applyTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  /* ---- camera orbit (drag) + zoom (wheel) --------------------------------- */
  const target = new THREE.Vector3(0, 0.7, 0);
  let yaw = 0.85;
  let pitch = 1.02;
  let dist = 21;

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
      pitch = clamp(pitch - (e.clientY - lastY) * 0.004, 0.55, 1.32);
      lastX = e.clientX;
      lastY = e.clientY;
    });
    const release = () => { dragging = false; };
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      dist = clamp(dist + e.deltaY * 0.02, 13, 32);
    }, { passive: false });
  }

  /* ---- sizing --------------------------------------------------------------- */
  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (reduced) renderStatic();
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  /* ---- animation -------------------------------------------------------------- */
  const pos = new THREE.Vector3();
  const tan = new THREE.Vector3();
  const look = new THREE.Vector3();

  function placeOnCurve(
    obj: THREE.Object3D,
    t: number,
    y: number,
  ) {
    track.getPointAt(((t % 1) + 1) % 1, pos);
    track.getTangentAt(((t % 1) + 1) % 1, tan);
    obj.position.set(pos.x, y, pos.z);
    look.copy(obj.position).add(tan);
    obj.lookAt(look);
  }

  let trainT = 0.25;
  const TRAIN_SPEED = 1 / 26; // one lap in ~26s

  function step(dt: number) {
    trainT = (trainT + dt * TRAIN_SPEED) % 1;
    for (let i = 0; i < cars.length; i++) {
      placeOnCurve(cars[i], trainT - i * CAR_GAP_T, 0);
    }
    for (const p of packets) {
      if (p.phase === 'ride') {
        const prev = p.t;
        p.t += dt * p.speed;
        // crossing the gate (t wraps past 0 / passes 1)
        const crossed = Math.floor(p.t) > Math.floor(prev) || p.t >= 1;
        if (crossed && !p.allowed) {
          p.phase = 'deny';
          p.f = 0;
        } else if (crossed) {
          p.t -= Math.floor(p.t); // wrap, keep riding
        }
        placeOnCurve(p.mesh, p.t, 1.85);
        const grow = clamp(p.mesh.scale.x + dt * 2, 0, 1);
        if (p.phase === 'ride') p.mesh.scale.setScalar(grow);
      } else if (p.phase === 'deny') {
        p.f += dt * 2.2;
        const s = clamp(1 - p.f, 0, 1);
        p.mesh.scale.setScalar(s);
        p.mesh.position.y = 1.85 - p.f * 1.2; // falls out of the flow
        if (p.f >= 1) {
          p.phase = 'gone';
          p.f = 0;
          p.mesh.scale.setScalar(0.001);
        }
      } else {
        // gone: wait a moment, then respawn just before the gate
        p.f += dt;
        if (p.f > 1.2 + Math.random() * 1.5) {
          p.allowed = Math.random() > 0.22;
          p.mesh.material = p.allowed ? packetOkMat : packetDenyMat;
          p.speed = 0.028 + Math.random() * 0.02;
          p.t = 0.82 + Math.random() * 0.1;
          p.phase = 'ride';
          p.f = 0;
        }
      }
    }
  }

  function renderStatic() {
    step(0);
    updateCamera();
    renderer.render(scene, camera);
  }

  if (reduced) {
    trainT = 0; // train parked at the gate
    renderStatic();
    return;
  }

  const frame = (now: number, last: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    step(dt);
    yaw += dt * 0.05; // slow auto-orbit; any drag overrides it additively
    updateCamera();
    renderer.render(scene, camera);
  };

  let running = false;
  let rafId = 0;
  let last = performance.now();
  const loop = () => {
    const now = performance.now();
    frame(now, last);
    last = now;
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
