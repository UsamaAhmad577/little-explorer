
import { Html } from "@react-three/drei";

function LoadingScreen() {
  return (
    <Html center>
      <div className="scene-loading">
        <div className="loading-mascot">🦊</div>

        <h3>Little Explorer</h3>

        <p>Getting your adventure ready...</p>

        <div className="loading-spinner"></div>
      </div>
    </Html>
  );
}

export default LoadingScreen;
