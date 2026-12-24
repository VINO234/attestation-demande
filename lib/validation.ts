export const TYPES = ["Attestation de résidence", "Attestation d’inscription"] as const;

export type Demande = { nom: string; dateNaissance: string; type: string };
export type Erreurs = Partial<Record<keyof Demande, string>>;

export function valider(d: Demande): Erreurs {
  const erreurs: Erreurs = {};
  if (d.nom.trim().length < 2) erreurs.nom = "Saisissez votre nom complet.";
  const date = new Date(d.dateNaissance);
  if (Number.isNaN(date.getTime()) || date > new Date())
    erreurs.dateNaissance = "Saisissez une date de naissance passée.";
  if (!TYPES.some((t) => t === d.type)) erreurs.type = "Choisissez un type d’attestation.";
  return erreurs;
}
