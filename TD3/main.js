import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);


const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setAnimationLoop(animate);
document.body.appendChild(renderer.domElement);
const light = new THREE.AmbientLight(0xffffff, 1);
scene.add(light);

const geometrySphere = new THREE.SphereGeometry(1, 32, 32);
const materialSphere = new THREE.MeshStandardMaterial({
  color: 0xff6600,
  roughness: 0.5,
  metalness: 0.1,
});
const sphere = new THREE.Mesh(geometrySphere, materialSphere);
sphere.position.set(0, 0, 0);
scene.add(sphere);

camera.position.z = 5;

function animate(time) {
  sphere.rotation.x = time / 2000;
  sphere.rotation.y = time / 1000;
  renderer.render(scene, camera);
}