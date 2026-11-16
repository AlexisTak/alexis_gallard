/**
 * Parcours professionnel, source unique.
 *
 * Les dates alimentent la frise et le compteur d'expérience. Le compteur est
 * aussi recalculé dans le navigateur : une compilation statique ne doit pas
 * figer l'ancienneté jusqu'au prochain déploiement.
 */

export interface Job {
	/** Identifiant stable : le texte affiché change, pas lui. */
	id: string;
	role: string;
	place: string;
	/** Repère AAAA-MM, comme sur le CV. */
	start: string;
	/** Absent tant que le poste est en cours. */
	end?: string;
	/** Explique un chevauchement : deux postes tenus ensemble, ou une transition. */
	note?: string;
	points: string[];
}

export const EXPERIENCE: Job[] = [
	{
		id: 'randstad',
		role: 'Lead Consultant · Lead Développeur',
		place: 'Randstad Digital',
		start: '2026-09',
		note: 'Conseil et pilotage technique chez les clients',
		points: [
			"Conseil et pilotage technique auprès des clients : architecture logicielle, sécurité applicative et intégration de l'IA.",
			"Cadrage des besoins, revues de code et d'architecture, accompagnement des équipes de développement.",
		],
	},
	{
		id: 'orange-muse',
		role: 'Développeur et architecte Fullstack Java / Angular',
		place: 'Mission télécom via Randstad Digital',
		start: '2026-09',
		end: '2026-10',
		note: 'Migration applicative menée en autonomie',
		points: [
			"Migration d'une application métier C#/.NET vers Java 21, Quarkus et Angular, de l'analyse de l'existant à l'implémentation full-stack.",
			"Contrôle de la parité fonctionnelle et visuelle par comparaison à l'existant, avec tests d'intégration et de sécurité.",
			'Livraison progressive avec contrat OpenAPI, conteneurisation Docker et CI/CD.',
		],
	},
	{
		id: 'independant',
		role: 'Développeur Fullstack Senior · AI Engineer',
		place: 'Indépendant',
		start: '2022-04',
		end: '2026-08',
		note: 'Activité à temps plein à partir de février 2023',
		points: [
			"Architecture logicielle, analyse des besoins clients, conception d'API REST et développement Fullstack, avec tests unitaires et d'intégration.",
			"Déploiement de solutions d'IA open source en entreprise, réduisant la dépendance et les coûts liés aux LLM propriétaires.",
			'Agents IA et workflows automatisés ; hébergement et optimisation de modèles locaux selon les contraintes matérielles.',
			"Audits de code, d'architecture et de sécurité applicative : authentification, gestion des secrets et durcissement Linux / Docker.",
		],
	},
	{
		id: 'emmaus',
		role: 'Développeur Fullstack',
		place: 'Emmaüs Ruffec',
		start: '2014-10',
		end: '2023-01',
		note: "Derniers mois en parallèle du lancement de l'activité indépendante",
		points: [
			'Frontend JavaScript/TypeScript (React, Next.js, TailwindCSS) : responsive, SEO technique, accessibilité.',
			'Backend Node.js (Express, NestJS) et PHP : API REST/GraphQL, authentification JWT/OAuth.',
			'Conception et optimisation de bases PostgreSQL, MySQL, MongoDB, Redis.',
			'Cloud et DevOps : Docker, CI/CD, Linux, Nginx, Vercel, Supabase ; déploiement et maintenance en production.',
		],
	},
	{
		id: 'auto-ecole',
		role: 'Assistant technique',
		place: 'Auto École Solidaire',
		start: '2016-02',
		end: '2022-09',
		note: 'Poste tenu en parallèle du poste chez Emmaüs Ruffec',
		points: [
			"Conception et maintenance de l'intranet de l'association.",
			'Support et formation des équipes aux outils informatiques ; gestion des dossiers bénéficiaires.',
		],
	},
];

const short = (value: string) => value.split('-').reverse().join('/');
const year = (value: string) => value.split('-')[0];

/** Nombre de mois entre deux repères AAAA-MM ; la date du jour fait office de fin. */
function monthsBetween(start: string, end?: string, today = new Date()) {
	const [startYear, startMonth] = start.split('-').map(Number);
	const [endYear, endMonth] = end
		? end.split('-').map(Number)
		: [today.getFullYear(), today.getMonth() + 1];
	return (endYear - startYear) * 12 + (endMonth - startMonth);
}

/** « 8 ans 3 mois » — ce qu'un recruteur cherche et que deux dates l'obligent
    sinon à calculer de tête. */
export function formatDuration(start: string, end?: string, today = new Date()) {
	const total = Math.max(monthsBetween(start, end, today), 1);
	const years = Math.floor(total / 12);
	const months = total % 12;
	const parts: string[] = [];
	if (years > 0) parts.push(`${years} an${years > 1 ? 's' : ''}`);
	if (months > 0) parts.push(`${months} mois`);
	return parts.join(' ');
}

/** Un poste en cours n'a pas de borne de fin : « → aujourd'hui » laisserait
    croire à une date qui n'existe pas. */
export function formatPeriod(start: string, end?: string) {
	return end ? `${short(start)} → ${short(end)}` : `Depuis ${short(start)}`;
}

/* Trié par date de fin décroissante, le poste en cours d'abord : c'est l'ordre
   qu'on attend d'une frise, et il reste juste si un poste est ajouté. */
export const jobs = [...EXPERIENCE]
	.sort(
		(a, b) => (b.end ?? '9999').localeCompare(a.end ?? '9999') || b.start.localeCompare(a.start),
	)
	.map((job) => ({
		...job,
		period: formatPeriod(job.start, job.end),
		duration: formatDuration(job.start, job.end),
		startYear: year(job.start),
		endYear: job.end ? year(job.end) : undefined,
		current: !job.end,
	}));

const debut = EXPERIENCE.reduce((plusAncien, job) => (job.start < plusAncien ? job.start : plusAncien), EXPERIENCE[0].start);

/** Année du tout premier poste. */
export const careerStartYear = year(debut);

/** Années complètes depuis le premier poste, incrémentées chaque octobre. */
export function careerYearsAt(today = new Date()) {
	return Math.max(Math.floor(monthsBetween(debut, undefined, today) / 12), 0);
}

/** Valeur de repli générée à la compilation pour les visiteurs sans JavaScript. */
export const careerYears = careerYearsAt();

/** Retrouve un poste par son identifiant, pour les phrases qui en citent un. */
export const jobById = (id: string) => {
	const job = jobs.find((entry) => entry.id === id);
	if (!job) throw new Error(`Poste inconnu : ${id}`);
	return job;
};
