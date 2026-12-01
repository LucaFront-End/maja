import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { IndustryId } from '../../data/industriesPageData';

interface IndustryPrecisionSceneProps {
  industryId: IndustryId;
  accentHex: string;
}

function createGalleryFloorShadow(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(256, 256, 18, 256, 256, 232);
  grad.addColorStop(0, 'rgba(13, 15, 18, 0.16)');
  grad.addColorStop(0.48, 'rgba(13, 15, 18, 0.045)');
  grad.addColorStop(1, 'rgba(13, 15, 18, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * ULTRA-MINIMALIST DIETER-RAMS / APPLE INDUSTRIAL CAD ARTIFACT STUDIO:
 * 5 completely bespoke, lathe-smooth finished industrial part sculptures (zero overlap with
 * Home/Product/Polymer scenes):
 *  1. Packaging: Lathe-turned Frosted Optical Aseptic Vessel + Levitating Precision Cap
 *  2. Automotive: 5-Blade Curved Matte-Titanium Aero Venturi Louvers + Chassis Spar
 *  3. Construction: Flanged Municipal PE4710 Bell-and-Spigot Conduit Joint + Hydrostatic Seal
 *  4. Electronics: Rounded-Square CNC Satin Enclosure + 16 Dielectric Pin Standoffs
 *  5. Textiles: Mathematical Ruled-Surface Hyperboloid Weave (24 taut crossed monofilaments)
 */
export const IndustryPrecisionScene: React.FC<IndustryPrecisionSceneProps> = ({
  industryId,
  accentHex,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ industryId, accentHex });
  stateRef.current = { industryId, accentHex };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const getCamZ = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      if (w < 440 || aspect < 0.75) return 6.45;
      return aspect < 1.15 ? 5.9 : 5.45;
    };

    const camera = new THREE.PerspectiveCamera(
      28,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.78, getCamZ(container.clientWidth, container.clientHeight));
    camera.lookAt(0, -0.02, 0);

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

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(4, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x7ad626, 3.6, 15);
    rimLight.position.set(-3.2, 2.0, 2.8);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x38bdf8, 2.1, 14);
    fillLight.position.set(3.2, -1.0, 2.5);
    scene.add(fillLight);

    const disposables: Array<{ dispose: () => void }> = [];

    const shadowTex = createGalleryFloorShadow();
    const shadowGeo = new THREE.PlaneGeometry(4.4, 4.4);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.22;
    scene.add(shadowPlane);
    disposables.push(shadowGeo, shadowMat, shadowTex);

    // Shared Gallery Materials
    const frostedPolymerMat = new THREE.MeshPhysicalMaterial({
      color: 0xf5f9fd,
      transmission: 0.88,
      opacity: 1,
      transparent: true,
      ior: 1.54,
      roughness: 0.07,
      thickness: 1.4,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });

    const satinTitaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0x181d25,
      metalness: 0.88,
      roughness: 0.19,
      clearcoat: 0.85,
    });

    const satinAlabasterMat = new THREE.MeshPhysicalMaterial({
      color: 0xf1f4f8,
      metalness: 0.08,
      roughness: 0.14,
      clearcoat: 1.0,
    });

    const accentPolymerMat = new THREE.MeshPhysicalMaterial({
      color: 0x7ad626,
      metalness: 0.18,
      roughness: 0.14,
      clearcoat: 1.0,
      emissive: 0x193f04,
      emissiveIntensity: 0.28,
    });

    const hairlineMat = new THREE.MeshBasicMaterial({
      color: 0x0d0f12,
      transparent: true,
      opacity: 0.12,
    });

    disposables.push(
      frostedPolymerMat,
      satinTitaniumMat,
      satinAlabasterMat,
      accentPolymerMat,
      hairlineMat
    );

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Subtle Architectural Reference Halo
    const refHaloGeo = new THREE.TorusGeometry(1.38, 0.005, 16, 160);
    const refHalo = new THREE.Mesh(refHaloGeo, hairlineMat);
    refHalo.rotation.x = Math.PI / 2.15;
    rootGroup.add(refHalo);
    disposables.push(refHaloGeo);

    // =========================================================================
    // 1. PACKAGING: Lathe-Turned Aseptic Vessel + Levitating Precision Closure Cap
    // =========================================================================
    const pkgGroup = new THREE.Group();
    const vesselPts = [
      new THREE.Vector2(0.0, -0.92),
      new THREE.Vector2(0.58, -0.92),
      new THREE.Vector2(0.66, -0.82),
      new THREE.Vector2(0.66, 0.22),
      new THREE.Vector2(0.52, 0.48),
      new THREE.Vector2(0.28, 0.62),
      new THREE.Vector2(0.28, 0.82),
      new THREE.Vector2(0.23, 0.82),
    ];
    const vesselGeo = new THREE.LatheGeometry(vesselPts, 72);
    const vesselMesh = new THREE.Mesh(vesselGeo, frostedPolymerMat);

    const coreLiquidGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.85, 48);
    coreLiquidGeo.translate(0, -0.32, 0);
    const coreLiquid = new THREE.Mesh(coreLiquidGeo, accentPolymerMat);
    coreLiquid.scale.setScalar(0.82);

    const capGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.22, 48);
    const capRingGeo = new THREE.TorusGeometry(0.325, 0.018, 16, 64);
    capRingGeo.rotateX(Math.PI / 2);
    const capGroup = new THREE.Group();
    const capBody = new THREE.Mesh(capGeo, satinTitaniumMat);
    const capSeal = new THREE.Mesh(capRingGeo, accentPolymerMat);
    capSeal.position.y = -0.11;
    capGroup.add(capBody, capSeal);
    capGroup.position.y = 1.02;

    pkgGroup.add(vesselMesh, coreLiquid, capGroup);
    rootGroup.add(pkgGroup);
    disposables.push(vesselGeo, coreLiquidGeo, capGeo, capRingGeo);

    // =========================================================================
    // 2. AUTOMOTIVE: 5 Curved Aero Venturi Blades + Structural Torsion Spar
    // =========================================================================
    const autoGroup = new THREE.Group();
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(-0.85, -0.05);
    bladeShape.quadraticCurveTo(0, 0.14, 0.85, -0.04);
    bladeShape.quadraticCurveTo(0, 0.02, -0.85, -0.05);
    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.46,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 4,
    });
    bladeGeo.center();

    const autoBlades: THREE.Mesh[] = [];
    for (let i = 0; i < 5; i++) {
      const b = new THREE.Mesh(bladeGeo, i === 2 ? accentPolymerMat : satinTitaniumMat);
      b.position.y = (i - 2) * 0.29;
      autoGroup.add(b);
      autoBlades.push(b);
    }
    const sparGeo = new THREE.CylinderGeometry(0.045, 0.045, 1.55, 24);
    const sparL = new THREE.Mesh(sparGeo, frostedPolymerMat);
    sparL.position.x = -0.52;
    const sparR = new THREE.Mesh(sparGeo, frostedPolymerMat);
    sparR.position.x = 0.52;
    autoGroup.add(sparL, sparR);
    autoGroup.rotation.y = -0.35;
    rootGroup.add(autoGroup);
    disposables.push(bladeGeo, sparGeo);

    // =========================================================================
    // 3. CONSTRUCTION: Flanged PE4710 Municipal Conduit Joint + Hydrostatic Gasket
    // =========================================================================
    const conGroup = new THREE.Group();
    const mainPipeGeo = new THREE.CylinderGeometry(0.62, 0.62, 1.35, 64, 1, true);
    const innerPipeGeo = new THREE.CylinderGeometry(0.51, 0.51, 1.36, 64, 1, true);
    const flangeGeo = new THREE.CylinderGeometry(0.84, 0.84, 0.11, 64);
    const gasketGeo = new THREE.TorusGeometry(0.64, 0.045, 24, 96);
    gasketGeo.rotateX(Math.PI / 2);

    const outerPipe = new THREE.Mesh(mainPipeGeo, satinTitaniumMat);
    const innerCorePipe = new THREE.Mesh(innerPipeGeo, accentPolymerMat);
    const flangeTop = new THREE.Mesh(flangeGeo, satinTitaniumMat);
    flangeTop.position.y = 0.56;
    const flangeBot = new THREE.Mesh(flangeGeo, satinTitaniumMat);
    flangeBot.position.y = -0.56;
    const hydroGasket = new THREE.Mesh(gasketGeo, frostedPolymerMat);

    conGroup.add(outerPipe, innerCorePipe, flangeTop, flangeBot, hydroGasket);
    conGroup.rotation.z = -0.45;
    conGroup.rotation.x = 0.22;
    rootGroup.add(conGroup);
    disposables.push(mainPipeGeo, innerPipeGeo, flangeGeo, gasketGeo);

    // =========================================================================
    // 4. ELECTRONICS: Rounded CNC Enclosure + Optical Diffuser + 16 Dielectric Pins
    // =========================================================================
    const elecGroup = new THREE.Group();
    const encShape = new THREE.Shape();
    const s = 0.78;
    const r = 0.22;
    encShape.moveTo(-s + r, -s);
    encShape.lineTo(s - r, -s);
    encShape.quadraticCurveTo(s, -s, s, -s + r);
    encShape.lineTo(s, s - r);
    encShape.quadraticCurveTo(s, s, s - r, s);
    encShape.lineTo(-s + r, s);
    encShape.quadraticCurveTo(-s, s, -s, s - r);
    encShape.lineTo(-s, -s + r);
    encShape.quadraticCurveTo(-s, -s, -s + r, -s);

    const chassisGeo = new THREE.ExtrudeGeometry(encShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.035,
      bevelSegments: 6,
    });
    chassisGeo.center();
    chassisGeo.rotateX(Math.PI / 2);

    const topShell = new THREE.Mesh(chassisGeo, satinAlabasterMat);
    topShell.position.y = 0.24;
    const opticPlate = new THREE.Mesh(chassisGeo, frostedPolymerMat);
    opticPlate.scale.set(0.92, 0.55, 0.92);
    opticPlate.position.y = 0.0;
    const basePlate = new THREE.Mesh(chassisGeo, satinTitaniumMat);
    basePlate.scale.set(0.96, 0.65, 0.96);
    basePlate.position.y = -0.26;

    const pinGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.36, 16);
    const pinsGroup = new THREE.Group();
    for (let i = 0; i < 16; i++) {
      const gx = ((i % 4) - 1.5) * 0.34;
      const gz = (Math.floor(i / 4) - 1.5) * 0.34;
      const pin = new THREE.Mesh(pinGeo, accentPolymerMat);
      pin.position.set(gx, -0.02, gz);
      pinsGroup.add(pin);
    }

    elecGroup.add(topShell, opticPlate, basePlate, pinsGroup);
    elecGroup.rotation.x = 0.32;
    elecGroup.rotation.y = 0.55;
    rootGroup.add(elecGroup);
    disposables.push(chassisGeo, pinGeo);

    // =========================================================================
    // 5. TEXTILES: Mathematical Ruled-Surface Hyperboloid Spunbond Weave (24 Strands)
    // =========================================================================
    const texGroup = new THREE.Group();
    const texRingGeo = new THREE.TorusGeometry(0.76, 0.028, 20, 96);
    texRingGeo.rotateX(Math.PI / 2);
    const texTopRing = new THREE.Mesh(texRingGeo, satinTitaniumMat);
    texTopRing.position.y = 0.86;
    const texBotRing = new THREE.Mesh(texRingGeo, satinTitaniumMat);
    texBotRing.position.y = -0.86;
    const spindleCoreGeo = new THREE.CylinderGeometry(0.18, 0.18, 1.72, 32);
    const spindleCore = new THREE.Mesh(spindleCoreGeo, frostedPolymerMat);
    texGroup.add(texTopRing, texBotRing, spindleCore);

    const STRANDS = 24;
    const strandGeo = new THREE.CylinderGeometry(0.012, 0.012, 1, 10);
    const texStrands: THREE.Mesh[] = [];
    const upVec = new THREE.Vector3(0, 1, 0);
    const pTop = new THREE.Vector3();
    const pBot = new THREE.Vector3();
    const midV = new THREE.Vector3();
    const dirV = new THREE.Vector3();

    for (let i = 0; i < STRANDS; i++) {
      const m = new THREE.Mesh(
        strandGeo,
        i % 2 === 0 ? accentPolymerMat : frostedPolymerMat
      );
      texGroup.add(m);
      texStrands.push(m);
    }
    rootGroup.add(texGroup);
    disposables.push(texRingGeo, spindleCoreGeo, strandGeo);

    const groupsMap: Record<IndustryId, THREE.Group> = {
      packaging: pkgGroup,
      automotive: autoGroup,
      construction: conGroup,
      electronics: elecGroup,
      textiles: texGroup,
    };

    // Drag & Pointer Parallax
    const orbit = { dragging: false, px: 0, py: 0, ry: 0.25, rx: 0.08, hx: 0, hy: 0 };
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
        orbit.rx = Math.max(-0.45, Math.min(0.55, orbit.rx + (e.clientY - orbit.py) * 0.006));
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

    const tgtColor = new THREE.Color();
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const { industryId: curId, accentHex: hex } = stateRef.current;

      tgtColor.set(hex);
      accentPolymerMat.color.lerp(tgtColor, 0.08);
      rimLight.color.lerp(tgtColor, 0.08);

      (Object.keys(groupsMap) as IndustryId[]).forEach((k) => {
        const g = groupsMap[k];
        if (k === curId) {
          g.visible = true;
          const nextS = g.scale.x + (1 - g.scale.x) * 0.12;
          g.scale.setScalar(nextS);
        } else {
          g.visible = false;
          g.scale.setScalar(0.86);
        }
      });

      if (curId === 'packaging') {
        capGroup.position.y = 1.0 + Math.sin(t * 1.7) * 0.11;
        capGroup.rotation.y = t * 0.55;
        pkgGroup.rotation.y = t * 0.22;
      } else if (curId === 'automotive') {
        autoBlades.forEach((b, idx) => {
          b.rotation.x = Math.sin(t * 1.8 + idx * 0.45) * 0.22;
        });
        autoGroup.rotation.y = -0.35 + Math.sin(t * 0.45) * 0.28;
      } else if (curId === 'construction') {
        hydroGasket.position.y = Math.sin(t * 1.5) * 0.34;
        conGroup.rotation.y = t * 0.24;
      } else if (curId === 'electronics') {
        const exp = (Math.sin(t * 1.5) + 1) * 0.5; // 0..1 exploded CAD view
        topShell.position.y = 0.22 + exp * 0.18;
        basePlate.position.y = -0.24 - exp * 0.14;
        elecGroup.rotation.y = 0.55 + t * 0.2;
      } else if (curId === 'textiles') {
        const twist = 1.15 + Math.sin(t * 1.2) * 0.42;
        for (let i = 0; i < STRANDS; i++) {
          const a1 = (i / STRANDS) * Math.PI * 2;
          const a2 = a1 + (i % 2 === 0 ? twist : -twist);
          pTop.set(Math.cos(a1) * 0.76, 0.86, Math.sin(a1) * 0.76);
          pBot.set(Math.cos(a2) * 0.76, -0.86, Math.sin(a2) * 0.76);
          const len = pTop.distanceTo(pBot);
          midV.addVectors(pTop, pBot).multiplyScalar(0.5);
          dirV.subVectors(pTop, pBot).normalize();
          texStrands[i].position.copy(midV);
          texStrands[i].scale.set(1, len, 1);
          texStrands[i].quaternion.setFromUnitVectors(upVec, dirV);
        }
        texGroup.rotation.y = t * 0.28;
      }

      refHalo.rotation.z = t * 0.08;
      rootGroup.position.y = Math.sin(t * 1.15) * 0.04;
      rootGroup.rotation.y = orbit.ry + orbit.hx * 0.22;
      rootGroup.rotation.x = orbit.rx + orbit.hy * 0.12;

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.position.z = getCamZ(w, h);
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
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
};
