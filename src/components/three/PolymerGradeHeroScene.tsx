import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { CatalogPolymerItem } from '../../data/catalogProductsData';

interface PolymerGradeHeroSceneProps {
  item: CatalogPolymerItem;
}

interface MeltVisualPreset {
  coreColor: number;
  rimColor: number;
  transmission: number;
  roughness: number;
  metalness: number;
  ior: number;
  waveAmp: number;
  waveFreq: number;
  speed: number;
}

function getPresetForItem(item: CatalogPolymerItem): MeltVisualPreset {
  const slug = item.slug;
  // Optical / Clear grades (GPPS, PET, Clarified PP)
  if (slug.includes('gpps') || slug.includes('pet') || slug.includes('clarified')) {
    return {
      coreColor: 0xeaf6ff,
      rimColor: 0x60a5fa,
      transmission: 0.95,
      roughness: 0.03,
      metalness: 0.02,
      ior: 1.59,
      waveAmp: 0.09,
      waveFreq: 2.6,
      speed: 1.35,
    };
  }
  // HIPS & ABS (Satin / Mirror High-Impact Toughened)
  if (slug.includes('hips') || slug.includes('abs')) {
    return {
      coreColor: slug.includes('abs') ? 0x1d2430 : 0xdbe4ef,
      rimColor: 0x60a5fa,
      transmission: slug.includes('abs') ? 0.12 : 0.42,
      roughness: 0.07,
      metalness: slug.includes('abs') ? 0.65 : 0.25,
      ior: 1.54,
      waveAmp: 0.14,
      waveFreq: 3.1,
      speed: 1.15,
    };
  }
  // TPEE Elastomer (High-Amplitude Elastic Pulse)
  if (slug.includes('tpee')) {
    return {
      coreColor: 0x222934,
      rimColor: 0xa3e635,
      transmission: 0.28,
      roughness: 0.11,
      metalness: 0.52,
      ior: 1.52,
      waveAmp: 0.21,
      waveFreq: 3.8,
      speed: 1.85,
    };
  }
  // Certified Recycled PCR/PIR (Luminous Emerald Bio-Melt)
  if (item.categoryId === 'recycled') {
    return {
      coreColor: 0x65c91c,
      rimColor: 0x34d399,
      transmission: 0.76,
      roughness: 0.08,
      metalness: 0.18,
      ior: 1.53,
      waveAmp: 0.13,
      waveFreq: 2.9,
      speed: 1.25,
    };
  }
  // PP Homopolymer / Copolymer
  if (item.categoryId === 'pp') {
    return {
      coreColor: 0xf1f7ed,
      rimColor: 0x8ed242,
      transmission: 0.84,
      roughness: 0.08,
      metalness: 0.1,
      ior: 1.49,
      waveAmp: 0.16,
      waveFreq: 3.2,
      speed: 1.55,
    };
  }
  // Default PE (HDPE / LLDPE / LDPE)
  return {
    coreColor: 0xe6f2ec,
    rimColor: 0x7ad626,
    transmission: 0.78,
    roughness: 0.11,
    metalness: 0.12,
    ior: 1.54,
    waveAmp: 0.12,
    waveFreq: 2.5,
    speed: 1.1,
  };
}

/**
 * BRAND-NEW 3D SCENE FOR INDIVIDUAL POLYMER RESIN PAGES (/polymers/:slug):
 * A living, physically-shaded 3D Molten Polymer Droplet (high-subdivision organic metaball)
 * surrounded by 110 magnetic micro-granules that swirl & react to cursor movement in 3D space.
 */
