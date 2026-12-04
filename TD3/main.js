import * as THREE from 'three';

// --- Scène, caméra, rendu ---
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 3;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setAnimationLoop(animate);
document.body.appendChild(renderer.domElement);

const loader = new THREE.TextureLoader();
loader.setCrossOrigin('anonymous');

// --- Lumière ---
scene.add(new THREE.AmbientLight(0xffffff, 1));

// --- Terre ---
const RAYON = 1;
const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(RAYON, 64, 64),
  new THREE.MeshStandardMaterial({ map: loader.load('earth.jpg') })
);
scene.add(sphere);

// --- Conversion latitude/longitude -> position sur la sphère ---
function latLngVersVector3(lat, lng, rayon) {
  const phi = (90 - lat) * Math.PI / 180;
  const theta = (lng + 180) * Math.PI / 180;
  return new THREE.Vector3(
    -rayon * Math.sin(phi) * Math.cos(theta),
     rayon * Math.cos(phi),
     rayon * Math.sin(phi) * Math.sin(theta)
  );
}

const geoMarqueur = new THREE.SphereGeometry(0.012, 8, 8);
const matMarqueur = new THREE.MeshBasicMaterial({ color: 0xff0000 });

function ajouterPays(lat, lng, code) {
  const marqueur = new THREE.Mesh(geoMarqueur, matMarqueur);
  marqueur.position.copy(latLngVersVector3(lat, lng, RAYON));
  sphere.add(marqueur);

  const drapeau = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: loader.load(`https://flagcdn.com/w80/${code.toLowerCase()}.png`)
    })
  );
  drapeau.position.copy(latLngVersVector3(lat, lng, RAYON + 0.04));
  drapeau.scale.set(0.045, 0.03, 1);
  sphere.add(drapeau);
}

async function chargerTousLesPays() {
  const response = await fetch('https://cdn.jsdelivr.net/npm/world-countries/countries.json');
  const pays = await response.json();
  console.log(pays.length, 'pays chargés');

  pays.forEach(p => {
    if (!p.latlng || p.latlng.length < 2) return;
    const [lat, lng] = p.latlng;
    ajouterPays(lat, lng, p.cca2);
  });
}

chargerTousLesPays().catch(err => console.error('Erreur :', err));

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
  sphere.rotation.y += 0.002;
  renderer.render(scene, camera);
}