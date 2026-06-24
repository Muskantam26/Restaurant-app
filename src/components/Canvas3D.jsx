import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

export default function Canvas3D({ children, showControls = true }) {
  return (
    <div className="w-full h-full relative min-h-[350px] md:min-h-[450px] cursor-grab active:cursor-grabbing">
      <Canvas
        shadows
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        {/* Soft Ambient Light for overall visibility */}
        <ambientLight intensity={0.8} />

        {/* Dynamic Studio Key Light */}
        <directionalLight
          position={[5, 8, 4]}
          intensity={1.5}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-bias={-0.0001}
        />

        {/* Luxury Gold Spot Light */}
        <spotLight
          position={[-3, 6, 2]}
          intensity={2}
          angle={Math.PI / 4}
          penumbra={0.8}
          color="#c5a880"
          castShadow
        />

        {/* Cool Rim Light from opposite corner for silhouette definition */}
        <directionalLight position={[-5, -4, -5]} intensity={0.7} color="#9e203f" />

        <Suspense fallback={null}>
          {children}
        </Suspense>

        {showControls && (
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 1.8}
          />
        )}
      </Canvas>
    </div>
  );
}
