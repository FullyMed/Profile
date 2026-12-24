import * as T from '../vendor/three.min.js';
import { SUN, MOON } from './glyphs.js';
import { PROJECTS } from './shapes.js';
import { solid } from './solid.js';

/* Three levels of detail. A device starts at its best guess and steps down if frames are slow. */
const TIERS = {
  high: { dpr: 1.75, particles: 2600, glass: true, dispersion: 5, scale: 1, bevel: 6 },
  mid: { dpr: 1.5, particles: 1200, glass: true, dispersion: 0, scale: 0.6, bevel: 4 },
  lite: { dpr: 1.25, particles: 500, glass: false, dispersion: 0, scale: 0.5, bevel: 3 },
};
const forcedTier = new URLSearchParams(location.search).get('tier'); // ?tier=lite, for testing
function guessTier() {
  if (TIERS[forcedTier]) return forcedTier;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 8;
  if (navigator.connection?.saveData || cores <= 4 || memory <= 3) return 'lite';
  return matchMedia('(pointer: coarse)').matches || cores <= 6 ? 'mid' : 'high';
}

const damp = (from, to, speed, dt) => from + (to - from) * (1 - Math.exp(-speed * dt));
const easeOut = (t) => 1 - Math.pow(1 - t, 4);
const clamp01 = (t) => Math.min(1, Math.max(0, t));
const smooth = (t) => t * t * (3 - 2 * t);

/* The halves of 明, in the positions they have in the character */
const UNIT = 1 / 265;
const MID = [505, 356];
function glyph(rings, segments) {
  const { geometry, center } = solid(rings.map((ring) => ring.map(([x, y]) => [x * UNIT, y * UNIT])), 0.5, segments);
  return { geometry, home: new T.Vector3(center[0] - MID[0] * UNIT, center[1] - MID[1] * UNIT, 0) };
}

/* Scales a set of parts so that every shape fills its slot equally */
function fit(parts) {
  const whole = new T.Box3();
  const one = new T.Box3();
  for (const { geometry, matrix } of parts) {
    geometry.computeBoundingBox();
    whole.union(one.copy(geometry.boundingBox).applyMatrix4(matrix));
  }
  const size = whole.getSize(new T.Vector3());
  const k = 3.3 / Math.max(size.x, size.y);
  const middle = whole.getCenter(new T.Vector3());
  const move = new T.Matrix4().makeScale(k, k, k).multiply(new T.Matrix4().makeTranslation(-middle.x, -middle.y, -middle.z));
  return parts.map(({ geometry, matrix }) => ({ geometry, matrix: move.clone().multiply(matrix) }));
}

/* A dark room with a few strip lights. This is what the glass reflects. */
function makeRoom(renderer) {
  const room = new T.Scene();
  const box = new T.BoxGeometry(1, 1, 1);
  room.add(new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.MeshBasicMaterial({ color: 0x03040c, side: T.BackSide })));
  const lamp = (hex, power, size, at) => {
    const mesh = new T.Mesh(box, new T.MeshBasicMaterial({ color: new T.Color(hex).multiplyScalar(power) }));
    mesh.scale.set(...size);
    mesh.position.set(...at);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  lamp('#ffffff', 14, [10, 0.9, 0.1], [0, 9, 5]);
  lamp('#5a78ff', 18, [1.6, 13, 0.1], [-10, 1, 3]);
  lamp('#a060ff', 18, [1.6, 13, 0.1], [10, 0, 2]);
  lamp('#6fe0ff', 10, [9, 0.6, 0.1], [3, -9, 4]);
  lamp('#4456ff', 4, [9, 6, 0.1], [-3, 2, -12]);
  // In front, so the flat faces catch a moving sheen
  lamp('#8ea2ff', 12, [0.9, 7, 0.1], [-4.5, 2, 11]);
  lamp('#8a7dff', 8, [1.8, 7, 0.1], [2.5, 3, 11]);
  lamp('#7fd4ff', 7, [0.5, 7, 0.1], [6, -2, 10]);
  const pmrem = new T.PMREMGenerator(renderer);
  const map = pmrem.fromScene(room, 0.015).texture;
  pmrem.dispose();
  room.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  return map;
}

