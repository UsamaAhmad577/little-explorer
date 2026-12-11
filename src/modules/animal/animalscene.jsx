
import { useGLTF } from "@react-three/drei";

function AnimalScene() {
  const { scene } = useGLTF("/models/egg.glb");

  return (
    <primitive
      object={scene}
      scale={1.5}
      position={[0, -0.8, 0]}
    />
  );
}

export default AnimalScene;
