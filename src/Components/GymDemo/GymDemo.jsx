import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";

function Equipment({ position, name, onClick }) {
  return (
    <mesh position={position} onClick={onClick}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#00AEEF" />
    </mesh>
  );
}

function Hotspot({ position, onClick }) {
  return (
    <Html position={position} center>
      <button
        onClick={onClick}
        style={{
          background: "red",
          color: "white",
          borderRadius: "50%",
          width: "30px",
          height: "30px",
          border: "none",
          cursor: "pointer",
        }}
      >
        +
      </button>
    </Html>
  );
}

export default function GymDemo() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="w-full h-screen relative">
      <Canvas camera={{ position: [5, 5, 5] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} />

        {/* أرضية */}
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#333" />
        </mesh>

        {/* جهاز جيم */}
        <Equipment
          position={[0, 0.5, 0]}
          name="Treadmill"
          onClick={() => setSelected("Treadmill")}
        />

        {/* Hotspot */}
        <Hotspot
          position={[0, 1.5, 0]}
          onClick={() => setSelected("Treadmill")}
        />

        <OrbitControls />
      </Canvas>

      {/* Popup */}
      {selected && (
        <div className="absolute top-10 right-10 bg-white p-5 rounded shadow-lg w-64">
          <h2 className="font-bold text-lg mb-2">{selected}</h2>
          <p className="text-sm mb-3">
            High-quality gym equipment with advanced features.
          </p>
          <button
            className="bg-blue-600 text-white px-3 py-1 rounded"
            onClick={() => setSelected(null)}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}