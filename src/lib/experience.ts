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
		role: 'Lead Consultant IA · Tech Lead',
		place: 'Randstad Digital',
		start: '2026-09',
		note: 'Missions pour un opérateur télécom',
		points: [
			"Modernisation applicative : pilotage technique d'une migration de .NET / Blazor vers Angular et Java / Spring Boot ; architecture cible, stratégie de migration et qualité du code.",
			"CRM interne : contribution à la conception d'une architecture Next.js / Quarkus et à la définition du socle technique, des intégrations et de l'industrialisation CI/CD.",
			"IA générative dans le cycle de développement : analyse du legacy, assistance à la migration, documentation, cadrage de workflows agentiques et de harnais IA.",
			"Revues d'architecture et de code, priorisation technique, accompagnement des développeurs et coordination avec les interlocuteurs métier.",
		],
	},
	{
		id: 'independant',
		role: 'Développeur Full Stack Senior · AI Engineer',
		place: 'Indépendant',
		start: '2022-04',
		end: '2026-08',
		note: 'Activité à temps plein à partir de février 2023',
		points: [
			"Conception et développement d'applications web et desktop : architecture, API REST / GraphQL, tests, déploiement et exploitation.",
			'Services Java, Python et Node.js ; frontends Angular et React / Next.js ; microservices Go et composants Rust.',
			"IA appliquée : déploiement de LLM open source, RAG, fine-tuning LoRA, agents et automatisation de workflows métier ; audit d'infrastructures IA.",
			'Sécurité applicative et IAM : audits OWASP, authentification forte, gestion des secrets, durcissement Linux et conteneurs.',
			'Industrialisation Docker / Kubernetes et CI/CD.',
		],
	},
	{
		id: 'emmaus',
		role: 'Développeur Full Stack',
		place: 'Emmaüs Ruffec',
		start: '2014-10',
		end: '2023-01',
		note: "Derniers mois en parallèle du lancement de l'activité indépendante",
		points: [
			"Développement et maintenance d'applications métier web et desktop destinées aux besoins internes.",
			"Interfaces React / Next.js, API Node.js et PHP, authentification et droits d'accès.",
			'Bases PostgreSQL, MySQL, MongoDB et Redis ; Docker, CI/CD et mise en production.',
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
