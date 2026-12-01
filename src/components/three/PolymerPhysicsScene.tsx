import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { PolymerProductDetail } from '../../data/productPagesData';

interface PolymerPhysicsSceneProps {
  productId: PolymerProductDetail['id'];
  progress: number;
  accentHex: string;
}

/**
 * 5 COMPLETELY DIFFERENT STICKY-SCROLL 3D PHYSICS ENGINES (Zero shared animation between products!):
 *  1. PE ('pe'): 3D Blown-Film Frost-Line Bubble -> Hydrostatic PE100 Pipe -> Crystalline Barrier Cylinder
 *  2. PP ('pp'): 36-Filament Spinneret Cascade -> Articulating Living-Hinge Wing Array -> 165°C Helical Tower
 *  3. PS ('ps'): 64-Cube Zero-Shrink Optical Matrix -> Acoustic Shell -> Collimated 1.59 nD Light-Pipe Beams
 *  4. TPEE ('tpee'): 180-Segment 3D Helical Suspension Spring Coiling, Compressing & Twisting in Real Time
 *  5. Recycled ('recycled'): 200-Flake Hyperspectral Laser Sieve -> Structural Honeycomb -> Double-Torus Loop
 */
export const PolymerPhysicsScene: React.FC<PolymerPhysicsSceneProps> = ({
  productId,
  progress,
  accentHex,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ productId, progress, accentHex });
  stateRef.current = { productId, progress, accentHex };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const syncCameraFraming = (cam: THREE.PerspectiveCamera, w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      cam.aspect = aspect;
      if (aspect < 0.65) {
        cam.position.set(0, 1.15, 13.8);
        cam.lookAt(0, 0.62, 0);
      } else {
        cam.position.set(0, 0.65, aspect < 1.15 ? 8.8 : 6.8);
        cam.lookAt(0, 0, 0);
      }
      cam.updateProjectionMatrix();
    };

    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    syncCameraFraming(camera, container.clientWidth, container.clientHeight);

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

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(4, 7, 6);
    scene.add(keyLight);

    const accentLight = new THREE.PointLight(0x7ad626, 5.8, 16);
    accentLight.position.set(0, 0.8, 2.2);
    scene.add(accentLight);

    const coolRim = new THREE.PointLight(0x38bdf8, 3.2, 16);
    coolRim.position.set(-4, -1.5, 2.0);
    scene.add(coolRim);

    const disposables: Array<{ dispose: () => void }> = [];

    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a2029,
      metalness: 0.92,
      roughness: 0.15,
      clearcoat: 1.0,
    });

    const crystalGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xeaf4ff,
      transmission: 0.88,
      opacity: 1,
      transparent: true,
      ior: 1.56,
      roughness: 0.06,
      thickness: 0.9,
      clearcoat: 1.0,
      iridescence: 0.45,
    });

    const luminousMat = new THREE.MeshPhysicalMaterial({
      color: 0x7ad626,
      metalness: 0.25,
      roughness: 0.14,
      clearcoat: 1.0,
      emissive: 0x205205,
      emissiveIntensity: 0.45,
    });

    disposables.push(chromeMat, crystalGlassMat, luminousMat);

    // =========================================================================
    // ENGINE 1 (PE): Deforming 3D Tubular Blown-Film Bubble & Hydrostatic Pipe
    // =========================================================================
    const peGroup = new THREE.Group();
    const peCylGeo = new THREE.CylinderGeometry(1, 1, 3.2, 64, 48, true);
    const peBasePos = (peCylGeo.attributes.position as THREE.BufferAttribute).array.slice() as Float32Array;
    const peTubeMat = new THREE.MeshPhysicalMaterial({
      color: 0xdcfce7,
      transmission: 0.65,
      opacity: 1,
      transparent: true,
      roughness: 0.14,
      metalness: 0.2,
      clearcoat: 1.0,
      iridescence: 0.5,
      side: THREE.DoubleSide,
    });
    const peTubeMesh = new THREE.Mesh(peCylGeo, peTubeMat);
    const peWireMat = new THREE.MeshBasicMaterial({
      color: 0x7ad626,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const peWireMesh = new THREE.Mesh(peCylGeo, peWireMat);
    const pePulseRingGeo = new THREE.TorusGeometry(1.15, 0.025, 16, 96);
    const peRings: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const r = new THREE.Mesh(pePulseRingGeo, luminousMat);
      r.rotation.x = Math.PI / 2;
      peGroup.add(r);
      peRings.push(r);
    }
    peGroup.add(peTubeMesh, peWireMesh);
    scene.add(peGroup);
    disposables.push(peCylGeo, peTubeMat, peWireMat, pePulseRingGeo);

    // =========================================================================
    // ENGINE 2 (PP): Articulated Living-Hinge Wing Panels & Spunbond Cascade
    // =========================================================================
    const ppGroup = new THREE.Group();
    // 24 articulated precision slats forming a kinetic wing / living-hinge accordion
    const ppPanelGeo = new THREE.BoxGeometry(0.16, 2.1, 0.92);
    const PP_PANELS = 24;
    const ppInstChrome = new THREE.InstancedMesh(ppPanelGeo, chromeMat, PP_PANELS);
    const ppHingePinGeo = new THREE.CylinderGeometry(0.022, 0.022, 2.2, 12);
    const ppInstHinge = new THREE.InstancedMesh(ppHingePinGeo, luminousMat, PP_PANELS);
    ppGroup.add(ppInstChrome, ppInstHinge);
    scene.add(ppGroup);
    disposables.push(ppPanelGeo, ppHingePinGeo);

    // =========================================================================
    // ENGINE 3 (PS): 64-Cube Optical Crystal Matrix & Laser Light-Guide Rods
    // =========================================================================
    const psGroup = new THREE.Group();
    const psPrismBlockGeo = new THREE.BoxGeometry(0.28, 0.28, 0.95);
    const PS_COUNT = 64; // 8 x 8 optical array
    const psInstGlass = new THREE.InstancedMesh(psPrismBlockGeo, crystalGlassMat, PS_COUNT);
    const psBeamGeo = new THREE.CylinderGeometry(0.018, 0.018, 3.8, 8);
    psBeamGeo.rotateX(Math.PI / 2);
    const psBeamMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.55,
    });
    const psInstBeams = new THREE.InstancedMesh(psBeamGeo, psBeamMat, 16);
    psGroup.add(psInstGlass, psInstBeams);
    scene.add(psGroup);
    disposables.push(psPrismBlockGeo, psBeamGeo, psBeamMat);

    // =========================================================================
    // ENGINE 4 (TPEE): 160-Node Dynamic 3D Helical Elastomer Suspension Spring
    // =========================================================================
    const tpeeGroup = new THREE.Group();
    const tpeeSegGeo = new THREE.CapsuleGeometry(0.095, 0.12, 10, 16);
    const TPEE_COUNT = 160;
    const tpeeInstBody = new THREE.InstancedMesh(tpeeSegGeo, chromeMat, TPEE_COUNT);
    const tpeeCoreNodeGeo = new THREE.SphereGeometry(0.065, 16, 16);
    const tpeeInstAccent = new THREE.InstancedMesh(tpeeCoreNodeGeo, luminousMat, 40);
    tpeeGroup.add(tpeeInstBody, tpeeInstAccent);
    scene.add(tpeeGroup);
    disposables.push(tpeeSegGeo, tpeeCoreNodeGeo);

    // =========================================================================
    // ENGINE 5 (RECYCLED): 180-Particle NIR Laser Sieve -> Honeycomb -> Circular Torus
    // =========================================================================
    const recGroup = new THREE.Group();
    const recPelletGeo = new THREE.DodecahedronGeometry(0.085, 1);
    const REC_COUNT = 180;
    const recInst = new THREE.InstancedMesh(recPelletGeo, luminousMat, REC_COUNT);
    const recScannerGeo = new THREE.TorusGeometry(1.55, 0.018, 16, 128);
    const recScanner = new THREE.Mesh(recScannerGeo, crystalGlassMat);
    recScanner.rotation.y = Math.PI / 2;
    recGroup.add(recInst, recScanner);
    scene.add(recGroup);
    disposables.push(recPelletGeo, recScannerGeo);

    const groupsMap: Record<PolymerProductDetail['id'], THREE.Group> = {
      pe: peGroup,
      pp: ppGroup,
      ps: psGroup,
      tpee: tpeeGroup,
      recycled: recGroup,
    };

    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const dummy = new THREE.Object3D();
    const tgtColor = new THREE.Color();
    const clock = new THREE.Clock();
    let smoothP = stateRef.current.progress;
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const { productId: pid, progress: rawP, accentHex: hex } = stateRef.current;
      smoothP += (rawP - smoothP) * 0.08;

      tgtColor.set(hex);
      accentLight.color.lerp(tgtColor, 0.08);
      luminousMat.color.lerp(tgtColor, 0.08);

      (Object.keys(groupsMap) as PolymerProductDetail['id'][]).forEach((k) => {
        groupsMap[k].visible = k === pid;
      });

      // Stage weights: w0 (0..0.33), w1 (0.33..0.66), w2 (0.66..1.0)
      const w0 = Math.max(0, 1 - smoothP * 2.1);
      const w2 = Math.max(0, (smoothP - 0.52) * 2.08);
      const w1 = Math.max(0, 1 - w0 - w2);

      if (pid === 'pe') {
        // PE: Blown-film frost-line waist -> Pressurized pulsing pipe -> Faceted barrier cylinder
        const pos = peCylGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < pos.count; i++) {
          const bx = peBasePos[i * 3];
          const by = peBasePos[i * 3 + 1]; // -1.6 .. +1.6
          const bz = peBasePos[i * 3 + 2];
          const ang = Math.atan2(bz, bx);

          // Stage 0: Narrow die neck at bottom (-1.6) inflating smoothly above frost line
          const normY = (by + 1.6) / 3.2; // 0 .. 1
          const rBubble = 0.48 + 0.78 * (1 / (1 + Math.exp(-(normY - 0.35) * 9)));
          // Stage 1: Uniform pressure pipe pulsing with travelling hydrostatic pressure wave
          const rPipe = 0.92 + Math.sin(by * 3.5 - t * 3.2) * 0.08;
          // Stage 2: Crystalline 8-ribbed orthorhombic shield cylinder
          const rCryst = 0.96 + Math.cos(ang * 8 + by * 2.2) * 0.07;

          const r = rBubble * w0 + rPipe * w1 + rCryst * w2;
          pos.setXYZ(i, Math.cos(ang) * r, by, Math.sin(ang) * r);
        }
        pos.needsUpdate = true;
        peCylGeo.computeVertexNormals();

        peRings.forEach((ring, idx) => {
          const u = ((t * 0.28 + idx / 4) % 1) * 3.0 - 1.5;
          ring.position.y = u;
          const s = 0.72 + w1 * 0.25 + (u + 1.5) * 0.14 * w0;
          ring.scale.setScalar(s);
        });
        peGroup.rotation.z = -0.35 + smoothP * 0.75;
        peGroup.rotation.y = t * 0.22;
      } else if (pid === 'pp') {
        // PP: Streaming filament slats -> Folding Accordion Living Hinge -> Helical Tower
        for (let i = 0; i < PP_PANELS; i++) {
          const norm = i / (PP_PANELS - 1) - 0.5; // -0.5 .. +0.5
          // Stage 0: Vertical tensioned filaments rippling smoothly
          const x0 = norm * 4.4;
          const y0 = Math.sin(t * 2.6 + i * 0.45) * 0.28;
          const z0 = Math.cos(i * 0.5 + t) * 0.25;
          // Stage 1: Accordion Living-Hinge flexing open and shut!
          const fold = 0.55 + Math.sin(t * 2.4) * 0.35;
          const x1 = norm * 3.2 * fold;
          const y1 = (i % 2 === 0 ? 1 : -1) * 0.24 * (1 - fold * 0.5);
          const z1 = 0;
          const rotZ1 = (i % 2 === 0 ? 1 : -1) * (0.65 - fold * 0.4);
          // Stage 2: 3_1 Isotactic Helical Spiral Column
          const helAng = i * 0.48 + t * 0.5;
          const x2 = Math.cos(helAng) * 1.15;
          const y2 = norm * 2.6;
          const z2 = Math.sin(helAng) * 1.15;

          dummy.position.set(
            x0 * w0 + x1 * w1 + x2 * w2,
            y0 * w0 + y1 * w1 + y2 * w2,
            z0 * w0 + z1 * w1 + z2 * w2
          );
          dummy.rotation.set(0, helAng * w2, rotZ1 * w1);
          dummy.scale.set(0.3 + w1 * 0.85 + w2 * 0.5, 1 - w2 * 0.55, 0.35 + w1 * 0.65);
          dummy.updateMatrix();
          ppInstChrome.setMatrixAt(i, dummy.matrix);

          dummy.scale.set(1, 1 - w2 * 0.5, 1);
          dummy.updateMatrix();
          ppInstHinge.setMatrixAt(i, dummy.matrix);
        }
        ppInstChrome.instanceMatrix.needsUpdate = true;
        ppInstHinge.instanceMatrix.needsUpdate = true;
        ppGroup.rotation.y = Math.sin(t * 0.25) * 0.28 + w2 * t * 0.2;
      } else if (pid === 'ps') {
        // PS: 8x8 Zero-Shrink Optical Cube Grid -> Acoustic Dome -> Collimated Light-Guide Tunnel
        for (let i = 0; i < PS_COUNT; i++) {
          const row = Math.floor(i / 8) - 3.5;
          const col = (i % 8) - 3.5;
          // Stage 0: Flat precision micrometer lock grid
          const x0 = col * 0.42;
          const y0 = row * 0.36;
          const z0 = Math.sin(t * 1.5 + col * 0.5 + row * 0.5) * 0.06;
          // Stage 1: Curved protective appliance/acoustic vault
          const dist = Math.sqrt(col * col + row * row);
          const x1 = col * 0.46;
          const y1 = row * 0.38;
          const z1 = -dist * 0.22 + Math.sin(dist * 1.8 - t * 2.5) * 0.18;
          // Stage 2: Cylindrical Optical Collimator Ring
          const ringAng = (i / PS_COUNT) * Math.PI * 2;
          const rad = i % 2 === 0 ? 1.45 : 0.92;
          const x2 = Math.cos(ringAng + t * 0.2) * rad;
          const y2 = Math.sin(ringAng + t * 0.2) * rad;
          const z2 = ((i % 4) - 1.5) * 0.35;

          dummy.position.set(
            x0 * w0 + x1 * w1 + x2 * w2,
            y0 * w0 + y1 * w1 + y2 * w2,
            z0 * w0 + z1 * w1 + z2 * w2
          );
          dummy.rotation.set(0, 0, ringAng * w2);
          dummy.scale.set(1, 1, 0.35 + w2 * 0.9);
          dummy.updateMatrix();
          psInstGlass.setMatrixAt(i, dummy.matrix);
        }
        psInstGlass.instanceMatrix.needsUpdate = true;

        // Collimated cyan light-guide rays pulsing along Z
        for (let b = 0; b < 16; b++) {
          const ba = (b / 16) * Math.PI * 2 + t * 0.25;
          const br = 0.92 + (b % 2) * 0.52;
          dummy.position.set(
            Math.cos(ba) * br * (0.4 + w2 * 0.6),
            Math.sin(ba) * br * (0.4 + w2 * 0.6),
            ((t * 2.4 + b * 0.25) % 2) - 1
          );
          dummy.scale.set(1, 1, 0.25 + w2 * 0.85);
          dummy.rotation.set(0, 0, 0);
          dummy.updateMatrix();
          psInstBeams.setMatrixAt(b, dummy.matrix);
        }
        psInstBeams.instanceMatrix.needsUpdate = true;
        psGroup.rotation.y = -0.32 + smoothP * 0.64;
        psGroup.rotation.x = 0.16;
      } else if (pid === 'tpee') {
        // TPEE: Liquid Ribbon Coiling into a Heavy Helical Spring -> Dynamic Compression -> Armored Torus
        const springCompression = 1 + Math.sin(t * 2.8) * 0.32 * (0.35 + w1 * 0.65);
        for (let i = 0; i < TPEE_COUNT; i++) {
          const u = i / (TPEE_COUNT - 1); // 0 .. 1
          // Stage 0: Flowing injection ribbon coiling progressively
          const coilAng = u * Math.PI * 2 * 5.5;
          const x0 = (u - 0.5) * 4.6;
          const y0 = Math.sin(coilAng - t * 3.0) * 0.55;
          const z0 = Math.cos(coilAng - t * 3.0) * 0.55;

          // Stage 1: Vertical Heavy Automotive Suspension Coil Spring compressing & rebounding!
          const x1 = Math.cos(coilAng) * 1.05;
          const y1 = (u - 0.5) * 2.5 * springCompression;
          const z1 = Math.sin(coilAng) * 1.05;

          // Stage 2: Closed Armored Toroidal Elastomer Ring
          const majA = u * Math.PI * 2;
          const minA = u * Math.PI * 2 * 10 + t * 1.5;
          const R = 1.42;
          const r = 0.36;
          const x2 = (R + r * Math.cos(minA)) * Math.cos(majA);
          const y2 = r * Math.sin(minA);
          const z2 = (R + r * Math.cos(minA)) * Math.sin(majA);

          dummy.position.set(
            x0 * w0 + x1 * w1 + x2 * w2,
            y0 * w0 + y1 * w1 + y2 * w2,
            z0 * w0 + z1 * w1 + z2 * w2
          );
          dummy.rotation.set(coilAng * 0.5, majA * w2, t * 0.5);
          dummy.scale.setScalar(1);
          dummy.updateMatrix();
          tpeeInstBody.setMatrixAt(i, dummy.matrix);

          if (i % 4 === 0) {
            dummy.scale.setScalar(1.35);
            dummy.updateMatrix();
            tpeeInstAccent.setMatrixAt(i / 4, dummy.matrix);
          }
        }
        tpeeInstBody.instanceMatrix.needsUpdate = true;
        tpeeInstAccent.instanceMatrix.needsUpdate = true;
        tpeeGroup.rotation.y = t * 0.22;
        tpeeGroup.rotation.z = w1 * Math.sin(t * 1.6) * 0.14;
      } else if (pid === 'recycled') {
        // RECYCLED PCR: Laser Sieve Stream -> Hexagonal Honeycomb Structural Wall -> Closed-Loop Torus Knot
        recScanner.visible = w0 > 0.08;
        recScanner.scale.setScalar(0.5 + w0 * 0.65);
        recScanner.rotation.z = t * 0.5;

        for (let i = 0; i < REC_COUNT; i++) {
          const u = i / REC_COUNT;
          // Stage 0: Stream passing through x=0 laser ring (chaotic left -> aligned right)
          const streamP = ((u + t * 0.16) % 1) - 0.5; // -0.5 .. +0.5
          const x0 = streamP * 4.8;
          const chaos = x0 < 0 ? 1.25 : 0.32;
          const a0 = i * 2.4 + (x0 < 0 ? t * 1.5 : 0);
          const y0 = Math.sin(a0) * chaos;
          const z0 = Math.cos(a0) * chaos;

          // Stage 1: Interlocking Hexagonal Structural Honeycomb Matrix (96% virgin parity)
          const cols = 15;
          const rIdx = Math.floor(i / cols) - 5.5;
          const cIdx = (i % cols) - 7;
          const x1 = (cIdx + (Math.abs(rIdx) % 2) * 0.5) * 0.31;
          const y1 = rIdx * 0.27;
          const z1 = Math.sin(cIdx * 0.5 + t * 2) * 0.12;

          // Stage 2: Closed-Loop Circular Economy Torus Knot
          const ka = u * Math.PI * 2 + t * 0.22;
          const kr = 1.22 + 0.45 * Math.cos(3 * ka);
          const x2 = kr * Math.cos(2 * ka);
          const y2 = 0.68 * Math.sin(3 * ka);
          const z2 = kr * Math.sin(2 * ka);

          dummy.position.set(
            x0 * w0 + x1 * w1 + x2 * w2,
            y0 * w0 + y1 * w1 + y2 * w2,
            z0 * w0 + z1 * w1 + z2 * w2
          );
          dummy.rotation.set(t * 0.6 + i, ka, 0);
          dummy.scale.setScalar(1);
          dummy.updateMatrix();
          recInst.setMatrixAt(i, dummy.matrix);
        }
        recInst.instanceMatrix.needsUpdate = true;
        recGroup.rotation.y = Math.sin(t * 0.25) * 0.25 + w2 * 0.35;
      }

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      syncCameraFraming(camera, w, h);
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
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

  return <div ref={mountRef} className="w-full h-full" />;
};
