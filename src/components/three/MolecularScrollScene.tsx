import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface MolecularScrollSceneProps {
  progress: number;
  activeStep: number;
}

const NODE_COUNT = 72;

/**
 * 5 Sculptural Full-Viewport 3D Polymer Architectures (72 nodes each),
 * scaled cleanly inside radius ~2.1 so nothing EVER clips top or bottom:
 * 0: PE — Crystalline Wave Lattice
 * 1: PP — Double 3_1 Isotactic Helix
 * 2: PS — Geodesic Hexagonal Crystal Cage
 * 3: TPEE — Toroidal Elastic Wave Spring
 * 4: Circular PCR — Imploding Fibonacci Spiral Torus
 */
function buildArchitectures(): THREE.Vector3[][] {
  // 0: PE Crystalline Wave Planes (3 sleek horizontal ribbons x 24 nodes)
  const pe: THREE.Vector3[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const row = Math.floor(i / 24); // 0, 1, 2
    const col = i % 24;
    const x = (col - 11.5) * 0.21;
    const y = (row - 1) * 0.68 + Math.sin(col * 0.8) * 0.16;
    const z = (col % 2 === 0 ? 0.14 : -0.14) + (row - 1) * 0.35;
    pe.push(new THREE.Vector3(x, y, z));
  }

  // 1: PP Double Helical Spiral
  const pp: THREE.Vector3[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const strand = i % 2 === 0 ? 0 : Math.PI;
    const idx = Math.floor(i / 2);
    const t = (idx / 35 - 0.5) * 3.4;
    const angle = idx * 0.42 + strand;
    const r = 1.15;
    pp.push(new THREE.Vector3(Math.cos(angle) * r, t * 0.56, Math.sin(angle) * r));
  }

  // 2: PS Fibonacci Crystal Sphere
  const ps: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < NODE_COUNT; i++) {
    const y = 1 - (i / (NODE_COUNT - 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const scale = 1.68;
    ps.push(
      new THREE.Vector3(
        Math.cos(theta) * radius * scale,
        y * scale * 0.92,
        Math.sin(theta) * radius * scale
      )
    );
  }

  // 3: TPEE Dynamic Coiled Toroidal Spring
  const tpee: THREE.Vector3[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const u = (i / NODE_COUNT) * Math.PI * 2;
    const coils = 8;
    const R = 1.55;
    const r = 0.42;
    const x = (R + r * Math.cos(coils * u)) * Math.cos(u);
    const y = r * Math.sin(coils * u) * 1.35;
    const z = (R + r * Math.cos(coils * u)) * Math.sin(u);
    tpee.push(new THREE.Vector3(x, y, z));
  }

  // 4: Circular PCR Torus Knot Vortex
  const circular: THREE.Vector3[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const u = (i / NODE_COUNT) * Math.PI * 2;
    const p = 2;
    const q = 3;
    const r = 1.18 + 0.46 * Math.cos(q * u);
    const x = r * Math.cos(p * u);
    const y = 0.58 * Math.sin(q * u);
    const z = r * Math.sin(p * u);
    circular.push(new THREE.Vector3(x, y, z));
  }

  return [pe, pp, ps, tpee, circular];
}

const ACCENTS = [0x7ad626, 0x8ed242, 0x60a5fa, 0xa3e635, 0x7ad626];

export const MolecularScrollScene: React.FC<MolecularScrollSceneProps> = ({
  progress,
  activeStep,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(progress);
  const stepRef = useRef(activeStep);
  progressRef.current = progress;
  stepRef.current = activeStep;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const getCameraZ = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      if (aspect < 0.65) return 11.4;
      return aspect < 1.15 ? 9.6 : 7.5;
    };

    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.15, getCameraZ(container.clientWidth, container.clientHeight));

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(4, 7, 6);
    scene.add(keyLight);

    const coreLight = new THREE.PointLight(0x7ad626, 5.0, 14);
    coreLight.position.set(0, 0, 1.8);
    scene.add(coreLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 2.4, 15);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Delicate Precision Orbital Ring (radius 1.95 -> always well inside 100vh frustum, ZERO clipping!)
    const ringGeo = new THREE.TorusGeometry(1.95, 0.006, 16, 160);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.13,
    });
    const ringA = new THREE.Mesh(ringGeo, ringMat);
    ringA.rotation.x = Math.PI / 2.4;
    const ringB = new THREE.Mesh(ringGeo, ringMat);
    ringB.rotation.y = Math.PI / 3;
    rootGroup.add(ringA);
    rootGroup.add(ringB);

    // Refined Refractive Glass & Brushed Titanium Micro-Spheres
    const sphereGeo = new THREE.SphereGeometry(0.095, 28, 28);
    const darkChromeMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e242c,
      metalness: 0.94,
      roughness: 0.12,
      clearcoat: 1.0,
    });
    const jewelMat = new THREE.MeshPhysicalMaterial({
      color: 0x7ad626,
      transmission: 0.72,
      opacity: 1,
      transparent: true,
      ior: 1.54,
      roughness: 0.06,
      thickness: 0.8,
      clearcoat: 1.0,
      emissive: 0x1d4a04,
      emissiveIntensity: 0.35,
    });

    const nodes: THREE.Mesh[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const m = new THREE.Mesh(sphereGeo, i % 2 === 0 ? jewelMat : darkChromeMat);
      if (i % 4 === 0) m.scale.setScalar(1.28);
      rootGroup.add(m);
      nodes.push(m);
    }

    // Ultra-Sleek Precision Covalent Filaments
    const bondGeo = new THREE.CylinderGeometry(0.016, 0.016, 1, 10);
    const bondMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.85,
      roughness: 0.18,
      transparent: true,
      opacity: 0.65,
    });
    const bonds: THREE.Mesh[] = [];
    for (let i = 0; i < NODE_COUNT - 1; i++) {
      const b = new THREE.Mesh(bondGeo, bondMat);
      rootGroup.add(b);
      bonds.push(b);
    }

    // Deep-Space Ambient Micro-Pellets (150 subtle floating glass pellets)
    const pelletGeo = new THREE.CapsuleGeometry(0.032, 0.028, 6, 10);
    const pelletMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbe4ee,
      transmission: 0.8,
      opacity: 1,
      transparent: true,
      ior: 1.5,
      roughness: 0.12,
      clearcoat: 1,
    });
    const PELLET_COUNT = 150;
    const pelletInst = new THREE.InstancedMesh(pelletGeo, pelletMat, PELLET_COUNT);
    scene.add(pelletInst);

    const pelletSeeds = Array.from({ length: PELLET_COUNT }, (_, i) => ({
      theta: (i / PELLET_COUNT) * Math.PI * 2,
      radius: 2.3 + ((i * 31) % 100) / 100 * 2.2,
      y: (((i * 43) % 100) / 100 - 0.5) * 3.0,
      speed: 0.05 + ((i * 17) % 100) / 800,
    }));

    const architectures = buildArchitectures();
    const curPos = architectures[0].map((v) => v.clone());
    const tgtAccent = new THREE.Color(ACCENTS[0]);
    const up = new THREE.Vector3(0, 1, 0);
    const dir = new THREE.Vector3();
    const mid = new THREE.Vector3();
    const dummy = new THREE.Object3D();

    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const clock = new THREE.Clock();
    let smoothP = progressRef.current;
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      smoothP += (progressRef.current - smoothP) * 0.075;

      const scaled = smoothP * (architectures.length - 1);
      const idxA = Math.min(architectures.length - 1, Math.max(0, Math.floor(scaled)));
      const idxB = Math.min(architectures.length - 1, idxA + 1);
      const blend = scaled - idxA;

      tgtAccent.setHex(ACCENTS[stepRef.current] ?? 0x7ad626);
      jewelMat.color.lerp(tgtAccent, 0.07);
      coreLight.color.lerp(tgtAccent, 0.07);

      for (let i = 0; i < NODE_COUNT; i++) {
        curPos[i].lerpVectors(architectures[idxA][i], architectures[idxB][i], blend);
        const wave = Math.sin(t * 1.6 + i * 0.35) * 0.028;
        nodes[i].position.set(curPos[i].x, curPos[i].y + wave, curPos[i].z);
      }

      for (let i = 0; i < NODE_COUNT - 1; i++) {
        const p1 = nodes[i].position;
        const p2 = nodes[i + 1].position;
        const d = p1.distanceTo(p2);
        if (d > 1.35) {
          bonds[i].visible = false;
        } else {
          bonds[i].visible = true;
          mid.addVectors(p1, p2).multiplyScalar(0.5);
          bonds[i].position.copy(mid);
          bonds[i].scale.set(1, d, 1);
          dir.subVectors(p2, p1).normalize();
          bonds[i].quaternion.setFromUnitVectors(up, dir);
        }
      }

      rootGroup.rotation.y = t * 0.18 + smoothP * Math.PI * 2.6;
      rootGroup.rotation.x = Math.sin(smoothP * Math.PI * 2) * 0.25;
      ringA.rotation.z = t * 0.11;
      ringB.rotation.x = -t * 0.09;

      for (let i = 0; i < PELLET_COUNT; i++) {
        const s = pelletSeeds[i];
        const a = s.theta + t * s.speed + smoothP * 1.2;
        dummy.position.set(
          Math.cos(a) * s.radius,
          s.y + Math.sin(t * 0.8 + i) * 0.06,
          Math.sin(a) * s.radius - 1.1
        );
        dummy.rotation.set(t * 0.4 + i, a, i * 0.2);
        dummy.updateMatrix();
        pelletInst.setMatrixAt(i, dummy.matrix);
      }
      pelletInst.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.position.z = getCameraZ(w, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sphereGeo.dispose();
      darkChromeMat.dispose();
      jewelMat.dispose();
      bondGeo.dispose();
      bondMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      pelletGeo.dispose();
      pelletMat.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
};
