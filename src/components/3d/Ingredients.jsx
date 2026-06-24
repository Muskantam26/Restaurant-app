import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function Ingredients({ count = 40 }) {
  const pointsRef = useRef();

  // Floating animations for all points combined
  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = elapsed * 0.05;
      pointsRef.current.rotation.x = Math.sin(elapsed * 0.03) * 0.05;
    }
  });

  // Generate random positions
  const particles = React.useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 10;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 6 - 2;
      const speed = 0.2 + Math.random() * 0.5;
      const scale = 0.02 + Math.random() * 0.06;
      temp.push({ x, y, z, speed, scale });
    }
    return temp;
  }, [count]);

  return (
    <group ref={pointsRef}>
      {particles.map((p, idx) => (
        <FloatingGoldFlake key={idx} particle={p} />
      ))}
    </group>
  );
}

function FloatingGoldFlake({ particle }) {
  const meshRef = useRef();

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (meshRef.current) {
      // Gentle drift and wobble
      meshRef.current.position.y = particle.y + Math.sin(elapsed * particle.speed) * 0.3;
      meshRef.current.rotation.x += 0.005;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={[particle.x, particle.y, particle.z]}
      scale={[particle.scale, particle.scale, particle.scale]}
    >
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#c5a880"
        metalness={1.0}
        roughness={0.15}
      />
    </mesh>
  );
}
