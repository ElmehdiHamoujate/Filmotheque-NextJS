import { readFileSync } from 'fs';
import { join } from 'path';

export async function GET() {
// construre le chemin vers le fichier JSON
  const chemin = join(process.cwd(), 'public', 'films.json');

  // lire le contenu du fichier JSON
  const contenu = readFileSync(chemin, 'utf-8');

    // convertir le contenu en objet JS
  const films = JSON.parse(contenu);

    // retourner la réponse au format JSON
    return Response.json(films);
}