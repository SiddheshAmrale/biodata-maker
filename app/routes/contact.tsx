import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold mb-4 text-[var(--color-primary)]">Contact Us</h1>
      <p className="mb-2">For support or queries, email <a href="mailto:sidscho@gmail.com" className="text-blue-600 underline">sidscho@gmail.com</a></p>
      <form
        className="bg-white dark:bg-gray-900 rounded-xl shadow p-6 mt-6 w-full max-w-md flex flex-col gap-4"
        onSubmit={e => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
        <label className="font-medium">Your Email
          <input type="email" required className="mt-1 border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
        </label>
        <label className="font-medium">Message
          <textarea required className="mt-1 border rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" rows={4} />
        </label>
        <button type="submit" className="px-6 py-2 rounded-full bg-[var(--color-primary)] text-white font-semibold shadow hover:bg-[var(--color-secondary)] transition">Send</button>
        {submitted && <div className="text-green-600 font-semibold mt-2">Thank you! We'll get back to you soon.</div>}
      </form>
    </main>
  );
} 