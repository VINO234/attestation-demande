import Link from "next/link";
import { Suspense } from "react";

type Props = { searchParams: Promise<{ numero?: string }> };

// Composant serveur (SSR) : il lit l'adresse et produit le HTML côté serveur.
async function Resultat({ searchParams }: Props) {
  const { numero } = await searchParams;
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">{numero ? "Demande envoyée" : "Aucune demande"}</h1>
      {numero && <p>Numéro de suivi : <strong>{numero}</strong></p>}
    </>
  );
}

export default function Confirmation({ searchParams }: Props) {
  return (
    <main className="mx-auto max-w-md p-6">
      <Suspense fallback={<p>Chargement…</p>}>
        <Resultat searchParams={searchParams} />
      </Suspense>
      <Link href="/" className="mt-6 inline-block underline">Faire une autre demande</Link>
    </main>
  );
}
