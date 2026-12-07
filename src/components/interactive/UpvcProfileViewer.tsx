"use client";

import { useEffect, useRef, useState } from "react";
import {
  Layers,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/components/motion/MotionPrimitives";
import { studioAudio } from "@/lib/studio-audio";

export type OpeningStyle = "closed" | "casement" | "sliding";

export interface ComponentHotspot {
  id: string;
  label: string;
  partName: string;
  description: string;
  focusRotY: number;
  focusRotX: number;
}

export const UPVC_PARTS: readonly ComponentHotspot[] = [
  {
    id: "outer-frame",
    label: "Outer Frame",
    partName: "Architectural Perimeter Frame",
    description:
      "Clean mitered uPVC outer perimeter measured to fit each masonry reveal for straight alignment and tidy wall finishing.",
    focusRotY: -0.42,
    focusRotX: 0.12,
  },
  {
    id: "chambers",
    label: "Profile Geometry",
    partName: "Internal Profile Structure",
    description:
      "Cutaway view showing extruded uPVC wall webs and an internal steel-reinforcement zone that support square frame rigidity across wide spans.",
    focusRotY: -0.62,
    focusRotX: 0.2,
  },
  {
    id: "glazing",
    label: "Glazing Unit",
    partName: "Double-Pane Architectural Glazing",
    description:
      "Glazing seated inside stepped perimeter beads and cushioning gaskets to invite daylight while keeping window panels neatly framed.",
    focusRotY: -0.28,
    focusRotX: 0.08,
  },
  {
    id: "hardware",
    label: "Handle & Locking",
    partName: "Mechanism-Matched Operating Hardware",
    description:
      "Casement openings use a projecting lever handle and jamb-mounted hinges; sliding sashes use a slim recessed pull tailored for effortless track bypass.",
    focusRotY: -0.48,
    focusRotX: 0.1,
  },
  {
    id: "gasket",
    label: "Perimeter Seal",
    partName: "Continuous Weather Seal & Interlock",
    description:
      "Continuous EPDM sealing gaskets line frame seats and sliding interlock edges cleanly to reduce dust ingress and draft gaps.",
    focusRotY: -0.36,
    focusRotX: 0.15,
  },
] as const;

export const OPENING_STYLES: readonly {
  id: OpeningStyle;
  label: string;
  caption: string;
}[] = [
  {
    id: "closed",
    label: "Closed Seal",
    caption:
      "Casement sash seated flush inside the rebate with lever latched down against perimeter seals.",
  },
  {
    id: "casement",
    label: "Casement Swing",
    caption:
      "Hinged sash pivots smoothly on jamb hinges while fixed panel stays seated in the central mullion.",
  },
  {
    id: "sliding",
    label: "Sliding Sash",
    caption:
      "Twin-track sill & head frame: front sliding sash glides laterally past the rear glazed sash via central interlock.",
  },
] as const;

const DEMO_SEQUENCE: readonly OpeningStyle[] = ["closed", "casement", "sliding"];

export function UpvcProfileViewer() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const controlsRef = useRef<{
    rotateBy: (deltaY: number) => void;
    zoomBy: (deltaZ: number) => void;
    focusAngle: (rotY: number, rotX: number) => void;
    reset: () => void;
    requestRender: () => void;
  } | null>(null);

  const [selectedPartId, setSelectedPartId] = useState<string>("outer-frame");
  const [openingStyle, setOpeningStyle] = useState<OpeningStyle>("casement");
  const [isAutoDemo, setIsAutoDemo] = useState(false);
  const [shouldMount3D, setShouldMount3D] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const openingStyleRef = useRef<OpeningStyle>(openingStyle);
  const selectedPartRef = useRef<string>(selectedPartId);
  const isAutoDemoRef = useRef<boolean>(isAutoDemo);
  const isInViewportRef = useRef<boolean>(true);
  const reducedMotion = usePrefersReducedMotion();
  const reducedMotionRef = useRef(reducedMotion);

  useEffect(() => {
    openingStyleRef.current = openingStyle;
    controlsRef.current?.requestRender();
  }, [openingStyle]);

  useEffect(() => {
    selectedPartRef.current = selectedPartId;
    controlsRef.current?.requestRender();
  }, [selectedPartId]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
    if (reducedMotion && isAutoDemoRef.current) {
      const frame = window.requestAnimationFrame(() => setIsAutoDemo(false));
      return () => window.cancelAnimationFrame(frame);
    }
    controlsRef.current?.requestRender();
  }, [reducedMotion]);

  useEffect(() => {
    isAutoDemoRef.current = isAutoDemo;
    controlsRef.current?.requestRender();
  }, [isAutoDemo]);

  // Controlled demonstration step loop: only runs when explicitly enabled, visible, and motion-safe
  useEffect(() => {
    if (!isAutoDemo || reducedMotion) return;

    const timer = window.setInterval(() => {
      if (document.hidden || !isInViewportRef.current) return;
      setOpeningStyle((current) => {
        const idx = DEMO_SEQUENCE.indexOf(current);
        return DEMO_SEQUENCE[(idx + 1) % DEMO_SEQUENCE.length] ?? "closed";
      });
    }, 3400);

    return () => window.clearInterval(timer);
  }, [isAutoDemo, reducedMotion]);

  // Lazy-mount WebGL when approaching viewport
  useEffect(() => {
    const rootEl = sectionRef.current;
    if (!rootEl) return;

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
      { rootMargin: "200px 0px" }
    );
    observer.observe(rootEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldMount3D) return;
    const container = containerRef.current;
    const wrapperEl = sectionRef.current;
    if (!container || !wrapperEl) return;

    let cancelled = false;
    let rafId = 0;
    let isVisible = true;
    let cleanupFn: (() => void) | null = null;

    async function initThree() {
      try {
        const THREE = await import("three");
        if (cancelled || !container) return;

        const width = Math.max(300, container.clientWidth);
        const height = Math.max(300, container.clientHeight);
        const defaultCamZ = width < 480 ? 5.3 : 4.55;

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "low-power",
        });
        const maxDpr = window.innerWidth < 768 ? 1.5 : 2;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
        renderer.setSize(width, height);
        container.replaceChildren(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
        camera.position.set(0.3, 0.2, defaultCamZ);

        scene.add(new THREE.AmbientLight(0xffffff, 1.35));

        const keyLight = new THREE.DirectionalLight(0xfff9ee, 1.45);
        keyLight.position.set(3.2, 4.4, 5.2);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xdbeafe, 0.72);
        rimLight.position.set(-4.0, -1.8, 3.0);
        scene.add(rimLight);

        const rootGroup = new THREE.Group();
        scene.add(rootGroup);

        // Clean studio materials per functional component
        const outerFrameMat = new THREE.MeshStandardMaterial({
          color: 0xf7f8fa,
          roughness: 0.32,
          metalness: 0.05,
        });
        const profileWebMat = new THREE.MeshStandardMaterial({
          color: 0xd9dde4,
          roughness: 0.45,
          metalness: 0.1,
        });
        const steelCoreMat = new THREE.MeshStandardMaterial({
          color: 0x64748b,
          roughness: 0.35,
          metalness: 0.65,
        });
        const trackRailMat = new THREE.MeshStandardMaterial({
          color: 0x94a3b8,
          roughness: 0.3,
          metalness: 0.7,
        });
        const glassMat = new THREE.MeshPhysicalMaterial({
          color: 0xd8ecfc,
          transparent: true,
          opacity: 0.48,
          roughness: 0.06,
          metalness: 0.05,
        });
        const hardwareMat = new THREE.MeshStandardMaterial({
          color: 0xc68401,
          roughness: 0.26,
          metalness: 0.78,
        });
        const gasketMat = new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          roughness: 0.82,
          metalness: 0.04,
        });
        const frameTrimMat = new THREE.MeshStandardMaterial({
          color: 0xcbd5e1,
          roughness: 0.5,
          metalness: 0.05,
        });

        const addBar = (
          parent: import("three").Object3D,
          w: number,
          h: number,
          d: number,
          x: number,
          y: number,
          z: number,
          mat: import("three").Material
        ) => {
          const geo = new THREE.BoxGeometry(w, h, d);
          const mesh = new THREE.Mesh(geo, mat);
          mesh.position.set(x, y, z);
          parent.add(mesh);
          return mesh;
        };

        // 1. Casement & Fixed-Mullion Architectural Assembly
        const casementAssembly = new THREE.Group();
        rootGroup.add(casementAssembly);

        // Stepped outer frame with subtle chamfer border depth
        addBar(casementAssembly, 2.32, 0.16, 0.34, 0, 1.12, 0, outerFrameMat);
        addBar(casementAssembly, 2.32, 0.16, 0.34, 0, -1.12, 0, outerFrameMat);
        addBar(casementAssembly, 0.16, 2.08, 0.34, -1.08, 0, 0, outerFrameMat);
        addBar(casementAssembly, 0.16, 2.08, 0.34, 1.08, 0, 0, outerFrameMat);
        // Subtle architectural shadow reveal around frame exterior
        addBar(casementAssembly, 2.36, 0.03, 0.36, 0, -1.21, 0, frameTrimMat);
        // Central T-Mullion separating left fixed glazing from right hinged sash
        addBar(casementAssembly, 0.12, 2.08, 0.28, 0, 0, -0.01, outerFrameMat);

        // Continuous EPDM Perimeter Weather Seal along opening rebate & fixed bead
        addBar(casementAssembly, 0.96, 0.03, 0.24, 0.51, 1.03, 0.04, gasketMat);
        addBar(casementAssembly, 0.96, 0.03, 0.24, 0.51, -1.03, 0.04, gasketMat);
        addBar(casementAssembly, 0.03, 2.06, 0.24, 0.065, 0, 0.04, gasketMat);
        addBar(casementAssembly, 0.03, 2.06, 0.24, 0.995, 0, 0.04, gasketMat);

        // Left fixed glazing unit + inner seal
        addBar(casementAssembly, 0.9, 1.98, 0.025, -0.53, 0, -0.02, glassMat);
        addBar(casementAssembly, 0.9, 1.98, 0.025, -0.53, 0, 0.025, glassMat);
        addBar(casementAssembly, 0.91, 0.025, 0.06, -0.53, 0.99, 0, gasketMat);
        addBar(casementAssembly, 0.91, 0.025, 0.06, -0.53, -0.99, 0, gasketMat);

        // Two stationary friction hinges mounted on right jamb
        addBar(casementAssembly, 0.045, 0.16, 0.06, 1.01, 0.72, 0.14, hardwareMat);
        addBar(casementAssembly, 0.045, 0.16, 0.06, 1.01, -0.72, 0.14, hardwareMat);

        // Hinged operable sash pivoting cleanly around x = +1.00 right jamb hinge
        const casementSashPivot = new THREE.Group();
        casementSashPivot.position.set(1.0, 0, 0.07);
        casementAssembly.add(casementSashPivot);

        addBar(casementSashPivot, 0.94, 0.11, 0.18, -0.47, 0.94, 0, outerFrameMat);
        addBar(casementSashPivot, 0.94, 0.11, 0.18, -0.47, -0.94, 0, outerFrameMat);
        addBar(casementSashPivot, 0.11, 1.88, 0.18, -0.89, 0, 0, outerFrameMat);
        addBar(casementSashPivot, 0.11, 1.88, 0.18, -0.05, 0, 0, outerFrameMat);
        // Sash internal double-pane glass depth
        addBar(casementSashPivot, 0.78, 1.76, 0.02, -0.47, 0, -0.02, glassMat);
        addBar(casementSashPivot, 0.78, 1.76, 0.02, -0.47, 0, 0.02, glassMat);
        // Sash perimeter gasket lip
        addBar(casementSashPivot, 0.8, 0.025, 0.19, -0.47, 0.89, 0, gasketMat);
        addBar(casementSashPivot, 0.8, 0.025, 0.19, -0.47, -0.89, 0, gasketMat);

        // Casement lever handle + multi-point locking cam bar on lock stile of sash
        const handlePivot = new THREE.Group();
        handlePivot.position.set(-0.89, 0, 0.11);
        casementSashPivot.add(handlePivot);
        addBar(handlePivot, 0.045, 0.18, 0.04, 0, 0, 0, hardwareMat);
        const leverArm = addBar(
          handlePivot,
          0.036,
          0.26,
          0.045,
          0,
          -0.11,
          0.04,
          hardwareMat
        );

        // Dual multi-point locking cams moving vertically along sash stile
        const lockingCamTop = addBar(
          casementSashPivot,
          0.032,
          0.11,
          0.035,
          -0.935,
          0.52,
          -0.01,
          hardwareMat
        );
        const lockingCamBottom = addBar(
          casementSashPivot,
          0.032,
          0.11,
          0.035,
          -0.935,
          -0.52,
          -0.01,
          hardwareMat
        );

        // 2. Twin-Track Sliding Assembly (physically distinct depth, tracks, interlock & flush pull)
        const slidingAssembly = new THREE.Group();
        slidingAssembly.visible = false;
        rootGroup.add(slidingAssembly);

        // Deeper twin-track perimeter box
        addBar(slidingAssembly, 2.34, 0.17, 0.44, 0, 1.12, 0, outerFrameMat);
        addBar(slidingAssembly, 2.34, 0.17, 0.44, 0, -1.12, 0, outerFrameMat);
        addBar(slidingAssembly, 0.16, 2.08, 0.44, -1.09, 0, 0, outerFrameMat);
        addBar(slidingAssembly, 0.16, 2.08, 0.44, 1.09, 0, 0, outerFrameMat);

        // Parallel metallic runner tracks on sill and head rail
        addBar(slidingAssembly, 2.04, 0.035, 0.035, 0, -1.02, -0.06, trackRailMat);
        addBar(slidingAssembly, 2.04, 0.035, 0.035, 0, -1.02, 0.08, trackRailMat);
        addBar(slidingAssembly, 2.04, 0.035, 0.035, 0, 1.02, -0.06, trackRailMat);
        addBar(slidingAssembly, 2.04, 0.035, 0.035, 0, 1.02, 0.08, trackRailMat);

        // Perimeter track weather brushes/gaskets
        addBar(slidingAssembly, 2.02, 0.025, 0.025, 0, -1.01, 0.01, gasketMat);
        addBar(slidingAssembly, 2.02, 0.025, 0.025, 0, 1.01, 0.01, gasketMat);

        // Rear track sash (fixed/partner bay on left, z = -0.06)
        const rearSlideSash = new THREE.Group();
        rearSlideSash.position.set(-0.5, 0, -0.06);
        slidingAssembly.add(rearSlideSash);
        addBar(rearSlideSash, 1.06, 0.11, 0.1, 0, 0.95, 0, outerFrameMat);
        addBar(rearSlideSash, 1.06, 0.11, 0.1, 0, -0.95, 0, outerFrameMat);
        addBar(rearSlideSash, 0.11, 1.8, 0.1, -0.475, 0, 0, outerFrameMat);
        addBar(rearSlideSash, 0.11, 1.8, 0.1, 0.475, 0, 0, outerFrameMat);
        addBar(rearSlideSash, 0.86, 1.72, 0.03, 0, 0, 0, glassMat);
        // Rear vertical interlock fin
        addBar(rearSlideSash, 0.03, 1.78, 0.06, 0.51, 0, 0.04, gasketMat);

        // Front track sliding sash (moves linearly along x inside front track z = +0.08)
        const frontSlideSash = new THREE.Group();
        frontSlideSash.position.set(0.49, 0, 0.08);
        slidingAssembly.add(frontSlideSash);
        addBar(frontSlideSash, 1.06, 0.11, 0.1, 0, 0.95, 0, outerFrameMat);
        addBar(frontSlideSash, 1.06, 0.11, 0.1, 0, -0.95, 0, outerFrameMat);
        addBar(frontSlideSash, 0.11, 1.8, 0.1, -0.475, 0, 0, outerFrameMat);
        addBar(frontSlideSash, 0.11, 1.8, 0.1, 0.475, 0, 0, outerFrameMat);
        addBar(frontSlideSash, 0.86, 1.72, 0.03, 0, 0, 0, glassMat);
        // Front vertical interlock seal + flush recessed sliding latch/D-pull (no protruding arm!)
        addBar(frontSlideSash, 0.03, 1.78, 0.055, -0.51, 0, -0.04, gasketMat);
        addBar(frontSlideSash, 0.04, 0.24, 0.035, 0.46, 0, 0.06, hardwareMat);

        // 3. Illustrative Corner Profile Cutaway Callout (shown cleanly in Profile Geometry tab)
        const cutawayGroup = new THREE.Group();
        cutawayGroup.position.set(1.22, -0.78, 0.18);
        rootGroup.add(cutawayGroup);
        // Outer extruded uPVC shell + internal partition webs + steel reinforcement sleeve
        addBar(cutawayGroup, 0.28, 0.34, 0.26, 0, 0, 0, profileWebMat);
        addBar(cutawayGroup, 0.03, 0.3, 0.28, -0.06, 0, 0.01, outerFrameMat);
        addBar(cutawayGroup, 0.03, 0.3, 0.28, 0.06, 0, 0.01, outerFrameMat);
        addBar(cutawayGroup, 0.24, 0.03, 0.28, 0, 0.04, 0.01, outerFrameMat);
        // Galvanized reinforcement cavity core
        addBar(cutawayGroup, 0.1, 0.18, 0.29, 0, -0.04, 0.015, steelCoreMat);
        // Exposed EPDM bead gasket lip on cutaway edge
        addBar(cutawayGroup, 0.04, 0.12, 0.29, -0.14, 0.1, 0.015, gasketMat);

        const materialsByPart: Record<
          string,
          import("three").MeshStandardMaterial[]
        > = {
          "outer-frame": [outerFrameMat],
          chambers: [profileWebMat, steelCoreMat],
          glazing: [glassMat],
          hardware: [hardwareMat, trackRailMat],
          gasket: [gasketMat],
        };

        rootGroup.rotation.set(0.12, -0.42, 0);

        let targetRotY = -0.42;
        let targetRotX = 0.12;
        let targetCamZ = defaultCamZ;
        let slideOffsetTarget = 0.49;
        let isDragging = false;
        let lastX = 0;
        let lastY = 0;

        const scheduleRender = () => {
          if (cancelled || !isVisible || rafId !== 0) return;
          rafId = window.requestAnimationFrame(stepFrame);
        };

        const stepFrame = () => {
          rafId = 0;
          if (cancelled || !isVisible) return;

          const isReduced = reducedMotionRef.current;
          const speed = isReduced ? 1 : 0.13;

          const style = openingStyleRef.current;
          const isSliding = style === "sliding";
          casementAssembly.visible = !isSliding;
          slidingAssembly.visible = isSliding;

          // Emphasize illustrative cutaway block when inspecting Profile Geometry
          const inspectingChambers = selectedPartRef.current === "chambers";
          const targetCutawayScale = inspectingChambers ? 1.32 : 0.92;
          cutawayGroup.scale.x +=
            (targetCutawayScale - cutawayGroup.scale.x) * speed;
          cutawayGroup.scale.y = cutawayGroup.scale.x;
          cutawayGroup.scale.z = cutawayGroup.scale.x;

          const targetSashRotY = style === "casement" ? 0.66 : 0;
          const targetLeverRotZ = style === "closed" ? 0 : Math.PI * 0.48;
          const targetCamOffsetY = style === "closed" ? 0 : 0.09;
          slideOffsetTarget = isSliding ? -0.18 : 0.49;

          rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * speed;
          rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * speed;
          camera.position.z += (targetCamZ - camera.position.z) * speed;

          casementSashPivot.rotation.y +=
            (targetSashRotY - casementSashPivot.rotation.y) * speed;
          leverArm.rotation.z +=
            (targetLeverRotZ - leverArm.rotation.z) * speed;
          lockingCamTop.position.y +=
            (0.52 + targetCamOffsetY - lockingCamTop.position.y) * speed;
          lockingCamBottom.position.y +=
            (-0.52 + targetCamOffsetY - lockingCamBottom.position.y) * speed;
          frontSlideSash.position.x +=
            (slideOffsetTarget - frontSlideSash.position.x) * speed;

          // Apply unmistakable emissive highlight to every mesh group mapped to selectedPartId
          for (const [key, mats] of Object.entries(materialsByPart)) {
            const isSelected = key === selectedPartRef.current;
            for (const mat of mats) {
              if (isSelected) {
                mat.emissive.setHex(0xc68401);
                mat.emissiveIntensity =
                  key === "gasket" || key === "chambers" ? 0.42 : 0.24;
              } else {
                mat.emissive.setHex(0x000000);
                mat.emissiveIntensity = 0;
              }
            }
          }

          renderer.render(scene, camera);

          const stillMoving =
            isDragging ||
            (!isReduced &&
              (Math.abs(targetRotY - rootGroup.rotation.y) > 0.002 ||
                Math.abs(targetRotX - rootGroup.rotation.x) > 0.002 ||
                Math.abs(targetCamZ - camera.position.z) > 0.002 ||
                Math.abs(targetCutawayScale - cutawayGroup.scale.x) > 0.002 ||
                Math.abs(targetSashRotY - casementSashPivot.rotation.y) >
                  0.002 ||
                Math.abs(targetLeverRotZ - leverArm.rotation.z) > 0.002 ||
                Math.abs(slideOffsetTarget - frontSlideSash.position.x) >
                  0.002));

          if (stillMoving) {
            scheduleRender();
          }
        };

        const onPointerDown = (e: PointerEvent) => {
          isDragging = true;
          lastX = e.clientX;
          lastY = e.clientY;
          if (isAutoDemoRef.current) {
            setIsAutoDemo(false);
          }
          scheduleRender();
        };
        const onPointerMove = (e: PointerEvent) => {
          if (!isDragging) return;
          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          lastX = e.clientX;
          lastY = e.clientY;
          targetRotY += dx * 0.01;
          targetRotX = Math.max(-0.45, Math.min(0.45, targetRotX + dy * 0.008));
          scheduleRender();
        };
        const onPointerUp = () => {
          isDragging = false;
        };

        const dom = renderer.domElement;
        dom.style.touchAction = "pan-y";
        dom.style.cursor = "grab";

        const onContextLost = (e: Event) => {
          e.preventDefault();
          if (!cancelled) {
            setWebglUnavailable(true);
            setWebglReady(false);
          }
        };

        dom.addEventListener("webglcontextlost", onContextLost);
        dom.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp);

        controlsRef.current = {
          rotateBy: (deltaY: number) => {
            targetRotY += deltaY;
            scheduleRender();
          },
          zoomBy: (deltaZ: number) => {
            targetCamZ = Math.max(3.1, Math.min(6.2, targetCamZ + deltaZ));
            scheduleRender();
          },
          focusAngle: (rotY: number, rotX: number) => {
            targetRotY = rotY;
            targetRotX = rotX;
            scheduleRender();
          },
          reset: () => {
            const cw = Math.max(300, container.clientWidth);
            targetRotY = -0.42;
            targetRotX = 0.12;
            targetCamZ = cw < 480 ? 5.3 : 4.55;
            scheduleRender();
          },
          requestRender: scheduleRender,
        };

        const handleResize = () => {
          if (!container) return;
          const w = Math.max(300, container.clientWidth);
          const h = Math.max(300, container.clientHeight);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          scheduleRender();
        };
        window.addEventListener("resize", handleResize);

        const visibilityObserver =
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
        if (wrapperEl && visibilityObserver) {
          visibilityObserver.observe(wrapperEl);
        }

        const onVisibilityChange = () => {
          if (document.hidden && rafId !== 0) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          } else if (!document.hidden && isVisible) {
            scheduleRender();
          }
        };
        document.addEventListener("visibilitychange", onVisibilityChange);

        setWebglReady(true);
        scheduleRender();

        cleanupFn = () => {
          if (rafId !== 0) window.cancelAnimationFrame(rafId);
          visibilityObserver?.disconnect();
          document.removeEventListener("visibilitychange", onVisibilityChange);
          window.removeEventListener("resize", handleResize);
          dom.removeEventListener("webglcontextlost", onContextLost);
          dom.removeEventListener("pointerdown", onPointerDown);
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("pointerup", onPointerUp);
          rootGroup.traverse((obj) => {
            const mesh = obj as import("three").Mesh;
            mesh.geometry?.dispose();
          });
          [
            outerFrameMat,
            profileWebMat,
            steelCoreMat,
            trackRailMat,
            glassMat,
            hardwareMat,
            gasketMat,
            frameTrimMat,
          ].forEach((m) => m.dispose());
          if (dom.parentNode === container) {
            container.removeChild(dom);
          }
          renderer.dispose();
        };
      } catch {
        if (!cancelled) {
          setWebglUnavailable(true);
        }
      }
    }

    void initThree();

    return () => {
      cancelled = true;
      cleanupFn?.();
    };
  }, [shouldMount3D]);

  const selectedPart =
    UPVC_PARTS.find((p) => p.id === selectedPartId) ?? UPVC_PARTS[0]!;

  const activeOpeningMeta =
    OPENING_STYLES.find((o) => o.id === openingStyle) ?? OPENING_STYLES[0]!;

  const handleSelectOpening = (nextStyle: OpeningStyle) => {
    setIsAutoDemo(false);
    setOpeningStyle(nextStyle);
    studioAudio.playWindowAction(nextStyle);
  };

  const handleSelectPart = (part: ComponentHotspot) => {
    setIsAutoDemo(false);
    setSelectedPartId(part.id);
    controlsRef.current?.focusAngle(part.focusRotY, part.focusRotX);
    studioAudio.playUiDetent();
  };

  const handleReset = () => {
    setIsAutoDemo(false);
    setSelectedPartId("outer-frame");
    controlsRef.current?.reset();
    studioAudio.playUiDetent();
  };

  return (
    <div
      ref={sectionRef}
      className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
    >
      {/* Interactive 3D Viewport / Fallback Stage */}
      <div className="lg:col-span-7 relative min-h-[400px] md:min-h-[470px] bg-gradient-to-b from-[#FAF8F5] to-[#F4F5F7] border-b lg:border-b-0 lg:border-r border-[#E2E5EA] flex flex-col justify-between">
        <div className="p-4 md:p-5 flex flex-wrap items-center justify-between gap-2 z-10">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-[#012549] bg-[#FFFFFF]/95 border border-[#E2E5EA] px-3 py-1.5 rounded-sm pointer-events-none">
            <Layers className="w-3.5 h-3.5 text-[#C68401]" aria-hidden="true" />
            <span>
              {webglReady && !webglUnavailable
                ? "Interactive uPVC Window Model (Drag to Rotate)"
                : "Architectural Window Elevation View"}
            </span>
          </span>

          {/* Opening Style Switcher & Optional Animation Sequence Control */}
          <div className="flex flex-wrap items-center gap-1.5">
            <div
              role="group"
              aria-label="Understand window opening options"
              className="inline-flex flex-wrap gap-1.5"
            >
              {OPENING_STYLES.map((style) => {
                const active = openingStyle === style.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectOpening(style.id)}
                    className={`min-h-[36px] px-3 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#012549] text-white border-[#012549]"
                        : "bg-[#FFFFFF]/95 text-[#012549] border-[#E2E5EA] hover:border-[#012549]"
                    }`}
                  >
                    {style.label}
                  </button>
                );
              })}
            </div>

            {!reducedMotion && webglReady && !webglUnavailable ? (
              <button
                type="button"
                aria-pressed={isAutoDemo}
                onClick={() => setIsAutoDemo((prev) => !prev)}
                className={`min-h-[36px] px-3 inline-flex items-center gap-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                  isAutoDemo
                    ? "bg-[#FAF8F5] text-[#012549] border-[#C68401]"
                    : "bg-[#FFFFFF]/95 text-[#012549] border-[#E2E5EA] hover:border-[#012549]"
                }`}
              >
                {isAutoDemo ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#9A6500]" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#C68401]" aria-hidden="true" />
                    <span>Animate Opening</span>
                  </>
                )}
              </button>
            ) : null}
          </div>
        </div>

        {/* Dedicated WebGL host (no React children) + React-managed fallback sibling */}
        <div
          aria-label="Interactive uPVC window assembly viewer"
          className="relative flex-1 min-h-[310px] md:min-h-[340px] w-full flex items-center justify-center"
        >
          <div ref={containerRef} className="absolute inset-0 w-full h-full" />
          {!webglReady || webglUnavailable ? (
            <div className="relative z-10 pointer-events-none flex items-center justify-center p-4">
              <svg
                viewBox="0 0 360 280"
                className="w-64 md:w-80 h-auto text-[#012549]"
                role="img"
                aria-label="Architectural uPVC two-pane window diagram"
              >
                <rect
                  x="30"
                  y="24"
                  width="300"
                  height="232"
                  fill="#FFFFFF"
                  stroke="#012549"
                  strokeWidth="4"
                />
                <rect
                  x="44"
                  y="38"
                  width="126"
                  height="204"
                  fill="#EAF3FA"
                  stroke="#012549"
                  strokeWidth="2.5"
                />
                <rect
                  x="190"
                  y="38"
                  width="126"
                  height="204"
                  fill="#EAF3FA"
                  stroke="#012549"
                  strokeWidth="2.5"
                />
                <line
                  x1="180"
                  y1="24"
                  x2="180"
                  y2="256"
                  stroke="#012549"
                  strokeWidth="5"
                />
                <rect x="166" y="128" width="6" height="28" fill="#C68401" rx="2" />
              </svg>
            </div>
          ) : null}
        </div>

        {/* Accessible Controls */}
        <div className="relative z-10 p-4 flex flex-wrap items-center justify-between gap-2 bg-[#FFFFFF]/90 backdrop-blur-xs border-t border-[#E2E5EA]">
          <span className="text-xs text-[#4B5563] max-w-[52ch]">
            {activeOpeningMeta.caption}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Rotate model left"
              onClick={() => {
                setIsAutoDemo(false);
                controlsRef.current?.rotateBy(-0.45);
              }}
              className="w-10 h-10 inline-flex items-center justify-center border border-[#E2E5EA] bg-[#FFFFFF] text-[#012549] rounded-sm hover:border-[#012549] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Rotate model right"
              onClick={() => {
                setIsAutoDemo(false);
                controlsRef.current?.rotateBy(0.45);
              }}
              className="w-10 h-10 inline-flex items-center justify-center border border-[#E2E5EA] bg-[#FFFFFF] text-[#012549] rounded-sm hover:border-[#012549] cursor-pointer"
            >
              <RotateCw className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => {
                setIsAutoDemo(false);
                controlsRef.current?.zoomBy(-0.45);
              }}
              className="w-10 h-10 inline-flex items-center justify-center border border-[#E2E5EA] bg-[#FFFFFF] text-[#012549] rounded-sm hover:border-[#012549] cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => {
                setIsAutoDemo(false);
                controlsRef.current?.zoomBy(0.45);
              }}
              className="w-10 h-10 inline-flex items-center justify-center border border-[#E2E5EA] bg-[#FFFFFF] text-[#012549] rounded-sm hover:border-[#012549] cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[40px] px-3 border border-[#E2E5EA] bg-[#FFFFFF] text-xs font-medium text-[#012549] rounded-sm hover:border-[#012549] cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Component Explanation Panel */}
      <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6500]">
              Anatomy of an Opening
            </span>
            <h3 className="font-display text-2xl md:text-3xl text-[#012549]">
              Inspect uPVC System Components
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Select uPVC assembly component"
            className="flex flex-wrap gap-2"
          >
            {UPVC_PARTS.map((part) => {
              const active = part.id === selectedPart.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectPart(part)}
                  className={`min-h-[40px] px-3.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#012549] text-white border-[#012549]"
                      : "bg-[#FAF8F5] text-[#012549] border-[#E2E5EA] hover:border-[#012549]"
                  }`}
                >
                  {part.label}
                </button>
              );
            })}
          </div>

          <div className="bg-[#FAF8F5] border border-[#E2E5EA] rounded-sm p-5 space-y-2">
            <h4 className="font-display text-xl text-[#012549]">
              {selectedPart.partName}
            </h4>
            <p className="text-sm md:text-[0.9375rem] text-[#4B5563] leading-relaxed">
              {selectedPart.description}
            </p>
          </div>
        </div>

        <p className="text-xs text-[#4B5563] leading-relaxed border-t border-[#E2E5EA] pt-4">
          Design concept model. Exact profile series, glass selection, and
          aperture measurements are finalized during your Coimbatore site visit.
        </p>
      </div>
    </div>
  );
}
