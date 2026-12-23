/**
 * Procedural starfield for the home hero backdrop.
 *
 * Lives in its own module so three.js is loaded lazily via dynamic import
 * and never blocks the initial page paint. Colors are driven by the site's
 * CSS custom properties, so the scene re-tints itself on theme change.
 */
import * as THREE from 'three';

interface StarLayer {
  geometry: THREE.BufferGeometry;
  kinds: Uint8Array;
  bright: Float32Array;
  colors: Float32Array;
  points: THREE.Points;
}

export function initStarfield(
  canvas: HTMLCanvasElement,
  reduced: boolean,
): void {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
    powerPreference: 'low-power',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 120);
  camera.position.set(0, 0, 6);

  const readTheme = () => {
    const cs = getComputedStyle(document.documentElement);
    return {
      star: cs.getPropertyValue('--space-star').trim() || '#888888',
      accent: cs.getPropertyValue('--accent').trim() || '#4ade80',
      nebula: Number(cs.getPropertyValue('--space-nebula').trim() || '0.15'),
    };
  };

  /* ---- star layers: bright stars + fine dust ---- */
  function starLayer(count: number, size: number, depth: number): StarLayer {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const kinds = new Uint8Array(count);
    const bright = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = -Math.random() * depth;
      kinds[i] = Math.random() < 0.16 ? 1 : 0;
      bright[i] = 0.45 + Math.random() * 0.55;
      colors[i * 3] = colors[i * 3 + 1] = colors[i * 3 + 2] = 1;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      size,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      sizeAttenuation: true,
    });
    return {
      geometry,
      kinds,
      bright,
      colors,
      points: new THREE.Points(geometry, material),
    };
  }

  const starGroup = new THREE.Group();
  const layers: StarLayer[] = [
    starLayer(340, 0.07, 30), // bright stars
    starLayer(900, 0.032, 24), // dust
  ];
  for (const layer of layers) starGroup.add(layer.points);
  scene.add(starGroup);

  /* ---- nebula: soft glow sprites (normal blending, works on white too) ---- */
  function glowTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const ctx = c.getContext('2d');
    if (!ctx) throw new Error('2d context unavailable');
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.4)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  const glow = glowTexture();
  const nebulae = [
    { position: new THREE.Vector3(5, 2.4, -10), scale: 15 },
    { position: new THREE.Vector3(-5.5, -2.6, -13), scale: 19 },
  ].map(({ position, scale }) => {
    const material = new THREE.SpriteMaterial({
      map: glow,
      transparent: true,
      depthWrite: false,
      opacity: 0.15,
    });
    const sprite = new THREE.Sprite(material);
    sprite.position.copy(position);
    sprite.scale.setScalar(scale);
    scene.add(sprite);
    return sprite;
  });

  /* ---- theme-aware recoloring ---- */
  const cNeutral = new THREE.Color();
  const cAccent = new THREE.Color();

  function applyTheme() {
    const { star, accent, nebula } = readTheme();
    cNeutral.set(star);
    cAccent.set(accent);
    for (const layer of layers) {
      const { kinds, bright, colors } = layer;
      for (let i = 0; i < kinds.length; i++) {
        const c = kinds[i] === 1 ? cAccent : cNeutral;
        const b = bright[i];
        colors[i * 3] = c.r * b;
        colors[i * 3 + 1] = c.g * b;
        colors[i * 3 + 2] = c.b * b;
      }
      const attr = layer.geometry.getAttribute('color');
      if (attr instanceof THREE.BufferAttribute) attr.needsUpdate = true;
    }
    for (const sprite of nebulae) {
      const material = sprite.material;
      if (material instanceof THREE.SpriteMaterial) {
        material.color.set(accent);
        material.opacity = nebula;
      }
    }
    if (reduced) renderer.render(scene, camera);
  }

  applyTheme();
  new MutationObserver(applyTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  /* ---- sizing ---- */
  const parent = canvas.parentElement;
  function resize() {
    if (!parent) return;
    const w = parent.clientWidth;
    const h = parent.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (reduced) renderer.render(scene, camera);
  }
  if (parent) new ResizeObserver(resize).observe(parent);
  resize();

  if (reduced) {
    renderer.render(scene, camera);
    return;
  }

  /* ---- pointer-driven depth parallax ---- */
  const pointer = { x: 0, y: 0 };
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
    },
    { passive: true },
  );

  /* ---- render loop, paused when hero is off-screen or tab hidden ---- */
  const t0 = performance.now();
  let running = false;
  let heroVisible = true;
  let rafId = 0;

  const frame = () => {
    const t = (performance.now() - t0) / 1000;
    starGroup.rotation.z = t * 0.01;
    starGroup.position.x = Math.sin(t * 0.05) * 0.4;
    starGroup.position.y = Math.cos(t * 0.04) * 0.25;
    const targetX = pointer.x * 1.4;
    const targetY = -pointer.y * 0.9;
    camera.position.x += (targetX - camera.position.x) * 0.04;
    camera.position.y += (targetY - camera.position.y) * 0.04;
    camera.lookAt(0, 0, -6);
    renderer.render(scene, camera);
    if (running) rafId = requestAnimationFrame(frame);
  };

  const start = () => {
    if (running) return;
    running = true;
    rafId = requestAnimationFrame(frame);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(rafId);
  };

  new IntersectionObserver((entries) => {
    const entry = entries[0];
    if (!entry) return;
    heroVisible = entry.isIntersecting;
    heroVisible ? start() : stop();
  }).observe(canvas);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden || !heroVisible) stop();
    else start();
  });

  start();
}
