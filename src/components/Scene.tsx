import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";
import { Float, Stars, Grid, PerspectiveCamera } from "@react-three/drei";

function Block({ position, color, size, speed, rotationSpeed }: { position: [number, number, number], color: string, size: number, speed: number, rotationSpeed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += 0.005 * rotationSpeed;
    meshRef.current.rotation.y += 0.005 * rotationSpeed;
    meshRef.current.position.y += Math.sin(state.clock.elapsedTime * speed) * 0.002;
  });

  return (
    <Float speed={speed * 2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={[size, size, size]} />
        <meshStandardMaterial 
          color={color} 
          wireframe={Math.random() > 0.3} 
          transparent 
          opacity={0.3} 
          emissive={color}
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  );
}

export default function Scene() {
  const blocks = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
      ] as [number, number, number],
      color: Math.random() > 0.5 ? "#7CFFB7" : "#B77CFF",
      size: Math.random() * 0.4 + 0.1,
      speed: Math.random() * 0.5 + 0.2,
      rotationSpeed: Math.random() * 2 + 1,
    }));
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#7CFFB7" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#B77CFF" />
        
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={0.5} />
        
        <group rotation={[Math.PI / 6, 0, 0]}>
          <Grid
            infiniteGrid
            fadeDistance={30}
            fadeStrength={5}
            cellSize={1}
            sectionSize={5}
            sectionColor="#7CFFB7"
            cellColor="#B77CFF"
            sectionThickness={1}
            cellThickness={0.5}
          />
        </group>

        {blocks.map((block, i) => (
          <Block key={i} {...block} />
        ))}
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-brand-bg via-transparent to-brand-bg opacity-80" />
    </div>
  );
}
