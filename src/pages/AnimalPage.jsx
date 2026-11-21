
import ModuleLayout from "../components/ModuleLayout";

function AnimalPage() {
  return (
    <ModuleLayout title="🐣 Animal World">
      <div className="module-intro">
        <h1>Welcome to Animal World!</h1>
        <p>Let's discover the amazing life of a hen.</p>

        <div className="placeholder-scene">
          🐔 🥚 🐣
          <p>Your 3D Animal Scene Will Appear Here</p>
        </div>
      </div>
    </ModuleLayout>
  );
}

export default AnimalPage;
