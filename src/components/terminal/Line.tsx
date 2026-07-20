import { useEffect, useState } from 'react';

interface LineProps {
  text: string;
  cls?: string;
  instant?: boolean;
}

const TONE_CLASSES: Record<string, string> = {
  cmd: 'text-white mt-[10px]',
  out: 'text-text',
  ai: 'text-cyan',
  info: 'text-amber',
  dim: 'text-green-dim italic',
  err: 'text-red',
  code: 'text-[#a8e6c1] text-[0.85em]',
};

export default function Line({ text, cls, instant }: LineProps) {
  const [shown, setShown] = useState(instant ? text : '');
  useEffect(() => {
    if (instant) return;
    let i = 0;
    const step = Math.max(2, Math.round(text.length / 220));
    const t = setInterval(() => {
      i += step;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(t);
    }, 8);
    return () => clearInterval(t);
  }, [text, instant]);
  return <pre className={`whitespace-pre-wrap break-words ${(cls && TONE_CLASSES[cls]) || ''}`}>{shown}</pre>;
}
