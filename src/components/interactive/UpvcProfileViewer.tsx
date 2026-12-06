"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, RotateCw, ZoomIn, ZoomOut, Layers } from "lucide-react";

interface ComponentHotspot {
  id: string;
  label: string;
  partName: string;
  description: string;
}

const UPVC_PARTS: readonly ComponentHotspot[] = [
  {
    id: "outer-frame",
    label: "Outer Frame",
    partName: "Architectural Perimeter Frame",
    description:
      "Clean mitered uPVC outer perimeter measured to fit each masonry reveal for straight alignment and tidy wall finishing.",
  },
  {
    id: "chambers",
    label: "Profile Geometry",
    partName: "Internal Profile Structure",
    description:
      "Structured multi-chamber uPVC profile geometry engineered for rigidity and consistent dimensional stability across window spans.",
  },
  {
    id: "glazing",
    label: "Glazing Unit",
    partName: "Clear Architectural Glazing",
    description:
      "Seated within weather-sealed glazing beads to bring balanced daylight into living rooms, kitchens, and workspaces.",
  },
  {
    id: "hardware",
    label: "Handle & Locking",
    partName: "Multipoint Operating Handle",
    description:
      "Ergonomic lever handle driving smooth sash movement and firm closure along the frame perimeter.",
  },
  {
    id: "gasket",
    label: "Perimeter Seal",
    partName: "Continuous Weather Seal",
    description:
      "Flexible perimeter sealing strips sitting cleanly between the sash and frame to reduce dust and draft gaps.",
  },
] as const;

