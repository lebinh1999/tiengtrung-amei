'use client';

import { useState } from 'react';
import { useSpeech } from '@/hooks/use-speech';

/** Nút 🔊 đọc một hoặc nhiều đoạn tiếng Trung. */
export function SpeakButton({
  text,
  label = 'Nghe',
  className = '',
  stopPropagation = false,
}: {
  text: string | string[];
  /** Nhãn hiển thị; để rỗng để chỉ hiện biểu tượng. */
  label?: string;
  className?: string;
  /** Dùng khi nút nằm trong phần tử bấm được khác (ví dụ <summary>). */
  stopPropagation?: boolean;
}) {
  const { supported, speak, stop } = useSpeech();
  const [playing, setPlaying] = useState(false);

  if (!supported) return null;

  const onClick = (e: React.MouseEvent) => {
    if (stopPropagation) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (playing) {
      stop();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    speak(text, () => setPlaying(false));
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={playing ? 'Dừng đọc' : label ? label : 'Nghe phát âm'}
      title={playing ? 'Dừng' : 'Nghe phát âm'}
      className={`text-primary hover:bg-primary/10 inline-flex items-center gap-1 rounded-full px-2 py-1 text-sm ${className}`}
    >
      <span aria-hidden>{playing ? '⏹' : '🔊'}</span>
      {label && <span>{playing ? 'Dừng' : label}</span>}
    </button>
  );
}
