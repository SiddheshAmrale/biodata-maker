import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[80vh] bg-[var(--color-bg)] px-4">
      <section className="text-center max-w-2xl mx-auto py-16">
        <div className="flex flex-col items-center gap-6">
          <div className="w-24 h-24 mb-4">
            {/* Modern SVG illustration */}
            <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="8" y="16" width="80" height="64" rx="12" fill="var(--color-primary)"/>
              <rect x="20" y="28" width="56" height="40" rx="8" fill="white"/>
              <circle cx="48" cy="48" r="10" fill="var(--color-accent)"/>
              <rect x="32" y="60" width="32" height="4" rx="2" fill="var(--color-secondary)"/>
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--color-primary)] mb-2">The Ultimate Marriage Biodata Maker</h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 mb-6">Create beautiful, customizable marriage biodata in just a few clicks. Choose from elegant templates, add your details, and download a perfect PDF—no sign-up required.</p>
          <a href="/create" className="inline-block px-8 py-3 rounded-full bg-[var(--color-primary)] text-white font-semibold text-lg shadow-lg hover:bg-[var(--color-secondary)] transition">Create My Biodata</a>
        </div>
      </section>
    </main>
  );
}
