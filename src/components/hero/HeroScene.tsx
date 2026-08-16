"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Mesh } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function TorusKnot() {
  const mesh = useRef<Mesh>(null);
  const reduced = useReducedMotion();

  useFrame((state) => {
    if (!mesh.current || reduced) return;
    const t = state.clock.elapsedTime;
    mesh.current.rotation.x = t * 0.18;
    mesh.current.rotation.y = t * 0.28;
    mesh.current.position.x = Math.sin(t * 0.35) * 0.15;
    mesh.current.position.y = Math.cos(t * 0.28) * 0.12;
  });

  return (
    <Float speed={reduced ? 0 : 1.4} rotationIntensity={0.35} floatIntensity={0.8}>
      <mesh ref={mesh} scale={1.15}>
        <torusKnotGeometry args={[1, 0.32, 220, 32]} />
        <MeshDistortMaterial
          color="#0f766e"
          roughness={0.18}
          metalness={0.55}
          distort={reduced ? 0 : 0.28}
          speed={reduced ? 0 : 1.6}
        />
      </mesh>
      <mesh scale={1.55}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#14b8a6"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>
    </Float>
  );
}

export function HeroScene() {
  const reduced = useReducedMotion();

  return (
    <div className="absolute inset-0 -z-0" aria-hidden>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 6, 3]} intensity={1.2} color="#ffffff" />
        <directionalLight position={[-4, -2, -3]} intensity={0.45} color="#14b8a6" />
        <Suspense fallback={null}>
          <TorusKnot />
          {!reduced && <Environment preset="city" />}
        </Suspense>
      </Canvas>
    </div>
  );
}
