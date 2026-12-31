---
title: "Biscuits Focus"
subtitle: "Plateforme LLMOps / MLOps on-premise"
role: "Conception et développement · projet personnel"
stack: ["Python", "FastAPI", "Next.js", "RAG (Chroma)", "LoRA / QLoRA", "Ollama", "GGUF", "Docker"]
summary: "Spécialiser, évaluer et déployer des modèles de langage sur sa propre infrastructure, avec un registre versionné, une isolation par projet et une traçabilité des décisions."
context: "Un modèle généraliste ne connaît ni le vocabulaire ni les règles d’un métier, et certaines données ne peuvent pas partir chez un fournisseur externe. Biscuits Focus réunit au même endroit les étapes nécessaires pour spécialiser un modèle et le servir sur site."
challenges: "Garder chaque projet isolé, savoir quelle version d’un modèle est en service et pourquoi, et comparer un modèle spécialisé à son point de départ avant de le déployer. Le RAG doit aussi résister aux instructions malveillantes glissées dans les documents."
solution: "La chaîne part d’un jeu de données, entraîne un adaptateur LoRA / QLoRA, évalue le comportement du modèle, puis l’exporte au format GGUF pour Ollama. Une API FastAPI et une console Next.js pilotent l’ensemble. Côté gouvernance : registre de modèles versionné, circuit d’approbation, quotas et journal d’audit chaîné par hash."
results: "La plateforme couvre la chaîne complète, du jeu de données au modèle servi par Ollama, et bloque par défaut les appels sortants. Un test vérifie qu’une instruction cachée dans un document ne détourne pas le modèle. Le modèle d’embedding a été choisi après comparaison sur un jeu de requêtes : 91,7 % de bons premiers résultats, sur un petit corpus."
link: "https://github.com/AlexisTak/plateforme-LLMOps"
linkLabel: "Lire le code"
featured: true
order: 1
---
