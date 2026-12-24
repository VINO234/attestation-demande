import { valider } from "../../../lib/validation";

export async function POST(request: Request) {
  const corps = await request.json().catch(() => null);
  // Ne jamais faire confiance au navigateur : on revérifie tout ici.
  const demande = {
    nom: String(corps?.nom ?? ""),
    dateNaissance: String(corps?.dateNaissance ?? ""),
    type: String(corps?.type ?? ""),
  };
  const erreurs = valider(demande);
  if (Object.keys(erreurs).length > 0) {
    return Response.json({ erreurs }, { status: 400 });
  }
  const numero = "DEM-" + crypto.randomUUID().slice(0, 8).toUpperCase();
  return Response.json({ numero }, { status: 201 });
}
