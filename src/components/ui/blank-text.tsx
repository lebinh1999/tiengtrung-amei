import type { ReactNode } from 'react';

/** Tách chuỗi theo dấu `___` để chèn control vào từng chỗ trống. */
export function BlankText({
  text,
  render,
}: {
  text: string;
  render: (blankIndex: number) => ReactNode;
}) {
  const parts = text.split('___');
  return (
    <p className="leading-10 whitespace-pre-line">
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && render(i)}
        </span>
      ))}
    </p>
  );
}
