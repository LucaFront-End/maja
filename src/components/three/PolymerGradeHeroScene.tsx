import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { CatalogPolymerItem } from '../../data/catalogProductsData';

interface PolymerGradeHeroSceneProps {
  item: CatalogPolymerItem;
}

interface SculptureStyle {
  shellHex: number;
  accentHex: number;
  ringHex: number;
  transmission: number;
  roughness: number;
  metalness: number;
  ior: number;
  variant: 'optical' | 'satin' | 'crystalline' | 'elastomer' | 'circular';
}

function getStyleForPolymer(item: CatalogPolymerItem): SculptureStyle {
  const s = item.slug;
  if (s.includes('gpps') || s.includes('pet') || s.includes('clarified')) {
    return {
      shellHex: 0xf8fbff,
      accentHex: 0x60a5fa,
      ringHex: 0x1e242d,
      transmission: 0.96,
      roughness: 0.02,
      metalness: 0.0,
      ior: 1.59,
      variant: 'optical',
    };
  }
  if (s.includes('hips') || s.includes('abs')) {
    const isAbs = s.includes('abs');
    return {
      shellHex: isAbs ? 0x161a22 : 0xf3f5f8,
      accentHex: isAbs ? 0xa3e635 : 0x60a5fa,
      ringHex: 0x2c3340,
      transmission: 0.0,
      roughness: isAbs ? 0.06 : 0.18,
      metalness: isAbs ? 0.35 : 0.06,
      ior: 1.54,
      variant: 'satin',
    };
  }
  if (s.includes('tpee')) {
    return {
      shellHex: 0x1e242d,
      accentHex: 0xa3e635,
      ringHex: 0x7ad626,
      transmission: 0.0,
      roughness: 0.22,
      metalness: 0.28,
      ior: 1.52,
      variant: 'elastomer',
    };
  }
  if (item.categoryId === 'recycled') {
    return {
      shellHex: 0x7ad626,
      accentHex: 0x16a34a,
      ringHex: 0x1b2028,
      transmission: 0.78,
      roughness: 0.08,
      metalness: 0.08,
      ior: 1.53,
      variant: 'circular',
    };
  }
  return {
    shellHex: 0xf4f8fb,
    accentHex: item.categoryId === 'pp' ? 0x8ed242 : 0x7ad626,
    ringHex: 0x222831,
    transmission: 0.84,
    roughness: 0.09,
    metalness: 0.04,
    ior: 1.52,
    variant: 'crystalline',
  };
}

