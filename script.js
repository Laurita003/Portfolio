document.addEventListener("DOMContentLoaded", () => {
    // 0. Optionnel : injecter ta clé Web3Forms ici si tu ne veux pas la laisser en clair dans index.html
    const web3FormsKeyInput = document.getElementById("web3forms-access-key");
    const WEB3FORMS_ACCESS_KEY = ""; // Colle ta clé ici si tu veux l'injecter via JS
    if (web3FormsKeyInput && WEB3FORMS_ACCESS_KEY) {
        web3FormsKeyInput.value = WEB3FORMS_ACCESS_KEY;
    }

    // 1. Leuchtender Cursor-Effekt (Spotlight) einrichten
    const cursorGlow = document.createElement("div");
    cursorGlow.id = "cursor-glow";
    document.body.appendChild(cursorGlow);

    window.addEventListener("mousemove", (e) => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    });

    // 2. Dark / Light Mode Umschalter mit Speicherfunktion (LocalStorage)
    const themeToggle = document.getElementById("theme-toggle");
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem("theme") || "dark";
    htmlElement.setAttribute("data-theme", savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener("click", () => {
        const currentTheme = htmlElement.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";

        htmlElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        themeToggle.textContent = theme === "dark" ? "🌙" : "☀️";
    }

    // 2b. Sprachumschalter (DE / FR / EN) mit LocalStorage
    const translations = {
        de: {
            closeLabel: "Schließen",
            liveDemo: "Live-Demo",
            github: "GitHub",
            gitlab: "GitLab",
            ui: {
                navAbout: "Über mich",
                navStory: "Meine Story",
                navFocus: "Fokus",
                navSkills: "Kompetenzen",
                navProjects: "Projekte",
                navContact: "Kontakt",
                heroBadge: "RPTU Kaiserslautern-Landau · B.Sc. Informatik",
                heroSubtitle: "<strong>Softwareentwicklung</strong>, <strong>KI &amp; Machine Learning</strong> — mit analytischem Blick und Freude an sauberem Code",
                btnProjects: "Projekte ansehen",
                btnCv: "📄 Lebenslauf herunterladen",
                btnContact: "Kontakt",
                aboutTitle: "Über mich",
                aboutP1: "<strong>Softwareentwicklung</strong> und <strong>Künstliche Intelligenz</strong> sind meine Leidenschaft! Als Informatikstudentin im 5. Semester an der RPTU Kaiserslautern-Landau (Schwerpunkt <em>Intelligent Systems</em>) verbinde ich fundierte Konzepte aus OOP, Algorithmen, Datenstrukturen und Mathematik direkt mit der praktischen Umsetzung.",
                aboutP2: "Ob REST-APIs mit Java und Spring Boot, Web-Anwendungen mit React oder KI-gestützte Tools in Python: Mir ist wichtig, wartbaren, getesteten und nutzerfreundlichen Code zu schreiben. Durch mein Engagement bei <strong>JustCode KL</strong>, das <em>Programmierpraktikum</em> und Teamprojekte bringe ich Struktur, Teamgeist und schnelle Auffassungsgabe in jedes Projekt ein.",
                storyTitle: "Hinter den Kulissen: Meine Story",
                storyLead: "✨ Von Jaunde nach Kaiserslautern: Eine Reise aus Ausdauer, Neugier und Begeisterung für Softwareentwicklung & KI.",
                step1Title: "Die Wurzeln",
                step1Text: "Meine Geschichte beginnt in Jaunde (Kamerun), wo ich gelernt habe, dass man mit Entschlossenheit, Neugier und Offenheit jede Grenze überwinden kann.",
                step2Title: "Der Sprung",
                step2Text: "Der Schritt nach Deutschland und der erfolgreiche Erwerb des <strong>DSH-3-Zertifikats</strong> (C1-Niveau) zeigten mir, dass Sprache und Kultur keine Barrieren, sondern Brücken sind.",
                step3Title: "Software, KI & Analytik",
                step3Text: "In der Informatik reizt mich das Zusammenspiel aus <strong>Softwareentwicklung</strong> (Architektur, APIs, Tests, Teamarbeit) sowie <strong>KI, Machine Learning</strong> und mathematischer Klarheit.",
                step4Title: "Struktur, Design & Ausgleich",
                step4Text: "Ich schätze sauberen Code und klare Oberflächen — im Alltag finde ich meinen Ausgleich beim Lesen, Sport, Reisen oder beim Kochen (wie beim <em>Tortellini Timer</em>).",
                storyQuote: "« Saubere Softwarearchitektur und analytisches Denken schaffen stabile Systeme — und mit KI und gutem Design entstehen Ideen mit echtem Mehrwert. »",
                storyAuthor: "— Meine Philosophie",
                focusTitle: "Fokus & Fachbereiche",
                focus1Title: "💻 Softwareentwicklung & Architekturen",
                focus1Desc: "Praxisnahe Entwicklung von Backend- und Web-Anwendungen mit <strong>Java, Spring Boot, REST-APIs und React</strong> — inklusive OOP, Datenstrukturen, Nebenläufigkeit, Unit-/Integrationstests und Debugging.",
                focus2Title: "🤖 KI, Machine Learning & Mathematik",
                focus2Desc: "Entwicklung intelligenter Anwendungen (z. B. LLM-gestützte Werkzeuge wie <em>Lumina Code KI</em>) auf Basis solider mathematischer Grundlagen und numerischer Modelle in Python (NumPy, Pandas, Matplotlib).",
                focus3Title: "🤝 Agile Teams & Community",
                focus3Desc: "Erfahrung in agilen Teamprojekten, Versionskontrolle (Git, GitLab, GitHub) und aktivem Austausch bei <strong>JustCode KL</strong> — beim gemeinsamen Programmieren, Klären von Schnittstellen und Unterstützen anderer.",
                skillsTitle: "Kompetenzen & Technologien",
                skill1Title: "Softwareentwicklung & Backend",
                skill2Title: "Web & Frontend",
                skill3Title: "KI, ML & Daten",
                skill4Title: "Datenbanken & Tools",
                projectsTitle: "Projekte",
                filterAll: "Alle",
                filterJava: "Software & Backend",
                filterWeb: "Web",
                filterAiMath: "KI & Python",
                proj1Desc: "Ein intelligenter, KI-gestützter Code-Mentor für interaktive Code-Analyse, Fehlererklärung und Lernreflexion mit Mehrsprachigkeit und Chat-Historie.",
                proj2Desc: "Full-Stack-Anwendung (Web & Mobile) zur Essensplanung mit REST-API, Datenbankanbindung, Dokumentation und Koordination im agilen Team.",
                proj3Desc: "Ein interaktives visuelles Gedächtnisspiel zur Förderung der räumlichen Merkfähigkeit mit steigenden Schwierigkeitsstufen und dynamischer Raster-Generierung.",
                proj4Desc: "Interaktive Pomodoro- und Küchen-Timer-Webanwendung mit Aufgabenverwaltung, Musikplayer, Statistiken und LocalStorage-Datenhaltung.",
                proj5Desc: "Automatisiertes Ticketverwaltungssystem mit thread-sicherer Verarbeitung paralleler Käufe, Warteschlange und dynamischer Ticketfreigabe.",
                proj6Desc: "Ein interaktives Zahlenratespiel mit verschiedenen Schwierigkeitsgraden, intelligenter Eingabevalidierung, Versuchshistorie und direktem Replay-Modus.",
                contactTitle: "Kontakt",
                contactText: "Sie suchen Unterstützung in der Softwareentwicklung, im Web-/Backend-Bereich oder im Umfeld von KI und Daten? Schreiben Sie mir gerne eine Nachricht:",
                formName: "Name",
                formNamePh: "Ihr Name",
                formEmail: "E-Mail",
                formEmailPh: "ihre.email@example.com",
                formSubject: "Betreff",
                formSubjectPh: "Worum geht es?",
                formMessage: "Nachricht",
                formMessagePh: "Ihre Nachricht...",
                formSubmit: "Nachricht senden",
                footerRights: "© 2026 Laurita Elsa Kenfack. Alle Rechte vorbehalten."
            },
            projects: {
                "Lumina Code KI": {
                    title: "Lumina Code KI — Intelligenter Code-Mentor mit LLM",
                    desc: "Entwickelt mit Python, Streamlit und der Groq API. Ein KI-gestützter Code-Mentor für Code-Analyse, Lernreflexion und pädagogische Erklärungen mit mehrsprachiger Oberfläche, dynamischem Day/Night-Modus und Chat-Historie.",
                    links: `
                        <a href="https://lumina-code-ki-blzuvybngvappdnuwgyypna.streamlit.app/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live-Demo</a>
                        <a href="https://github.com/Laurita003/lumina-code-ki" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub</a>
                    `
                },
                "Memory Matrix": {
                    title: "Memory Matrix — Visuelles Gedächtnisspiel",
                    desc: "Entwickelt mit purem HTML, CSS und JavaScript. Dieses Projekt implementiert ein dynamisches Raster, das das räumliche Gedächtnis des Benutzers testet und verbessert, mit einer strengen Zustandsverwaltung und progressiven Schwierigkeitsstufen.",
                    links: `
                        <a href="https://laurita003.github.io/Memory-Matrix/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live-Demo</a>
                        <a href="https://github.com/Laurita003/Memory-Matrix" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub</a>
                    `
                },
                "Tortellini Timer": {
                    title: "Tortellini Timer — Pomodoro & Aufgabenverwaltung",
                    desc: "Eine interaktive Webanwendung zur genauen Messung von Koch- und Produktivitätszeiten. Sie integriert einen präzisen Timer, eine Aufgabenliste und Datenspeicherung über den LocalStorage des Browsers.",
                    links: `
                        <a href="https://laurita003.github.io/Tortellini-Timer/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live-Demo</a>
                        <a href="https://github.com/Laurita003/Tortellini-Timer" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub</a>
                    `
                },
                "Smart Mensa": {
                    title: "Smart Mensa — RPTU Agile Anwendung",
                    desc: "Full-Stack-Anwendung, die in einem universitären Team mit Java (Spring Boot), React und MySQL entwickelt wurde. Ermöglicht das Abrufen der Speisepläne der Mensa Kaiserslautern und die reibungslose Verwaltung von Lieblingsgerichten.",
                    links: `
                        <a href="https://gitlab.rhrk.uni-kl.de/ruw43piz/smart-mensa" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitLab</a>
                    `
                },
                "Ticketverkauf (Java)": {
                    title: "Ticketverkauf — Java-Ticketverwaltungssystem",
                    desc: "Ticketverkauf- und Verwaltungssystem in purem Java. Die Architektur legt den Schwerpunkt auf nebenläufige Programmierung (Multithreading) und die Sicherheit gemeinsam genutzter Speicherdaten.",
                    links: `
                        <a href="https://github.com/Laurita003/Ticketverkauf" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub</a>
                    `
                },
                "Number Guessing Game": {
                    title: "Number Guessing Game — Interaktives Zahlenratespiel",
                    desc: "Interaktives Zahlenratespiel mit verschiedenen Schwierigkeitsgraden, Eingabevalidierung, Versuchshistorie und direktem Replay-Modus.",
                    links: `
                        <a href="https://laurita003.github.io/Number-Guessing-Game-App/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live-Demo</a>
                        <a href="https://github.com/Laurita003/Number-Guessing-Game" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub</a>
                    `
                }
            }
        },
        fr: {
            closeLabel: "Fermer",
            liveDemo: "Démo en direct",
            github: "GitHub",
            gitlab: "GitLab",
            ui: {
                navAbout: "À propos",
                navStory: "Mon histoire",
                navFocus: "Axes clés",
                navSkills: "Compétences",
                navProjects: "Projets",
                navContact: "Contact",
                heroBadge: "RPTU Kaiserslautern-Landau · B.Sc. Informatique",
                heroSubtitle: "<strong>Développement logiciel</strong>, <strong>IA &amp; Machine Learning</strong> — avec un regard analytique et le goût du code propre",
                btnProjects: "Voir les projets",
                btnCv: "📄 Télécharger le CV",
                btnContact: "Contact",
                aboutTitle: "À propos",
                aboutP1: "Le <strong>développement logiciel</strong> et l'<strong>intelligence artificielle</strong> sont ma passion ! Étudiante en informatique en 5e semestre à la RPTU Kaiserslautern-Landau (spécialisation <em>Intelligent Systems</em>), j'allie des bases solides en POO, algorithmes, structures de données et mathématiques à la mise en pratique.",
                aboutP2: "Qu'il s'agisse d'APIs REST avec Java et Spring Boot, d'applications web avec React ou d'outils propulsés par l'IA en Python : j'attache une grande importance à un code maintenable, testé et agréable à utiliser. À travers mon engagement au sein de <strong>JustCode KL</strong>, le <em>stage de programmation</em> et les projets d'équipe, j'apporte structure, esprit d'équipe et adaptation rapide.",
                storyTitle: "Dans les coulisses : Mon histoire",
                storyLead: "✨ De Yaoundé à Kaiserslautern : un parcours fait de persévérance, de curiosité et de passion pour le développement logiciel & l'IA.",
                step1Title: "Les racines",
                step1Text: "Mon histoire commence à Yaoundé (Cameroun), où j'ai appris qu'avec de la détermination, de la curiosité et de l'ouverture, on peut franchir toutes les frontières.",
                step2Title: "Le grand saut",
                step2Text: "Le départ pour l'Allemagne et l'obtention du certificat <strong>DSH-3</strong> (niveau C1) m'ont montré que la langue et la culture ne sont pas des barrières, mais des ponts.",
                step3Title: "Logiciel, IA & analytique",
                step3Text: "En informatique, j'apprécie l'alliance du <strong>développement logiciel</strong> (architecture, APIs, tests, travail d'équipe), de l'<strong>IA, du Machine Learning</strong> et de la rigueur mathématique.",
                step4Title: "Structure, design & équilibre",
                step4Text: "J'apprécie le code soigné et les interfaces claires — au quotidien, je trouve mon équilibre dans la lecture, le sport, les voyages ou la cuisine (comme avec le <em>Tortellini Timer</em>).",
                storyQuote: "« Une architecture logicielle propre et une pensée analytique créent des systèmes fiables — et avec l'IA et un bon design naissent des idées à forte valeur ajoutée. »",
                storyAuthor: "— Ma philosophie",
                focusTitle: "Axes clés & domaines",
                focus1Title: "💻 Développement logiciel & architectures",
                focus1Desc: "Développement concret d'applications backend et web avec <strong>Java, Spring Boot, APIs REST et React</strong> — incluant POO, structures de données, concurrence, tests unitaires/d'intégration et débogage.",
                focus2Title: "🤖 IA, Machine Learning & mathématiques",
                focus2Desc: "Développement d'applications intelligentes (ex. outils basés sur les LLM comme <em>Lumina Code KI</em>) sur des bases mathématiques solides et des modèles numériques en Python (NumPy, Pandas, Matplotlib).",
                focus3Title: "🤝 Équipes agiles & communauté",
                focus3Desc: "Expérience en projets d'équipe agiles, gestion de versions (Git, GitLab, GitHub) et échanges actifs au sein de <strong>JustCode KL</strong> — pour coder ensemble, clarifier les interfaces et s'entraider.",
                skillsTitle: "Compétences & technologies",
                skill1Title: "Développement logiciel & backend",
                skill2Title: "Web & frontend",
                skill3Title: "IA, ML & données",
                skill4Title: "Bases de données & outils",
                projectsTitle: "Projets",
                filterAll: "Tous",
                filterJava: "Logiciel & backend",
                filterWeb: "Web",
                filterAiMath: "IA & Python",
                proj1Desc: "Un mentor de code intelligent propulsé par l'IA pour l'analyse interactive de code, l'explication d'erreurs et la réflexion d'apprentissage avec multilinguisme et historique de chat.",
                proj2Desc: "Application full-stack (web & mobile) de planification de repas avec API REST, base de données, documentation et coordination en équipe agile.",
                proj3Desc: "Un jeu interactif de mémoire visuelle pour stimuler la mémoire spatiale avec difficulté progressive et génération dynamique de grille.",
                proj4Desc: "Application web interactive de minuteur Pomodoro et cuisine avec gestion de tâches, lecteur musical, statistiques et stockage LocalStorage.",
                proj5Desc: "Système automatisé de gestion de billets avec traitement thread-safe des achats parallèles, file d'attente et libération dynamique des places.",
                proj6Desc: "Jeu interactif de devinette de nombres avec plusieurs niveaux de difficulté, validation intelligente des saisies, historique des essais et rejeu direct.",
                contactTitle: "Contact",
                contactText: "Vous cherchez du renfort en développement logiciel, web/backend ou autour de l'IA et des données ? N'hésitez pas à m'envoyer un message :",
                formName: "Nom",
                formNamePh: "Votre nom",
                formEmail: "E-mail",
                formEmailPh: "votre.email@exemple.com",
                formSubject: "Sujet",
                formSubjectPh: "De quoi s'agit-il ?",
                formMessage: "Message",
                formMessagePh: "Votre message...",
                formSubmit: "Envoyer le message",
                footerRights: "© 2026 Laurita Elsa Kenfack. Tous droits réservés."
            },
            projects: {
                "Lumina Code KI": {
                    title: "Lumina Code KI — Mentor de code intelligent avec LLM",
                    desc: "Développé avec Python, Streamlit et l'API Groq. Un mentor de code propulsé par l'IA pour l'analyse de code, la réflexion d'apprentissage et des explications pédagogiques avec interface multilingue, mode jour/nuit dynamique et historique de chat.",
                    links: `
                        <a href="https://lumina-code-ki-blzuvybngvappdnuwgyypna.streamlit.app/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Démo en direct</a>
                        <a href="https://github.com/Laurita003/lumina-code-ki" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub</a>
                    `
                },
                "Memory Matrix": {
                    title: "Memory Matrix — Jeu de mémoire visuelle",
                    desc: "Développé en HTML, CSS et JavaScript purs. Ce projet implémente une grille dynamique qui teste et améliore la mémoire spatiale de l'utilisateur, avec une gestion stricte de l'état et des niveaux de difficulté progressifs.",
                    links: `
                        <a href="https://laurita003.github.io/Memory-Matrix/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Démo en direct</a>
                        <a href="https://github.com/Laurita003/Memory-Matrix" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub</a>
                    `
                },
                "Tortellini Timer": {
                    title: "Tortellini Timer — Pomodoro & gestion des tâches",
                    desc: "Une application web interactive pour mesurer précisément les temps de cuisine et de productivité. Elle intègre un minuteur précis, une liste de tâches et la sauvegarde des données via le LocalStorage du navigateur.",
                    links: `
                        <a href="https://laurita003.github.io/Tortellini-Timer/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Démo en direct</a>
                        <a href="https://github.com/Laurita003/Tortellini-Timer" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub</a>
                    `
                },
                "Smart Mensa": {
                    title: "Smart Mensa — Application agile RPTU",
                    desc: "Application full-stack développée en équipe universitaire avec Java (Spring Boot), React et MySQL. Elle permet de consulter les menus de la Mensa de Kaiserslautern et de gérer facilement ses plats favoris.",
                    links: `
                        <a href="https://gitlab.rhrk.uni-kl.de/ruw43piz/smart-mensa" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitLab</a>
                    `
                },
                "Ticketverkauf (Java)": {
                    title: "Ticketverkauf — Système de gestion de billets en Java",
                    desc: "Système de vente et de gestion de billets en Java pur. L'architecture met l'accent sur la programmation concurrente (multithreading) et la sécurité des données partagées en mémoire.",
                    links: `
                        <a href="https://github.com/Laurita003/Ticketverkauf" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub</a>
                    `
                },
                "Number Guessing Game": {
                    title: "Number Guessing Game — Jeu de devinette de nombres interactif",
                    desc: "Jeu interactif de devinette de nombres avec plusieurs niveaux de difficulté, validation des entrées, historique des essais et mode rejouer direct.",
                    links: `
                        <a href="https://laurita003.github.io/Number-Guessing-Game-App/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Démo en direct</a>
                        <a href="https://github.com/Laurita003/Number-Guessing-Game" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub</a>
                    `
                }
            }
        },
        en: {
            closeLabel: "Close",
            liveDemo: "Live Demo",
            github: "GitHub",
            gitlab: "GitLab",
            ui: {
                navAbout: "About",
                navStory: "My Story",
                navFocus: "Focus",
                navSkills: "Skills",
                navProjects: "Projects",
                navContact: "Contact",
                heroBadge: "RPTU Kaiserslautern-Landau · B.Sc. Computer Science",
                heroSubtitle: "<strong>Software Development</strong>, <strong>AI &amp; Machine Learning</strong> — with an analytical mindset and a passion for clean code",
                btnProjects: "View Projects",
                btnCv: "📄 Download Resume",
                btnContact: "Contact",
                aboutTitle: "About Me",
                aboutP1: "<strong>Software development</strong> and <strong>artificial intelligence</strong> are my passion! As a 5th-semester Computer Science student at RPTU Kaiserslautern-Landau (focus on <em>Intelligent Systems</em>), I combine strong foundations in OOP, algorithms, data structures, and mathematics with hands-on implementation.",
                aboutP2: "Whether building REST APIs with Java and Spring Boot, web apps with React, or AI-powered tools in Python: I care deeply about maintainable, tested, and user-friendly code. Through <strong>JustCode KL</strong>, the <em>programming internship</em>, and team projects, I bring structure, team spirit, and fast learning to every project.",
                storyTitle: "Behind the Scenes: My Story",
                storyLead: "✨ From Yaoundé to Kaiserslautern: A journey of persistence, curiosity, and enthusiasm for software development & AI.",
                step1Title: "The Roots",
                step1Text: "My story begins in Yaoundé (Cameroon), where I learned that determination, curiosity, and openness can help overcome any boundary.",
                step2Title: "The Leap",
                step2Text: "Moving to Germany and earning the <strong>DSH-3 certificate</strong> (C1 level) showed me that language and culture are not barriers, but bridges.",
                step3Title: "Software, AI & Analytics",
                step3Text: "In computer science, I enjoy combining <strong>software development</strong> (architecture, APIs, testing, teamwork) with <strong>AI, machine learning</strong>, and mathematical clarity.",
                step4Title: "Structure, Design & Balance",
                step4Text: "I appreciate clean code and clear interfaces — in everyday life, I recharge through reading, sports, traveling, or cooking (like with the <em>Tortellini Timer</em>).",
                storyQuote: "« Clean software architecture and analytical thinking build reliable systems — and with AI and good design, ideas with real value come to life. »",
                storyAuthor: "— My Philosophy",
                focusTitle: "Focus & Areas",
                focus1Title: "💻 Software Development & Architectures",
                focus1Desc: "Hands-on development of backend and web applications with <strong>Java, Spring Boot, REST APIs, and React</strong> — including OOP, data structures, concurrency, unit/integration testing, and debugging.",
                focus2Title: "🤖 AI, Machine Learning & Mathematics",
                focus2Desc: "Building intelligent applications (e.g., LLM-powered tools like <em>Lumina Code KI</em>) grounded in solid mathematical fundamentals and numerical models in Python (NumPy, Pandas, Matplotlib).",
                focus3Title: "🤝 Agile Teams & Community",
                focus3Desc: "Experience in agile team projects, version control (Git, GitLab, GitHub), and active exchange in <strong>JustCode KL</strong> — pairing on code, clarifying interfaces, and supporting peers.",
                skillsTitle: "Skills & Technologies",
                skill1Title: "Software Development & Backend",
                skill2Title: "Web & Frontend",
                skill3Title: "AI, ML & Data",
                skill4Title: "Databases & Tools",
                projectsTitle: "Projects",
                filterAll: "All",
                filterJava: "Software & Backend",
                filterWeb: "Web",
                filterAiMath: "AI & Python",
                proj1Desc: "An intelligent AI code mentor for interactive code analysis, error explanation, and learning reflection with multilingual support and chat history.",
                proj2Desc: "Full-stack application (web & mobile) for meal planning with REST API, database integration, documentation, and agile team coordination.",
                proj3Desc: "An interactive visual memory game to train spatial recall with increasing difficulty levels and dynamic grid generation.",
                proj4Desc: "Interactive Pomodoro and kitchen timer web app with task management, music player, statistics, and LocalStorage persistence.",
                proj5Desc: "Automated ticketing system with thread-safe parallel purchase handling, queue management, and dynamic ticket release.",
                proj6Desc: "Interactive number guessing game with difficulty levels, smart input validation, attempt history, and instant replay mode.",
                contactTitle: "Contact",
                contactText: "Looking for support in software development, web/backend, or AI and data? Feel free to send me a message:",
                formName: "Name",
                formNamePh: "Your name",
                formEmail: "Email",
                formEmailPh: "your.email@example.com",
                formSubject: "Subject",
                formSubjectPh: "What is it about?",
                formMessage: "Message",
                formMessagePh: "Your message...",
                formSubmit: "Send Message",
                footerRights: "© 2026 Laurita Elsa Kenfack. All rights reserved."
            },
            projects: {
                "Lumina Code KI": {
                    title: "Lumina Code KI — Intelligent Code Mentor with LLM",
                    desc: "Built with Python, Streamlit, and the Groq API. An AI-powered code mentor for code analysis, learning reflection, and educational explanations featuring a multilingual interface, dynamic day/night mode, and chat history.",
                    links: `
                        <a href="https://lumina-code-ki-blzuvybngvappdnuwgyypna.streamlit.app/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live Demo</a>
                        <a href="https://github.com/Laurita003/lumina-code-ki" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub</a>
                    `
                },
                "Memory Matrix": {
                    title: "Memory Matrix — Visual Memory Game",
                    desc: "Built with pure HTML, CSS, and JavaScript. This project implements a dynamic grid that tests and improves spatial memory, with strict state management and progressive difficulty levels.",
                    links: `
                        <a href="https://laurita003.github.io/Memory-Matrix/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live Demo</a>
                        <a href="https://github.com/Laurita003/Memory-Matrix" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub</a>
                    `
                },
                "Tortellini Timer": {
                    title: "Tortellini Timer — Pomodoro & Task Manager",
                    desc: "An interactive web application for accurately tracking cooking and productivity sessions. It integrates a precise timer, a task list, and browser LocalStorage persistence.",
                    links: `
                        <a href="https://laurita003.github.io/Tortellini-Timer/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live Demo</a>
                        <a href="https://github.com/Laurita003/Tortellini-Timer" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub</a>
                    `
                },
                "Smart Mensa": {
                    title: "Smart Mensa — RPTU Agile Application",
                    desc: "Full-stack application developed in a university team using Java (Spring Boot), React, and MySQL. Enables browsing Kaiserslautern Mensa menus and managing favorite meals.",
                    links: `
                        <a href="https://gitlab.rhrk.uni-kl.de/ruw43piz/smart-mensa" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitLab</a>
                    `
                },
                "Ticketverkauf (Java)": {
                    title: "Ticketverkauf — Java Ticketing System",
                    desc: "Ticketing and management system built in pure Java. The architecture focuses on concurrent programming (multithreading) and thread-safe shared memory data.",
                    links: `
                        <a href="https://github.com/Laurita003/Ticketverkauf" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub</a>
                    `
                },
                "Number Guessing Game": {
                    title: "Number Guessing Game — Interactive Number Guessing Game",
                    desc: "Interactive number guessing game with multiple difficulty levels, input validation, attempt history, and instant replay mode.",
                    links: `
                        <a href="https://laurita003.github.io/Number-Guessing-Game-App/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live Demo</a>
                        <a href="https://github.com/Laurita003/Number-Guessing-Game" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub</a>
                    `
                }
            }
        }
    };

    let currentLang = localStorage.getItem("lang") || "de";
    if (!translations[currentLang]) currentLang = "de";

    function applyLanguage(lang) {
        if (!translations[lang]) return;
        currentLang = lang;
        localStorage.setItem("lang", lang);
        htmlElement.setAttribute("lang", lang);

        document.querySelectorAll("[data-lang]").forEach(btn => {
            btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
        });

        const closeBtn = document.querySelector(".modal-close");
        if (closeBtn) {
            closeBtn.setAttribute("aria-label", translations[lang].closeLabel);
        }

        const ui = translations[lang].ui || {};
        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (ui[key] !== undefined) {
                el.textContent = ui[key];
            }
        });

        document.querySelectorAll("[data-i18n-html]").forEach(el => {
            const key = el.getAttribute("data-i18n-html");
            if (ui[key] !== undefined) {
                el.innerHTML = ui[key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
            const key = el.getAttribute("data-i18n-placeholder");
            if (ui[key] !== undefined) {
                el.setAttribute("placeholder", ui[key]);
            }
        });
    }

    document.querySelectorAll("[data-lang]").forEach(btn => {
        btn.addEventListener("click", () => {
            applyLanguage(btn.getAttribute("data-lang"));
        });
    });

    // 3. Dynamisches Filtern der Projekte (inkl. KI, ML & Maths)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            projectCards.forEach(card => {
                if (filterValue === "all" || card.getAttribute("data-category") === filterValue) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // 4. Modal-System zur Anzeige von Projektdetails beim Anklicken
    const modalOverlay = document.createElement("div");
    modalOverlay.className = "modal-overlay";
    modalOverlay.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" aria-label="Schließen">&times;</button>
            <h2 id="modal-title" style="margin-bottom: 1rem; color: var(--accent-cyan);"></h2>
            <p id="modal-desc" style="color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.6;"></p>
            <div id="modal-links" style="display: flex; gap: 1rem; flex-wrap: wrap;"></div>
        </div>
    `;
    document.body.appendChild(modalOverlay);

    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const modalLinks = document.getElementById("modal-links");
    const modalClose = modalOverlay.querySelector(".modal-close");

    // Modal öffnen, wenn auf eine Projektkarte geklickt wird
    projectCards.forEach(card => {
        card.style.cursor = "pointer";
        card.addEventListener("click", (e) => {
            if (e.target.closest("a")) return;

            const title = card.querySelector("h3").innerText.trim();
            const langProjects = (translations[currentLang] && translations[currentLang].projects) || translations.de.projects;
            const details = langProjects[title] || translations.de.projects[title];

            if (details) {
                modalTitle.innerText = details.title;
                modalDesc.innerText = details.desc;
                modalLinks.innerHTML = details.links;
                modalOverlay.classList.add("active");
            }
        });
    });

    modalClose.addEventListener("click", () => {
        modalOverlay.classList.remove("active");
    });

    modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove("active");
        }
    });

    applyLanguage(currentLang);

    // 5. Animierter Hintergrund: Neuronales Netzwerk-Partikelsystem
    const canvas = document.createElement("canvas");
    canvas.id = "particle-canvas";
    document.body.prepend(canvas);
    const ctx = canvas.getContext("2d");

    let width, height;
    let particles = [];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initParticles();
    }

    window.addEventListener("resize", resize);

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.8;
            this.vy = (Math.random() - 0.5) * 0.8;
            this.radius = Math.random() * 2 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--accent-cyan").trim();
            ctx.globalAlpha = 0.4;
            ctx.fill();
        }
    }

    function initParticles() {
        particles = [];
        const count = Math.floor((width * height) / 15000);
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    resize();

    function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--accent-cyan").trim();
                    ctx.globalAlpha = (1 - (dist / 120)) * 0.15;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }

    animateParticles();
});