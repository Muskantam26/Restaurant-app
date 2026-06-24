import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function ChefSpecial({ type = 'burger' }) {
  const modelRef = useRef();

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (modelRef.current) {
      // Rotation and bobbing
      modelRef.current.rotation.y = elapsed * 0.4;
      modelRef.current.position.y = Math.sin(elapsed * 1.5) * 0.1;
    }
  });

  return (
    <group ref={modelRef} scale={1.2}>
      {type === 'burger' ? <BurgerModel /> : <PizzaModel />}
    </group>
  );
}

// Stylized Burger Mesh Assembly
function BurgerModel() {
  return (
    <group position={[0, -0.2, 0]}>
      {/* Top Bun */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[1.0, 1.0, 0.35, 32]} />
        <meshStandardMaterial color="#c08953" roughness={0.8} metalness={0.1} />
      </mesh>
      {/* Sesame Seeds */}
      <group position={[0, 0.88, 0]}>
        {[...Array(12)].map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const radius = 0.5 + Math.random() * 0.3;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
              rotation={[Math.random(), Math.random(), Math.random()]}
            >
              <boxGeometry args={[0.04, 0.015, 0.08]} />
              <meshStandardMaterial color="#f7ecda" roughness={0.5} />
            </mesh>
          );
        })}
      </group>

      {/* Tomato Slice */}
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.95, 0.95, 0.1, 32]} />
        <meshStandardMaterial color="#c62828" roughness={0.6} />
      </mesh>

      {/* Cheese Melt */}
      <mesh position={[0, 0.32, 0]} rotation={[0, Math.PI / 6, 0]} castShadow>
        <boxGeometry args={[1.8, 0.04, 1.8]} />
        <meshStandardMaterial color="#fbc02d" roughness={0.4} />
      </mesh>

      {/* Premium Patty */}
      <mesh position={[0, 0.15, 0]} castShadow>
        <cylinderGeometry args={[1.0, 1.0, 0.28, 32]} />
        <meshStandardMaterial color="#4e2c1c" roughness={0.9} bumpScale={0.1} />
      </mesh>

      {/* Lettuce Layer */}
      <mesh position={[0, -0.05, 0]} rotation={[0.05, 0.1, -0.05]} castShadow>
        <cylinderGeometry args={[1.1, 1.1, 0.08, 16]} />
        <meshStandardMaterial color="#2e7d32" roughness={0.9} />
      </mesh>

      {/* Bottom Bun */}
      <mesh position={[0, -0.3, 0]} castShadow>
        <cylinderGeometry args={[1.0, 1.0, 0.3, 32]} />
        <meshStandardMaterial color="#c08953" roughness={0.8} />
      </mesh>
    </group>
  );
}

// Stylized Pizza Mesh Assembly
function PizzaModel() {
  return (
    <group rotation={[Math.PI / 6, 0, 0]}>
      {/* Pizza Base / Crust */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1.4, 1.45, 0.1, 32]} />
        <meshStandardMaterial color="#d2995e" roughness={0.7} />
      </mesh>

      {/* Sauce and Melted Cheese Layer */}
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[1.25, 1.25, 0.04, 32]} />
        <meshStandardMaterial color="#f9a825" roughness={0.3} metalness={0.05} />
      </mesh>

      {/* Basil Leaves */}
      <group position={[0, 0.09, 0]}>
        {[
          { pos: [0.4, 0, 0.4], rot: 0.5 },
          { pos: [-0.3, 0, 0.5], rot: -0.8 },
          { pos: [0.6, 0, -0.4], rot: 1.2 },
          { pos: [-0.5, 0, -0.5], rot: -2.3 },
          { pos: [0, 0, -0.1], rot: 3.1 },
        ].map((leaf, i) => (
          <mesh key={i} position={leaf.pos} rotation={[0, leaf.rot, 0]}>
            <boxGeometry args={[0.22, 0.01, 0.35]} />
            <meshStandardMaterial color="#2e7d32" roughness={0.9} />
          </mesh>
        ))}
      </group>

      {/* Pepperoni Slices */}
      <group position={[0, 0.09, 0]}>
        {[
          [0.7, 0, 0],
          [-0.6, 0, 0.2],
          [0.2, 0, 0.6],
          [-0.2, 0, -0.6],
          [0.5, 0, -0.5],
          [-0.5, 0, -0.4],
        ].map((pos, i) => (
          <mesh key={i} position={pos} castShadow>
            <cylinderGeometry args={[0.2, 0.2, 0.03, 16]} />
            <meshStandardMaterial color="#b71c1c" roughness={0.6} />
          </mesh>
        ))}
      </group>

      {/* Gold Flakes Decor (Luxury Touch) */}
      <group position={[0, 0.11, 0]}>
        {[...Array(15)].map((_, i) => (
          <mesh
            key={i}
            position={[(Math.random() - 0.5) * 1.8, 0, (Math.random() - 0.5) * 1.8]}
            rotation={[Math.random(), Math.random(), Math.random()]}
          >
            <boxGeometry args={[0.04, 0.005, 0.04]} />
            <meshStandardMaterial color="#c5a880" metalness={1.0} roughness={0.1} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
