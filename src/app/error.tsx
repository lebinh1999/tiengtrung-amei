'use client';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-2xl font-bold">Đã có lỗi xảy ra</h1>
      <button type="button" onClick={reset} className="bg-primary rounded-lg px-4 py-2 text-white">
        Thử lại
      </button>
    </main>
  );
}
