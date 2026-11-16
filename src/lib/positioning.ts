/** Texte éditorial partagé entre l'accueil et la page parcours. */
const headline = ['Vos applications métier,', 'modernisées et sécurisées,', 'de la conception à la production.'] as const;

export const positioning = {
	headingParts: headline,
	heading: headline.join(' '),
	subtitle: 'Je suis Alexis Gallard, développeur full-stack senior et lead consultant. J’interviens sur vos applications métier, vos migrations et vos projets d’IA appliquée, avec une attention constante à la sécurité et à la transmission.',
	about: [
		'Je suis Alexis Gallard, développeur full-stack senior et lead consultant. J’accompagne les entreprises qui veulent créer un outil métier, moderniser une application existante, sécuriser leurs accès ou intégrer l’IA à leurs processus. Mon rôle : traduire votre besoin en décisions techniques compréhensibles, puis en un outil que votre équipe peut utiliser et faire évoluer.',
		'Je relie le développement web, la sécurité applicative et l’IA pour traiter le projet dans son ensemble. Ma mission récente de migration C#/.NET vers Java et Angular a renforcé cette approche : comprendre l’existant, définir une cible, vérifier la parité et avancer par livraisons contrôlées. Avant de choisir une technologie, nous clarifions le problème et les critères de réussite.',
		'Les solutions souveraines et open source occupent une place importante dans mon travail. Je vous aide à arbitrer entre confidentialité, budget et contraintes d’exploitation, pour choisir un hébergement et des composants adaptés à votre situation.',
		'Je suis aussi fondateur de Biscuits IA, une association qui démocratise l’IA auprès des associations, des TPE et des collectivités. Cet engagement nourrit ma façon de travailler : expliquer clairement, partir des usages et transmettre les connaissances. Basé à Poitiers, je travaille à distance et peux me déplacer selon le contexte de la mission. Mon objectif est de vous laisser un outil utile, documenté et une équipe capable de le reprendre.',
	],
	reasons: [
		{ title: 'Un interlocuteur qui relie tout le projet.', text: 'Application, architecture, sécurité et déploiement : je prends en compte leurs dépendances dès le cadrage. Vous avancez avec une vision d’ensemble et des arbitrages expliqués.', proof: 'Voir mon parcours de développement et de migration applicative.', href: '/a-propos/' },
		{ title: 'Vos données et vos choix restent au centre.', text: 'Je compare les options d’hébergement, les modèles et les composants selon vos contraintes. L’open source et l’auto-hébergement sont des options concrètes, avec leurs coûts et leurs limites.', proof: 'Une démarche portée aussi par mon engagement dans Biscuits IA.', href: '/projets/biscuits-ia/' },
		{ title: 'Vous pouvez comprendre, vérifier et reprendre.', text: 'Périmètre explicite, critères de validation et documentation font partie du travail. Vous pouvez suivre les décisions et préparer la suite avec votre équipe.', proof: 'Des décisions d’architecture documentées dans le dépôt Zero-Secret.', href: 'https://github.com/AlexisTak/zero-secret' },
	],
} as const;
