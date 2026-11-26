import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type HeroPolymerMode = 'virgin' | 'recycled' | 'tpee';

interface HeroPolymerSceneProps {
  mode: HeroPolymerMode;
}

const MODE_CONFIG: Record<
  HeroPolymerMode,
  {
    primaryHex: number;
    secondaryHex: number;
    coreHex: number;
    transmission: number;
    roughness: number;
    metalness: number;
    ringScale: number;
    helixTightness: number;
    orbitSpeed: number;
  }
> = {
  virgin: {
    primaryHex: 0xf6f9fc,
    secondaryHex: 0x7ad626,
    coreHex: 0x7ad626,
    transmission: 0.88,
    roughness: 0.08,
    metalness: 0.02,
    ringScale: 1.0,
    helixTightness: 0.32,
    orbitSpeed: 0.24,
  },
  recycled: {
    primaryHex: 0x6ad418,
    secondaryHex: 0x1a2028,
    coreHex: 0x8ed242,
    transmission: 0.52,
    roughness: 0.14,
    metalness: 0.16,
    ringScale: 0.92,
    helixTightness: 0.18,
    orbitSpeed: 0.34,
  },
  tpee: {
    primaryHex: 0xdbe7f5,
    secondaryHex: 0x3b82f6,
    coreHex: 0x7ad626,
    transmission: 0.72,
    roughness: 0.07,
    metalness: 0.22,
    ringScale: 1.08,
    helixTightness: 0.48,
    orbitSpeed: 0.2,
  },
};

