import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Sphere, Float } from '@react-three/drei';

const FloatingSkill = ({ skill, index, onHover, onLeave }) => {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    meshRef.current.position.y = Math.sin(t + index) * 0.2;
    meshRef.current.rotation.y += 0.005;
  });

  const position = useMemo(() => {
    const angle = (index / 7) * Math.PI * 2;
    return [Math.cos(angle) * 2.2, 0, Math.sin(angle) * 2.2];
  }, [index]);

  return (
    <Float speed={2} floatIntensity={1.4}>
      <group position={position}>
        <Sphere
          ref={meshRef}
          args={[0.42, 32, 32]}
          onPointerOver={() => onHover(skill)}
          onPointerOut={onLeave}
        >
          <meshStandardMaterial color={skill.color} metalness={0.2} roughness={0.25} emissive={skill.color} emissiveIntensity={0.3} />
        </Sphere>
        <Text fontSize={0.16} position={[0, -0.72, 0]} color="#e2e8f0" anchorX="center" anchorY="middle">
          {skill.name}
        </Text>
      </group>
    </Float>
  );
};

const SkillsScene = ({ skills, onHover, onLeave }) => (
  <Canvas camera={{ position: [0, 0, 6], fov: 42 }}>
    <ambientLight intensity={0.65} />
    <directionalLight position={[4, 3, 4]} intensity={1.1} />
    {skills.map((skill, index) => (
      <FloatingSkill key={skill.name} skill={skill} index={index} onHover={onHover} onLeave={onLeave} />
    ))}
  </Canvas>
);

export default SkillsScene;
