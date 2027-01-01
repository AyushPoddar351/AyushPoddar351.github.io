import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { DESTINATIONS, PROJECTS } from '../data/portfolio';
import type { DestinationId } from '../types/journey';

interface SpatialSceneProps {
  activeDestination: DestinationId;
  activeProjectId: string | null;
  onSelectProject?: (projectId: string) => void;
  reducedMotion: boolean;
  onContextLost: () => void;
}

function createProjectGeometry(type: (typeof PROJECTS)[number]['geometryType']): THREE.BufferGeometry {
  switch (type) {
    case 'octahedron':
      return new THREE.OctahedronGeometry(0.68, 0);
    case 'icosahedron':
      return new THREE.IcosahedronGeometry(0.64, 0);
    case 'torus':
      return new THREE.TorusGeometry(0.54, 0.18, 12, 28);
    case 'dodecahedron':
      return new THREE.DodecahedronGeometry(0.62, 0);
    case 'box':
      return new THREE.BoxGeometry(0.9, 0.9, 0.9);
    case 'cone':
      return new THREE.ConeGeometry(0.62, 1.05, 6);
  }
}

export default function SpatialScene({
  activeDestination,
  activeProjectId,
  onSelectProject,
  reducedMotion,
  onContextLost,
}: SpatialSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    activeDestination,
    activeProjectId,
    reducedMotion,
    onSelectProject,
  });
  stateRef.current = { activeDestination, activeProjectId, reducedMotion, onSelectProject };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      onContextLost();
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x030712, 1);
    container.appendChild(renderer.domElement);

    const handleLost = (e: Event) => {
      e.preventDefault();
      onContextLost();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleLost, false);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030712, 0.0155);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 180);
    const initDest = DESTINATIONS.find((d) => d.id === stateRef.current.activeDestination) ?? DESTINATIONS[0];
    camera.position.set(...initDest.cameraPos);
    const currentLook = new THREE.Vector3(...initDest.cameraTarget);
    camera.lookAt(currentLook);

    // Subtle lighting
    scene.add(new THREE.AmbientLight(0x88ccee, 0.55));
    const keyLight = new THREE.PointLight(0x22d3ee, 2.2, 70);
    keyLight.position.set(8, 12, 14);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x14b8a6, 1.6, 80);
    rimLight.position.set(-14, 6, -24);
    scene.add(rimLight);

    // Helper palettes
    const cyan = 0x22d3ee;
    const teal = 0x14b8a6;
    const blue = 0x38bdf8;
    const amber = 0xfbbf24;

    // 1. Background star/telemetry particle cloud (lighter count on mobile)
    const starCount = isMobile ? 520 : 1100;
    const starPos = new Float32Array(starCount * 3);
    const fract = (x: number) => x - Math.floor(x);
    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      starPos[i3] = fract(Math.sin(i * 12.9898) * 43758.5453) * 120 - 60;
      starPos[i3 + 1] = fract(Math.sin(i * 78.233) * 43758.5453) * 60 - 24;
      starPos[i3 + 2] = fract(Math.sin(i * 39.425) * 43758.5453) * 120 - 60;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xbae6fd,
      size: 0.16,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // 2. Journey spline connecting all 7 destination anchors
    const pathPoints = DESTINATIONS.map((d) => new THREE.Vector3(...d.cameraTarget));
    const journeyCurve = new THREE.CatmullRomCurve3(pathPoints, false, 'catmullrom', 0.5);
    const tubeGeo = new THREE.TubeGeometry(journeyCurve, 120, 0.035, 6, false);
    const tubeMat = new THREE.MeshBasicMaterial({
      color: cyan,
      transparent: true,
      opacity: 0.22,
    });
    scene.add(new THREE.Mesh(tubeGeo, tubeMat));

    // Travelling pulse bead along journey spline
    const pulseBead = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xa5f3fc }),
    );
    scene.add(pulseBead);

    // ================= ZONE 1: INTRO ARRIVAL CORE (0, 0, 0) =================
    const introGroup = new THREE.Group();
    introGroup.position.set(0, 0, 0);
    const coreWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.15, 1),
      new THREE.MeshBasicMaterial({ color: cyan, wireframe: true, transparent: true, opacity: 0.32 }),
    );
    const innerCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.88, 0),
      new THREE.MeshStandardMaterial({
        color: 0x0b2c40,
        emissive: cyan,
        emissiveIntensity: 0.65,
        metalness: 0.7,
        roughness: 0.2,
      }),
    );
    const ringA = new THREE.Mesh(
      new THREE.TorusGeometry(3.25, 0.02, 8, 96),
      new THREE.MeshBasicMaterial({ color: blue, transparent: true, opacity: 0.48 }),
    );
    ringA.rotation.x = Math.PI * 0.42;
    const ringB = new THREE.Mesh(
      new THREE.TorusGeometry(4.05, 0.015, 8, 96),
      new THREE.MeshBasicMaterial({ color: teal, transparent: true, opacity: 0.32 }),
    );
    ringB.rotation.y = Math.PI * 0.28;
    ringB.rotation.x = Math.PI * 0.16;
    introGroup.add(coreWire, innerCore, ringA, ringB);
    scene.add(introGroup);

    // ================= ZONE 2: FOUNDATIONS (-16, 1.2, -4) =================
    const foundGroup = new THREE.Group();
    foundGroup.position.set(-16, 1.2, -4);
    const fCenter = new THREE.Vector3(0, 0, 0);
    const clusterCoords: [number, number, number][] = [
      [-3.4, 1.5, -1.2],
      [3.1, 1.8, -0.8],
      [-2.2, -1.8, 1.6],
      [2.8, -1.4, 1.4],
      [0, 2.7, -2.2],
    ];
    const clusterNodes: THREE.Mesh[] = [];
    const lineVerts: number[] = [];
    clusterCoords.forEach((coord, i) => {
      const m = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.62, 0),
        new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? cyan : teal,
          wireframe: true,
          transparent: true,
          opacity: 0.65,
        }),
      );
      m.position.set(...coord);
      const inner = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xa5f3fc }),
      );
      m.add(inner);
      foundGroup.add(m);
      clusterNodes.push(m);
      lineVerts.push(fCenter.x, fCenter.y, fCenter.z, ...coord);
      if (i > 0) {
        lineVerts.push(...clusterCoords[i - 1], ...coord);
      }
    });
    const fLineGeo = new THREE.BufferGeometry();
    fLineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));
    foundGroup.add(
      new THREE.LineSegments(
        fLineGeo,
        new THREE.LineBasicMaterial({ color: blue, transparent: true, opacity: 0.25 }),
      ),
    );
    scene.add(foundGroup);

    // ================= ZONE 3: PROJECTS LABORATORY (0, 0.4, -27) =================
    const projectsGroup = new THREE.Group();
    projectsGroup.position.set(0, 0.4, -27);
    const labRing = new THREE.Mesh(
      new THREE.TorusGeometry(5.6, 0.025, 8, 96),
      new THREE.MeshBasicMaterial({ color: cyan, transparent: true, opacity: 0.26 }),
    );
    labRing.rotation.x = Math.PI / 2;
    projectsGroup.add(labRing);

    const labCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.9, 1.3, 0.25, 6),
      new THREE.MeshBasicMaterial({ color: teal, wireframe: true, transparent: true, opacity: 0.45 }),
    );
    labCore.position.y = -1.6;
    projectsGroup.add(labCore);

    const projectMeshes: {
      id: string;
      mesh: THREE.Mesh;
      halo: THREE.Mesh;
      worldPos: THREE.Vector3;
    }[] = [];
    const pickableObjects: THREE.Object3D[] = [];
    const radius = 5.6;

    PROJECTS.forEach((p) => {
      const geo = createProjectGeometry(p.geometryType);
      const mat = new THREE.MeshStandardMaterial({
        color: 0x0b253a,
        emissive: p.id === 'roborag' ? amber : cyan,
        emissiveIntensity: 0.42,
        wireframe: false,
        metalness: 0.5,
        roughness: 0.3,
      });
      const mesh = new THREE.Mesh(geo, mat);
      const x = Math.cos(p.orbitAngle) * radius;
      const z = Math.sin(p.orbitAngle) * radius;
      mesh.position.set(x, 0.2, z);
      mesh.userData = { projectId: p.id };

      const wireOverlay = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo),
        new THREE.LineBasicMaterial({
          color: p.id === 'roborag' ? amber : cyan,
          transparent: true,
          opacity: 0.72,
        }),
      );
      mesh.add(wireOverlay);

      const halo = new THREE.Mesh(
        new THREE.RingGeometry(0.95, 1.06, 32),
        new THREE.MeshBasicMaterial({
          color: p.id === 'roborag' ? amber : cyan,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.28,
        }),
      );
      halo.rotation.x = Math.PI / 2;
      halo.position.set(x, -0.55, z);

      projectsGroup.add(mesh, halo);
      pickableObjects.push(mesh);
      projectMeshes.push({
        id: p.id,
        mesh,
        halo,
        worldPos: new THREE.Vector3(x, 0.6, -27 + z),
      });
    });
    scene.add(projectsGroup);

    // ================= ZONE 4: EXPERIENCE SIGNAL BUS (20, 0.5, -22) =================
    const expGroup = new THREE.Group();
    expGroup.position.set(20, 0.5, -22);
    const towerPositions: [number, number, number, number][] = [
      [-3.5, 0, -1, 2.2],
      [-1.2, 0, 1.4, 3.6],
      [1.2, 0, -1.2, 4.4],
      [3.6, 0, 0.8, 2.8],
    ];
    const busPts: THREE.Vector3[] = [];
    towerPositions.forEach(([tx, ty, tz, th], i) => {
      const tower = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, th, 0.85),
        new THREE.MeshBasicMaterial({
          color: i === 2 ? cyan : i === 0 ? teal : blue,
          wireframe: true,
          transparent: true,
          opacity: 0.45,
        }),
      );
      tower.position.set(tx, ty + th / 2 - 1.5, tz);
      expGroup.add(tower);
      busPts.push(new THREE.Vector3(tx, ty + th - 1.5, tz));
    });
    const expCurve = new THREE.CatmullRomCurve3(busPts);
    expGroup.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(expCurve, 40, 0.04, 6, false),
        new THREE.MeshBasicMaterial({ color: cyan, transparent: true, opacity: 0.5 }),
      ),
    );
    const expPacket = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xe0f2fe }),
    );
    expGroup.add(expPacket);
    scene.add(expGroup);

    // ================= ZONE 5: RESEARCH KNOWLEDGE GRAPH (19, 1, 2) =================
    const researchGroup = new THREE.Group();
    researchGroup.position.set(19, 1, 2);
    const plateCoords: [number, number, number, boolean][] = [
      [0, 1.1, 0, true], // AMISE 5.0 Best Paper
      [-2.8, 0.1, -1.4, false],
      [2.8, 0.3, -1.2, false],
      [0.2, -1.5, 1.6, false],
    ];
    const rEdges: number[] = [];
    const plates: THREE.Mesh[] = [];
    plateCoords.forEach(([px, py, pz, isAward], idx) => {
      const plate = new THREE.Mesh(
        new THREE.BoxGeometry(1.75, 2.25, 0.08),
        new THREE.MeshBasicMaterial({
          color: isAward ? amber : cyan,
          wireframe: true,
          transparent: true,
          opacity: isAward ? 0.65 : 0.4,
        }),
      );
      plate.position.set(px, py, pz);
      if (isAward) {
        const awardRing = new THREE.Mesh(
          new THREE.TorusGeometry(1.55, 0.025, 8, 64),
          new THREE.MeshBasicMaterial({ color: amber, transparent: true, opacity: 0.55 }),
        );
        plate.add(awardRing);
      }
      researchGroup.add(plate);
      plates.push(plate);
      if (idx > 0) {
        rEdges.push(plateCoords[0][0], plateCoords[0][1], plateCoords[0][2], px, py, pz);
      }
    });
    const rLineGeo = new THREE.BufferGeometry();
    rLineGeo.setAttribute('position', new THREE.Float32BufferAttribute(rEdges, 3));
    researchGroup.add(
      new THREE.LineSegments(
        rLineGeo,
        new THREE.LineBasicMaterial({ color: teal, transparent: true, opacity: 0.35 }),
      ),
    );
    scene.add(researchGroup);

    // ================= ZONE 6: ROBOTICS & EMBODIED AI (0, 0.2, 22) =================
    const roboticsGroup = new THREE.Group();
    roboticsGroup.position.set(0, -1.1, 22);
    const grid = new THREE.GridHelper(28, 28, 0x14b8a6, 0x0f3044);
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.52;
    roboticsGroup.add(grid);

    // Minimalist wireframe autonomous rover
    const rover = new THREE.Group();
    rover.position.set(0, 0.72, 0);
    const chassis = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 0.55, 2.7),
      new THREE.MeshBasicMaterial({ color: cyan, wireframe: true, transparent: true, opacity: 0.72 }),
    );
    const mast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.9, 10),
      new THREE.MeshBasicMaterial({ color: teal, wireframe: true }),
    );
    mast.position.set(0, 0.65, 0.3);
    const lidar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.22, 16),
      new THREE.MeshBasicMaterial({ color: 0x67e8f9 }),
    );
    lidar.position.set(0, 1.15, 0.3);

    const wheelGeo = new THREE.TorusGeometry(0.36, 0.08, 8, 20);
    const wheelMat = new THREE.MeshBasicMaterial({ color: blue, transparent: true, opacity: 0.8 });
    [
      [-1.12, -0.22, 0.9],
      [1.12, -0.22, 0.9],
      [-1.12, -0.22, -0.9],
      [1.12, -0.22, -0.9],
    ].forEach(([wx, wy, wz]) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.position.set(wx, wy, wz);
      w.rotation.y = Math.PI / 2;
      rover.add(w);
    });

    // Sweeping LiDAR perception cone
    const sweepCone = new THREE.Mesh(
      new THREE.ConeGeometry(4.2, 6.2, 24, 1, true, 0, Math.PI * 0.45),
      new THREE.MeshBasicMaterial({
        color: teal,
        transparent: true,
        opacity: 0.18,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    sweepCone.position.set(0, 1.15, 0.3);
    sweepCone.rotation.x = Math.PI / 2;
    sweepCone.rotation.z = -Math.PI * 0.225;

    rover.add(chassis, mast, lidar, sweepCone);
    roboticsGroup.add(rover);
    scene.add(roboticsGroup);

    // ================= ZONE 7: CONNECT BEACON (-15, 0.2, 20) =================
    const connectGroup = new THREE.Group();
    connectGroup.position.set(-15, 0.2, 20);
    const beaconRings: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const r = new THREE.Mesh(
        new THREE.TorusGeometry(1.1 + i * 1.1, 0.02, 8, 64),
        new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? cyan : teal,
          transparent: true,
          opacity: 0.42 - i * 0.08,
        }),
      );
      r.rotation.x = Math.PI / 2;
      connectGroup.add(r);
      beaconRings.push(r);
    }
    const beaconCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      new THREE.MeshBasicMaterial({ color: 0xa5f3fc }),
    );
    beaconCore.position.y = 0.6;
    connectGroup.add(beaconCore);
    scene.add(connectGroup);

    // Pointer parallax & raycasting for 3D project nodes
    const pointer = new THREE.Vector2(0, 0);
    const ndc = new THREE.Vector2(-10, -10);
    const raycaster = new THREE.Raycaster();

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      ndc.copy(pointer);

      if (stateRef.current.activeDestination === 'projects') {
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(pickableObjects, false);
        renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'default';
      } else {
        renderer.domElement.style.cursor = 'default';
      }
    };

    const onClick = () => {
      if (stateRef.current.activeDestination !== 'projects' || !stateRef.current.onSelectProject) return;
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(pickableObjects, false);
      if (hits.length > 0) {
        const projectId = hits[0].object.userData?.projectId as string | undefined;
        if (projectId) stateRef.current.onSelectProject(projectId);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    renderer.domElement.addEventListener('click', onClick);

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Animation loop
    let rafId = 0;
    const clock = new THREE.Clock();
    const desiredCamPos = new THREE.Vector3();
    const desiredTarget = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const { activeDestination: destId, activeProjectId: projId, reducedMotion: rm } = stateRef.current;

      const dest = DESTINATIONS.find((d) => d.id === destId) ?? DESTINATIONS[0];
      desiredCamPos.set(...dest.cameraPos);
      desiredTarget.set(...dest.cameraTarget);

      // Gently pull camera back on portrait/mobile screens so 3D zones stay framed
      const isPortrait = (container.clientWidth || window.innerWidth) < (container.clientHeight || window.innerHeight);
      if (isPortrait) {
        const pull = desiredCamPos.clone().sub(desiredTarget).multiplyScalar(1.22);
        desiredCamPos.copy(desiredTarget).add(pull);
      }

      // Zoom camera cleanly to selected project node inside Projects Lab
      if (destId === 'projects' && projId) {
        const pMeta = projectMeshes.find((m) => m.id === projId);
        if (pMeta) {
          const dir = pMeta.worldPos.clone().sub(new THREE.Vector3(0, 0.4, -27)).normalize();
          desiredTarget.copy(pMeta.worldPos);
          desiredCamPos.copy(pMeta.worldPos).addScaledVector(dir, 5.2).add(new THREE.Vector3(0, 1.4, 0));
        }
      }

      if (!rm) {
        desiredCamPos.x += pointer.x * 0.65;
        desiredCamPos.y += pointer.y * 0.4;
      }

      const lerpFactor = rm ? 1 : 0.055;
      camera.position.lerp(desiredCamPos, lerpFactor);
      currentLook.lerp(desiredTarget, lerpFactor);
      camera.lookAt(currentLook);

      if (!rm) {
        stars.rotation.y = t * 0.008;

        // Pulse travelling along journey spline
        const u = (t * 0.045) % 1;
        pulseBead.position.copy(journeyCurve.getPointAt(u));

        // Zone 1 animations
        coreWire.rotation.y = t * 0.14;
        coreWire.rotation.x = t * 0.07;
        innerCore.rotation.y = -t * 0.35;
        ringA.rotation.z = t * 0.18;
        ringB.rotation.z = -t * 0.12;

        // Zone 2 animations
        clusterNodes.forEach((n, idx) => {
          n.rotation.y = t * (0.25 + idx * 0.05);
          n.position.y = clusterCoords[idx][1] + Math.sin(t * 1.1 + idx) * 0.16;
        });

        // Zone 3 project artifacts
        projectMeshes.forEach((pm, idx) => {
          const isSelected = pm.id === projId && destId === 'projects';
          pm.mesh.rotation.y = t * (isSelected ? 0.9 : 0.28) + idx;
          pm.mesh.rotation.x = t * 0.16;
          const targetScale = isSelected ? 1.42 : 1.0;
          pm.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
          const haloMat = pm.halo.material as THREE.MeshBasicMaterial;
          haloMat.opacity = isSelected ? 0.85 : 0.26;
          pm.halo.scale.setScalar(isSelected ? 1.35 : 1 + Math.sin(t * 1.8 + idx) * 0.06);
        });

        // Zone 4 data packet
        expPacket.position.copy(expCurve.getPointAt((t * 0.28) % 1));

        // Zone 5 research plates
        plates.forEach((pl, idx) => {
          pl.rotation.y = Math.sin(t * 0.35 + idx * 1.4) * 0.22;
        });

        // Zone 6 LiDAR sweep
        sweepCone.rotation.y = t * 0.95;
        rover.position.y = 0.72 + Math.sin(t * 1.5) * 0.04;

        // Zone 7 beacon pulse
        beaconCore.rotation.y = t * 0.6;
        beaconRings.forEach((r, idx) => {
          const s = 1 + Math.sin(t * 1.4 - idx * 0.7) * 0.06;
          r.scale.setScalar(s);
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('click', onClick);
      renderer.domElement.removeEventListener('webglcontextlost', handleLost);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) {
          (obj as THREE.Mesh).geometry.dispose();
        }
        const mat = (obj as THREE.Mesh).material;
        if (mat) {
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onContextLost]);

  return (
    <div
      ref={containerRef}
      className="spatial-layer"
      aria-hidden="true"
      style={{ width: '100%', height: '100%' }}
    />
  );
}
