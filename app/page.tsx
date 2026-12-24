"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { TYPES, valider, type Demande, type Erreurs } from "../lib/validation";

const champ = "mt-1 w-full rounded border border-gray-500 bg-white p-2 text-black";

export default function Accueil() {
  const router = useRouter();
  // useState ≈ ref() de Vue, mais on modifie la valeur avec la fonction "set".
  const [demande, setDemande] = useState<Demande>({ nom: "", dateNaissance: "", type: "" });
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [echec, setEchec] = useState("");
  const [envoi, setEnvoi] = useState(false);

  // value + onChange ≈ v-model
  function modifier(cle: keyof Demande, valeur: string) {
    setDemande({ ...demande, [cle]: valeur });
  }

  async function envoyer(e: FormEvent) {
    e.preventDefault(); // ≈ @submit.prevent
    const trouvees = valider(demande);
    setErreurs(trouvees);
    setEchec("");
    if (Object.keys(trouvees).length > 0) return;

    setEnvoi(true);
    try {
      const reponse = await fetch("/api/demandes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(demande),
      });
      if (!reponse.ok) throw new Error();
      const { numero } = await reponse.json();
      router.push(`/confirmation?numero=${encodeURIComponent(numero)}`);
    } catch {
      setEchec("L’envoi a échoué. Vérifiez votre connexion puis réessayez.");
      setEnvoi(false);
    }
  }

  // Attributs d'accessibilité communs aux trois champs
  const a11y = (cle: keyof Demande) => ({
    id: cle,
    value: demande[cle],
    className: champ,
    "aria-invalid": Boolean(erreurs[cle]),
    "aria-describedby": erreurs[cle] ? `${cle}-erreur` : undefined,
  });

  // ≈ v-if
  const erreur = (cle: keyof Demande) =>
    erreurs[cle] && (
      <p id={`${cle}-erreur`} role="alert" className="mt-1 text-sm text-red-700 dark:text-red-400">
        {erreurs[cle]}
      </p>
    );

  return (
    <main className="mx-auto max-w-md p-6">
      <p className="text-sm">Projet de démonstration, données fictives uniquement.</p>
      <h1 className="mt-2 mb-6 text-2xl font-bold">Demander une attestation</h1>

      <form onSubmit={envoyer} noValidate className="space-y-4">
        <div>
          <label htmlFor="nom">Nom complet</label>
          <input {...a11y("nom")} autoComplete="name" onChange={(e) => modifier("nom", e.target.value)} />
          {erreur("nom")}
        </div>
        <div>
          <label htmlFor="dateNaissance">Date de naissance</label>
          <input {...a11y("dateNaissance")} type="date" onChange={(e) => modifier("dateNaissance", e.target.value)} />
          {erreur("dateNaissance")}
        </div>
        <div>
          <label htmlFor="type">Type d’attestation</label>
          <select {...a11y("type")} onChange={(e) => modifier("type", e.target.value)}>
            <option value="">Choisir…</option>
            {TYPES.map((t) => (
              <option key={t}>{t}</option> // key ≈ :key avec v-for
            ))}
          </select>
          {erreur("type")}
        </div>
        {echec && <p role="alert">{echec}</p>}
        <button disabled={envoi} className="w-full rounded bg-blue-800 p-3 font-semibold text-white disabled:opacity-60">
          {envoi ? "Envoi en cours…" : "Envoyer ma demande"}
        </button>
      </form>
    </main>
  );
}