export function UpvcProfileViewer() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<{
    rotateBy: (deltaY: number) => void;
    zoomBy: (deltaZ: number) => void;
    reset: () => void;
  } | null>(null);

  const [selectedPartId, setSelectedPartId] = useState<string>("outer-frame");
  const [webglReady, setWebglReady] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const selectedPart =
    UPVC_PARTS.find((p) => p.id === selectedPartId) ?? UPVC_PARTS[0];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let animationFrameId = 0;
    let cleanupFn: (() => void) | null = null;

    async function initThree() {
      try {
        const THREE = await import("three");
        if (cancelled || !container) return;

        const width = Math.max(320, container.clientWidth);
        const height = Math.max(320, container.clientHeight);

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "low-power",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        container.replaceChildren(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
        camera.position.set(0.4, 0.25, 4.4);

        const ambient = new THREE.AmbientLight(0xffffff, 1.35);
        scene.add(ambient);

        const keyLight = new THREE.DirectionalLight(0xfff9ee, 1.4);
        keyLight.position.set(3, 4, 5);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xdbeafe, 0.7);
        rimLight.position.set(-4, -2, 3);
        scene.add(rimLight);

        const rootGroup = new THREE.Group();
        scene.add(rootGroup);

        const partMeshes: Record<string, import("three").Mesh[]> = {
          "outer-frame": [],
          chambers: [],
          glazing: [],
          hardware: [],
          gasket: [],
        };

        const frameMat = new THREE.MeshStandardMaterial({
          color: 0xf7f8fa,
          roughness: 0.35,
          metalness: 0.05,
        });
        const chamberMat = new THREE.MeshStandardMaterial({
          color: 0xe2e5ea,
          roughness: 0.5,
          metalness: 0.08,
        });
        const glassMat = new THREE.MeshPhysicalMaterial({
          color: 0xdbeafe,
          transparent: true,
          opacity: 0.45,
          roughness: 0.08,
          metalness: 0.05,
        });
        const hardwareMat = new THREE.MeshStandardMaterial({
          color: 0xc68401,
          roughness: 0.28,
          metalness: 0.75,
        });
        const gasketMat = new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          roughness: 0.75,
          metalness: 0.05,
        });

        // Outer Frame (4 bars)
        const addBar = (
          w: number,
          h: number,
          d: number,
          x: number,
          y: number,
          z: number,
          mat: import("three").Material,
          groupKey: string
        ) => {
          const geo = new THREE.BoxGeometry(w, h, d);
          const mesh = new THREE.Mesh(geo, mat);
          mesh.position.set(x, y, z);
          rootGroup.add(mesh);
          partMeshes[groupKey]?.push(mesh);
        };

        // Frame perimeter
        addBar(2.3, 0.16, 0.34, 0, 1.12, 0, frameMat, "outer-frame");
        addBar(2.3, 0.16, 0.34, 0, -1.12, 0, frameMat, "outer-frame");
        addBar(0.16, 2.08, 0.34, -1.07, 0, 0, frameMat, "outer-frame");
        addBar(0.16, 2.08, 0.34, 1.07, 0, 0, frameMat, "outer-frame");

        // Central mullion & inner sash (profile structure)
        addBar(0.14, 2.08, 0.3, 0, 0, 0.02, chamberMat, "chambers");
        addBar(0.9, 0.11, 0.24, -0.53, 0.94, 0.04, chamberMat, "chambers");
        addBar(0.9, 0.11, 0.24, -0.53, -0.94, 0.04, chamberMat, "chambers");
        addBar(0.11, 1.88, 0.24, -0.92, 0, 0.04, chamberMat, "chambers");
        addBar(0.11, 1.88, 0.24, -0.14, 0, 0.04, chamberMat, "chambers");

        // Weather seals
        addBar(1.94, 0.03, 0.28, 0, 1.02, 0.03, gasketMat, "gasket");
        addBar(1.94, 0.03, 0.28, 0, -1.02, 0.03, gasketMat, "gasket");

        // Glass panes (fixed + casement)
        addBar(0.7, 1.76, 0.04, -0.53, 0, 0.04, glassMat, "glazing");
        addBar(0.86, 1.98, 0.04, 0.53, 0, 0, glassMat, "glazing");

        // Handle & escutcheon
        addBar(0.05, 0.22, 0.06, -0.14, 0, 0.18, hardwareMat, "hardware");
        addBar(0.04, 0.34, 0.05, -0.14, -0.12, 0.23, hardwareMat, "hardware");

        rootGroup.rotation.set(0.12, -0.38, 0);

        let targetRotY = -0.38;
        let targetRotX = 0.12;
        let targetCamZ = 4.4;
        let isDragging = false;
        let lastX = 0;
        let lastY = 0;

        const onPointerDown = (e: PointerEvent) => {
          isDragging = true;
          lastX = e.clientX;
          lastY = e.clientY;
        };
        const onPointerMove = (e: PointerEvent) => {
          if (!isDragging) return;
          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          lastX = e.clientX;
          lastY = e.clientY;
          targetRotY += dx * 0.01;
          targetRotX = Math.max(-0.5, Math.min(0.5, targetRotX + dy * 0.008));
        };
        const onPointerUp = () => {
          isDragging = false;
        };

        const dom = renderer.domElement;
        dom.style.touchAction = "pan-y";
        dom.style.cursor = "grab";
        dom.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp);

        controlsRef.current = {
          rotateBy: (deltaY: number) => {
            targetRotY += deltaY;
          },
          zoomBy: (deltaZ: number) => {
            targetCamZ = Math.max(2.9, Math.min(6.0, targetCamZ + deltaZ));
          },
          reset: () => {
            targetRotY = -0.38;
            targetRotX = 0.12;
            targetCamZ = 4.4;
          },
        };

        const handleResize = () => {
          if (!container) return;
          const w = Math.max(320, container.clientWidth);
          const h = Math.max(320, container.clientHeight);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener("resize", handleResize);

        const animate = () => {
          if (cancelled) return;
          rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.12;
          rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.12;
          camera.position.z += (targetCamZ - camera.position.z) * 0.12;
          renderer.render(scene, camera);
          animationFrameId = window.requestAnimationFrame(animate);
        };

        setWebglReady(true);
        animate();

        cleanupFn = () => {
          window.cancelAnimationFrame(animationFrameId);
          window.removeEventListener("resize", handleResize);
          dom.removeEventListener("pointerdown", onPointerDown);
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("pointerup", onPointerUp);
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
  }, []);

  if (!selectedPart) return null;

  return (
    <div className="bg-[#FFFFFF] border border-[#E2E5EA] rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      {/* Interactive 3D Viewport / Fallback Stage */}
      <div className="lg:col-span-7 relative min-h-[340px] md:min-h-[420px] bg-gradient-to-b from-[#FAF8F5] to-[#F4F5F7] border-b lg:border-b-0 lg:border-r border-[#E2E5EA] flex flex-col justify-between">
        <div className="p-4 md:p-5 flex items-center justify-between z-10 pointer-events-none">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-[#012549] bg-[#FFFFFF]/90 border border-[#E2E5EA] px-3 py-1.5 rounded-sm">
            <Layers className="w-3.5 h-3.5 text-[#C68401]" aria-hidden="true" />
            <span>
              {webglReady && !webglUnavailable
                ? "Interactive 3D Window Assembly (Drag to Rotate)"
                : "Architectural Window Elevation View"}
            </span>
          </span>
        </div>

        {/* Dedicated WebGL host (no React children) + React-managed fallback sibling */}
        <div
          aria-label="Interactive uPVC window assembly viewer"
          className="relative flex-1 min-h-[260px] w-full flex items-center justify-center"
        >
          <div
            ref={containerRef}
            className="absolute inset-0 w-full h-full"
          />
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
        <div className="relative z-10 p-4 flex flex-wrap items-center justify-between gap-2 bg-[#FFFFFF]/80 backdrop-blur-xs border-t border-[#E2E5EA]">
          <span className="text-xs text-[#4B5563]">
            Use controls or drag to inspect perimeter alignment
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Rotate model left"
              onClick={() => controlsRef.current?.rotateBy(-0.45)}
              className="w-10 h-10 inline-flex items-center justify-center border border-[#E2E5EA] bg-[#FFFFFF] text-[#012549] rounded-sm hover:border-[#012549]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Rotate model right"
              onClick={() => controlsRef.current?.rotateBy(0.45)}
              className="w-10 h-10 inline-flex items-center justify-center border border-[#E2E5EA] bg-[#FFFFFF] text-[#012549] rounded-sm hover:border-[#012549]"
            >
              <RotateCw className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => controlsRef.current?.zoomBy(-0.5)}
              className="w-10 h-10 inline-flex items-center justify-center border border-[#E2E5EA] bg-[#FFFFFF] text-[#012549] rounded-sm hover:border-[#012549]"
            >
              <ZoomIn className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => controlsRef.current?.zoomBy(0.5)}
              className="w-10 h-10 inline-flex items-center justify-center border border-[#E2E5EA] bg-[#FFFFFF] text-[#012549] rounded-sm hover:border-[#012549]"
            >
              <ZoomOut className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => controlsRef.current?.reset()}
              className="min-h-[40px] px-3 border border-[#E2E5EA] bg-[#FFFFFF] text-xs font-medium text-[#012549] rounded-sm hover:border-[#012549]"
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
                  onClick={() => setSelectedPartId(part.id)}
                  className={`min-h-[40px] px-3.5 text-xs font-medium rounded-sm border transition-colors ${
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
          Exact profile series, glass thickness, and hardware selections are
          recommended during your site measurement visit based on opening span
          and exposure.
        </p>
      </div>
    </div>
  );
}
