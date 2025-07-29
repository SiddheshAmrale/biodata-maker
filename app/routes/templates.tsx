import { useState } from "react";

const templates = [
  { id: 1, name: "Classic White", color: "#fff" },
  { id: 2, name: "Elegant Brown", color: "#bfa16c" },
  { id: 3, name: "Red Border", color: "#e11d48" },
  { id: 4, name: "Blue Center", color: "#2563eb" },
  { id: 5, name: "Pink Girl", color: "#ec4899" },
  { id: 6, name: "Green Theme", color: "#10b981" },
];

export default function Templates() {
  const [selected, setSelected] = useState(1);
  return (
    <main className="max-w-4xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center text-[var(--color-primary)]">Biodata Templates</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {templates.map((tpl) => (
          <div
            key={tpl.id}
            className={`rounded-xl shadow-lg p-4 flex flex-col items-center border-2 transition cursor-pointer ${selected === tpl.id ? 'border-[var(--color-primary)]' : 'border-transparent'}`}
            onClick={() => setSelected(tpl.id)}
          >
            <div className="w-32 h-44 mb-3 flex items-center justify-center rounded bg-gray-50" style={{ background: tpl.color }}>
              {/* Placeholder SVG for template preview */}
              <svg width="60" height="80" viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="5" y="5" width="50" height="70" rx="8" fill="#fff" stroke="#e5e7eb" strokeWidth="2"/>
                <rect x="12" y="20" width="36" height="8" rx="2" fill={tpl.color} />
                <rect x="12" y="32" width="36" height="4" rx="2" fill="#e5e7eb" />
                <rect x="12" y="40" width="24" height="4" rx="2" fill="#e5e7eb" />
                <rect x="12" y="48" width="20" height="4" rx="2" fill="#e5e7eb" />
              </svg>
            </div>
            <span className="font-semibold text-[var(--color-primary)]">{tpl.name}</span>
            {selected === tpl.id && <span className="mt-2 text-xs text-[var(--color-accent)] font-bold">Selected</span>}
          </div>
        ))}
      </div>
    </main>
  );
} 