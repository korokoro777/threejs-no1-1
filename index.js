import * as THREE from "three";

const scene = new THREE.Scene();

const renderer = new THREE.WebGLRenderer({ antialias: true });
document.body.appendChild(renderer.domElement);
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.z = 3;

const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
const starGeometry = createStarGeometry();

const material = new THREE.MeshNormalMaterial();

const cube = new THREE.Mesh(boxGeometry, material);
const star = new THREE.Mesh(starGeometry, material);
scene.add(cube);
scene.add(star);

cube.position.x = -1
star.position.x = 1

onResize();
renderer.setAnimationLoop(animate);
window.addEventListener("resize", onResize);

function createStarGeometry(innerRadius = 0.3, outerRadius = 0.6, points = 5) {
  const shape = new THREE.Shape();
  const PI2 = Math.PI * 2;
  const inc = PI2 / (points * 2);
  shape.moveTo(outerRadius, 0);
  let inner = true;
  for (let i = inc; i < PI2; i += inc) {
    const radius = inner ? innerRadius : outerRadius;
    shape.lineTo(Math.cos(i) * radius, Math.sin(i) * radius);
    inner = !inner;
  }
  const extrudeSettings = {
    steps: 1,
    depth: 0.6,
    bevelEnabled: false,
  };
  return new THREE.ExtrudeGeometry(shape, extrudeSettings);
}

function animate() {
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;
  star.rotation.x += 0.01;
  star.rotation.y += 0.01;
  renderer.render(scene, camera);
}

function onResize() {
  //サイズを取得
  const width = window.innerWidth;
  const height = window.innerHeight;
  //レンダラーの調整
  resizeRendererToDisplaySize(renderer);
  // カメラのアスペクト比
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}

function resizeRendererToDisplaySize(renderer) {
  const canvas = renderer.domElement;
  const pixelRatio = window.devicePixelRatio;
  const width = (canvas.clientWidth * pixelRatio) | 0;
  const height = (canvas.clientHeight * pixelRatio) | 0;
  const needResize = canvas.width !== width || canvas.height !== height;
  if (needResize) {
    renderer.setSize(width, height, false);
  }
  return needResize;
}
