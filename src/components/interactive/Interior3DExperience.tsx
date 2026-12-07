"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Pause,
  Play,
  RotateCcw,
  Sun,
  Moon,
} from "lucide-react";
import { SITE_MEDIA } from "@/data/media";
import { usePrefersReducedMotion } from "@/components/motion/MotionPrimitives";
import { studioAudio } from "@/lib/studio-audio";

export type InteriorZoneId = "overview" | "island" | "cabinetry" | "daylight";
export type InteriorLightingMode = "daylight" | "evening";

export interface InteriorZoneSpec {
  id: InteriorZoneId;
  label: string;
  heading: string;
  description: string;
  camPos: readonly [number, number, number];
  target: readonly [number, number, number];
}

export const INTERIOR_ZONES: readonly InteriorZoneSpec[] = [
  {
    id: "overview",
    label: "Room Overview",
    heading: "Balanced Kitchen & Living Flow",
    description:
      "Clear walkways separate the central preparation island from the cooking and tall storage wall while drawing daylight deep into the home.",
    camPos: [4.2, 2.5, 5.1],
    target: [0.0, 1.05, -0.1],
  },
  {
    id: "island",
    label: "Island & Work Flow",
    heading: "Unobstructed Central Work Island",
    description:
      "A chamfered stone island creates dedicated prep and casual seating space without crowding the hob line behind it.",
    camPos: [2.1, 1.85, 3.45],
    target: [0.35, 0.85, 0.95],
  },
  {
    id: "cabinetry",
    label: "Cabinetry & Storage",
    heading: "Upper Wall Storage & Soft-Close Pull-Outs",
    description:
      "Matte ceiling-height upper cabinets avoid dust ledges, paired with smooth base pan drawers and tall pantry pull-outs below.",
    camPos: [-0.35, 1.72, 2.85],
    target: [-0.65, 1.2, -1.2],
  },
  {
    id: "daylight",
    label: "Daylight Window Bay",
    heading: "Coordinated Kitchen & uPVC Opening",
    description:
      "Positioning casement uPVC windows cleanly above the preparation counter brings fresh ventilation alongside sheltered worktop lighting.",
    camPos: [-1.5, 1.8, 3.05],
    target: [1.55, 1.35, -0.35],
  },
] as const;

const TOUR_SEQUENCE: readonly InteriorZoneId[] = [
  "overview",
  "island",
  "cabinetry",
  "daylight",
];

