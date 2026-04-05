import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Stars, Environment } from '@react-three/drei';
import * as THREE from 'three';

const FloatingWorkspace = ({ mouse }) => {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouse.current.x * 0.35, 0.03);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouse.current.y * 0.15, 0.03);
    groupRef.current.position.y = Math.sin(t) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[2.6, 0.15, 1.8]} />
        <meshStandardMaterial color="#111827" metalness={0.4} roughness={0.35} />
      </mesh>

      <mesh position={[0, 0.75, -0.7]} rotation={[-0.35, 0, 0]} castShadow>
        <boxGeometry args={[2.3, 1.35, 0.12]} />
        <meshStandardMaterial color="#0f172a" emissive="#22d3ee" emissiveIntensity={0.2} />
      </mesh>

      <mesh position={[0, 0.78, -0.63]} rotation={[-0.35, 0, 0]}>
        <planeGeometry args={[2.05, 1.1]} />
        <meshStandardMaterial color="#1e293b" emissive="#a78bfa" emissiveIntensity={0.25} />
      </mesh>

      <mesh position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[3.2, 3.45, 64]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.45} />
      </mesh>
    </group>
  );
};

const Particles = () => {
  const points = useMemo(() => {
    const positions = new Float32Array(1200);
    for (let i = 0; i < 1200; i += 3) {
      positions[i] = (Math.random() - 0.5) * 30;
      positions[i + 1] = (Math.random() - 0.5) * 15;
      positions[i + 2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={points.length / 3} array={points} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#a78bfa" sizeAttenuation transparent opacity={0.65} />
    </points>
  );
};

const HeroScene = ({ mouse }) => (
  <Canvas camera={{ position: [0, 1, 6], fov: 45 }} shadows dpr={[1, 1.8]}>
    <color attach="background" args={['#020617']} />
    <ambientLight intensity={0.45} />
    <directionalLight position={[4, 4, 4]} intensity={1.4} castShadow />
    <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.5}>
      <FloatingWorkspace mouse={mouse} />
    </Float>
    <Particles />
    <Stars radius={80} depth={25} count={4000} factor={4} saturation={0.6} fade speed={0.4} />
    <Environment preset="city" />
    <OrbitControls enablePan={false} enableZoom={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 2.6} />
  </Canvas>
);

export default HeroScene;
