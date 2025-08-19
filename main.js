import * as THREE from 'three';

// Crear escena
const scene = new THREE.Scene();

// Crear cámara
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

// Crear renderizador y agregarlo al documento
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Crear un cubo
const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

// Posicionar la cámara
camera.position.z = 5;

// Animación
function animate() {
  requestAnimationFrame(animate);
  cube.rotation.x += 0.01; // Girar en X
  cube.rotation.y += 0.01; // Girar en Y
  renderer.render(scene, camera);
}

animate();

