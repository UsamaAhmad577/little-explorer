
import { Canvas } from "@react-three/fiber";
import ModuleLayout from "../components/ModuleLayout";
import Galaxy from "../modules/space/Galaxy";

function SpacePage() {
  return (
    <ModuleLayout title="🚀 Space Explorer">
      <div className="module-intro">
        <h1>Welcome to Space Explorer!</h1>
        <p>Let's travel through our amazing solar system.</p>

        <div className="scene-canvas galaxy-canvas">
          {/*
          */ }
           <Canvas camera={{ position: [0, 3, 9], fov: 60 }}>
            <color attach="background" args={["#050816"]} />
            <ambientLight intensity={1} />
           <Galaxy />
          </Canvas>
        </div>
      </div>
    </ModuleLayout>
  );
}

export default SpacePage;
