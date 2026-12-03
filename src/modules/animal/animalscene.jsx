
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function EggModel() {
  const { scene } = useGLTF("/models/egg.glb");

  return (
    <primitive
      object={scene}
      scale={1.5}
      position={[0, -0.8, 0]}
    />
  );
}

function AnimalScene() {
  return (
    <div className="scene-canvas">
      <Canvas camera={{ position: [0, 1, 4], fov: 45 }}>
        <color attach="background" args={["#dff5e5"]} />

        <ambientLight intensity={1.5} />

        <directionalLight
          position={[3, 5, 3]}
          intensity={2}
        />

        <Suspense fallback={<mesh>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial color="orange" />
    </mesh>}>
          <EggModel />
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={2}
          maxDistance={7}
        />
      </Canvas>
    </div>
  );
}

export default AnimalScene;
