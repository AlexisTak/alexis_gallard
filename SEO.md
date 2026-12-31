# Référencement du portfolio d’Alexis Gallard

## Adresse de référence

Le domaine public est [www.alexis-gallard.fr](https://www.alexis-gallard.fr/). Le domaine sans www y redirige déjà. Avant correction, le HTML et les sitemaps servis sur le .fr indiquaient l’adresse Vercel. La règle dans `vercel.json` redirige uniquement l’ancien hôte `alexisgallard.vercel.app` vers la même page du domaine public. Les URL de prévisualisation restent indépendantes.

La valeur partagée dans `src/lib/origin.mjs` alimente Astro, les balises canoniques, Open Graph, le graphe JSON-LD, le flux RSS et le résumé `llms.txt`. En cas de migration, adapter aussi la règle Vercel et `public/robots.txt`.

## Profil et sources

- L’accueil présente le poste, la ville et la mission actuelle. Les exemples sur le RAG, les agents IA et les modèles sur site sont présents dans le HTML même sans JavaScript.
- [Parcours et CV](https://www.alexis-gallard.fr/a-propos/) est la page de profil. Son balisage `ProfilePage` désigne la personne `/#person`. Les articles et études de cas citent le même auteur et renvoient à cette page.
- Les exemples renvoient aux projets, dépôts et articles correspondants. Conserver les limites des évaluations et les statuts des prototypes lors des mises à jour.
- Lors d’un changement de poste, mettre à jour `src/lib/experience.ts`, les textes de présentation, le résumé de `src/lib/site.ts` et le CV. Vérifier la cohérence avec les profils publics LinkedIn et GitHub.

## Vérification et suivi

1. Lancer `npm run verify`. Le contrôle compare les URL du sitemap au HTML compilé, vérifie les liens internes, l’identité de l’auteur, les titres, le H1, les descriptions, les images de partage et l’exclusion de la 404.
2. En production, vérifier une page profonde sur chaque domaine, la redirection permanente avec conservation du chemin, la réponse HTTP 404 sur une URL inconnue et la disponibilité de `robots.txt`, du sitemap, des images et du CV.
3. Dans [Google Search Console](https://search.google.com/search-console), sélectionner la propriété de domaine `alexis-gallard.fr` ou le préfixe exact `https://www.alexis-gallard.fr/`. Vérifier la propriété si nécessaire. Soumettre [sitemap-index.xml](https://www.alexis-gallard.fr/sitemap-index.xml).
4. Inspecter l’accueil, le parcours et les études de cas Biscuits Focus et Anti-Pépins. Comparer la canonique déclarée à celle retenue par Google après réexploration. Tester aussi le [profil dans le test des résultats enrichis](https://search.google.com/test/rich-results).
5. Comparer les impressions et les clics des 28 jours suivant la réindexation aux 28 jours précédents. Distinguer les recherches de nom (« Alexis Gallard », avec ou sans « IA ») des recherches métier (« Tech Lead IA Poitiers », « LLMOps », « RAG »). Tenir compte du transfert de trafic depuis l’ancien domaine. Suivre séparément le rapport sur les fonctionnalités d’IA générative s’il est disponible.

Une page doit être indexée et autoriser les extraits pour être éligible aux fonctionnalités d’IA de Google. Aucun fichier complémentaire ne garantit une citation. Voir les recommandations de Google sur [la recherche générative](https://developers.google.com/search/docs/appearance/ai-features), [les pages de profil](https://developers.google.com/search/docs/appearance/structured-data/profile-page) et [les URL canoniques](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).
