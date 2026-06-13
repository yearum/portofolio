import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Torus } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedSphere = () => {
  const meshRef = useRef(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.001;
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={0.5}
    >
      <Sphere ref={meshRef} args={[1.5, 64, 64]}>
        <meshPhongMaterial
          color="#2dd4bf"
          emissive="#1a7a6f"
          emissiveIntensity={0.3}
          shininess={100}
        />
      </Sphere>
    </Float>
  );
};

const AnimatedTorus = () => {
  const meshRef = useRef(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.002;
      meshRef.current.rotation.z += 0.001;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
      <Torus ref={meshRef} args={[2.5, 0.4, 16, 100]}>
        <meshPhongMaterial
          color="#f4d9a6"
          emissive="#daa520"
          emissiveIntensity={0.2}
        />
      </Torus>
    </Float>
  );
};

const Lighthouse = () => {
  const groupRef = useRef(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
    }
  });

  return (
    <Float speed={0.5} rotationIntensity={0.3} floatIntensity={0.2} position={[0, -2, 0]}>
      <group ref={groupRef}>
        {/* Tower */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.5, 0.6, 3, 32]} />
          <meshPhongMaterial color="#1f5a7a" />
        </mesh>

        {/* Top dome */}
        <mesh position={[0, 1.8, 0]}>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshPhongMaterial color="#2d7a9e" />
        </mesh>

        {/* Light beam */}
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.6, 32]} />
          <meshStandardMaterial
            color="#ffd700"
            emissive="#ffd700"
            emissiveIntensity={0.8}
          />
        </mesh>
      </group>
    </Float>
  );
};

const LightsScene = () => {
  return (
    <>
      <ambientLight intensity={0.5} color="#ffffff" />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#2d7a9e" />
      <pointLight position={[-10, -10, 10]} intensity={0.6} color="#2dd4bf" />
      <pointLight position={[0, 5, 15]} intensity={0.7} color="#f4d9a6" />
      <directionalLight position={[5, 5, 5]} intensity={0.6} color="#ffffff" />
    </>
  );
};

const Canvas3D = () => {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 75 }}
      className="w-full h-full"
      style={{ position: 'absolute', inset: 0 }}
      gl={{ alpha: true, antialias: true }}
    >
      <LightsScene />
      <AnimatedSphere />
      <AnimatedTorus />
      <Lighthouse />
    </Canvas>
  );
};

export default Canvas3D;