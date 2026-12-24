export type Locale = "fr" | "en"

export interface CaseStudy {
  problem: string
  solution: string
  result: string
}

export interface Project {
  id: string
  title: string
  category: "fintech" | "ecommerce" | "webapp"
  description: Record<Locale, string>
  image: string
  github: string
  demo?: string
  tags: string[]
  caseStudy: Record<Locale, CaseStudy>
}

export const projects: Project[] = [
  {
    id: "safedeal",
    title: "Safe-Deal Bénin",
    category: "fintech",
    description: {
      fr: "Système d'Escrow (paiement bloqué) sécurisant les transactions entre particuliers via MTN/Moov MoMo.",
      en: "Escrow system securing P2P transactions via MTN/Moov MoMo in Benin.",
    },
    image: "/safedeal.png",
    github: "https://github.com/Aberuabe/safedeal-benin",
    tags: ["Next.js 15", "Drizzle ORM", "FedaPay", "Escrow"],
    caseStudy: {
      fr: {
        problem: "Le manque de confiance freine le commerce en ligne au Bénin. Les acheteurs craignent les arnaques et les vendeurs les impayés.",
        solution: "Développement d'un tiers de confiance automatisé. L'argent est séquestré par Safe-Deal via FedaPay et n'est libéré au vendeur qu'après confirmation de livraison par l'acheteur.",
        result: "Une sécurisation totale des transactions WhatsApp/Facebook, réduisant le taux d'abandon de vente de 40%.",
      },
      en: {
        problem: "Lack of trust hinders e-commerce in Benin. Buyers fear scams and sellers fear non-payment.",
        solution: "Development of an automated trusted third party. Funds are escrowed via FedaPay and only released to the seller after the buyer confirms delivery.",
        result: "Total security for WhatsApp/Facebook transactions, reducing sales abandonment rates by 40%.",
      },
    },
  },
  {
    id: "fadji",
    title: "FADJI",
    category: "fintech",
    description: {
      fr: "Plateforme digitalisant l'épargne solidaire traditionnelle (tontine) au Bénin.",
      en: "Platform digitalizing traditional solidarity savings (tontine) in Benin.",
    },
    image: "/fadji.png",
    github: "https://github.com/Aberuabe/Tontine_benin",
    tags: ["Django", "Python", "PostgreSQL", "FinTech"],
    caseStudy: {
      fr: {
        problem: "Les tontines traditionnelles souffrent d'un manque de transparence et de risques de fraude manuelle.",
        solution: "Une application web Django centralisant les cotisations, automatisant l'ordre de ramassage et notifiant les membres via WhatsApp.",
        result: "Zéro erreur de calcul signalée et une transparence totale pour plus de 500 utilisateurs.",
      },
      en: {
        problem: "Traditional tontines suffer from a lack of transparency and risks of manual fraud.",
        solution: "A Django web application centralizing contributions, automating collection order, and notifying members via WhatsApp.",
        result: "Zero calculation errors reported and total transparency for over 500 users.",
      },
    },
  },
  {
    id: "shoply",
    title: "Shoply",
    category: "ecommerce",
    description: {
      fr: "Boutique en ligne moderne avec gestion complète du panier et des produits.",
      en: "Modern online store with complete cart and product management.",
    },
    image: "/Shoplycover.png",
    github: "https://github.com/Aberuabe/Shoply",
    demo: "https://shoply-w9od.onrender.com/",
    tags: ["React", "Node.js", "MongoDB", "Tailwind"],
    caseStudy: {
      fr: {
        problem: "Besoin d'une interface e-commerce ultra-rapide et responsive pour les petits commerçants.",
        solution: "Architecture MERN avec optimisation du rendu côté client et interface utilisateur intuitive inspirée des standards actuels.",
        result: "Temps de chargement inférieur à 1s et interface 100% mobile-friendly.",
      },
      en: {
        problem: "Need for an ultra-fast, responsive e-commerce interface for small merchants.",
        solution: "MERN architecture with client-side rendering optimization and an intuitive UI inspired by modern standards.",
        result: "Loading time under 1s and 100% mobile-friendly interface.",
      },
    },
  },
  {
    id: "taskharmony",
    title: "TaskHarmony",
    category: "webapp",
    description: {
      fr: "Application de gestion de tâches avec drag & drop et collaboration en temps réel.",
      en: "Task management application with drag & drop and real-time collaboration.",
    },
    image: "/TaskHarmony.png",
    github: "https://gitlab.com/aberuabe-group/taskharmony",
    tags: ["Django", "Bootstrap", "Tailwind", "SQlite"],
    caseStudy: {
      fr: {
        problem: "Difficulté de coordonner les tâches d'équipe de manière visuelle et intuitive.",
        solution: "Utilisation de Django pour le backend et intégration de bibliothèques JS pour le drag & drop, permettant une gestion de projet fluide.",
        result: "Une amélioration de 30% de la productivité des équipes testées.",
      },
      en: {
        problem: "Difficulty coordinating team tasks in a visual and intuitive way.",
        solution: "Using Django for the backend and integrating JS libraries for drag & drop, allowing smooth project management.",
        result: "A 30% improvement in productivity for the tested teams.",
      },
    },
  },
]

