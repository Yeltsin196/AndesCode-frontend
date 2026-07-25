import { Suspense, useEffect, useState } from 'react';
import { Play } from 'lucide-react';
import { Canvas, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import AvatarModel from '../avatar/AvatarModel';

const MEMBERS = [
  { name: 'Daniel Cárdenas',  model: '/models/daniel/daniel-greeting.glb',    color: 'text-cyan',  border: 'border-cyan',  bg: 'bg-cyan/10'  },
  { name: 'Franklyn Barrera', model: '/models/franklyn/franklyn-greeting.glb', color: 'text-red',   border: 'border-red',   bg: 'bg-red/10'   },
  { name: 'Yeltsin Ramírez',  model: '/models/yeltsin/yeltsin-greeting.glb',   color: 'text-amber', border: 'border-amber', bg: 'bg-amber/10' },
];

function CameraLookAt() {
  const { camera } = useThree();
  useEffect(() => { camera.lookAt(0, 0.9, 0); }, [camera]);
  return null;
}

export default function IntegrantesSection() {
  const [revealed, setRevealed] = useState(false);
  const [active, setActive] = useState(0);
  const member = MEMBERS[active];

  if (!revealed) {
    return (
      <div className="flex h-full items-center justify-center" style={{ minHeight: 'calc(100vh - 160px)' }}>
        <button
          onClick={() => setRevealed(true)}
          className="group flex flex-col items-center gap-5 cursor-pointer"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full animate-ping bg-green/15 border border-green/25" />
            <div className="relative flex items-center justify-center w-24 h-24 rounded-full
                            bg-glass border border-glass-border
                            shadow-[0_0_40px_rgba(57,255,126,0.15)]
                            transition-all duration-300
                            group-hover:shadow-[0_0_60px_rgba(57,255,126,0.30)]
                            group-hover:border-green/40">
              <Play size={30} className="text-green fill-green transition-transform duration-300 group-hover:scale-110" />
            </div>
          </div>
          <span className="text-sm font-medium tracking-[0.25em] uppercase text-text-dim mt-4
                           transition-colors duration-300 group-hover:text-text">
            Revelar integrantes
          </span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4" style={{ height: 'calc(100vh - 160px)' }}>
      <div className="flex gap-2 px-1 shrink-0">
        {MEMBERS.map(({ name, color, border, bg }, i) => (
          <button
            key={name}
            onClick={() => setActive(i)}
            className={`px-5 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase border transition-all cursor-pointer
                        ${active === i
                          ? `${color} ${border} ${bg}`
                          : 'text-text-dim border-white/10 hover:border-white/20 hover:text-text'}`}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="flex-1">
        <Canvas
          camera={{ position: [0, 1.5, 2], fov: 55 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.8} />
          <directionalLight position={[2, 4, 3]} intensity={1.4} />
          <directionalLight position={[-2, 2, -1]} intensity={0.3} />
          <CameraLookAt />
          <Suspense fallback={null}>
            <AvatarModel key={member.model} model={member.model} loop={false} />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
}

useGLTF.preload('/models/daniel/daniel-greeting.glb');
useGLTF.preload('/models/franklyn/franklyn-greeting.glb');
useGLTF.preload('/models/yeltsin/yeltsin-greeting.glb');
