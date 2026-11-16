/** Repères de cadrage 2026, hors taxes et ajustables selon le périmètre. */
export const RATES = [
	{ label: 'Développement', amount: 600, detail: 'Applications métier, API et migrations' },
	{ label: 'LLMOps', amount: 700, detail: 'Déploiement, évaluation et exploitation de LLM' },
	{ label: 'Cybersécurité avec IA', amount: 750, detail: 'Sécurité applicative, accès et systèmes IA' },
] as const;

export const RATE_SOURCES = [
	{ label: 'Baromètre développeurs Malt 2026', url: 'https://www.malt.fr/t/barometre-tarifs/tech/' },
	{ label: 'Repères MLOps Malt', url: 'https://www.malt.fr/a/freelance/data/mlops-engineer' },
	{ label: 'Baromètre cybersécurité Malt 2026', url: 'https://www.malt.fr/t/barometre-tarifs/tech/expert-cybersecurite' },
] as const;
