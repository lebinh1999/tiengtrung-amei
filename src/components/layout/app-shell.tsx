'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { siteConfig } from '@/config/site';
import type { CourseSummary } from '@/types/lesson';

export function AppShell({
  courses,
  children,
}: {
  courses: CourseSummary[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [closed, setClosed] = useState<Record<string, boolean>>({});

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-primary sticky top-0 z-30 flex h-14 items-center gap-3 px-4 text-white shadow">
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Mở/đóng menu"
          aria-expanded={menuOpen}
          aria-controls="sidebar"
          className="rounded px-2 py-1 text-xl hover:bg-white/15 lg:hidden"
        >
          ☰
        </button>
        <Link href="/" className="text-lg font-bold tracking-wide">
          {siteConfig.name}
        </Link>
      </header>

      <div className="flex flex-1">
        {menuOpen && (
          <button
            type="button"
            aria-label="Đóng menu"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          />
        )}
        <nav
          id="sidebar"
          aria-label="Danh sách bài học"
          className={`border-border fixed top-14 bottom-0 left-0 z-20 w-70 overflow-y-auto border-r bg-white p-3 transition-transform lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] lg:translate-x-0 ${
            menuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className={`block rounded-lg px-3 py-2 font-semibold ${
              pathname === '/' ? 'bg-primary/10 text-primary' : 'hover:bg-background'
            }`}
          >
            🏠 Trang chủ
          </Link>
          {courses.map((course) => {
            const groupOpen = !closed[course.id];
            return (
              <div key={course.id}>
                <button
                  type="button"
                  onClick={() => setClosed((c) => ({ ...c, [course.id]: !c[course.id] }))}
                  aria-expanded={groupOpen}
                  className="hover:bg-background mt-2 flex w-full items-center justify-between rounded-lg px-3 py-2 font-semibold"
                >
                  <span>Ôn tập {course.name}</span>
                  <span aria-hidden>{groupOpen ? '▾' : '▸'}</span>
                </button>
                {groupOpen && (
                  <ul className="mt-1 space-y-0.5">
                    {course.lessons.map((l) => {
                      const href = `/${course.id}/bai/${l.id}`;
                      const active = pathname === href;
                      return (
                        <li key={l.id}>
                          <Link
                            href={href}
                            onClick={() => setMenuOpen(false)}
                            aria-current={active ? 'page' : undefined}
                            className={`flex items-baseline gap-2 rounded-lg px-3 py-1.5 text-sm ${
                              active ? 'bg-primary text-white' : 'hover:bg-background'
                            }`}
                          >
                            <span className={active ? 'text-white/80' : 'text-muted'}>
                              Bài {l.id}
                            </span>
                            <span lang="zh-CN" className="truncate">
                              {l.title}
                            </span>
                            {!l.available && (
                              <span className="text-muted ml-auto text-xs">Sắp có</span>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
