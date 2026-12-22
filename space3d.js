import * as THREE from 'three';

const host = document.querySelector('.hero-visual');
if (host) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  const renderer = new THREE.WebGLRenderer({alpha:true, antialias:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
  renderer.setSize(host.clientWidth, host.clientHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  host.appendChild(renderer.domElement);
  renderer.domElement.className = 'planet-canvas';
  renderer.domElement.setAttribute('aria-label','Animated three-dimensional planets');

  scene.add(new THREE.AmbientLight(0x8094c8, 1.05));
  const key = new THREE.PointLight(0xffd9ae, 3.2, 40);
  key.position.set(-4, 3, 7);
  scene.add(key);
  const blueRim = new THREE.PointLight(0x368cff, 2.2, 30);
  blueRim.position.set(5, -2, -1);
  scene.add(blueRim);

  const loader = new THREE.TextureLoader();
  const tex = (url) => loader.load(url, t => { t.colorSpace = THREE.SRGBColorSpace; }, undefined, () => {});
  const textureRoot = 'https://threejs.org/examples/textures/planets/';

  function sphere(radius, map, position, roughness=1) {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 64, 64),
      new THREE.MeshStandardMaterial({map: map || null, color: map ? 0xffffff : 0x6c7fd0, roughness, metalness:0})
    );
    mesh.position.set(...position);
    scene.add(mesh);
    return mesh;
  }

  const earth = sphere(1.27, tex(textureRoot+'earth_atmos_2048.jpg'), [1.25,0.05,0], .92);
  const earthClouds = new THREE.Mesh(
    new THREE.SphereGeometry(1.292, 64, 64),
    new THREE.MeshStandardMaterial({map:tex(textureRoot+'earth_clouds_1024.png'),transparent:true,opacity:.38,depthWrite:false})
  );
  earth.add(earthClouds);

  const saturn = sphere(.72, tex(textureRoot+'saturn.jpg'), [-2.65,1.2,-1.2], .95);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(.95,1.55,96),
    new THREE.MeshStandardMaterial({map:tex(textureRoot+'saturnringcolor.jpg'),side:THREE.DoubleSide,transparent:true,opacity:.92,roughness:1})
  );
  ring.rotation.x = Math.PI/2.35;
  ring.rotation.y = -.18;
  saturn.add(ring);

  const jupiter = sphere(.54, tex(textureRoot+'jupiter.jpg'), [-2.25,-1.65,-1.5], .95);
  const moon = sphere(.22, tex(textureRoot+'moon_1024.jpg'), [3.2,1.75,-2.4], 1);

  // Fine star field
  const count = 1100, positions = new Float32Array(count*3);
  for(let i=0;i<count;i++){
    positions[i*3]=(Math.random()-.5)*22;
    positions[i*3+1]=(Math.random()-.5)*13;
    positions[i*3+2]=(Math.random()-.5)*12-3;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position',new THREE.BufferAttribute(positions,3));
  const stars = new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xc6ddff,size:.022,transparent:true,opacity:.8}));
  scene.add(stars);

  // Subtle orbital path
  const orbit = new THREE.Mesh(
    new THREE.TorusGeometry(3.25,.006,4,180),
    new THREE.MeshBasicMaterial({color:0x5c82d7,transparent:true,opacity:.3})
  );
  orbit.rotation.set(.7,.1,-.25);
  orbit.position.set(.15,0,-1.8);
  scene.add(orbit);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame = 0;
  function resize(){
    const w=host.clientWidth, h=host.clientHeight;
    camera.aspect=w/h; camera.updateProjectionMatrix();
    renderer.setSize(w,h);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  function animate(){
    requestAnimationFrame(animate);
    if(!reduced){
      earth.rotation.y += .0018;
      earthClouds.rotation.y += .0022;
      saturn.rotation.y += .001;
      jupiter.rotation.y += .0015;
      moon.position.x = 3.2 + Math.sin(frame*.006)*.18;
      stars.rotation.y += .00008;
      frame++;
    }
    renderer.render(scene,camera);
  }
  resize();
  animate();
}