/* Sun and moon: a bright disc partly covered by a dark one */
const lightShader = {
  uniforms: {
    moon: { value: new T.Vector2(0.2, 0.12) }, power: { value: 1 }, time: { value: 0 },
    film3: { value: [new T.Vector3(), new T.Vector3(), new T.Vector3()] }, // the three colours that run through the light
  },
  vertexShader: `
    varying vec2 p;
    void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
    varying vec2 p; uniform vec2 moon; uniform float power; uniform float time; uniform vec3 film3[3];
    vec3 film(float t){
      float a = 0.5 + 0.5 * sin(t * 6.283);
      float b = 0.5 + 0.5 * sin(t * 6.283 + 2.2);
      return mix(mix(film3[0], film3[1], a), film3[2], b * b * 0.55);
    }
    void main(){
      float d = length(p);
      float m = length(p - moon);
      float edge = fwidth(d) * 1.2;
      float sun = 1.0 - smoothstep(1.0 - edge, 1.0 + edge, d);
      float shade = smoothstep(0.985 - edge, 0.985 + edge, m);
      float lit = sun * shade;
      vec2 away = -normalize(moon + 1e-4);
      float side = clamp(0.5 + 0.5 * dot(normalize(p + 1e-5), away), 0.0, 1.0); // pow() below needs 0 or more
      float angle = atan(p.y, p.x) / 6.283;
      vec3 tint = film(angle + d * 0.55 + time * 0.03);
      float rim = exp(-abs(d - 1.0) * 34.0);
      vec3 col = tint * lit * 2.6;
      col += mix(vec3(0.80, 0.88, 1.0), film3[2], 0.25) * rim * (0.10 + pow(side, 3.0)) * 3.0 * mix(0.3, 1.0, sun);
      col += tint * exp(-max(d - 1.0, 0.0) * 9.0) * (1.0 - sun) * (0.06 + pow(side, 2.5) * 0.30);
      col += film3[0] * 0.13 * sun * (1.0 - shade);
      float fade = 1.0 - smoothstep(1.2, 1.7, d);
      gl_FragColor = vec4(col * fade * power, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
};

/* Specks of light: a tilted band that circles the character, plus a little loose dust.
   They give way to the pointer. */
const speckShader = {
  uniforms: {
    time: { value: 0 }, dpr: { value: 1 }, pointer: { value: new T.Vector3(0, 0, 99) },
    center: { value: new T.Vector3() }, spread: { value: 1 }, tilt: { value: 0.42 }, dim: { value: 1 },
    film3: lightShader.uniforms.film3,
  },
  vertexShader: `
    attribute vec4 seed; varying vec3 tint; varying float glow;
    uniform float time, dpr, spread, front, tilt, dim; uniform vec3 pointer, center, film3[3];
    void main(){
      // position holds: angle, radius, height within the band
      float speed = 0.075 / (0.5 + position.y * 0.3);
      float angle = position.x + time * speed;
      float wave = sin(angle * 3.0 + time * 0.25 + seed.y) * 0.10;
      vec3 at = vec3(cos(angle) * position.y, position.z + wave, sin(angle) * position.y);
      float c = cos(tilt), k = sin(tilt);
      at = vec3(at.x * c - at.y * k, at.x * k + at.y * c, at.z);
      at.yz = vec2(at.y * 0.94 - at.z * 0.34, at.y * 0.34 + at.z * 0.94);
      vec4 world = vec4(center + at * spread, 1.0);
      vec2 push = world.xy - pointer.xy;
      float near = exp(-dot(push, push) * 1.1) * exp(-(world.z - pointer.z) * (world.z - pointer.z) * 0.05);
      world.xy += normalize(push + 1e-4) * near * 0.7;
      vec4 view = viewMatrix * world;
      float dist = -view.z;
      gl_Position = projectionMatrix * view;
      gl_PointSize = dpr * (0.9 + seed.w * seed.w * 2.4) * clamp(13.0 / max(dist, 0.5), 0.5, 5.0);
      float twinkle = 0.65 + 0.35 * sin(time * (0.5 + seed.x) + seed.y * 40.0);
      glow = dim * twinkle * smoothstep(0.4, 2.2, dist) * (1.0 + near * 1.8);
      glow *= front > 0.5 ? step(center.z, world.z) : step(world.z, center.z);
      float hue = 0.5 + 0.5 * sin(angle * 2.0 + position.y);
      tint = mix(film3[0], film3[1], hue) * 0.8 + 0.2;
      tint = mix(tint, mix(film3[2], vec3(1.0), 0.7), step(0.8, seed.w));
    }`,
  fragmentShader: `
    varying vec3 tint; varying float glow;
    void main(){
      float a = smoothstep(0.5, 0.12, length(gl_PointCoord - 0.5));
      gl_FragColor = vec4(tint * a * glow * 1.15, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
};

const BAND = 2.8; // radius of the band
function makeSpecks(count) {
  const position = new Float32Array(count * 3);
  const seed = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    const spread = (Math.random() + Math.random() + Math.random()) / 1.5 - 1;
    const dust = i % 14 === 0;
    const radius = dust ? 2 + Math.random() * 6 : BAND + spread * 0.62;
    const height = dust ? (Math.random() - 0.5) * 5 : (Math.random() + Math.random() - 1) * 0.16;
    position.set([Math.random() * Math.PI * 2, radius, height], i * 3);
    seed.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.BufferAttribute(position, 3));
  geometry.setAttribute('seed', new T.BufferAttribute(seed, 4));
  // Drawn twice: specks behind the glass first, so it can bend them, then the ones in front of it.
  const group = new T.Group();
  for (const front of [0, 1]) {
    const material = new T.ShaderMaterial({ ...speckShader, blending: T.AdditiveBlending, depthWrite: false, transparent: !!front });
    material.uniforms = { ...speckShader.uniforms, front: { value: front } };
    const points = new T.Points(geometry, material);
    points.frustumCulled = false;
    points.renderOrder = front ? 1 : -1;
    group.add(points);
  }
  return group;
}

function makeGlass(level) {
  if (level.glass) {
    return new T.MeshPhysicalMaterial({
      color: 0xffffff, roughness: 0.03, metalness: 0, transmission: 1, ior: 1.5, thickness: 0.8,
      dispersion: level.dispersion, attenuationColor: new T.Color('#8f9dff'), attenuationDistance: 3.2,
      iridescence: 0.85, iridescenceIOR: 1.35, iridescenceThicknessMinimum: 180, iridescenceThicknessMaximum: 335,
      envMapIntensity: 1.15,
    });
  }
  // Light version: see-through with bright edges, but no bending of what is behind it.
  return new T.MeshPhysicalMaterial({
    color: 0x1a2358, roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.5,
    iridescence: 1, iridescenceIOR: 1.5, iridescenceThicknessMinimum: 180, iridescenceThicknessMaximum: 335, envMapIntensity: 1.7,
  });
}

/* The project shapes get a brighter glass whose edges glow in the project's colour */
const rim = { value: new T.Vector3(1, 1, 1) };
function tint(material) {
  material.envMapIntensity = 2.8;
  material.attenuationDistance = 6;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.rim = rim;
    shader.fragmentShader = `uniform vec3 rim;\n${shader.fragmentShader}`.replace('#include <emissivemap_fragment>', `
      #include <emissivemap_fragment>
      float turned = 1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0);
      totalEmissiveRadiance += rim * (0.022 + turned * turned * turned * 0.4);`);
  };
  return material;
}

