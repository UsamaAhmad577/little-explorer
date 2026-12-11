
import ModuleLayout from "../components/ModuleLayout";
import Scene from "../components/Scene";
import Galaxy from "../modules/space/Galaxy";

function SpacePage() {
  return (
    <ModuleLayout title="🚀 Space Explorer">
      <div className="module-intro">
        <h1>Welcome to Space Explorer!</h1>

        <p>Let's travel through our amazing solar system.</p>

        <Scene
          cameraPosition={[0, 3, 9]}
          fov={60}
          background="#050816"
          minDistance={3}
          maxDistance={15}
        >
          <Galaxy />
        </Scene>
      </div>
    </ModuleLayout>
  );
}

export default SpacePage;
