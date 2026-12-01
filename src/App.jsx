import React, { Suspense, useMemo } from 'react';
import { Canvas, useLoader } from '@react-three/fiber';
import {
  OrbitControls,
  Center,
  ContactShadows,
  Environment,
} from '@react-three/drei';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';
import * as THREE from 'three';
import './styles.css';

const STL_URL =
  'https://raw.githubusercontent.com/kyrastratford/On_3D-Assets/main/joined_last.stl';

// --- 3D STL GEOMETRY & MATERIAL LAYER ---
const JoinedLastSTLModel = () => {
  const geometry = useLoader(STLLoader, STL_URL);

  const normalizedScale = useMemo(() => {
    geometry.computeVertexNormals();
    geometry.computeBoundingBox();

    const size = new THREE.Vector3();
    geometry.boundingBox.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);

    return maxDim > 0 ? 2.4 / maxDim : 1;
  }, [geometry]);

  return (
    <mesh
      geometry={geometry}
      scale={normalizedScale}
      rotation={[-Math.PI / 2, 0, 0]}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial
        color="#3ed4d6" // Signature Aqua Blue
        roughness={0.55}
        metalness={0.1}
        side={THREE.DoubleSide} // 🎯 Fixes missing/culled top & inner faces
      />
    </mesh>
  );
};

useLoader.preload(STLLoader, STL_URL);

// --- APPLICATION RUNTIME ---
export default function App() {
  return (
    <div className="fullscreen-viewer">
      <Canvas shadows camera={{ position: [0, 1.5, 6], fov: 45 }}>
        {/* --- HIGH-END STUDIO LIGHTING RIG --- */}
        <ambientLight intensity={0.9} />
        <directionalLight position={[10, 12, 6]} intensity={1.5} castShadow />
        <directionalLight position={[-10, -5, -5]} intensity={0.6} />
        <directionalLight position={[0, 5, -8]} intensity={0.4} />

        <Suspense fallback={null}>
          <Center>
            <JoinedLastSTLModel />
          </Center>

          {/* Soft grounding floor shadow */}
          <ContactShadows
            position={[0, -0.7, 0]}
            opacity={0.35}
            scale={5}
            blur={2.5}
          />

          {/* Environment Map */}
          <Environment preset="city" />
        </Suspense>

        {/* Grab and Spin Interaction Layer */}
        <OrbitControls
          autoRotate={true}
          autoRotateSpeed={1.2}
          enableZoom={true}
          enablePan={false}
          minDistance={3}
          maxDistance={10}
        />
      </Canvas>
    </div>
  );
}
