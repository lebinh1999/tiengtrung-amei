'use client';

import { useState, type ReactNode } from 'react';

/** Nút bấm để hiện/ẩn nội dung (đáp án, gợi ý). */
export function Reveal({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="text-primary text-sm underline"
      >
        {open ? 'Ẩn' : label}
      </button>
      {open && <div className="mt-1 rounded bg-green-50 px-3 py-2 text-green-900">{children}</div>}
    </div>
  );
}
