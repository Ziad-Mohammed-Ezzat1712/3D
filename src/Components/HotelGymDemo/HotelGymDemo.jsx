import React, { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html, useGLTF } from "@react-three/drei";

// Classroom Model
function ClassroomModel() {
  const { scene } = useGLTF("/models/classroom.glb");
  return <primitive object={scene} scale={1} />;
}

// Hotspot Component
function Hotspot({ position, onClick }) {
  return (
    <Html position={position} center>
      <div
        onClick={onClick}
        style={{
          width: "30px",
          height: "30px",
          background: "red",
          borderRadius: "50%",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontWeight: "bold",
        }}
      >
        +
      </div>
    </Html>
  );
}

export default function ClassroomDemo() {
  const [info, setInfo] = useState(null);

  return (
    <div className="w-full h-screen relative">
      <Canvas camera={{ position: [5, 3, 8], fov: 50 }}>
        {/* Lights */}
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 10, 5]} intensity={1} />

        {/* Model */}
        <Suspense fallback={null}>
          <ClassroomModel />
        </Suspense>

        {/* Hotspots (تقدر تغير أماكنهم حسب الموديل عندك) */}
        <Hotspot
          position={[0, 1.5, 0]}
          onClick={() => setInfo("Teacher Desk")}
        />
        <Hotspot
          position={[2, 1, -1]}
          onClick={() => setInfo("Student Area")}
        />
        <Hotspot
          position={[-2, 1, 1]}
          onClick={() => setInfo("Whiteboard")}
        />

        <OrbitControls enablePan={false} />
      </Canvas>

      {/* Popup */}
      {info && (
        <div className="absolute top-10 right-10 bg-white p-5 rounded-xl shadow-xl w-72">
          <h2 className="text-xl font-bold mb-2">{info}</h2>
          <p className="text-sm mb-3">
            Interactive classroom demo element. You can attach courses, notes or
            actions here.
          </p>

          <button className="bg-[#003366] text-white px-4 py-2 rounded w-full mb-2">
            Open Details
          </button>

          <button
            onClick={() => setInfo(null)}
            className="text-sm text-gray-500 w-full"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}

// مهم لتفادي مشاكل التحميل
useGLTF.preload("/models/classroom.glb");