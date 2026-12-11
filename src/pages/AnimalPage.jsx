
import ModuleLayout from "../components/ModuleLayout";
import Scene from "../components/Scene";
import AnimalScene from "../modules/animal/animalscene";

function AnimalPage() {
  return (
    <ModuleLayout title="🐣 Animal World">
      <div className="module-intro">
        <h1>Welcome to Animal World!</h1>

        <p>Let's discover the amazing life of a hen.</p>

        <Scene
          cameraPosition={[0, 1, 4]}
          background="#dff5e5"
        >
          <AnimalScene />
        </Scene>
      </div>
    </ModuleLayout>
  );
}

export default AnimalPage;