function createFloorShadow(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(256, 256, 16, 256, 256, 240);
  grad.addColorStop(0, 'rgba(13, 16, 22, 0.18)');
  grad.addColorStop(0.45, 'rgba(13, 16, 22, 0.07)');
  grad.addColorStop(1, 'rgba(13, 16, 22, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Full-bleed unboxed Apple-Keynote 3D WebGL Sculpture:
 * Precision concentric brushed-titanium & optical borosilicate rings cradling a dense
 * 260-pellet double-helical vortex around Maja's signature emerald refractive core.
 * Framed with generous viewport margin so zero geometry ever clips.
 */
export const HeroPolymerScene: React.FC<HeroPolymerSceneProps> = ({ mode }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<HeroPolymerMode>(mode);
  modeRef.current = mode;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const getCameraZ = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      return aspect < 1.1 ? 9.2 : 7.4;
    };

    const camera = new THREE.PerspectiveCamera(
      32,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    const initZ = getCameraZ(container.clientWidth, container.clientHeight);
    camera.position.set(0, 2.5, initZ);
    camera.lookAt(0, -0.05, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Studio Softbox Reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(5, 9, 6);
    scene.add(keyLight);

    const emeraldRim = new THREE.PointLight(0x7ad626, 3.6, 14);
    emeraldRim.position.set(-3, 1.5, 2);
    scene.add(emeraldRim);

    // Soft Studio Floor Shadow (well inside camera frustum)
    const shadowTex = createFloorShadow();
    const shadowMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(5.8, 5.8),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      })
    );
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -1.38;
    scene.add(shadowMesh);

    // Root Floating Sculpture
    const sculpture = new THREE.Group();
    sculpture.rotation.x = 0.16;
    scene.add(sculpture);

    // 1. Central Refractive Emerald Core Sphere (Maja Icon Center)
    const coreGeo = new THREE.SphereGeometry(0.56, 64, 64);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x7ad626,
      transmission: 0.72,
      opacity: 1,
      transparent: true,
      ior: 1.56,
      roughness: 0.05,
      thickness: 2.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      emissive: 0x285e06,
      emissiveIntensity: 0.28,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(coreMesh);

    // 2. Optical Borosilicate Glass Containment Shell around Core
    const shellGeo = new THREE.TorusGeometry(1.18, 0.095, 40, 128);
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.95,
      opacity: 1,
      transparent: true,
      ior: 1.52,
      roughness: 0.04,
      thickness: 1.1,
      specularIntensity: 1.0,
    });
    const glassShell = new THREE.Mesh(shellGeo, shellMat);
    glassShell.rotation.x = Math.PI / 2;
    sculpture.add(glassShell);

    // 3. Sleek Concentric CNC Brushed Titanium & Anodized Emerald Gimbal Rings
    const outerTitaniumGeo = new THREE.TorusGeometry(1.88, 0.032, 24, 140);
    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b4048,
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 0.7,
    });
    const gimbalOuter = new THREE.Mesh(outerTitaniumGeo, titaniumMat);
    gimbalOuter.rotation.x = Math.PI / 2.25;
    sculpture.add(gimbalOuter);

    const accentRingGeo = new THREE.TorusGeometry(1.92, 0.011, 16, 140);
    const accentRingMat = new THREE.MeshStandardMaterial({
      color: 0x7ad626,
      emissive: 0x4b940e,
      emissiveIntensity: 0.5,
      metalness: 0.7,
      roughness: 0.2,
    });
    const gimbalAccent = new THREE.Mesh(accentRingGeo, accentRingMat);
    gimbalAccent.rotation.x = -Math.PI / 2.6;
    sculpture.add(gimbalAccent);

    // 4. 6 Sleek Curved Aerodynamic CNC Stator Arcs (Maja 6-fold symmetry, refined & continuous)
    const arcGroup = new THREE.Group();
    sculpture.add(arcGroup);
    const arcGeo = new THREE.TorusGeometry(1.52, 0.042, 20, 48, Math.PI / 4.2);
    for (let i = 0; i < 6; i++) {
      const arc = new THREE.Mesh(arcGeo, titaniumMat);
      arc.rotation.x = Math.PI / 2;
      arc.rotation.z = (i * Math.PI) / 3;
      arcGroup.add(arc);
    }

    // 5. 260 Physically Shaded 3D Lenticular Polymer Pellets in Fluid Double-Helix Vortex
    const pelletGeo = new THREE.CapsuleGeometry(0.052, 0.044, 8, 16);
    const primaryMat = new THREE.MeshPhysicalMaterial({
      color: 0xf6f9fc,
      transmission: 0.88,
      opacity: 1,
      transparent: true,
      ior: 1.51,
      roughness: 0.08,
      metalness: 0.02,
      thickness: 0.4,
      clearcoat: 1.0,
    });
    const secondaryMat = new THREE.MeshPhysicalMaterial({
      color: 0x7ad626,
      roughness: 0.12,
      metalness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });

    const TOTAL = 260;
    const primaryCount = 195;
    const secondaryCount = TOTAL - primaryCount;

    const primaryInst = new THREE.InstancedMesh(pelletGeo, primaryMat, primaryCount);
    const secondaryInst = new THREE.InstancedMesh(pelletGeo, secondaryMat, secondaryCount);
    sculpture.add(primaryInst);
    sculpture.add(secondaryInst);

    const seeds = Array.from({ length: TOTAL }, (_, i) => {
      const strand = i % 2 === 0 ? 0 : Math.PI;
      const u = (i / TOTAL) * Math.PI * 2;
      const radialSpread = (((i * 37) % 100) / 100 - 0.5) * 0.52;
      return {
        u,
        strand,
        radialSpread,
        yJitter: (((i * 53) % 100) / 100 - 0.5) * 0.24,
        spin: i * 0.41,
      };
    });

    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const curPrimary = new THREE.Color(MODE_CONFIG.virgin.primaryHex);
    const tgtPrimary = new THREE.Color(MODE_CONFIG.virgin.primaryHex);
    const curSecondary = new THREE.Color(MODE_CONFIG.virgin.secondaryHex);
    const tgtSecondary = new THREE.Color(MODE_CONFIG.virgin.secondaryHex);
    let curScale = 1.0;
    let curTightness = MODE_CONFIG.virgin.helixTightness;
    let curSpeed = MODE_CONFIG.virgin.orbitSpeed;

    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const dummy = new THREE.Object3D();
    const clock = new THREE.Clock();
    let phase = 0;
    let prevTime = 0;
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();
      const dt = Math.min(0.05, elapsed - prevTime);
      prevTime = elapsed;

      const cfg = MODE_CONFIG[modeRef.current];
      tgtPrimary.setHex(cfg.primaryHex);
      tgtSecondary.setHex(cfg.secondaryHex);
      curPrimary.lerp(tgtPrimary, 0.06);
      curSecondary.lerp(tgtSecondary, 0.06);

      primaryMat.color.copy(curPrimary);
      primaryMat.transmission += (cfg.transmission - primaryMat.transmission) * 0.06;
      primaryMat.roughness += (cfg.roughness - primaryMat.roughness) * 0.06;
      primaryMat.metalness += (cfg.metalness - primaryMat.metalness) * 0.06;
      secondaryMat.color.copy(curSecondary);

      curScale += (cfg.ringScale - curScale) * 0.06;
      curTightness += (cfg.helixTightness - curTightness) * 0.06;
      curSpeed += (cfg.orbitSpeed - curSpeed) * 0.06;
      phase += dt * curSpeed;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Smooth breathing levitation & subtle cursor parallax
      sculpture.position.y = Math.sin(elapsed * 1.1) * 0.07 + 0.08;
      sculpture.rotation.y = elapsed * 0.09 + pointer.x * 0.32;
      sculpture.rotation.x = 0.18 + pointer.y * 0.18;

      arcGroup.scale.setScalar(curScale);
      arcGroup.rotation.y = -elapsed * 0.22;
      gimbalOuter.rotation.z = elapsed * 0.14;
      gimbalAccent.rotation.y = -elapsed * 0.19;
      coreMesh.scale.setScalar(1 + Math.sin(elapsed * 2.0) * 0.03);

      let pIdx = 0;
      let sIdx = 0;
      for (let i = 0; i < TOTAL; i++) {
        const s = seeds[i];
        const angle = s.u + phase;
        const r = 1.38 + s.radialSpread + Math.cos(angle * 3 + s.strand) * 0.14;
        const y = Math.sin(angle * 2 + s.strand) * curTightness + s.yJitter;

        dummy.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
        dummy.rotation.set(elapsed * 0.6 + s.spin, -angle, Math.sin(angle + s.spin) * 0.5);
        dummy.updateMatrix();

        if (i < primaryCount) {
          primaryInst.setMatrixAt(pIdx++, dummy.matrix);
        } else {
          secondaryInst.setMatrixAt(sIdx++, dummy.matrix);
        }
      }
      primaryInst.instanceMatrix.needsUpdate = true;
      secondaryInst.instanceMatrix.needsUpdate = true;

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
      window.removeEventListener('pointermove', onMove);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      coreGeo.dispose();
      coreMat.dispose();
      shellGeo.dispose();
      shellMat.dispose();
      outerTitaniumGeo.dispose();
      titaniumMat.dispose();
      accentRingGeo.dispose();
      accentRingMat.dispose();
      arcGeo.dispose();
      pelletGeo.dispose();
      primaryMat.dispose();
      secondaryMat.dispose();
      shadowTex.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
};
