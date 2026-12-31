---
title: "Anti-Pépins"
subtitle: "Vérifier un message ou un lien avant de cliquer"
status: "Projet associatif"
role: "Conception et développement · association Biscuits IA"
stack: ["Next.js", "React", "TypeScript", "Zod", "Jest", "LLM cloud (optionnel)"]
summary: "Analyser un lien, un email, un numéro ou un message suspect et évaluer le risque d’arnaque. Des règles de détection d’abord, un modèle de langage en complément."
context: "Phishing, faux support technique, fraude au colis : les arnaques visent un public large, face à des messages de plus en plus crédibles. L’objectif est de permettre à chacun de vérifier un contenu suspect en quelques secondes, sans créer de compte."
challenges: "Détecter sans tout faire reposer sur un modèle : des règles trop rigides laissent passer les nouvelles arnaques, un LLM seul coûte cher et répond moins vite. Les contenus soumis sont sensibles, il faut donc en conserver le moins possible."
solution: "Un moteur de règles analyse liens, emails, numéros et textes. L’IA distante est désactivée par défaut et ne s’active qu’avec des plafonds d’appels configurés. L’application ne conserve ni historique ni soumission, et n’a pas besoin de base de données. Un corpus étiqueté mesure la précision et le rappel : les tests échouent si l’un des deux régresse."
results: "Une application web open source sous licence AGPL-3.0, avec analyse, quiz de sensibilisation et orientation vers les services de signalement."
link: "https://github.com/AlexisTak/Anti-pepins"
linkLabel: "Lire le code"
featured: true
order: 2
---
