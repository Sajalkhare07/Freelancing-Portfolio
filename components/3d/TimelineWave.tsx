"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";

function Bars() {
  const group = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(clock.elapsedTime * 0.25) * 0.16;
      group.current.rotation.x = Math.sin(clock.elapsedTime * 0.18) * 0.06;
    }
  });

  return (
    <group ref={group}>
      {Array.from({ length: 34 }).map((_, index) => {
        const height = 0.12 + Math.abs(Math.sin(index * 0.75)) * 0.7;
        return (
          <Float key={index} speed={1.2 + index * 0.01} rotationIntensity={0.08} floatIntensity={0.2}>
            <mesh position={[(index - 16.5) * 0.18, -0.2 + height / 2, Math.sin(index * 0.55) * 0.35]}>
              <boxGeometry args={[0.08, height, 0.08]} />
              <meshStandardMaterial
                color={index % 3 === 0 ? "#ffb59e" : index % 2 === 0 ? "#b0c6ff" : "#dfb7ff"}
                emissive={index % 2 === 0 ? "#568dff" : "#9d05ff"}
                emissiveIntensity={0.45}
                roughness={0.35}
              />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

export function TimelineWave() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 opacity-60 md:h-80">
      <Canvas camera={{ position: [0, 1.2, 5], fov: 48 }} dpr={[1, 1.6]}>
        <ambientLight intensity={0.55} />
        <pointLight position={[3, 3, 4]} intensity={2} color="#b0c6ff" />
        <pointLight position={[-3, 2, 3]} intensity={1.4} color="#ffb59e" />
        <Bars />
      </Canvas>
    </div>
  );
}
