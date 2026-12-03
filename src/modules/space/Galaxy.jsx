
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Galaxy() {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    const count = 5000;
    const arms = 4;
    const radius = 5;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const arm = i % arms;
      const distance = Math.random() * radius;
      const angle =
        (arm / arms) * Math.PI * 2 + distance * 0.8;

      const spread = 0.25 + distance * 0.08;

      positions[i * 3] =
        Math.cos(angle) * distance +
        (Math.random() - 0.5) * spread;

      positions[i * 3 + 1] =
        (Math.random() - 0.5) * spread;

      positions[i * 3 + 2] =
        Math.sin(angle) * distance +
        (Math.random() - 0.5) * spread;
    }

    return positions;
  }, []);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#ffffff"
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.9}
      />
    </points>
  );
}

export default Galaxy;
