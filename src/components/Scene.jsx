
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import LoadingScreen from "./LoadingScreen";

function Scene({
  children,
  cameraPosition = [0, 1, 4],
  fov = 45,
  background = "#dff5e5",
  minDistance = 2,
  maxDistance = 7
}) {
  return (
    <div className="scene-canvas">
      <Canvas camera={{ position: cameraPosition, fov }}>
        <color attach="background" args={[background]} />

        <ambientLight intensity={1.5} />

        <directionalLight
          position={[3, 5, 3]}
          intensity={2}
        />

        <Suspense fallback={<LoadingScreen />}>
          {children}
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={minDistance}
          maxDistance={maxDistance}
        />
      </Canvas>
    </div>
  );
}

export default Scene;
