import type { Metadata } from "next";
import "./globals.css";
import ThemeScript from "./components/ThemeScript";
import ThemeToggle from "./components/ThemeToggle";
import { companies } from "@/data/companies";

export const metadata: Metadata = {
  title: "Humanoid Index — Tracking every humanoid robot company on the planet",
  description: "The definitive directory of humanoid robotics companies. 84 companies, $14.2B+ funding, 18 countries. Updated weekly.",
  openGraph: {
    title: "Humanoid Index",
    description: "Tracking every humanoid robot company on the planet.",
    url: "https://humanoidindex.org",
    siteName: "Humanoid Index",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Humanoid Index",
    description: "Tracking every humanoid robot company on the planet.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <nav>
          <div className="nav-inner">
            <a href="/" className="nav-logo">
              <span className="icon">&#9670;</span> Humanoid Index
            </a>
            <ul className="nav-links">
              <li><a href="/companies">Companies</a></li>
              <li><a href="/compare">Compare</a></li>
              <li><a href="/reports">Reports</a></li>
              <li><a href="/api">API</a></li>
            </ul>
            <div className="nav-right">
              <ThemeToggle />
              <button className="nav-cta">Subscribe</button>
            </div>
          </div>
        </nav>
        {children}
        <footer>
          <div className="footer-inner">
            <ul className="footer-links">
              <li><a href="/about">About</a></li>
              <li><a href="/api">API</a></li>
              <li><a href="/advertise">Advertise</a></li>
              <li><a href="/submit">Submit a Company</a></li>
            </ul>
            <div className="footer-copy">&copy; 2026 Helixis &middot; Humanoid Index</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