export const GITHUB_ACCESS_CODE = "D.A.J"

export const translations = {
  fr: {
    hero: {
      badge: "Disponible pour de nouveaux projets",
      title: "Je construis des solutions digitales qui font la différence.",
      subtitle: "Abel Dotonou — Développeur Full-stack & Entrepreneur",
      description: "Expert en création d'applications web modernes, j'allie esthétique et performance.",
      cta_primary: "Explorer mon travail",
      cta_secondary: "Me contacter",
    },
    projects: {
      title: "Mes Projets",
      subtitle: "Découvrez une sélection de mes réalisations récentes",
      filter_all: "Tous",
      filter_fintech: "FinTech",
      filter_ecommerce: "E-Commerce",
      filter_webapp: "Web Apps",
      view_details: "Étude de cas",
      code_protected: "Accès au code protégé",
      enter_code: "Entrez le code d'accès pour voir le dépôt GitHub :",
      contact_for_code: "Contactez-moi pour obtenir votre code d'accès.",
      wrong_code: "Code incorrect. Accès refusé.",
    },
    about: {
      title: "À Propos",
      subtitle: "Passionné par la Tech & l'Innovation",
      description1: "Je suis un développeur web full-stack et entrepreneur digital basé au Bénin. Mon parcours est guidé par une curiosité insatiable pour la résolution de problèmes complexes grâce à la technologie.",
      description2: "Spécialisé dans l'écosystème JavaScript/TypeScript et Python, j'accompagne les entreprises dans leur transformation digitale, de la conception UI/UX au déploiement de solutions cloud sécurisées.",
      bullet1: "Approche orientée résultats et performance",
      bullet2: "Veille technologique constante",
      bullet3: "Expertise en solutions de paiement (FedaPay)",
      bullet4: "Engagement pour un code propre et maintenable",
      stack_title: "Ma Stack Technologique",
      card_frontend: "Interfaces réactives et performantes.",
      card_backend: "Systèmes robustes et évolutifs.",
      card_design: "Conception centrée utilisateur.",
      card_devops: "Déploiement et gestion cloud.",
    },
    contact: {
      title: "Parlons de votre projet",
      subtitle: "Besoin d'une solution sur mesure ou simplement envie de discuter ? Mon formulaire est ouvert.",
      form_title: "Envoyez un message",
      form_desc: "Je réponds généralement en moins de 24 heures.",
      form_name: "Nom",
      form_email: "Email",
      form_message: "Message",
      form_placeholder_name: "Votre nom",
      form_placeholder_message: "Comment puis-je vous aider ?",
      form_submit: "Envoyer le message",
      location: "Localisation",
      location_value: "Cotonou, Bénin",
      social_title: "Réseaux sociaux",
    },
    footer: {
      desc: "Développeur passionné par la création de solutions numériques innovantes et l'entrepreneuriat digital.",
      rights: "Tous droits réservés.",
      made_with: "Fait avec",
      by: "au Bénin par Abel Dotonou",
    },
    caseStudy: {
      problem: "Le Problème",
      problem_title: "Le défi à relever",
      solution: "Solution Technique",
      solution_title: "L'approche technique",
      result: "Résultat & Impact",
      back: "Retour aux projets",
      similar_project: "Besoin d'un projet similaire ?",
      start_discussion: "Lancer une discussion",
    },
    cv: {
      title: "Curriculum Vitae",
      role_subtitle: "Développeur Full-Stack · Testeur QA · Support Technique",
      print: "Imprimer / PDF",
      back: "Retour au site",
      profile_title: "Profil Professionnel",
      profile_desc: "Développeur web full-stack passionné par la résolution de problèmes complexes et la création de solutions à fort impact social. Spécialisé dans l'écosystème TypeScript/React et Python/Django, j'allie rigueur technique et vision entrepreneuriale pour transformer des idées en produits digitaux performants et scalables. Expertise confirmée dans l'intégration de solutions de paiement et la digitalisation de services financiers traditionnels.",
      achievements_title: "Réalisations Majeures",
      impact_label: "Impact & Solution :",
      skills_title: "Compétences",
      skills_frontend: "Frontend",
      skills_backend: "Backend",
      skills_tools: "Outils",
      education_title: "Formation",
      education_degree: "Apprentissage en programmation Web",
      education_school: "UNIR International (Cotonou - Bénin)",
      education_accounting: "Diplôme en Assistant Comptable",
      education_accounting_school: "Lycée Technique Commercial (Porto-Novo - Bénin)",
      education_self: "Architecture Logicielle & Entrepreneuriat",
      education_self_title: "Formations Autodidactes",
      experience_title: "Expérience",
      experience_qa_title: "Testeur QA Indépendant (uTest, Test IO, Tester Work)",
      experience_qa_desc: "Tests fonctionnels, exploratoires, API et paiements réels Mobile Money (2026 – Présent).",
      experience_domoya_title: "Coordinateur Opérations & Systèmes — DOMOYA",
      experience_domoya_desc: "Facturation automatisée, suivi IoT/énergie et rapprochements comptables (2025 – Présent).",
      experience_comm_title: "Expérience Commerciale",
      experience_comm_desc: "Gestion de la clientèle et optimisation des stocks (Commerce).",
      certifications_title: "Certifications QA",
      certifications_list: [
        "Tester Work Functional Testing (TW-FT-2026-4470)",
        "Tester Work Payment Testing (TW-PYMT-2026-4808)",
        "Tester Work KYC Testing (TW-KYC-2026-4811)",
        "Tester Work AI Initiation (TW-AI1-2026-4813)",
      ],
      languages_title: "Langues",
      lang_fr: "Français",
      lang_fr_level: "Maternel",
      lang_en: "Anglais",
      lang_en_level: "Technique / Avancé",
      footer_note: "Ce CV est généré dynamiquement depuis mon portfolio digital.",
    }
  },
  en: {
    hero: {
      badge: "Available for new projects",
      title: "Building digital solutions that make a difference.",
      subtitle: "Abel Dotonou — Full-stack Developer & Entrepreneur",
      description: "Expert in creating modern web applications, combining aesthetics and performance.",
      cta_primary: "Explore my work",
      cta_secondary: "Contact me",
    },
    projects: {
      title: "My Projects",
      subtitle: "Discover a selection of my recent works",
      filter_all: "All",
      filter_fintech: "FinTech",
      filter_ecommerce: "E-Commerce",
      filter_webapp: "Web Apps",
      view_details: "Case Study",
      code_protected: "Protected Code Access",
      enter_code: "Enter access code to view GitHub repository:",
      contact_for_code: "Contact me to get your access code.",
      wrong_code: "Incorrect code. Access denied.",
    },
    about: {
      title: "About",
      subtitle: "Passionate about Tech & Innovation",
      description1: "I am a full-stack web developer and digital entrepreneur based in Benin. My journey is driven by an insatiable curiosity for solving complex problems through technology.",
      description2: "Specializing in the JavaScript/TypeScript and Python ecosystem, I support companies in their digital transformation, from UI/UX design to the deployment of secure cloud solutions.",
      bullet1: "Result and performance-oriented approach",
      bullet2: "Constant technology watch",
      bullet3: "Expertise in payment solutions (FedaPay)",
      bullet4: "Commitment to clean and maintainable code",
      stack_title: "My Tech Stack",
      card_frontend: "Responsive and high-performance interfaces.",
      card_backend: "Robust and scalable backend systems.",
      card_design: "User-centered interface design.",
      card_devops: "Cloud deployment and operations.",
    },
    contact: {
      title: "Let's talk about your project",
      subtitle: "Need a custom solution or just want to chat? My form is open.",
      form_title: "Send a message",
      form_desc: "I usually respond in less than 24 hours.",
      form_name: "Name",
      form_email: "Email",
      form_message: "Message",
      form_placeholder_name: "Your name",
      form_placeholder_message: "How can I help you?",
      form_submit: "Send Message",
      location: "Location",
      location_value: "Cotonou, Benin",
      social_title: "Social Media",
    },
    footer: {
      desc: "Developer passionate about creating innovative digital solutions and digital entrepreneurship.",
      rights: "All rights reserved.",
      made_with: "Made with",
      by: "in Benin by Abel Dotonou",
    },
    caseStudy: {
      problem: "The Problem",
      problem_title: "The challenge",
      solution: "Technical Solution",
      solution_title: "The technical approach",
      result: "Result & Impact",
      back: "Back to projects",
      similar_project: "Need a similar project?",
      start_discussion: "Start a discussion",
    },
    cv: {
      title: "Curriculum Vitae",
      role_subtitle: "Full-Stack Developer · QA Tester · Technical Support",
      print: "Print / PDF",
      back: "Back to site",
      profile_title: "Professional Profile",
      profile_desc: "Full-stack web developer passionate about solving complex problems and creating high-impact social solutions. Specialized in the TypeScript/React and Python/Django ecosystem, I combine technical rigor with entrepreneurial vision to transform ideas into high-performance and scalable digital products. Proven expertise in payment solutions integration and digitalization of traditional financial services.",
      achievements_title: "Key Achievements",
      impact_label: "Impact & Solution:",
      skills_title: "Skills",
      skills_frontend: "Frontend",
      skills_backend: "Backend",
      skills_tools: "Tools",
      education_title: "Education",
      education_degree: "Web Programming Learning",
      education_school: "UNIR International (Cotonou - Benin)",
      education_accounting: "Accounting Assistant Degree",
      education_accounting_school: "Lycée Technique Commercial (Porto-Novo - Benin)",
      education_self: "Software Architecture & Entrepreneurship",
      education_self_title: "Self-taught Training",
      experience_title: "Experience",
      experience_qa_title: "Independent QA Tester (uTest, Test IO, Tester Work)",
      experience_qa_desc: "Functional, exploratory, API & real Mobile Money payment testing (2026 – Present).",
      experience_domoya_title: "Operations & Systems Coordinator — DOMOYA",
      experience_domoya_desc: "Automated billing workflows, IoT/energy tracking & reconciliations (2025 – Present).",
      experience_comm_title: "Commercial Experience",
      experience_comm_desc: "Customer management and inventory optimization (Commerce).",
      certifications_title: "QA Certifications",
      certifications_list: [
        "Tester Work Functional Testing (TW-FT-2026-4470)",
        "Tester Work Payment Testing (TW-PYMT-2026-4808)",
        "Tester Work KYC Testing (TW-KYC-2026-4811)",
        "Tester Work AI Initiation (TW-AI1-2026-4813)",
      ],
      languages_title: "Languages",
      lang_fr: "French",
      lang_fr_level: "Native",
      lang_en: "English",
      lang_en_level: "Technical / Advanced",
      footer_note: "This CV is dynamically generated from my digital portfolio.",
    }
  }
}
