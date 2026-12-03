
import ModuleLayout from "../components/ModuleLayout";
import AnimalScene from "../modules/animal/animalscene";

function AnimalPage() {
  return (
    <ModuleLayout title="🐣 Animal World">
      <div className="module-intro">
        <h1>Welcome to Animal World!</h1>
        <p>Let's discover the amazing life of a hen.</p>

        <AnimalScene />
      </div>
    </ModuleLayout>
  );
}

export default AnimalPage;
