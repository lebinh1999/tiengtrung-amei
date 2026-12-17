'use client';

import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';

const noopSubscribe = () => () => {};

function pickVoice(): SpeechSynthesisVoice | undefined {
  const zh = window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith('zh') || v.lang === 'cmn-CN');
  // Ưu tiên giọng Trung Quốc đại lục, sau đó đến các giọng zh khác.
  return zh.find((v) => v.lang === 'zh-CN') ?? zh.find((v) => v.lang === 'cmn-CN') ?? zh[0];
}

/** Đọc tiếng Trung bằng Web Speech API của trình duyệt (không cần file âm thanh). */
export function useSpeech() {
  const supported = useSyncExternalStore(
    noopSubscribe,
    () => 'speechSynthesis' in window,
    () => false,
  );
  const token = useRef(0);

  const stop = useCallback(() => {
    token.current++;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  /** Đọc lần lượt một hoặc nhiều đoạn; gọi lại sẽ ngắt lần đọc trước. */
  const speak = useCallback(
    (texts: string | string[], onEnd?: () => void) => {
      if (!('speechSynthesis' in window)) return;
      stop();
      const my = token.current;
      const queue = (Array.isArray(texts) ? texts : [texts]).filter(Boolean);
      const voice = pickVoice();
      queue.forEach((text, i) => {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'zh-CN';
        u.rate = 0.9;
        if (voice) u.voice = voice;
        if (i === queue.length - 1 && onEnd) {
          u.onend = () => token.current === my && onEnd();
          u.onerror = u.onend;
        }
        window.speechSynthesis.speak(u);
      });
    },
    [stop],
  );

  // Dừng đọc khi rời trang.
  useEffect(() => stop, [stop]);

  return { supported, speak, stop };
}
