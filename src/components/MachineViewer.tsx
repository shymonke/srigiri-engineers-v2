import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  Environment,
  ContactShadows,
  Html,
} from "@react-three/drei";
import * as THREE from "three";

function Machine() {
  const { scene } = useGLTF("/models/machine.glb");
  const ref = useRef<THREE.Group>(null);

  // Normalize the model so it fits within ~2 units regardless of original size
  const { normScale, centerOffset } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    const s = 2 / maxDim;
    return {
      normScale: s,
      centerOffset: new THREE.Vector3(
        -center.x * s,
        -center.y * s,
        -center.z * s
      ),
    };
  }, [scene]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <group ref={ref}>
      <primitive
        object={scene}
        scale={normScale}
        position={[centerOffset.x, centerOffset.y, centerOffset.z]}
      />
    </group>
  );
}

function Loader() {
  return (
    <Html center>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 40,
            height: 40,
            border: "3px solid #1a5276",
            borderTopColor: "transparent",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
          }}
        />
        <span style={{ fontSize: 14, color: "#7f8c8d" }}>Loading 3D Model…</span>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </Html>
  );
}

export default function MachineViewer() {
  return (
    <div className="w-full" style={{ height: 480 }}>
      <Canvas
        camera={{ position: [3.5, 1.5, 3.5], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
        <directionalLight position={[-3, 4, -4]} intensity={0.4} />

        <Suspense fallback={<Loader />}>
          <Machine />
          <Environment preset="city" />
          <ContactShadows
            position={[0, -1, 0]}
            opacity={0.3}
            scale={8}
            blur={2.5}
          />
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2}
          target={[0, 0, 0]}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/machine.glb");