export function startScene(stage, { reduced, onLost }) {
  let tier = guessTier();
  let q = TIERS[tier];
  const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = T.NeutralToneMapping;
  const canvas = renderer.domElement;
  stage.replaceChildren(canvas);

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(30, 1, 0.1, 60);
  scene.environment = makeRoom(renderer);
  let glass = makeGlass(q);
  let tinted = tint(makeGlass(q));

  /* 明: 日 on the left, 月 on the right */
  const word = new T.Group();
  scene.add(word);
  const halves = [[SUN, -1], [MOON, 1]].map(([rings, dir]) => {
    const { geometry, home } = glyph(rings, q.bevel);
    const mesh = new T.Mesh(geometry, glass);
    word.add(mesh);
    return { mesh, home, dir };
  });

  /* The chosen project's shape. Built the first time it is needed. */
  const shape = new T.Group();
  shape.visible = false;
  scene.add(shape);
  const built = {};
  let shown = '';
  let wanted = stage.dataset.pick || Object.keys(PROJECTS)[0];
  let turn = 0; // 0: edge-on and small, 1: facing you
  function showShape(id) {
    shown = id;
    built[id] ??= fit(PROJECTS[id].build(q.bevel));
    shape.clear();
    for (const { geometry, matrix } of built[id]) {
      const mesh = new T.Mesh(geometry, tinted);
      mesh.matrixAutoUpdate = false;
      mesh.matrix.copy(matrix);
      shape.add(mesh);
    }
  }
  const paint = lightShader.uniforms;
  const ground = new T.Color(PROJECTS[wanted].ground);
  const colours = () => PROJECTS[wanted].film.map((rgb) => new T.Vector3(...rgb));
  let film = colours();
  let groundTo = ground.clone();
  colours().forEach((c, i) => paint.film3.value[i].copy(c));

  const light = new T.Mesh(
    new T.PlaneGeometry(4.4, 4.4),
    new T.ShaderMaterial({ ...lightShader, blending: T.AdditiveBlending, depthWrite: false }),
  );
  light.renderOrder = -2;
  scene.add(light);
  let specks = makeSpecks(q.particles);
  scene.add(specks);

  /* Pointer and scroll, eased. On touch screens the glass sways by itself. */
  const aim = { x: 0, y: 0 };
  const now = { x: 0, y: 0, scroll: 0 };
  let touched = false;
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    touched = true;
    aim.x = (e.clientX / innerWidth) * 2 - 1;
    aim.y = 1 - (e.clientY / innerHeight) * 2;
  }, { passive: true });

  /* The page decides where things are. Slots are empty boxes in the layout that the glass is drawn into. */
  const find = (name) => document.querySelector(`[data-slot="${name}"]`);
  const sections = ['projects', 'experience', 'about', 'contact'];
  let flight = 1; // how far to scroll before the camera is through 明
  let reach = 1; // the longest possible scroll
  function measure() {
    const projects = document.getElementById('projects');
    flight = Math.max(1, (projects ? projects.offsetTop : innerHeight * 1.8) * 0.88);
    reach = Math.max(flight + 1, document.documentElement.scrollHeight - innerHeight);
  }
  const scrolled = () => clamp01(scrollY / flight);

  const DIST = 13;
  const place = { x: 0, y: 0, size: 1 };
  let width = 1;
  let height = 1;
  let unit = 1; // world units in one CSS pixel, at DIST from the camera
  const right = new T.Vector3();
  const up = new T.Vector3();
  const ahead = new T.Vector3();
  const spot = new T.Vector3();
  /* The world position behind a point on the screen */
  const put = (target, x, y, far = DIST) => {
    const k = (unit * far) / DIST;
    return target.copy(camera.position)
      .addScaledVector(right, (x - width / 2) * k)
      .addScaledVector(up, (height / 2 - y) * k)
      .addScaledVector(ahead, far);
  };
  const box = (name) => {
    const el = find(name);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    if (!r.width || r.bottom < -80 || r.top > height + 80) return null;
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, top: r.top, w: r.width, h: r.height, small: Math.min(r.width, r.height) };
  };

  /* Where the light rests between the slots: screen position, size and strength. Eased from stop to stop. */
  const rest = { x: 0, y: 0, size: 2, power: 0, cover: 1, near: 10, spread: 1, dust: 1 };
  let settled = false;
  function stopFor(work, about, end) {
    const middle = innerHeight * 0.5;
    let here = '';
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < middle) here = id;
    }
    const narrow = width <= 1080;
    if (end && (here === 'contact' || reduced.matches)) return { x: end.x, y: end.y, size: end.small * unit * 0.52, power: 1, cover: 0, near: 13, spread: (end.small * unit) / 3.6, dust: 1 };
    if (about && (here === 'about' || reduced.matches)) return { x: about.x - about.w * 0.06, y: about.y - about.h * 0.12, size: about.small * unit * 0.7, power: 0.85, cover: 1, near: 13, spread: narrow ? 0.7 : 0.95, dust: narrow ? 0.45 : 1 };
    if (work && (!here || here === 'projects' || reduced.matches)) return { x: work.x, y: work.y, size: work.small * unit * 0.52, power: 1, cover: 0.42, near: 13, spread: (work.small * unit) / 4.2, dust: 1 };
    if (reduced.matches) return { ...rest, power: 0, dust: 0 };
    // Between the slots there is text on top, so the light steps back, most of all on narrow screens.
    const quiet = narrow ? 0.12 : 1;
    const dust = narrow ? 0.3 : 0.75;
    if (here === 'contact') return { x: width * (narrow ? 0.5 : 0.76), y: height * 0.3, size: 1.6, power: 0.25 * quiet, cover: 0.5, near: 12, spread: 0.9, dust };
    if (here === 'about') return { x: width * 0.93, y: height * 0.13, size: 1.45, power: 0.28 * quiet, cover: 1, near: 7, spread: 1.3, dust };
    return { x: width * 0.84, y: height * 0.24, size: 2.3, power: 0.5 * quiet, cover: 1, near: 7, spread: 1.4, dust };
  }

  let clock = 0;
  let intro = reduced.matches ? 1 : 0;

  function pose(dt) {
    const t = clock;
    const still = reduced.matches;
    const s = now.scroll;
    const calm = 1 - s;
    const together = easeOut(intro);
    const fly = smooth(s);
    const lift = still ? scrollY * unit : 0; // reduced motion: the hero simply scrolls away with its text
    const past = still ? (scrollY > innerHeight * 0.7 ? 1 : 0) : smooth(clamp01((s - 0.62) / 0.38));
    const travel = clamp01((scrollY - flight) / (reach - flight));

    /* Camera: through the gap between 日 and 月, then a slow roll down the rest of the page */
    now.travel = still ? 0 : damp(now.travel ?? travel, travel, 4, dt);
    const roll = Math.sin(now.travel * Math.PI) * 0.16;
    camera.position.set(now.x * 0.5 * calm + place.x * fly, now.y * 0.35 * calm + place.y * fly, DIST - fly * (DIST + 1.5));
    camera.rotation.set(-now.y * 0.012, now.x * 0.012, roll);
    camera.updateMatrixWorld();
    camera.matrixWorld.extractBasis(right, up, ahead);
    ahead.negate();

    const work = box('work');
    const about = box('about');
    const end = box('contact');

    /* 明 */
    const finale = end && past > 0.9;
    word.visible = finale || (s < 0.995 && place.y + lift < 9);
    let open = (1 - together) * 1.5 + Math.pow(s, 1.4) * 1.5;
    let twist = 1 - together;
    if (finale) {
      const met = still ? 1 : easeOut(clamp01((height - end.top) / (height * 0.62)));
      open = (1 - met) * 1.7;
      twist = 1 - met;
      put(word.position, end.x, end.y);
      word.scale.setScalar((end.small * unit) / 3.9);
      word.quaternion.copy(camera.quaternion);
      word.rotateY(now.x * 0.4 - 0.2 + Math.sin(t * 0.27) * 0.08);
      word.rotateX(-now.y * 0.2 + Math.sin(t * 0.33) * 0.04);
    } else {
      word.position.set(place.x, place.y + lift, 0);
      word.scale.setScalar(place.size);
      word.rotation.set((-now.y * 0.24 + Math.sin(t * 0.33) * 0.04) * calm, (now.x * 0.42 - 0.24 + Math.sin(t * 0.27) * 0.07) * calm, 0);
    }
    const loose = finale ? 1 : calm;
    for (const { mesh, home, dir } of halves) {
      mesh.position.set(
        home.x + dir * (0.05 + open),
        home.y + Math.sin(t * 0.55 + dir) * 0.045,
        dir * (Math.sin(t * 0.4) * 0.06 + now.x * 0.12) * loose,
      );
      mesh.rotation.set(0, dir * (-twist * 1.1 + now.x * 0.08 - (finale ? 0 : s * 0.7)), dir * now.y * 0.02);
    }

    /* The chosen project: turns edge-on, changes, and turns back. A new choice can interrupt it at any point. */
    const same = shown === wanted;
    shape.visible = !!work && (still || s > 0.45);
    if (still) { if (!same) showShape(wanted); turn = 1; }
    else {
      turn = same ? damp(turn, 1, 7, dt) : turn - dt * 7;
      if (!same && (turn <= 0 || !shape.visible)) { showShape(wanted); turn = 0; }
    }
    if (shape.visible) {
      const k = clamp01(turn);
      const side = same ? -1 : 1;
      put(shape.position, work.x, work.y + Math.sin(t * 0.6) * 5);
      shape.scale.setScalar(((work.small * unit) / 3.9) * (0.62 + 0.38 * k));
      shape.quaternion.copy(camera.quaternion);
      shape.rotateX(0.12 - now.y * 0.3 + Math.sin(t * 0.36) * 0.05);
      shape.rotateY(side * (1 - k) * 1.57 - 0.34 + now.x * 0.4 + Math.sin(t * 0.3) * 0.14);
    }

    /* The light behind the glass. The pointer slides the moon across the sun. */
    const goal = stopFor(work, about, finale ? end : null);
    // Things tied to a slot keep up with the page; free ones drift.
    const tied = goal.near === 13;
    const pace = still || !settled ? 1 : 1 - Math.exp(-(tied ? 9 : 3) * dt);
    for (const key in rest) rest[key] += (goal[key] - rest[key]) * pace;
    settled = true;
    light.position.set(place.x * 1.2 + 0.2 - now.x * 0.2, place.y * 1.2 + lift * 1.26 - now.y * 0.15, -3.4 - s * 5);
    put(spot, rest.x - now.x * 14, rest.y + now.y * 10, DIST + 3.4);
    light.position.lerp(spot, past);
    light.quaternion.copy(camera.quaternion);
    light.scale.setScalar(T.MathUtils.lerp(place.size * 2.15, rest.size * 1.26, past));
    // On the way down the page the moon closes over it, leaving a thin ring of light. At the end it opens again.
    const cover = T.MathUtils.lerp(smooth(s), rest.cover, past);
    paint.moon.value.set(
      T.MathUtils.lerp(0.3 + now.x * 0.3, 0.05 + now.x * 0.02, cover),
      T.MathUtils.lerp(0.26 + now.y * 0.24, 0.04 + now.y * 0.02, cover),
    );
    paint.power.value = T.MathUtils.lerp((0.35 + 0.65 * together) * (1 - smooth(s) * 0.45), rest.power, past);
    paint.time.value = t;
    paint.film3.value.forEach((c, i) => c.lerp(film[i], still ? 1 : 1 - Math.exp(-4 * dt)));
    const [, , bright] = paint.film3.value;
    tinted.attenuationColor.setRGB(0.55 + bright.x * 0.45, 0.55 + bright.y * 0.45, 0.55 + bright.z * 0.45);
    rim.value.set(0.1 + bright.x * 0.9, 0.1 + bright.y * 0.9, 0.1 + bright.z * 0.9);
    if (!tinted.transmission) tinted.color.setRGB(bright.x * 0.12, bright.y * 0.12, bright.z * 0.12);
    ground.lerp(groundTo, still ? 1 : 1 - Math.exp(-4 * dt));
    renderer.setClearColor(ground, 1);

    const dots = speckShader.uniforms;
    dots.time.value = t;
    dots.tilt.value = 0.42 + now.travel * 2.4;
    dots.center.value.set(place.x, place.y + lift, 0);
    put(spot, rest.x, rest.y, rest.near);
    dots.center.value.lerp(spot, past);
    dots.spread.value = T.MathUtils.lerp(place.size * (1.25 - 0.25 * together + s * 0.4), rest.spread, past);
    dots.dim.value = T.MathUtils.lerp(1, rest.dust, past);
    if (touched) {
      put(spot, ((now.x + 1) / 2) * width, ((1 - now.y) / 2) * innerHeight, T.MathUtils.lerp(camera.position.z, rest.near, past));
      dots.pointer.value.copy(spot);
    }
  }

  function draw(dt = 0) {
    if (reduced.matches) now.x = now.y = now.scroll = 0;
    pose(dt);
    renderer.render(scene, camera);
  }

  /* Hero layout: beside the text on wide screens and on phones held sideways, above it on narrow ones */
  let ratio = 0;
  function resize(force) {
    const dpr = Math.min(devicePixelRatio || 1, q.dpr);
    // A phone's address bar sliding away also counts as a resize, but the picture keeps its size
    if (force !== true && width === stage.clientWidth && height === stage.clientHeight && ratio === dpr) {
      measure();
      return;
    }
    width = stage.clientWidth;
    height = stage.clientHeight;
    ratio = dpr;
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    renderer.transmissionResolutionScale = q.scale;
    speckShader.uniforms.dpr.value = dpr;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const tall = 2 * DIST * Math.tan(T.MathUtils.degToRad(camera.fov / 2));
    const wide = tall * camera.aspect;
    unit = tall / height;
    if (width > 1080) {
      place.size = Math.min(1.12, (wide * 0.36) / 3.6);
      place.x = wide * 0.255;
      place.y = tall * 0.1;
    } else if (width > 640 && height < 520) {
      place.size = Math.min((wide * 0.25) / 3.6, (tall * 0.55) / 3.6);
      place.x = wide * 0.355;
      place.y = tall * -0.03;
    } else {
      place.size = Math.min(0.92, (wide * 0.62) / 3.6, (tall * 0.3) / 3.6);
      place.x = width > 640 ? wide * 0.16 : 0;
      place.y = tall * 0.255;
    }
    measure();
    draw();
  }

  function setTier(name) {
    tier = name;
    q = TIERS[name];
    const old = glass;
    glass = makeGlass(q);
    for (const { mesh } of halves) mesh.material = glass;
    old.dispose();
    tinted.dispose();
    tinted = tint(makeGlass(q));
    for (const mesh of shape.children) mesh.material = tinted;
    scene.remove(specks);
    for (const points of specks.children) {
      points.geometry.dispose();
      points.material.dispose();
    }
    specks = makeSpecks(q.particles);
    scene.add(specks);
    document.documentElement.dataset.tier = name;
    resize(true);
  }

  /* The loop, with a speed check that steps the detail down on slow devices */
  let last = 0;
  let frame = 0;
  let count = 0;
  let spent = 0;
  function loop(time) {
    frame = requestAnimationFrame(loop);
    const raw = (time - last) / 1000;
    last = time;
    const dt = Math.max(0, Math.min(raw, 1 / 20));
    clock += dt;
    intro = Math.min(1, intro + dt / 2);
    if (!touched) {
      aim.x = Math.sin(clock * 0.35) * 0.35;
      aim.y = Math.cos(clock * 0.28) * 0.25;
    }
    now.x = damp(now.x, aim.x, 3.2, dt);
    now.y = damp(now.y, aim.y, 3.2, dt);
    now.scroll = damp(now.scroll, scrolled(), 5, dt);
    draw(dt);
    if (!forcedTier && tier !== 'lite' && clock > 0.8 && raw < 0.5) {
      count++;
      spent += raw;
      if (count === 45) {
        if (spent / count > 1 / 38) setTier(tier === 'high' ? 'mid' : 'lite');
        count = spent = 0;
      }
    }
  }
  const play = () => {
    cancelAnimationFrame(frame);
    if (reduced.matches) {
      intro = 1;
      draw();
    } else if (!document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    }
  };
  // With reduced motion nothing moves by itself, so a new picture is only needed when the page scrolls.
  const follow = () => { if (reduced.matches) requestAnimationFrame(() => draw()); };
  const pick = (e) => {
    wanted = e.detail;
    film = colours();
    groundTo = new T.Color(PROJECTS[wanted].ground);
    follow();
  };

  document.documentElement.dataset.tier = tier;
  now.scroll = scrolled();
  resize();
  now.scroll = reduced.matches ? 0 : scrolled(); // a reload halfway down the page starts there
  requestAnimationFrame(() => canvas.classList.add('is-on'));
  const grown = new ResizeObserver(() => { measure(); follow(); });
  grown.observe(document.body);
  document.addEventListener('visibilitychange', play);
  reduced.addEventListener('change', play);
  addEventListener('resize', resize);
  addEventListener('scroll', follow, { passive: true });
  stage.addEventListener('pick', pick);
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    cancelAnimationFrame(frame);
    grown.disconnect();
    document.removeEventListener('visibilitychange', play);
    reduced.removeEventListener('change', play);
    removeEventListener('resize', resize);
    removeEventListener('scroll', follow);
    stage.removeEventListener('pick', pick);
    onLost();
  });
  play();
}
