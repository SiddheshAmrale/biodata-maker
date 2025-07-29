const articles = [
  {
    title: "Red bordered Marriage Biodata Format | Biodata for Marriage",
    desc: "A classic red-bordered template for a traditional look. Perfect for those who want a bold and elegant biodata.",
  },
  {
    title: "Popular Marriage Biodata Format | Biodata for Marriage",
    desc: "Our most popular format, loved for its clean design and easy readability. Suitable for all communities.",
  },
  {
    title: "Elegantly designed Marriage Biodata Format | Biodata for Marriage",
    desc: "An elegantly crafted template with a modern touch. Make a great first impression with this design.",
  },
  {
    title: "Sample marriage biodata template in word format",
    desc: "Download a sample marriage biodata in Word format for easy editing and customization.",
  },
];

export default function Blog() {
  return (
    <main className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center text-[var(--color-primary)]">Blog & Articles</h1>
      <div className="grid gap-8 md:grid-cols-2">
        {articles.map((a, i) => (
          <div key={i} className="bg-white dark:bg-gray-900 rounded-xl shadow p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-semibold text-[var(--color-primary)] mb-2">{a.title}</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">{a.desc}</p>
            </div>
            <a href="#" className="text-[var(--color-accent)] font-semibold hover:underline self-end">Read More</a>
          </div>
        ))}
      </div>
    </main>
  );
} 