export const PolymerGradeHeroScene: React.FC<PolymerGradeHeroSceneProps> = ({ item }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const itemRef = useRef(item);
  itemRef.current = item;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const getCameraZ = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      return aspect < 1.1 ? 6.9 : 5.4;
    };

    const camera = new THREE.PerspectiveCamera(
      32,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.2, getCameraZ(container.clientWidth, container.clientHeight));
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(4, 7, 6);
    scene.add(keyLight);

    const rimLightA = new THREE.PointLight(0x7ad626, 6.0, 15);
    rimLightA.position.set(-3.2, 1.8, 2.5);
    scene.add(rimLightA);

    const rimLightB = new THREE.PointLight(0x60a5fa, 4.5, 15);
    rimLightB.position.set(3.2, -1.8, 2.2);
    scene.add(rimLightB);

    const root = new THREE.Group();
    scene.add(root);

    // 1. Living Liquid-Polymer Melt Core (High-resolution Icosahedron with organic displacement)
    const blobGeo = new THREE.IcosahedronGeometry(1.06, 5);
    const posAttr = blobGeo.attributes.position as THREE.BufferAttribute;
    const baseDirs = new Float32Array(posAttr.count * 3);
    for (let i = 0; i < posAttr.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(posAttr, i).normalize();
      baseDirs[i * 3] = v.x;
      baseDirs[i * 3 + 1] = v.y;
      baseDirs[i * 3 + 2] = v.z;
    }

    const blobMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6f2ec,
      transmission: 0.78,
      opacity: 1,
      transparent: true,
      ior: 1.54,
      roughness: 0.09,
      metalness: 0.15,
      thickness: 2.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      iridescence: 0.42,
      iridescenceIOR: 1.6,
    });
    const blobMesh = new THREE.Mesh(blobGeo, blobMat);
    root.add(blobMesh);

    // 2. Precision Calibrated Orbital Ring
    const haloGeo = new THREE.TorusGeometry(1.68, 0.008, 16, 160);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.16,
    });
    const haloA = new THREE.Mesh(haloGeo, haloMat);
    haloA.rotation.x = Math.PI / 2.3;
    const haloB = new THREE.Mesh(haloGeo, haloMat);
    haloB.rotation.x = -Math.PI / 2.7;
    haloB.rotation.y = 0.5;
    root.add(haloA, haloB);

    // 3. 110 Magnetic Orbiting Micro-Granules reacting to pointer
    const granGeo = new THREE.CapsuleGeometry(0.036, 0.038, 8, 12);
    const granMat = new THREE.MeshPhysicalMaterial({
      color: 0x7ad626,
      roughness: 0.14,
      metalness: 0.25,
      clearcoat: 1.0,
    });
    const GRAN_COUNT = 110;
    const granInst = new THREE.InstancedMesh(granGeo, granMat, GRAN_COUNT);
    root.add(granInst);

    const granSeeds = Array.from({ length: GRAN_COUNT }, (_, i) => ({
      theta: (i / GRAN_COUNT) * Math.PI * 2,
      phi: (((i * 37) % 100) / 100 - 0.5) * 1.15,
      radius: 1.48 + ((i * 23) % 100) / 100 * 0.65,
      speed: 0.14 + ((i * 19) % 100) / 500,
    }));

    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointer.ty = -((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const tgtCore = new THREE.Color();
    const tgtRim = new THREE.Color();
    const dummy = new THREE.Object3D();
    const clock = new THREE.Clock();
    let curWaveAmp = 0.12;
    let curWaveFreq = 2.6;
    let curSpeed = 1.2;
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const preset = getPresetForItem(itemRef.current);

      tgtCore.setHex(preset.coreColor);
      tgtRim.setHex(preset.rimColor);

      blobMat.color.lerp(tgtCore, 0.07);
      granMat.color.lerp(tgtRim, 0.07);
      rimLightA.color.lerp(tgtRim, 0.07);

      blobMat.transmission += (preset.transmission - blobMat.transmission) * 0.07;
      blobMat.roughness += (preset.roughness - blobMat.roughness) * 0.07;
      blobMat.metalness += (preset.metalness - blobMat.metalness) * 0.07;
      blobMat.ior += (preset.ior - blobMat.ior) * 0.07;

      curWaveAmp += (preset.waveAmp - curWaveAmp) * 0.07;
      curWaveFreq += (preset.waveFreq - curWaveFreq) * 0.07;
      curSpeed += (preset.speed - curSpeed) * 0.07;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      // Smooth 3D harmonic liquid-polymer surface deformation
      const phase = t * curSpeed;
      for (let i = 0; i < posAttr.count; i++) {
        const nx = baseDirs[i * 3];
        const ny = baseDirs[i * 3 + 1];
        const nz = baseDirs[i * 3 + 2];

        const d1 = Math.sin(nx * curWaveFreq + phase) * Math.cos(ny * curWaveFreq - phase * 0.8);
        const d2 = Math.sin((ny + nz) * (curWaveFreq * 1.35) + phase * 1.2) * 0.5;
        const cursorPull = (nx * pointer.x + ny * pointer.y) * 0.08;
        const r = 1.02 + (d1 + d2) * curWaveAmp + cursorPull;

        posAttr.setXYZ(i, nx * r, ny * r, nz * r);
      }
      posAttr.needsUpdate = true;
      blobGeo.computeVertexNormals();

      // Update magnetic orbiting granules
      for (let i = 0; i < GRAN_COUNT; i++) {
        const s = granSeeds[i];
        const a = s.theta + t * s.speed;
        const px = Math.cos(a) * Math.cos(s.phi) * s.radius;
        const py = Math.sin(s.phi) * s.radius + Math.sin(t * 1.2 + i) * 0.08;
        const pz = Math.sin(a) * Math.cos(s.phi) * s.radius;

        // Subtle magnetic deflection toward cursor ray
        dummy.position.set(px + pointer.x * 0.16, py + pointer.y * 0.16, pz);
        dummy.rotation.set(t * 0.6 + i, -a, s.phi);
        dummy.updateMatrix();
        granInst.setMatrixAt(i, dummy.matrix);
      }
      granInst.instanceMatrix.needsUpdate = true;

      root.rotation.y = t * 0.14 + pointer.x * 0.25;
      root.rotation.x = -pointer.y * 0.15;
      haloA.rotation.z = t * 0.12;
      haloB.rotation.z = -t * 0.09;

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.position.z = getCameraZ(w, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      blobGeo.dispose();
      blobMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      granGeo.dispose();
      granMat.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
};
