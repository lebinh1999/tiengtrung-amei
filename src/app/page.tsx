import { siteConfig } from '@/config/site';

export default function HomePage() {
  return (
    <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 p-6">
      <section className="from-primary to-primary-dark rounded-2xl bg-gradient-to-br p-8 text-white shadow-lg">
        <h1 className="mb-2 text-2xl font-bold">{siteConfig.name}</h1>
        <p className="opacity-90">{siteConfig.description}</p>
      </section>
    </main>
  );
}
