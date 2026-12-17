import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-3xl font-bold">404 - Không tìm thấy trang</h1>
      <Link href="/" className="text-primary underline">
        Về trang chủ
      </Link>
    </main>
  );
}
