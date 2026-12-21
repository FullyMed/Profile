import * as T from '../vendor/three.min.js';

/* Turns an outline ([outline, ...holes], each a list of points) into a bevelled solid, centred on its own middle */
export function solid(rings, depth, segments, { bevel = 0.075, lip = 0.13 } = {}) {
  const xs = rings[0].map((p) => p[0]);
  const ys = rings[0].map((p) => p[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const trace = (path, ring) => {
    ring.forEach(([x, y], i) => path[i ? 'lineTo' : 'moveTo'](x - cx, y - cy));
    path.closePath();
    return path;
  };
  const shape = trace(new T.Shape(), rings[0]);
  shape.holes = rings.slice(1).map((ring) => trace(new T.Path(), ring));
  const raw = new T.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: lip, bevelSize: bevel, bevelOffset: -bevel * 0.47, bevelSegments: segments, curveSegments: 1,
  });
  raw.translate(0, 0, -depth / 2);
  // Round the shading on the edges only. The front and back stay perfectly flat.
  const [caps, sides] = raw.groups;
  const all = raw.attributes.position.array;
  const cut = (g) => all.slice(g.start * 3, (g.start + g.count) * 3);
  const edge = new T.BufferGeometry();
  edge.setAttribute('position', new T.BufferAttribute(cut(sides), 3));
  const round = T.toCreasedNormals(edge, 0.7);
  const flat = cut(caps);
  const position = new Float32Array(all.length);
  const normal = new Float32Array(all.length);
  position.set(flat);
  position.set(round.attributes.position.array, flat.length);
  for (let i = 0; i < flat.length; i += 3) normal[i + 2] = Math.sign(flat[i + 2]);
  normal.set(round.attributes.normal.array, flat.length);
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.BufferAttribute(position, 3));
  geometry.setAttribute('normal', new T.BufferAttribute(normal, 3));
  raw.dispose();
  return { geometry, center: [cx, cy] };
}
