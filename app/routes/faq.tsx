import { useState } from "react";

const faqs = [
  {
    q: "Do I need design skills to create a good-looking marriage biodata?",
    a: "No design skills are required. Simply enter your details, choose a template, and your beautiful marriage biodata will be ready to download.",
  },
  {
    q: "Is it possible to include a profile photo in the biodata?",
    a: "Certainly! You can include your profile photo on the first page of your biodata. However, you can only add one photo.",
  },
  {
    q: "Do I need to sign up/register in order to create a biodata?",
    a: "No, signing up/registration is not required. Simply enter your details, select your preferred template, and your marriage biodata will be ready to download.",
  },
  {
    q: "What format will I get my biodata in?",
    a: "We'll provide your marriage biodata as a high-quality PDF, which you can easily download.",
  },
  {
    q: "Is it possible to modify the biodata once it is downloaded?",
    a: "No, it is not possible to modify the existing biodata as of now. You have to again enter the details and download the biodata if you want to modify anything after downloading.",
  },
  {
    q: "Is it possible to include custom fields or custom data in my marriage biodata?",
    a: "Yes, you have the flexibility to personalise your information according to your preferences. You can add new fields or modify existing ones.",
  },
  {
    q: "Do you have templates for different communities?",
    a: "Yes, we offer a wide range of marriage biodata templates designed to suit various communities, including Hindu, Muslim, Sikh, Christian, and more.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(-1);
  return (
    <main className="max-w-2xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center text-[var(--color-primary)]">Frequently Asked Questions</h1>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border rounded-xl bg-white dark:bg-gray-900 shadow">
            <button
              className="w-full text-left px-6 py-4 font-semibold text-[var(--color-primary)] focus:outline-none flex justify-between items-center"
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              {faq.q}
              <span>{open === i ? "-" : "+"}</span>
            </button>
            {open === i && (
              <div className="px-6 pb-4 text-gray-700 dark:text-gray-300 animate-fade-in">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
} 