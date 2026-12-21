// Lists the parts of Three.js the site uses. Not part of the site.
// To rebuild vendor/three.min.js after adding a name here (in a temporary folder):
//   npm i three@0.188.0 esbuild
//   npx esbuild three-entry.mjs --bundle --minify --format=esm --legal-comments=inline --outfile=three.min.js
export {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Points,
  Shape, Path, ExtrudeGeometry, BoxGeometry, PlaneGeometry, SphereGeometry, LatheGeometry, BufferGeometry, BufferAttribute,
  MeshPhysicalMaterial, MeshBasicMaterial, ShaderMaterial,
  Color, Vector2, Vector3, Matrix4, Box3, MathUtils, PMREMGenerator,
  AdditiveBlending, BackSide, FrontSide, DoubleSide, NeutralToneMapping, SRGBColorSpace,
} from 'three';
export { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
