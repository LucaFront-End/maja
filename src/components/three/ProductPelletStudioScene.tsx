import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { PolymerProductDetail } from '../../data/productPagesData';

export type OpticInspectionMode = 'natural' | 'polarized' | 'wireframe';

interface ProductPelletStudioSceneProps {
  productId: PolymerProductDetail['id'];
  opticMode: OpticInspectionMode;
}

function createStudioShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(256, 256, 12, 256, 256, 235);
  grad.addColorStop(0, 'rgba(13, 15, 18, 0.18)');
  grad.addColorStop(0.45, 'rgba(13, 15, 18, 0.06)');
  grad.addColorStop(1, 'rgba(13, 15, 18, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * 5 COMPLETELY DISTINCT 3D HERO SCULPTURES (One unmistakable 3D kinetic architecture per polymer):
 *  - PE: Telescoping Bimodal PE100 Co-Extrusion Conduit + Inflating Film Meniscus Halo
 *  - PP: Anti-Gravity Clarified Buoyancy Column + 12 Tensioned Spunbond Micro-Filaments
 *  - PS: Multi-Element Leica Optical Prism & Rotating Concentric Collimator Lenses (1.59 nD)
 *  - TPEE: 6-Convolution Articulating CVJ Elastomer Bellows with Live Gimbal Flex & Compression
 *  - Recycled PCR: Laser Sieve Ring Transforming Chaotic Raw Flakes into Pure Emerald Pellets
 */
export const ProductPelletStudioScene: React.FC<ProductPelletStudioSceneProps> = ({
  productId,
  opticMode,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const productRef = useRef(productId);
  const opticRef = useRef(opticMode);
  productRef.current = productId;
  opticRef.current = opticMode;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const getCameraZ = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      if (aspect < 0.65) return 7.9;
      return aspect < 1.1 ? 7.3 : 5.75;
    };

    const camera = new THREE.PerspectiveCamera(
      30,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 1.0, getCameraZ(container.clientWidth, container.clientHeight));
    camera.lookAt(0, 0.0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
    keyLight.position.set(4, 8, 5);
    scene.add(keyLight);

    const rimLightA = new THREE.PointLight(0x7ad626, 4.0, 14);
    rimLightA.position.set(-3.4, 1.5, 2.4);
    scene.add(rimLightA);

    const rimLightB = new THREE.PointLight(0x38bdf8, 2.6, 14);
    rimLightB.position.set(3.4, -0.8, 2.2);
    scene.add(rimLightB);

    const disposables: Array<{ dispose: () => void }> = [];

    const shadowTex = createStudioShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(4.8, 4.8);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.24;
    scene.add(shadowPlane);
    disposables.push(shadowGeo, shadowMat);

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // Core Adaptive Materials
    const opticGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f8fc,
      transmission: 0.9,
      opacity: 1,
      transparent: true,
      ior: 1.54,
      roughness: 0.06,
      thickness: 1.6,
      clearcoat: 1.0,
      iridescence: 0.08,
      iridescenceIOR: 1.6,
    });

    const anodizedDarkMat = new THREE.MeshPhysicalMaterial({
      color: 0x1c2129,
      metalness: 0.88,
      roughness: 0.2,
      clearcoat: 0.85,
    });

    const accentMat = new THREE.MeshPhysicalMaterial({
      color: 0x7ad626,
      metalness: 0.22,
      roughness: 0.14,
      clearcoat: 1.0,
      emissive: 0x1f4f04,
      emissiveIntensity: 0.35,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x7ad626,
      wireframe: true,
      transparent: true,
      opacity: 0,
    });

    disposables.push(opticGlassMat, anodizedDarkMat, accentMat, wireMat);

    // =========================================================================
    // 1. PE SCULPTURE: Telescoping Co-Extruded PE100 Pipe + Translucent Film Bubble
    // =========================================================================
    const peGroup = new THREE.Group();
    const peOuterPipeGeo = new THREE.CylinderGeometry(0.84, 0.84, 1.32, 64, 1, true);
    const peInnerLinerGeo = new THREE.CylinderGeometry(0.76, 0.76, 1.48, 64, 1, true);
    const peFilmBubbleGeo = new THREE.CylinderGeometry(1.12, 0.86, 1.15, 64, 12, true);
    const peCapRingGeo = new THREE.TorusGeometry(0.8, 0.042, 20, 96);

    const peOuterPipe = new THREE.Mesh(peOuterPipeGeo, anodizedDarkMat);
    const peInnerLiner = new THREE.Mesh(peInnerLinerGeo, accentMat);
    const peFilmBubble = new THREE.Mesh(peFilmBubbleGeo, opticGlassMat);
    const peWire = new THREE.Mesh(peFilmBubbleGeo, wireMat);
    const peRingTop = new THREE.Mesh(peCapRingGeo, accentMat);
    peRingTop.rotation.x = Math.PI / 2;
    peRingTop.position.y = 0.74;
    const peRingBot = new THREE.Mesh(peCapRingGeo, anodizedDarkMat);
    peRingBot.rotation.x = Math.PI / 2;
    peRingBot.position.y = -0.66;

    peGroup.add(peOuterPipe, peInnerLiner, peFilmBubble, peWire, peRingTop, peRingBot);
    peGroup.rotation.z = -0.48;
    peGroup.rotation.x = 0.22;
    masterGroup.add(peGroup);
    disposables.push(peOuterPipeGeo, peInnerLinerGeo, peFilmBubbleGeo, peCapRingGeo);

    // =========================================================================
    // 2. PP SCULPTURE: Zero-Gravity Spunbond Filament Harp & Buoyant Granules
    // =========================================================================
    const ppGroup = new THREE.Group();
    const ppCrownGeo = new THREE.TorusGeometry(0.95, 0.032, 20, 96);
    const ppTopCrown = new THREE.Mesh(ppCrownGeo, anodizedDarkMat);
    ppTopCrown.rotation.x = Math.PI / 2;
    ppTopCrown.position.y = 0.88;
    const ppBotCrown = new THREE.Mesh(ppCrownGeo, anodizedDarkMat);
    ppBotCrown.rotation.x = Math.PI / 2;
    ppBotCrown.position.y = -0.88;
    ppGroup.add(ppTopCrown, ppBotCrown);

    const ppStrandGeo = new THREE.CylinderGeometry(0.011, 0.011, 1.76, 10);
    const ppStrands: THREE.Mesh[] = [];
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const strand = new THREE.Mesh(ppStrandGeo, i % 2 === 0 ? accentMat : opticGlassMat);
      strand.position.set(Math.cos(angle) * 0.95, 0, Math.sin(angle) * 0.95);
      ppGroup.add(strand);
      ppStrands.push(strand);
    }

    // 7 Levitating Clarified PP Capsules rising inside the filament cage
    const ppBeadGeo = new THREE.CapsuleGeometry(0.22, 0.24, 16, 32);
    const ppBeads: THREE.Mesh[] = [];
    for (let i = 0; i < 7; i++) {
      const bead = new THREE.Mesh(ppBeadGeo, i === 0 ? accentMat : opticGlassMat);
      ppGroup.add(bead);
      ppBeads.push(bead);
    }
    const ppWire = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 1.76, 24, 6, true), wireMat);
    ppGroup.add(ppWire);
    masterGroup.add(ppGroup);
    disposables.push(ppCrownGeo, ppStrandGeo, ppBeadGeo, ppWire.geometry);

    // =========================================================================
    // 3. PS SCULPTURE: Precision Triangular Prism + 2 Counter-Rotating Optical Lenses
    // =========================================================================
    const psGroup = new THREE.Group();
    // Triangular optical prism (3 radial segments cylinder!)
    const psPrismGeo = new THREE.CylinderGeometry(0.68, 0.68, 1.25, 3, 1);
    const psPrism = new THREE.Mesh(psPrismGeo, opticGlassMat);
    const psPrismWire = new THREE.Mesh(psPrismGeo, wireMat);
    psPrismWire.scale.setScalar(1.02);

    // Optical Collimator Meniscus Lens Discs flanking the prism
    const psLensGeo = new THREE.SphereGeometry(0.86, 48, 32);
    psLensGeo.scale(1, 1, 0.14);
    const psLensFront = new THREE.Mesh(psLensGeo, opticGlassMat);
    psLensFront.position.z = 0.86;
    const psLensBack = new THREE.Mesh(psLensGeo, opticGlassMat);
    psLensBack.position.z = -0.86;

    const psLensMountGeo = new THREE.TorusGeometry(0.88, 0.02, 16, 96);
    const psMountFront = new THREE.Mesh(psLensMountGeo, anodizedDarkMat);
    psMountFront.position.z = 0.86;
    const psMountBack = new THREE.Mesh(psLensMountGeo, accentMat);
    psMountBack.position.z = -0.86;

    psGroup.add(psPrism, psPrismWire, psLensFront, psLensBack, psMountFront, psMountBack);
    masterGroup.add(psGroup);
    disposables.push(psPrismGeo, psLensGeo, psLensMountGeo);

    // =========================================================================
    // 4. TPEE SCULPTURE: 6-Convolution Articulating CVJ Elastomer Bellows Boot
    // =========================================================================
    const tpeeGroup = new THREE.Group();
    const tpeeRibs: THREE.Mesh[] = [];
    const tpeeRibGeos: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 6; i++) {
      // Tapered CVJ boot profile from wide bottom to compact neck
      const t = i / 5;
      const radius = 0.92 - t * 0.42;
      const tube = 0.135 - t * 0.025;
      const g = new THREE.TorusGeometry(radius, tube, 28, 96);
      g.rotateX(Math.PI / 2);
      tpeeRibGeos.push(g);
      const rib = new THREE.Mesh(g, i === 2 || i === 5 ? accentMat : anodizedDarkMat);
      tpeeGroup.add(rib);
      tpeeRibs.push(rib);
    }
    // Inner glowing flexible drive shaft core
    const tpeeShaftGeo = new THREE.CylinderGeometry(0.24, 0.32, 1.55, 32);
    const tpeeShaft = new THREE.Mesh(tpeeShaftGeo, opticGlassMat);
    const tpeeWire = new THREE.Mesh(tpeeShaftGeo, wireMat);
    tpeeWire.scale.setScalar(1.45);
    tpeeGroup.add(tpeeShaft, tpeeWire);
    masterGroup.add(tpeeGroup);
    disposables.push(...tpeeRibGeos, tpeeShaftGeo);

    // =========================================================================
    // 5. RECYCLED PCR SCULPTURE: Laser Filtration Disc Transforming Raw Flakes -> Pure Pellets
    // =========================================================================
    const recGroup = new THREE.Group();
    const recGateRingGeo = new THREE.TorusGeometry(1.08, 0.036, 24, 128);
    const recGateRing = new THREE.Mesh(recGateRingGeo, accentMat);
    recGateRing.rotation.y = Math.PI / 2;

    const recScreenGeo = new THREE.CylinderGeometry(1.05, 1.05, 0.02, 48);
    recScreenGeo.rotateZ(Math.PI / 2);
    const recScreen = new THREE.Mesh(recScreenGeo, opticGlassMat);
    const recWire = new THREE.Mesh(recScreenGeo, wireMat);
    recGroup.add(recGateRing, recScreen, recWire);

    // Left side (-x): chaotic raw angular flakes; Right side (+x): ordered pure emerald capsules!
    const rawFlakeGeo = new THREE.TetrahedronGeometry(0.075, 0);
    const purePelletGeo = new THREE.CapsuleGeometry(0.048, 0.045, 8, 14);
    const STREAM_COUNT = 84;
    const rawFlakeInst = new THREE.InstancedMesh(rawFlakeGeo, anodizedDarkMat, STREAM_COUNT);
    const purePelletInst = new THREE.InstancedMesh(purePelletGeo, accentMat, STREAM_COUNT);
    recGroup.add(rawFlakeInst, purePelletInst);
    masterGroup.add(recGroup);
    disposables.push(recGateRingGeo, recScreenGeo, rawFlakeGeo, purePelletGeo);

    const recSeeds = Array.from({ length: STREAM_COUNT }, (_, i) => ({
      phase: (i / STREAM_COUNT) % 1,
      angle: (i * 2.39996) % (Math.PI * 2),
      rad: 0.16 + ((i * 31) % 100) / 100 * 0.72,
      speed: 0.28 + ((i * 17) % 100) / 450,
    }));

    const groupsMap: Record<PolymerProductDetail['id'], THREE.Group> = {
      pe: peGroup,
      pp: ppGroup,
      ps: psGroup,
      tpee: tpeeGroup,
      recycled: recGroup,
    };

    // Interactive Drag & Cursor Orbit
    const orbit = { dragging: false, prevX: 0, prevY: 0, rotY: 0, rotX: 0.08, hx: 0, hy: 0 };
    const onDown = (e: PointerEvent) => {
      orbit.dragging = true;
      orbit.prevX = e.clientX;
      orbit.prevY = e.clientY;
    };
    const onUp = () => {
      orbit.dragging = false;
    };
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      orbit.hx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      orbit.hy = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      if (orbit.dragging) {
        orbit.rotY += (e.clientX - orbit.prevX) * 0.008;
        orbit.rotX = Math.max(-0.45, Math.min(0.6, orbit.rotX + (e.clientY - orbit.prevY) * 0.006));
        orbit.prevX = e.clientX;
        orbit.prevY = e.clientY;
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

    const ACCENT_HEX_MAP: Record<PolymerProductDetail['id'], number> = {
      pe: 0x7ad626,
      pp: 0x8ed242,
      ps: 0x60a5fa,
      tpee: 0xa3e635,
      recycled: 0x7ad626,
    };

    const tgtAccent = new THREE.Color();
    const dummy = new THREE.Object3D();
    const zeroScale = new THREE.Vector3(0.0001, 0.0001, 0.0001);
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const pid = productRef.current;
      const mode = opticRef.current;

      // Activate only the matching sculpture
      (Object.keys(groupsMap) as PolymerProductDetail['id'][]).forEach((k) => {
        const g = groupsMap[k];
        if (k === pid) {
          g.visible = true;
          const s = g.scale.x + (1 - g.scale.x) * 0.12;
          g.scale.setScalar(s);
        } else {
          g.visible = false;
          g.scale.setScalar(0.85);
        }
      });

      tgtAccent.setHex(ACCENT_HEX_MAP[pid]);
      accentMat.color.lerp(tgtAccent, 0.09);
      rimLightA.color.lerp(tgtAccent, 0.09);
      wireMat.color.copy(accentMat.color);

      // Optical inspection shader transitions
      opticGlassMat.iridescence += ((mode === 'polarized' ? 1.0 : 0.08) - opticGlassMat.iridescence) * 0.1;
      opticGlassMat.transmission += ((mode === 'wireframe' ? 0.25 : 0.9) - opticGlassMat.transmission) * 0.1;
      wireMat.opacity += ((mode === 'wireframe' ? 0.62 : 0.0) - wireMat.opacity) * 0.12;
      rimLightB.intensity = mode === 'polarized' ? 5.5 : 2.6;

      // BESPOKE MOTION CHOREOGRAPHY PER POLYMER:
      if (pid === 'pe') {
        // Telescoping co-extrusion layers + breathing blown-film bubble
        const slide = Math.sin(t * 1.5) * 0.22;
        peInnerLiner.position.y = slide;
        peFilmBubble.position.y = 0.42 + slide * 0.6;
        const swell = 1 + Math.sin(t * 2.1) * 0.05;
        peFilmBubble.scale.set(swell, 1, swell);
        peGroup.rotation.y = t * 0.22;
      } else if (pid === 'pp') {
        // Anti-gravity rising granules inside vibrating spunbond filament cage
        ppGroup.rotation.y = t * 0.24;
        for (let i = 0; i < ppBeads.length; i++) {
          const u = ((t * 0.28 + i / ppBeads.length) % 1) - 0.5;
          const ang = i * 1.1 + t * 0.8;
          const r = i === 0 ? 0 : 0.44;
          ppBeads[i].position.set(Math.cos(ang) * r, u * 1.45, Math.sin(ang) * r);
          ppBeads[i].rotation.set(t + i, ang, 0.3);
        }
        for (let i = 0; i < ppStrands.length; i++) {
          const s = 1 + Math.sin(t * 4 + i) * 0.02;
          ppStrands[i].scale.set(s, 1, s);
        }
      } else if (pid === 'ps') {
        // Precision Leica optical prism dispersion & counter-rotating lenses
        psPrism.rotation.y = t * 0.42;
        psPrismWire.rotation.y = t * 0.42;
        psLensFront.rotation.z = t * 0.3;
        psMountFront.rotation.y = Math.sin(t * 0.9) * 0.22;
        psMountBack.rotation.y = -Math.sin(t * 0.9) * 0.22;
        psGroup.rotation.y = Math.sin(t * 0.35) * 0.35;
      } else if (pid === 'tpee') {
        // Live multi-axis CVJ boot compression & harmonic gimbal bend!
        const compress = Math.sin(t * 2.6) * 0.18;
        const bendAngle = Math.cos(t * 1.8) * 0.24;
        for (let i = 0; i < tpeeRibs.length; i++) {
          const frac = i / 5 - 0.5; // -0.5 .. +0.5
          const y = frac * (1.28 + compress);
          const xShift = Math.sin((i / 5) * Math.PI * 0.5) * bendAngle * 0.55;
          tpeeRibs[i].position.set(xShift, y, 0);
          tpeeRibs[i].rotation.z = -bendAngle * (i / 5);
        }
        tpeeShaft.rotation.z = -bendAngle * 0.5;
        tpeeGroup.rotation.y = t * 0.25;
      } else if (pid === 'recycled') {
        // Continuous stream: chaotic raw flakes (-x) pass through x=0 laser gate -> ordered emerald pellets (+x)!
        recGateRing.rotation.x = t * 0.6;
        for (let i = 0; i < STREAM_COUNT; i++) {
          const s = recSeeds[i];
          const p = (s.phase + t * s.speed) % 1;
          const x = (p - 0.5) * 3.1; // -1.55 -> +1.55
          if (x < 0) {
            // Chaotic raw incoming flake
            const spread = 1 + Math.abs(x) * 0.35;
            dummy.position.set(
              x,
              Math.sin(s.angle + t * 1.4) * s.rad * spread,
              Math.cos(s.angle + t * 1.4) * s.rad * spread
            );
            dummy.rotation.set(t * 2.2 + i, t * 1.7, i);
            dummy.scale.setScalar(1);
            dummy.updateMatrix();
            rawFlakeInst.setMatrixAt(i, dummy.matrix);

            dummy.scale.copy(zeroScale);
            dummy.updateMatrix();
            purePelletInst.setMatrixAt(i, dummy.matrix);
          } else {
            // Ordered laminar purified circular pellet!
            const laneY = ((i % 6) - 2.5) * 0.22;
            const laneZ = (Math.floor(i / 6) % 6 - 2.5) * 0.22;
            dummy.position.set(x, laneY, laneZ);
            dummy.rotation.set(0, 0, Math.PI / 2);
            dummy.scale.setScalar(1);
            dummy.updateMatrix();
            purePelletInst.setMatrixAt(i, dummy.matrix);

            dummy.scale.copy(zeroScale);
            dummy.updateMatrix();
            rawFlakeInst.setMatrixAt(i, dummy.matrix);
          }
        }
        rawFlakeInst.instanceMatrix.needsUpdate = true;
        purePelletInst.instanceMatrix.needsUpdate = true;
        recGroup.rotation.y = Math.sin(t * 0.35) * 0.28;
      }

      masterGroup.position.y = Math.sin(t * 1.2) * 0.05;
      masterGroup.rotation.y = orbit.rotY + orbit.hx * 0.28;
      masterGroup.rotation.x = orbit.rotX + orbit.hy * 0.15;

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
      container.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      disposables.forEach((d) => d.dispose());
      shadowTex.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
};
