"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface StructureProps {
  variant?: "hero" | "engineering";
}

function SteelFrameworkMesh({ variant = "hero" }: StructureProps) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current || !innerRef.current) return;

    const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
    const scrollFactor = Math.min(scrollY / 900, 1.5);

    const targetRotY =
      state.pointer.x * 0.35 + scrollFactor * 0.9 + state.clock.elapsedTime * 0.14;
    const targetRotX =
      -state.pointer.y * 0.22 + 0.28 + scrollFactor * 0.35;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      Math.min(delta * 3, 1)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      Math.min(delta * 3, 1)
    );

    innerRef.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 0.35) * 0.08 + scrollFactor * 0.25;
  });

  const scale = variant === "hero" ? 1.05 : 1.25;

  return (
    <group ref={groupRef} scale={scale}>
      {/* Abstract I-Beam & Truss Outer Frame */}
      <group ref={innerRef}>
        {/* Top & Bottom Flanges */}
        <mesh position={[0, 1.15, 0]}>
          <boxGeometry args={[2.6, 0.14, 0.72]} />
          <meshStandardMaterial
            color="#8e95a3"
            metalness={0.82}
            roughness={0.28}
          />
        </mesh>
        <mesh position={[0, -1.15, 0]}>
          <boxGeometry args={[2.6, 0.14, 0.72]} />
          <meshStandardMaterial
            color="#8e95a3"
            metalness={0.82}
            roughness={0.28}
          />
        </mesh>

        {/* Central Steel Web */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.45, 2.16, 0.12]} />
          <meshStandardMaterial
            color="#2b303c"
            metalness={0.75}
            roughness={0.35}
          />
        </mesh>

        {/* Vertical Stiffener Ribs */}
        {[-0.95, -0.32, 0.32, 0.95].map((x) => (
          <mesh key={x} position={[x, 0, 0]}>
            <boxGeometry args={[0.09, 2.16, 0.64]} />
            <meshStandardMaterial
              color="#b8bdc7"
              metalness={0.85}
              roughness={0.24}
            />
          </mesh>
        ))}

        {/* Industrial Orange Precision Datum Ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.65, 0.025, 12, 64]} />
          <meshStandardMaterial
            color="#e85d26"
            metalness={0.5}
            roughness={0.3}
            emissive="#e85d26"
            emissiveIntensity={0.25}
          />
        </mesh>

        {/* Outer Blueprint Wireframe Cage */}
        <mesh>
          <boxGeometry args={[2.9, 2.55, 1.05]} />
          <meshBasicMaterial color="#b8bdc7" wireframe transparent opacity={0.18} />
        </mesh>
      </group>
    </group>
  );
}

function BlueprintFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center opacity-40">
      <svg
        viewBox="0 0 320 240"
        className="h-full w-full max-h-[360px]"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="40"
          y="40"
          width="240"
          height="160"
          stroke="#B8BDC7"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <line x1="60" y1="60" x2="260" y2="60" stroke="#B8BDC7" strokeWidth="4" />
        <line x1="60" y1="180" x2="260" y2="180" stroke="#B8BDC7" strokeWidth="4" />
        <line x1="100" y1="60" x2="100" y2="180" stroke="#B8BDC7" strokeWidth="2" />
        <line x1="160" y1="60" x2="160" y2="180" stroke="#E85D26" strokeWidth="2" />
        <line x1="220" y1="60" x2="220" y2="180" stroke="#B8BDC7" strokeWidth="2" />
        <circle cx="160" cy="120" r="76" stroke="#E85D26" strokeWidth="1" />
      </svg>
    </div>
  );
}

export function IndustrialScene3D({
  variant = "hero",
  className = "",
}: {
  variant?: "hero" | "engineering";
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setCanRender3D(false);
      return;
    }

    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") || canvas.getContext("webgl");
      setCanRender3D(Boolean(gl));
    } catch {
      setCanRender3D(false);
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full ${className}`}
      aria-hidden="true"
    >
      {canRender3D ? (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.3, 5.2], fov: 42 }}
          frameloop={inView ? "always" : "never"}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.65} />
          <directionalLight position={[5, 6, 5]} intensity={1.8} color="#f3f2ee" />
          <directionalLight position={[-5, -3, 4]} intensity={0.9} color="#e85d26" />
          <pointLight position={[0, 2, 3]} intensity={0.8} color="#b8bdc7" />
          <SteelFrameworkMesh variant={variant} />
        </Canvas>
      ) : (
        <BlueprintFallback />
      )}
    </div>
  );
}