export function Interior3DExperience() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);

  const controlsApiRef = useRef<{
    focusZone: (zone: InteriorZoneSpec) => void;
    reset: () => void;
    requestRender: () => void;
  } | null>(null);

  const [activeZoneId, setActiveZoneId] = useState<InteriorZoneId>("overview");
  const [lightingMode, setLightingMode] =
    useState<InteriorLightingMode>("daylight");
  const [isTouring, setIsTouring] = useState(false);
  const [shouldMount3D, setShouldMount3D] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const activeZoneRef = useRef<InteriorZoneId>(activeZoneId);
  const lightingModeRef = useRef<InteriorLightingMode>(lightingMode);
  const isTouringRef = useRef<boolean>(isTouring);
  const isInViewportRef = useRef<boolean>(true);
  const reducedMotion = usePrefersReducedMotion();
  const reducedMotionRef = useRef(reducedMotion);

  useEffect(() => {
    activeZoneRef.current = activeZoneId;
    controlsApiRef.current?.requestRender();
  }, [activeZoneId]);

  useEffect(() => {
    lightingModeRef.current = lightingMode;
    controlsApiRef.current?.requestRender();
  }, [lightingMode]);

  useEffect(() => {
    isTouringRef.current = isTouring;
    controlsApiRef.current?.requestRender();
  }, [isTouring]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
    if (reducedMotion && isTouringRef.current) {
      const frame = window.requestAnimationFrame(() => setIsTouring(false));
      return () => window.cancelAnimationFrame(frame);
    }
    controlsApiRef.current?.requestRender();
  }, [reducedMotion]);

  // Controlled guided tour timer: runs only when explicitly toggled on, visible, and motion-safe
  useEffect(() => {
    if (!isTouring || reducedMotion) return;

    const timer = window.setInterval(() => {
      if (document.hidden || !isInViewportRef.current) return;
      setActiveZoneId((current) => {
        const nextIdx = (TOUR_SEQUENCE.indexOf(current) + 1) % TOUR_SEQUENCE.length;
        const nextId = TOUR_SEQUENCE[nextIdx] ?? "overview";
        const spec = INTERIOR_ZONES.find((z) => z.id === nextId);
        if (spec) controlsApiRef.current?.focusZone(spec);
        return nextId;
      });
    }, 3900);

    return () => window.clearInterval(timer);
  }, [isTouring, reducedMotion]);

  // Lazy-mount WebGL near viewport
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setShouldMount3D(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldMount3D(true);
          observer.disconnect();
        }
      },
      { rootMargin: "220px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldMount3D) return;
    const host = canvasHostRef.current;
    const wrapper = wrapperRef.current;
    if (!host || !wrapper) return;

    let cancelled = false;
    let rafId = 0;
    let isVisible = true;
    let cleanup: (() => void) | null = null;

    async function setupScene() {
      try {
        const [THREE, { OrbitControls }] = await Promise.all([
          import("three"),
          import("three/examples/jsm/controls/OrbitControls.js"),
        ]);
        if (cancelled || !host) return;

        const w = Math.max(300, host.clientWidth);
        const h = Math.max(320, host.clientHeight);
        const isCompact = w < 500;

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "low-power",
        });
        const maxDpr = window.innerWidth < 768 ? 1.5 : 2;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
        renderer.setSize(w, h);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        host.replaceChildren(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 60);
        const initZone = INTERIOR_ZONES[0]!;
        camera.position.set(
          initZone.camPos[0] * (isCompact ? 1.18 : 1),
          initZone.camPos[1] * (isCompact ? 1.08 : 1),
          initZone.camPos[2] * (isCompact ? 1.18 : 1)
        );

        const orbit = new OrbitControls(camera, renderer.domElement);
        orbit.enableDamping = true;
        orbit.dampingFactor = 0.06;
        orbit.enablePan = false;
        orbit.minDistance = 2.6;
        orbit.maxDistance = 8.4;
        orbit.minPolarAngle = 0.28;
        orbit.maxPolarAngle = Math.PI / 2 - 0.08;
        orbit.minAzimuthAngle = -0.35;
        orbit.maxAzimuthAngle = 1.45;
        orbit.target.set(
          initZone.target[0],
          initZone.target[1],
          initZone.target[2]
        );
        orbit.update();

        // Architectural lighting rig supporting live Daylight / Evening mode transitions
        const ambient = new THREE.AmbientLight(0xfffaf2, 0.9);
        scene.add(ambient);

        const sunKey = new THREE.DirectionalLight(0xfffcf5, 1.55);
        sunKey.position.set(5.5, 6.2, 4.0);
        sunKey.castShadow = true;
        sunKey.shadow.mapSize.set(1024, 1024);
        sunKey.shadow.camera.near = 1;
        sunKey.shadow.camera.far = 18;
        sunKey.shadow.camera.left = -4.5;
        sunKey.shadow.camera.right = 4.5;
        sunKey.shadow.camera.top = 4.5;
        sunKey.shadow.camera.bottom = -4.5;
        sunKey.shadow.bias = -0.0005;
        scene.add(sunKey);

        const warmTaskLight = new THREE.PointLight(0xffb85c, 0.35, 6.5);
        warmTaskLight.position.set(-0.35, 1.38, -1.25);
        scene.add(warmTaskLight);

        const islandPendantLight = new THREE.PointLight(0xffcb7a, 0.45, 7);
        islandPendantLight.position.set(0.35, 2.25, 0.95);
        scene.add(islandPendantLight);

        // Materials
        const floorMat = new THREE.MeshStandardMaterial({
          color: 0xebe4da,
          roughness: 0.72,
          metalness: 0.04,
        });
        const wallMat = new THREE.MeshStandardMaterial({
          color: 0xf7f4ee,
          roughness: 0.85,
          metalness: 0.02,
        });
        const matteCabMat = new THREE.MeshStandardMaterial({
          color: 0xf2ede4,
          roughness: 0.55,
          metalness: 0.03,
        });
        const oakMat = new THREE.MeshStandardMaterial({
          color: 0xb78452,
          roughness: 0.58,
          metalness: 0.04,
        });
        const darkOakMat = new THREE.MeshStandardMaterial({
          color: 0x7c5433,
          roughness: 0.65,
          metalness: 0.04,
        });
        const stoneMat = new THREE.MeshStandardMaterial({
          color: 0xf9f8f6,
          roughness: 0.25,
          metalness: 0.05,
        });
        const brassMat = new THREE.MeshStandardMaterial({
          color: 0xc68401,
          roughness: 0.28,
          metalness: 0.8,
        });
        const charcoalMat = new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          roughness: 0.4,
          metalness: 0.25,
        });
        const upvcFrameMat = new THREE.MeshStandardMaterial({
          color: 0xf8fafc,
          roughness: 0.32,
          metalness: 0.05,
        });
        const glassMat = new THREE.MeshPhysicalMaterial({
          color: 0xdbeeff,
          transparent: true,
          opacity: 0.42,
          roughness: 0.06,
          metalness: 0.05,
        });
        const taskLedMat = new THREE.MeshStandardMaterial({
          color: 0xffe4ad,
          emissive: 0xffb347,
          emissiveIntensity: 0.45,
          roughness: 0.3,
        });
        const courtyardLightMat = new THREE.MeshStandardMaterial({
          color: 0xf3f9ff,
          emissive: 0xe2f1ff,
          emissiveIntensity: 0.75,
          roughness: 1,
        });

        const roomGroup = new THREE.Group();
        scene.add(roomGroup);

        const addBox = (
          parent: import("three").Object3D,
          bw: number,
          bh: number,
          bd: number,
          px: number,
          py: number,
          pz: number,
          mat: import("three").Material,
          cast = true,
          receive = true
        ) => {
          const geo = new THREE.BoxGeometry(bw, bh, bd);
          const mesh = new THREE.Mesh(geo, mat);
          mesh.position.set(px, py, pz);
          mesh.castShadow = cast;
          mesh.receiveShadow = receive;
          parent.add(mesh);
          return mesh;
        };

        // 1. Floor slab & architectural L-walls
        addBox(roomGroup, 6.2, 0.14, 5.2, 0, -0.07, 0.1, floorMat, false, true);
        // Back wall behind kitchen run
        addBox(roomGroup, 6.2, 3.0, 0.16, 0, 1.5, -2.18, wallMat, false, true);
        // Right wall divided around crisp window aperture (x = +2.68)
        addBox(roomGroup, 0.16, 0.95, 5.04, 2.98, 0.475, 0.18, wallMat, false, true);
        addBox(roomGroup, 0.16, 0.65, 5.04, 2.98, 2.675, 0.18, wallMat, false, true);
        addBox(roomGroup, 0.16, 1.4, 1.65, 2.98, 1.65, -1.5, wallMat, false, true);
        addBox(roomGroup, 0.16, 1.4, 1.75, 2.98, 1.65, 1.82, wallMat, false, true);
        // Warm bright courtyard plane outside uPVC opening
        addBox(roomGroup, 0.04, 1.6, 2.0, 3.12, 1.65, 0.15, courtyardLightMat, false, false);

        // 2. Right Wall Daylight uPVC Window Bay (x = +2.92, z = -0.68..+0.95)
        addBox(roomGroup, 0.18, 0.09, 1.7, 2.94, 2.31, 0.12, upvcFrameMat);
        addBox(roomGroup, 0.18, 0.09, 1.7, 2.94, 0.99, 0.12, upvcFrameMat);
        addBox(roomGroup, 0.18, 1.24, 0.09, 2.94, 1.65, -0.68, upvcFrameMat);
        addBox(roomGroup, 0.18, 1.24, 0.09, 2.94, 1.65, 0.92, upvcFrameMat);
        addBox(roomGroup, 0.14, 1.24, 0.08, 2.94, 1.65, 0.12, upvcFrameMat);
        // Fixed left pane
        addBox(roomGroup, 0.03, 1.2, 0.72, 2.94, 1.65, 0.52, glassMat, false, false);

        // Operable uPVC Casement Sash pivoting cleanly on rear jamb (z = -0.64)
        const windowSashPivot = new THREE.Group();
        windowSashPivot.position.set(2.94, 1.65, -0.64);
        roomGroup.add(windowSashPivot);
        addBox(windowSashPivot, 0.09, 0.08, 0.72, 0, 0.58, 0.36, upvcFrameMat);
        addBox(windowSashPivot, 0.09, 0.08, 0.72, 0, -0.58, 0.36, upvcFrameMat);
        addBox(windowSashPivot, 0.09, 1.08, 0.08, 0, 0, 0.04, upvcFrameMat);
        addBox(windowSashPivot, 0.09, 1.08, 0.08, 0, 0, 0.68, upvcFrameMat);
        addBox(windowSashPivot, 0.025, 1.02, 0.58, 0, 0, 0.36, glassMat, false, false);

        // 3. Back Wall Modular Kitchen Cabinetry & Tall Pantry
        // Recessed dark plinth base
        addBox(roomGroup, 4.8, 0.1, 0.64, -0.25, 0.05, -1.76, darkOakMat);
        // Tall left pantry tower & built-in appliance fascia (x = -2.1)
        addBox(roomGroup, 0.95, 2.38, 0.68, -2.15, 1.24, -1.75, oakMat);
        addBox(roomGroup, 0.72, 0.76, 0.04, -2.15, 1.22, -1.4, charcoalMat);
        // Operable tall pull-out drawer slice below appliance
        const pantryPullout = new THREE.Group();
        roomGroup.add(pantryPullout);
        addBox(pantryPullout, 0.86, 0.68, 0.56, -2.15, 0.46, -1.68, oakMat);

        // Lower oak base counter run (x = -1.62 .. +2.15)
        addBox(roomGroup, 3.76, 0.76, 0.66, 0.26, 0.48, -1.76, oakMat);
        // Stone worktop + matching backsplash panel
        addBox(roomGroup, 3.84, 0.05, 0.72, 0.26, 0.885, -1.74, stoneMat);
        addBox(roomGroup, 3.82, 0.64, 0.04, 0.26, 1.22, -2.07, stoneMat, false, true);
        // Flush induction hob zone on counter
        addBox(roomGroup, 0.74, 0.02, 0.52, -0.55, 0.915, -1.74, charcoalMat);

        // Animated deep pan drawer on base cabinet (x = +0.55)
        const basePanDrawer = new THREE.Group();
        roomGroup.add(basePanDrawer);
        addBox(basePanDrawer, 1.02, 0.34, 0.54, 0.55, 0.63, -1.69, oakMat);
        addBox(basePanDrawer, 0.28, 0.025, 0.04, 0.55, 0.76, -1.41, brassMat);

        // Handleless Matte Alabaster Upper Wall Cabinets + Under-Cabinet Task Light Bar
        addBox(roomGroup, 3.76, 0.82, 0.42, 0.26, 2.02, -1.89, matteCabMat);
        addBox(roomGroup, 3.7, 0.03, 0.08, 0.26, 1.59, -1.78, taskLedMat, false, false);

        // Left & Right Hinged Upper Cabinet Doors (swing open smoothly when inspecting Cabinetry)
        const leftUpperDoorPivot = new THREE.Group();
        leftUpperDoorPivot.position.set(-1.58, 2.02, -1.67);
        roomGroup.add(leftUpperDoorPivot);
        addBox(leftUpperDoorPivot, 0.76, 0.8, 0.04, 0.38, 0, 0, matteCabMat);

        const rightUpperDoorPivot = new THREE.Group();
        rightUpperDoorPivot.position.set(0.28, 2.02, -1.67);
        roomGroup.add(rightUpperDoorPivot);
        addBox(rightUpperDoorPivot, 0.76, 0.8, 0.04, -0.38, 0, 0, matteCabMat);

        // 4. Central Work Island + Counter Stools + Brass Faucet
        addBox(roomGroup, 2.5, 0.84, 0.92, 0.25, 0.42, 0.75, oakMat);
        addBox(roomGroup, 2.66, 0.06, 1.16, 0.25, 0.87, 0.82, stoneMat);
        // Recessed sink & brass faucet on island left
        addBox(roomGroup, 0.62, 0.03, 0.44, -0.45, 0.895, 0.76, charcoalMat);
        addBox(roomGroup, 0.035, 0.28, 0.035, -0.45, 1.04, 0.56, brassMat);
        addBox(roomGroup, 0.03, 0.03, 0.16, -0.45, 1.18, 0.64, brassMat);

        // Minimalist counter stools tucked along island overhang (z = 1.48)
        [-0.35, 0.75].forEach((sx) => {
          addBox(roomGroup, 0.36, 0.05, 0.34, sx, 0.63, 1.48, darkOakMat);
          addBox(roomGroup, 0.04, 0.62, 0.04, sx - 0.14, 0.31, 1.35, charcoalMat);
          addBox(roomGroup, 0.04, 0.62, 0.04, sx + 0.14, 0.31, 1.35, charcoalMat);
          addBox(roomGroup, 0.04, 0.62, 0.04, sx - 0.14, 0.31, 1.6, charcoalMat);
          addBox(roomGroup, 0.04, 0.62, 0.04, sx + 0.14, 0.31, 1.6, charcoalMat);
        });

        // Subtle overhead brass pendant fixtures above island
        [-0.25, 0.8].forEach((px) => {
          addBox(roomGroup, 0.02, 0.55, 0.02, px, 2.7, 0.82, charcoalMat, false);
          addBox(roomGroup, 0.22, 0.08, 0.22, px, 2.4, 0.82, brassMat);
        });

        // Camera smooth waypoint transition state
        let animCamGoal: import("three").Vector3 | null = null;
        let animTargetGoal: import("three").Vector3 | null = null;
        let lastDrawerZ = 0;

        const focusZone = (zone: InteriorZoneSpec) => {
          const factor = (host.clientWidth || 700) < 500 ? 1.18 : 1;
          animCamGoal = new THREE.Vector3(
            zone.camPos[0] * factor,
            zone.camPos[1] * (factor > 1 ? 1.08 : 1),
            zone.camPos[2] * factor
          );
          animTargetGoal = new THREE.Vector3(
            zone.target[0],
            zone.target[1],
            zone.target[2]
          );
          scheduleRender();
        };

        const scheduleRender = () => {
          if (cancelled || !isVisible || rafId !== 0) return;
          rafId = window.requestAnimationFrame(step);
        };

        const onOrbitStart = () => {
          // Manual interaction stops guided tour & camera autopilot immediately
          animCamGoal = null;
          animTargetGoal = null;
          if (isTouringRef.current) {
            setIsTouring(false);
          }
          scheduleRender();
        };

        const onOrbitChange = () => {
          scheduleRender();
        };

        orbit.addEventListener("start", onOrbitStart);
        orbit.addEventListener("change", onOrbitChange);

        const onContextLost = (e: Event) => {
          e.preventDefault();
          if (!cancelled) {
            setWebglUnavailable(true);
            setWebglReady(false);
          }
        };
        renderer.domElement.addEventListener("webglcontextlost", onContextLost);

        controlsApiRef.current = {
          focusZone,
          reset: () => {
            focusZone(INTERIOR_ZONES[0]!);
          },
          requestRender: scheduleRender,
        };

        const step = () => {
          rafId = 0;
          if (cancelled || !isVisible) return;

          const speed = reducedMotionRef.current ? 1 : 0.1;
          const zone = activeZoneRef.current;
          const isEvening = lightingModeRef.current === "evening";

          // Animate cabinet doors, base drawer & window sash cleanly by selected zone
          const targetUpperDoorAngle = zone === "cabinetry" ? -0.78 : 0;
          const targetRightDoorAngle = zone === "cabinetry" ? 0.78 : 0;
          const targetDrawerOffset =
            zone === "cabinetry" ? 0.34 : zone === "island" ? 0.16 : 0;
          const targetPantryOffset = zone === "cabinetry" ? 0.36 : 0;
          const targetWindowAngle = zone === "daylight" ? 0.36 : 0;

          leftUpperDoorPivot.rotation.y +=
            (targetUpperDoorAngle - leftUpperDoorPivot.rotation.y) * speed;
          rightUpperDoorPivot.rotation.y +=
            (targetRightDoorAngle - rightUpperDoorPivot.rotation.y) * speed;
          basePanDrawer.position.z +=
            (targetDrawerOffset - basePanDrawer.position.z) * speed;
          pantryPullout.position.z +=
            (targetPantryOffset - pantryPullout.position.z) * speed;
          windowSashPivot.rotation.y +=
            (targetWindowAngle - windowSashPivot.rotation.y) * speed;

          // Smooth lighting mode transition (Daylight Flow <-> Evening Warmth)
          const targetAmbient = isEvening ? 0.42 : 0.92;
          const targetSun = isEvening ? 0.45 : 1.55;
          const targetTask = isEvening ? 1.85 : 0.32;
          const targetPendant = isEvening ? 1.55 : 0.42;
          const targetLedGlow = isEvening ? 1.45 : 0.45;
          const targetSkyGlow = isEvening ? 0.18 : 0.8;

          ambient.intensity += (targetAmbient - ambient.intensity) * speed;
          sunKey.intensity += (targetSun - sunKey.intensity) * speed;
          warmTaskLight.intensity += (targetTask - warmTaskLight.intensity) * speed;
          islandPendantLight.intensity +=
            (targetPendant - islandPendantLight.intensity) * speed;
          taskLedMat.emissiveIntensity +=
            (targetLedGlow - taskLedMat.emissiveIntensity) * speed;
          courtyardLightMat.emissiveIntensity +=
            (targetSkyGlow - courtyardLightMat.emissiveIntensity) * speed;

          if (animCamGoal && animTargetGoal) {
            camera.position.lerp(animCamGoal, speed);
            orbit.target.lerp(animTargetGoal, speed);
            if (
              camera.position.distanceTo(animCamGoal) < 0.03 &&
              orbit.target.distanceTo(animTargetGoal) < 0.03
            ) {
              animCamGoal = null;
              animTargetGoal = null;
            }
          }

          orbit.update();
          renderer.render(scene, camera);

          const drawerMoved =
            Math.abs(targetDrawerOffset - basePanDrawer.position.z) > 0.002 ||
            Math.abs(targetPantryOffset - pantryPullout.position.z) > 0.002 ||
            Math.abs(targetUpperDoorAngle - leftUpperDoorPivot.rotation.y) > 0.002 ||
            Math.abs(targetWindowAngle - windowSashPivot.rotation.y) > 0.002;
          const lightMoved =
            Math.abs(targetAmbient - ambient.intensity) > 0.005 ||
            Math.abs(targetTask - warmTaskLight.intensity) > 0.005;
          const camMoving =
            animCamGoal !== null ||
            Math.abs(lastDrawerZ - basePanDrawer.position.z) > 0.0004;

          lastDrawerZ = basePanDrawer.position.z;

          if (
            !reducedMotionRef.current &&
            (drawerMoved || lightMoved || camMoving)
          ) {
            scheduleRender();
          }
        };

        const handleResize = () => {
          if (!host) return;
          const nw = Math.max(300, host.clientWidth);
          const nh = Math.max(320, host.clientHeight);
          camera.aspect = nw / nh;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
          scheduleRender();
        };
        window.addEventListener("resize", handleResize);

        const visibilityObs =
          typeof IntersectionObserver !== "undefined"
            ? new IntersectionObserver(
                (entries) => {
                  const visibleNow = entries.some((e) => e.isIntersecting);
                  isVisible = visibleNow;
                  isInViewportRef.current = visibleNow;
                  if (visibleNow) {
                    scheduleRender();
                  } else if (rafId !== 0) {
                    window.cancelAnimationFrame(rafId);
                    rafId = 0;
                  }
                },
                { threshold: 0.05 }
              )
            : null;
        if (wrapper && visibilityObs) {
          visibilityObs.observe(wrapper);
        }

        const onVisChange = () => {
          if (document.hidden && rafId !== 0) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          } else if (!document.hidden && isVisible) {
            scheduleRender();
          }
        };
        document.addEventListener("visibilitychange", onVisChange);

        setWebglReady(true);
        scheduleRender();

        cleanup = () => {
          if (rafId !== 0) window.cancelAnimationFrame(rafId);
          visibilityObs?.disconnect();
          document.removeEventListener("visibilitychange", onVisChange);
          window.removeEventListener("resize", handleResize);
          orbit.removeEventListener("start", onOrbitStart);
          orbit.removeEventListener("change", onOrbitChange);
          orbit.dispose();
          renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
          roomGroup.traverse((obj) => {
            const mesh = obj as import("three").Mesh;
            mesh.geometry?.dispose();
          });
          [
            floorMat,
            wallMat,
            matteCabMat,
            oakMat,
            darkOakMat,
            stoneMat,
            brassMat,
            charcoalMat,
            upvcFrameMat,
            glassMat,
            taskLedMat,
            courtyardLightMat,
          ].forEach((m) => m.dispose());
          if (renderer.domElement.parentNode === host) {
            host.removeChild(renderer.domElement);
          }
          renderer.dispose();
        };
      } catch {
        if (!cancelled) {
          setWebglUnavailable(true);
        }
      }
    }

    void setupScene();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [shouldMount3D]);

  const activeZone =
    INTERIOR_ZONES.find((z) => z.id === activeZoneId) ?? INTERIOR_ZONES[0]!;

  const handleSelectZone = (zone: InteriorZoneSpec) => {
    setIsTouring(false);
    setActiveZoneId(zone.id);
    controlsApiRef.current?.focusZone(zone);
    if (zone.id === "cabinetry" || zone.id === "island") {
      studioAudio.playCabinetGlide();
    } else if (zone.id === "daylight") {
      studioAudio.playWindowAction("casement");
    } else {
      studioAudio.playUiDetent();
    }
  };

  const handleLightingChange = (mode: InteriorLightingMode) => {
    setLightingMode(mode);
    studioAudio.playUiDetent();
  };

  const handleReset = () => {
    setIsTouring(false);
    setActiveZoneId("overview");
    controlsApiRef.current?.reset();
    studioAudio.playUiDetent();
  };

  return (
    <div
      ref={wrapperRef}
      className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
    >
      {/* Interactive 3D Viewport & Photographic Fallback */}
      <div className="lg:col-span-7 relative min-h-[390px] md:min-h-[480px] bg-gradient-to-b from-[#FAF8F5] to-[#EDEAE3] border-b lg:border-b-0 lg:border-r border-[#E2E5EA] flex flex-col justify-between">
        {/* Top Overlay Controls */}
        <div className="p-4 md:p-5 flex flex-wrap items-center justify-between gap-2 z-10">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-[#012549] bg-[#FFFFFF]/95 border border-[#E2E5EA] px-3 py-1.5 rounded-sm pointer-events-none">
            <Compass className="w-3.5 h-3.5 text-[#C68401]" aria-hidden="true" />
            <span>
              {webglReady && !webglUnavailable
                ? "Interactive 3D Kitchen Space (Drag to Orbit)"
                : "Modular Kitchen Space Overview"}
            </span>
          </span>

          <div className="flex flex-wrap items-center gap-1.5">
            {/* Lighting Mode Toggle */}
            <div
              role="group"
              aria-label="Compare kitchen lighting ambiance"
              className="inline-flex gap-1"
            >
              <button
                type="button"
                aria-pressed={lightingMode === "daylight"}
                onClick={() => handleLightingChange("daylight")}
                className={`min-h-[36px] px-3 inline-flex items-center gap-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                  lightingMode === "daylight"
                    ? "bg-[#012549] text-white border-[#012549]"
                    : "bg-[#FFFFFF]/95 text-[#012549] border-[#E2E5EA] hover:border-[#012549]"
                }`}
              >
                <Sun className="w-3.5 h-3.5 text-[#F0B429]" aria-hidden="true" />
                <span>Daylight</span>
              </button>
              <button
                type="button"
                aria-pressed={lightingMode === "evening"}
                onClick={() => handleLightingChange("evening")}
                className={`min-h-[36px] px-3 inline-flex items-center gap-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                  lightingMode === "evening"
                    ? "bg-[#012549] text-white border-[#012549]"
                    : "bg-[#FFFFFF]/95 text-[#012549] border-[#E2E5EA] hover:border-[#012549]"
                }`}
              >
                <Moon className="w-3.5 h-3.5 text-[#F0B429]" aria-hidden="true" />
                <span>Evening Warmth</span>
              </button>
            </div>

            {!reducedMotion && webglReady && !webglUnavailable ? (
              <button
                type="button"
                aria-pressed={isTouring}
                onClick={() => setIsTouring((prev) => !prev)}
                className={`min-h-[36px] px-3 inline-flex items-center gap-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                  isTouring
                    ? "bg-[#FAF8F5] text-[#012549] border-[#C68401]"
                    : "bg-[#FFFFFF]/95 text-[#012549] border-[#E2E5EA] hover:border-[#012549]"
                }`}
              >
                {isTouring ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#9A6500]" aria-hidden="true" />
                    <span>Pause Tour</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#C68401]" aria-hidden="true" />
                    <span>Guided Tour</span>
                  </>
                )}
              </button>
            ) : null}
          </div>
        </div>

        {/* Dedicated Three.js Canvas Host + Immediate Photographic Fallback */}
        <div
          aria-label="Interactive 3D modular kitchen and living island model"
          className="relative flex-1 min-h-[320px] md:min-h-[360px] w-full overflow-hidden"
        >
          <div ref={canvasHostRef} className="absolute inset-0 w-full h-full" />
          {!webglReady || webglUnavailable ? (
            <div className="relative z-10 w-full h-full min-h-[320px]">
              <Image
                src={SITE_MEDIA.heroKitchen.src}
                alt={SITE_MEDIA.heroKitchen.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          ) : null}
        </div>

        {/* Bottom Camera Controls */}
        <div className="relative z-10 p-4 flex flex-wrap items-center justify-between gap-2 bg-[#FFFFFF]/90 backdrop-blur-xs border-t border-[#E2E5EA]">
          <span className="text-xs text-[#4B5563]">
            Select any kitchen zone to animate doors, drawers, and camera focus
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[38px] px-3.5 inline-flex items-center gap-1.5 border border-[#E2E5EA] bg-[#FFFFFF] text-xs font-medium text-[#012549] rounded-sm hover:border-[#012549] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset View</span>
          </button>
        </div>
      </div>

      {/* Zone Guidance Panel */}
      <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between gap-6">
        <div className="space-y-5">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6500]">
              3D Spatial Walkthrough
            </span>
            <h3 className="font-display text-2xl md:text-3xl text-[#012549]">
              Explore Kitchen Layout & Cabinetry
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Inspect 3D modular kitchen zones"
            className="grid grid-cols-1 sm:grid-cols-2 gap-2"
          >
            {INTERIOR_ZONES.map((zone) => {
              const selected = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectZone(zone)}
                  className={`min-h-[42px] px-3.5 text-left text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#012549] text-white border-[#012549]"
                      : "bg-[#FAF8F5] text-[#012549] border-[#E2E5EA] hover:border-[#012549]"
                  }`}
                >
                  {zone.label}
                </button>
              );
            })}
          </div>

          <div className="bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm p-5 space-y-2">
            <h4 className="font-display text-xl text-[#012549]">
              {activeZone.heading}
            </h4>
            <p className="text-sm md:text-[0.9375rem] text-[#4B5563] leading-relaxed">
              {activeZone.description}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-[#E2E5EA] space-y-3">
          <p className="text-xs text-[#4B5563] leading-relaxed">
            Design concept model showing spatial zoning, concealed task
            lighting, and cabinetry clearances tailored to your room plan.
          </p>
          <Link
            href="/contact?service=interiors"
            className="group inline-flex items-center gap-2 min-h-[42px] text-sm font-semibold text-[#012549] hover:text-[#9A6500]"
          >
            <span>Discuss Your Kitchen & Interiors</span>
            <ArrowRight
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
