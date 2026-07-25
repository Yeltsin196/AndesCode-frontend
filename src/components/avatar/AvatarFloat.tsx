import { Suspense, useEffect } from 'react';
import { X } from 'lucide-react';
import { Canvas, useThree } from '@react-three/fiber';
import AvatarModel from './AvatarModel';
import type { AvatarTheme } from './config';

function CameraLookAt() {
  const { camera } = useThree();
  useEffect(() => { camera.lookAt(0, 1.5, 0); }, [camera]);
  return null;
}

interface Props {
  name: string;
  model: string;
  theme: AvatarTheme;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}

export default function AvatarFloat({ name, model, theme, open, onOpen, onClose }: Props) {
  if (!open) {
    return (
      <button
        onClick={onOpen}
        className="fixed bottom-6 right-0 z-50 flex items-center gap-1.5 px-2 py-3 rounded-r-xl cursor-pointer
                   bg-[rgba(8,16,28,0.95)]
                   border border-l-0 border-white/8
                   shadow-[-4px_0_16px_rgba(0,0,0,0.4)]
                   [writing-mode:vertical-rl] rotate-180"
      >
        <span className="text-[11px] font-medium tracking-widest uppercase text-text-dim select-none">
          Show {name}
        </span>
        <span className={`text-[10px] ${theme.arrow}`}>▶</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-40 h-47.5">
      <button
        onClick={onClose}
        className={`absolute -top-3.5 -right-3.5 z-10 w-7 h-7
                   flex items-center justify-center rounded-full
                   ${theme.xBg} ${theme.xText}
                   border-2 border-white/30
                   shadow-[0_2px_8px_rgba(0,0,0,0.4)]
                   cursor-pointer transition-transform hover:scale-110`}
        aria-label="Close"
      >
        <X size={14} strokeWidth={2.5} />
      </button>

      <div className="absolute -top-5 py-2 left-1/2 -translate-x-1/2 z-10
                      flex items-center justify-center
                      px-3 rounded-full
                      bg-[rgba(8,16,28,0.92)] border border-white/12
                      shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
        <span className={`text-[10px] font-medium tracking-widest uppercase leading-none ${theme.arrow}`}>
          {name}
        </span>
      </div>

      <div className={`w-full h-full rounded-2xl overflow-hidden border
                      ${theme.cardBg} ${theme.cardBorder} ${theme.cardShadow}`}>
        <Canvas
          camera={{ position: [0.2, 1.5, 1.0], fov: 48 }}
          gl={{ antialias: true, alpha: true }}
          shadows
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[2, 4, 3]} intensity={1.4} castShadow />
          <directionalLight position={[-2, 2, -1]} intensity={0.3} />
          <CameraLookAt />
          <Suspense fallback={null}>
            <AvatarModel model={model} />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
}
