import { useEffect, useRef } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { LoopOnce } from 'three';
import type { Group } from 'three';

interface Props { model: string; loop?: boolean }

export default function AvatarModel({ model, loop = true }: Props) {
  const group = useRef<Group>(null);
  const { scene, animations } = useGLTF(model);
  const { actions, names } = useAnimations(animations, group);

  useEffect(() => {
    if (names.length === 0) return;
    const action = actions[names[0]];
    if (!action) return;
    if (!loop) {
      action.setLoop(LoopOnce, 1);
      action.clampWhenFinished = true;
    }
    action.reset().fadeIn(0.4).play();
    return () => { action.fadeOut(0.3); };
  }, [actions, names, loop]);

  return <primitive ref={group} object={scene} />;
}
