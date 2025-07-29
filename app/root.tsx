import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Create beautiful, customizable marriage biodata in just a few clicks. Choose from elegant templates, add your details, and download a perfect PDF—no sign-up required." />
        <meta name="keywords" content="marriage biodata, biodata maker, wedding biodata, matrimonial, pdf, template, create, download" />
        <meta name="author" content="Biodata Maker" />
        <link rel="icon" href="/favicon.ico" />
        {/* Google Analytics Placeholder */}
        {/* <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
        <script>
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XXXXXXXXXX');
        </script> */}
        <Meta />
        <Links />
      </head>
      <body>
        <header className="w-full bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
          <div className="container mx-auto flex items-center justify-between py-3 px-4">
            <a href="/" className="flex items-center gap-2">
              {/* Logo SVG */}
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="18" cy="18" r="18" fill="var(--color-primary)" />
                <path d="M12 24C12 19 24 19 24 24" stroke="var(--color-secondary)" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="18" cy="15" r="4" fill="var(--color-accent)" />
              </svg>
              <span className="font-bold text-xl text-[var(--color-primary)] tracking-tight">Biodata Maker</span>
            </a>
            <nav className="flex gap-6 text-[var(--color-text)] font-medium">
              <a href="/" className="hover:text-[var(--color-primary)]">Home</a>
              <a href="/create" className="hover:text-[var(--color-primary)]">Create</a>
              <a href="/templates" className="hover:text-[var(--color-primary)]">Templates</a>
              <a href="/blog" className="hover:text-[var(--color-primary)]">Blog</a>
              <a href="/faq" className="hover:text-[var(--color-primary)]">FAQ</a>
              <a href="/privacy" className="hover:text-[var(--color-primary)]">Privacy</a>
              <a href="/contact" className="hover:text-[var(--color-primary)]">Contact</a>
            </nav>
          </div>
        </header>
        <main className="min-h-[calc(100vh-64px)]">
          {children}
        </main>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
