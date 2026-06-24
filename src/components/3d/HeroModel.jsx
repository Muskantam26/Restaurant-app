import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function HeroModel() {
  const groupRef = useRef();
  const sphereRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    
    if (groupRef.current) {
      // Floating/bobbing effect
      groupRef.current.position.y = Math.sin(elapsed * 1.2) * 0.15;
    }

    if (sphereRef.current) {
      // Slow spin
      sphereRef.current.rotation.y = elapsed * 0.15;
      sphereRef.current.rotation.x = Math.sin(elapsed * 0.2) * 0.1;
    }
    
    // Rotate rings in different directions and axes
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = elapsed * 0.4;
      ring1Ref.current.rotation.y = elapsed * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -elapsed * 0.3;
      ring2Ref.current.rotation.z = elapsed * 0.15;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -elapsed * 0.2;
      ring3Ref.current.rotation.z = -elapsed * 0.4;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer Glow light effect */}
      <pointLight position={[0, 0, 0]} intensity={1.5} color="#c5a880" distance={5} />

      {/* Glossy Chocolate Sphere */}
      <mesh ref={sphereRef} castShadow receiveShadow>
        <sphereGeometry args={[1.3, 64, 64]} />
        <meshPhysicalMaterial
          color="#1b0c03" // Deep luxury chocolate obsidian
          roughness={0.08}
          metalness={0.1}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          reflectivity={0.95}
        />
      </mesh>

      {/* Gold Ring 1 (Heavy Gold) */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.8, 0.05, 16, 100]} />
        <meshStandardMaterial
          color="#c5a880"
          metalness={1.0}
          roughness={0.1}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Gold Ring 2 (Rose Gold / Champagne) */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.1, 0.03, 16, 100]} />
        <meshStandardMaterial
          color="#e8d7b3"
          metalness={0.95}
          roughness={0.05}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Gold Ring 3 (Deep Gold) */}
      <mesh ref={ring3Ref}>
        <torusGeometry args={[2.4, 0.02, 16, 100]} />
        <meshStandardMaterial
          color="#886d49"
          metalness={1.0}
          roughness={0.02}
          envMapIntensity={1.8}
        />
      </mesh>
    </group>
  );
}
