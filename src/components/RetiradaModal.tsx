import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import type { Group } from 'three';

const RUNNERS = [
  { model: '/models/daniel/daniel-exit.glb',    startX: 6  },
  { model: '/models/franklyn/franklyn-exit.glb', startX: 8  },
  { model: '/models/yeltsin/yeltsin-exit.glb',   startX: 10 },
];

function CameraSetup() {
  const { camera } = useThree();
  useEffect(() => { camera.lookAt(0, 1.0, 0); }, [camera]);
  return null;
}

function Runner({ model, startX }: { model: string; startX: number }) {
  const group = useRef<Group>(null);
  const { scene, animations } = useGLTF(model);
  const { actions, names } = useAnimations(animations, group);

  useEffect(() => {
    if (!names.length) return;
    actions[names[0]]?.reset().play();
  }, [actions, names]);

  useFrame((_, delta) => {
    if (group.current) group.current.position.x -= delta * 2.2;
  });

  return (
    <group ref={group} rotation={[0, -Math.PI / 2, 0]} position={[startX, 0, 0]}>
      <primitive object={scene} />
    </group>
  );
}

interface Props { onClose: () => void }

export default function RetiradaModal({ onClose }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    const timer = setTimeout(onClose, 7000);
    return () => { window.removeEventListener('keydown', handler); clearTimeout(timer); };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-200 bg-bg cursor-pointer flex flex-col min-h-screen" onClick={onClose}>
      <div className="flex items-center justify-center pt-16 pb-8 shrink-0">
        <h1 className="font-display text-4xl text-center font-bold tracking-[0.15em] text-text
                       [text-shadow:0_0_40px_rgba(57,255,126,0.4)]">
          ¡Gracias por su atención!
        </h1>
      </div>
      <Canvas orthographic camera={{ position: [0, 1.0, 10], zoom: 220 }} className="flex-1">
        <ambientLight intensity={0.8} />
        <directionalLight position={[2, 4, 3]} intensity={1.4} />
        <directionalLight position={[-2, 2, -1]} intensity={0.3} />
        <color attach="background" args={["#07090b"]} />
        <CameraSetup />
        <Suspense fallback={null}>
          {RUNNERS.map((r) => (
            <Runner key={r.model} model={r.model} startX={r.startX} />
          ))}
        </Suspense>
      </Canvas>
    </div>

  );
}

RUNNERS.forEach(({ model }) => useGLTF.preload(model));