function createSoftContactShadow(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(256, 256, 16, 256, 256, 230);
  grad.addColorStop(0, 'rgba(13, 15, 18, 0.15)');
  grad.addColorStop(0.5, 'rgba(13, 15, 18, 0.04)');
  grad.addColorStop(1, 'rgba(13, 15, 18, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * ULTRA-MINIMALIST DIETER-RAMS / APPLE INDUSTRIAL 3D SPECIMEN SCULPTURE:
 * Zero particle clutter, zero faceted blobs.
 * Three serene, lathe-smooth concentric material rings & optical/satin specimen torus
 * levitating above a soft gallery contact shadow. Drag 360° to inspect.
 */
export const PolymerGradeHeroScene: React.FC<PolymerGradeHeroSceneProps> = ({ item }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const itemRef = useRef(item);
  itemRef.current = item;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const getCameraZ = (w: number) => (w < 440 ? 6.15 : 5.6);

    const camera = new THREE.PerspectiveCamera(
      28,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.9, getCameraZ(container.clientWidth));
    camera.lookAt(0, -0.04, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(4, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x7ad626, 3.2, 14);
    rimLight.position.set(-3, 2, 3);
    scene.add(rimLight);

    // Soft Gallery Floor Shadow
    const shadowTex = createSoftContactShadow();
    const shadowGeo = new THREE.PlaneGeometry(4.0, 4.0);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.18;
    scene.add(shadowPlane);

    // Minimalist Sculpture Group (Only 4 ultra-smooth precision elements!)
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // 1. Primary Smooth Precision Polymer Torus Shell (128 segments — zero facets)
    const primaryTorusGeo = new THREE.TorusGeometry(0.86, 0.28, 64, 140);
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f8fb,
      transmission: 0.84,
      opacity: 1,
      transparent: true,
      ior: 1.54,
      roughness: 0.08,
      metalness: 0.05,
      thickness: 1.5,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });
    const primaryTorus = new THREE.Mesh(primaryTorusGeo, shellMat);
    primaryTorus.rotation.x = 0.55;
    sculpture.add(primaryTorus);

    // 2. Central Levitating Precision Core Sphere (96x96 smooth)
    const coreGeo = new THREE.SphereGeometry(0.42, 96, 96);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x7ad626,
      roughness: 0.12,
      metalness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });
    const coreSphere = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(coreSphere);

    // 3. Whisper-Thin Brushed Anodized Gimbal Ring
    const gimbalGeo = new THREE.TorusGeometry(1.32, 0.016, 32, 160);
    const gimbalMat = new THREE.MeshPhysicalMaterial({
      color: 0x222831,
      metalness: 0.92,
      roughness: 0.18,
      clearcoat: 0.8,
    });
    const gimbalRing = new THREE.Mesh(gimbalGeo, gimbalMat);
    gimbalRing.rotation.x = Math.PI / 2.2;
    sculpture.add(gimbalRing);

    // 4. Secondary Hairline Accent Calibration Ring
    const innerRingGeo = new THREE.TorusGeometry(1.36, 0.006, 24, 160);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0x7ad626,
      transparent: true,
      opacity: 0.55,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.y = Math.PI / 3;
    sculpture.add(innerRing);

    // Smooth Drag & Subtle Cursor Parallax
    const orbit = { dragging: false, px: 0, py: 0, ry: 0.35, rx: 0.12, hx: 0, hy: 0 };
    const onDown = (e: PointerEvent) => {
      orbit.dragging = true;
      orbit.px = e.clientX;
      orbit.py = e.clientY;
    };
    const onUp = () => {
      orbit.dragging = false;
    };
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      orbit.hx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      orbit.hy = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      if (orbit.dragging) {
        orbit.ry += (e.clientX - orbit.px) * 0.008;
        orbit.rx = Math.max(-0.5, Math.min(0.6, orbit.rx + (e.clientY - orbit.py) * 0.006));
        orbit.px = e.clientX;
        orbit.py = e.clientY;
      }
    };

    container.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointermove', onMove, { passive: true });

    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const tgtShell = new THREE.Color();
    const tgtAccent = new THREE.Color();
    const tgtRing = new THREE.Color();
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const st = getStyleForPolymer(itemRef.current);

      tgtShell.setHex(st.shellHex);
      tgtAccent.setHex(st.accentHex);
      tgtRing.setHex(st.ringHex);

      shellMat.color.lerp(tgtShell, 0.08);
      coreMat.color.lerp(tgtAccent, 0.08);
      gimbalMat.color.lerp(tgtRing, 0.08);
      innerRingMat.color.lerp(tgtAccent, 0.08);
      rimLight.color.lerp(tgtAccent, 0.08);

      shellMat.transmission += (st.transmission - shellMat.transmission) * 0.08;
      shellMat.roughness += (st.roughness - shellMat.roughness) * 0.08;
      shellMat.metalness += (st.metalness - shellMat.metalness) * 0.08;
      shellMat.ior += (st.ior - shellMat.ior) * 0.08;

      // Calm, architectural gimbal motion
      const breathe = st.variant === 'elastomer' ? 1 + Math.sin(t * 2.2) * 0.06 : 1;
      primaryTorus.scale.set(breathe, breathe, 1 / Math.sqrt(breathe));
      primaryTorus.rotation.x = 0.58 + Math.sin(t * 0.55) * 0.16;
      primaryTorus.rotation.y = t * 0.22;

      gimbalRing.rotation.z = -t * 0.15;
      innerRing.rotation.x = t * 0.12;
      coreSphere.position.y = Math.sin(t * 1.4) * 0.05;

      sculpture.position.y = Math.sin(t * 1.1) * 0.045;
      sculpture.rotation.y = orbit.ry + orbit.hx * 0.22;
      sculpture.rotation.x = orbit.rx + orbit.hy * 0.12;

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.position.z = getCameraZ(w);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      container.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      primaryTorusGeo.dispose();
      shellMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      gimbalGeo.dispose();
      gimbalMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
};
