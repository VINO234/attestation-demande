import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Demande d’attestation (démo)",
  description: "Projet de démonstration",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="flex min-h-screen flex-col">
        <header className="bg-blue-900 text-white">
          <nav
            aria-label="Navigation principale"
            className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 p-4"
          >
            <Link href="/" className="text-lg font-bold">
              e-Attestation démo
            </Link>
            <Link href="/" className="underline-offset-4 hover:underline">
              Nouvelle demande
            </Link>
          </nav>
        </header>

        {/* children ≈ <slot /> en Vue : la page courante s'affiche ici */}
        <div className="flex-1">{children}</div>

        <footer className="border-t border-gray-300 p-4 text-center text-sm">
          © {new Date().getFullYear()} Kévin Alaye. Projet de démonstration, sans lien avec une
          administration.
        </footer>
      </body>
    </html>
  );
}