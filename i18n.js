/**
 * Multilingual localization dataset for hamedsangin.cv
 * Languages: English (en), Italian (it), German (de), French (fr), Persian (fa - RTL)
 */

window.SITE_I18N = {
  supported: [
    { code: "en", short: "EN", native: "English", dir: "ltr" },
    { code: "it", short: "IT", native: "Italiano", dir: "ltr" },
    { code: "de", short: "DE", native: "Deutsch", dir: "ltr" },
    { code: "fr", short: "FR", native: "Français", dir: "ltr" },
    { code: "fa", short: "FA", native: "فارسی", dir: "rtl" }
  ],

  translations: {
    // =========================================================================
    // ENGLISH
    // =========================================================================
    en: {
      meta: {
        title: "Hamed Sangin — Climate-Responsive Built Environment & Sustainable Energy Researcher",
        description:
          "Academic portfolio and CV of Hamed Sangin, interdisciplinary researcher at Eurac Research (Bolzano, Italy) specializing in building performance simulation, Nature-based Solutions, urban microclimate, BIPV, and multi-objective optimization."
      },
      ui: {
        skipToContent: "Skip to main content",
        nav: {
          about: "About",
          research: "Research",
          tools: "Tools",
          publications: "Publications",
          experience: "Experience",
          skills: "Skills",
          contact: "Contact"
        },
        downloadCv: "Download CV (PDF)",
        downloadFullCv: "Download Full CV (PDF)",
        explorePublications: "Explore Publications",
        sendEmail: "Send an Email",
        emailQuickLink: "Email",
        webToolsQuickLink: "Web Tools",
        revealEmail: "Reveal email",
        revealPhone: "Reveal phone",
        botProtectedNote: "Protected against automated bots — click to reveal or email directly.",
        copy: "Copy",
        copied: "Copied ✓",
        cite: "Cite",
        doi: "DOI",
        link: "Link",
        catalog: "Catalog",
        backToTop: "Back to top",
        searchPlaceholder: "Search title, journal, topic, or year...",
        noMatchesPubs: "No matching publications found. Try clearing the search or filter.",
        noMatchesManuscripts: "No matching manuscripts found.",
        noMatchesConf: "No matching conference papers found.",
        noMatchesBooks: "No matching books found.",
        langMenuLabel: "Select language",
        switchToLight: "Switch to light mode",
        switchToDark: "Switch to dark mode",
        openMenu: "Open navigation menu",
        tabs: {
          published: "Journal Articles",
          inProgress: "In Progress",
          conferences: "Conferences",
          books: "Books"
        },
        tiers: {
          all: "All",
          Q1: "Q1",
          Q2: "Q2",
          other: "Q3 & Other"
        },
        statuses: {
          "Under Revisions": "Under Revisions",
          "Under Review": "Under Review",
          "Peer-Reviewed": "Peer-Reviewed",
          "Preprint": "Preprint",
          "Author": "Author",
          "Translator": "Translator",
          "Translator (English to Persian)": "Translator (English to Persian)",
          "Oral": "Oral",
          "Paper — Accepted / To be Presented": "Paper — Accepted / To be Presented",
          "Short Paper — Accepted": "Short Paper — Accepted",
          "Oral Presentation": "Oral Presentation"
        },
        nlaiCatalog: "National Library of Iran Catalog"
      },
      hero: {
        eyebrow: "Bolzano, Italy · Eurac Research · Sustainable Built Environments",
        name: "Hamed Sangin",
        leadHtml:
          "Designing <em>climate-responsive built environments</em> through building performance simulation, nature-based solutions, and multi-objective optimization.",
        summary:
          "Interdisciplinary researcher working at the intersection of sustainable energy, environmental engineering, sustainable architecture, and climate-responsive built environments. Holding dual M.Sc. degrees in Environmental and Land Engineering (Climate Change Track, Politecnico di Torino) and Sustainable Architecture (Tehran University of Art), I am currently a Trainee Researcher at Eurac Research’s Institute for Renewable Energy in Bolzano, assessing Nature-based Solutions, ecosystem services, and urban microclimate.",
        secondarySummary:
          "My work spans building performance simulation, multi-objective energy and daylight optimization, thermal comfort, building-integrated renewable and biological façades, and computational tool development — reflected in an H-index of 9 on Google Scholar, open-access Grasshopper plugins, academic teaching, and peer review for over 20 international journals.",
        figureTitle: "Daylight, Adaptive Envelopes & Urban Microclimate",
        figureMeta: "46.4983° N, 11.3548° E · Bolzano / Bozen, Italy",
        appointmentLabel: "Current Appointment",
        appointmentRole: "Trainee Researcher — NbS, Ecosystem Services & Microclimate",
        appointmentOrg: "Eurac Research · Institute for Renewable Energy (2026–Present)",
        stats: [
          { value: "9", label: "Google Scholar H-Index" },
          { value: "14", label: "Published Papers & Preprints" },
          { value: "23+", label: "Journals Peer-Reviewed" },
          { value: "5", label: "Authored & Translated Books" }
        ]
      },
      sections: {
        researchKicker: "01 / Research & Projects",
        researchTitle: "Research Agenda & Selected Work",
        researchSubtitle:
          "Bridging environmental physics, parametric architecture, and data-driven simulation to evaluate low-carbon, human-centered urban and building systems.",
        researchThemesHeading: "Core Research Directions",
        projectsHeading: "Software Tools, Open Datasets & Featured Projects",
        labBannerKicker: "Interactive Web Lab · Free Browser Tools",
        labBannerTitle: "Open Building Science Calculators",
        labBannerDesc:
          "Inspect EnergyPlus (.epw) weather files, quantify Urban Heat Island (UHI) impacts on PV yield & green-roof cooling recovery, and select climate-responsive PCM melting ranges — 100% locally in your browser.",
        labBannerCta: "Open Tools Lab",
        pubKicker: "02 / Publications",
        pubTitle: "Scholarly Output",
        pubSubtitle:
          "Peer-reviewed journal articles across Q1–Q3 venues, manuscripts under review, international conference proceedings, and authored or translated books.",
        pubSubmittedHeading: "Under Revisions & Under Review",
        pubInPrepHeading: "Manuscripts in Preparation",
        expKicker: "03 / Background",
        expTitle: "Education, Experience & Recognition",
        expSubtitle:
          "Academic training across Italy and Iran paired with interdisciplinary research, sustainability consulting, university teaching, and international peer review.",
        educationHeading: "Education",
        experienceHeading: "Research & Consulting Experience",
        teachingHeading: "Teaching & Academic Instruction",
        awardsHeading: "Honors, Fellowships & Competitions",
        peerReviewSummary: "Academic Peer Review — International Journals & Conferences",
        peerReviewMeta: "23 Journals · UIA 2023",
        certificatesSummary: "Specialized Courses & Verified Certificates",
        certificatesMeta: "25 Credentials",
        skillsKicker: "04 / Capabilities",
        skillsTitle: "Technical & Computational Skills",
        skillsSubtitle:
          "Simulation engines, urban microclimate models, multi-objective optimization frameworks, BIM workflows, and scientific Python toolchains.",
        languagesHeading: "Languages",
        contactKicker: "05 / Contact",
        contactTitle: "Connect & Collaborate",
        contactCopy:
          "I welcome research collaborations, doctoral or postdoctoral opportunities, invited lectures, journal peer-review requests, and sustainability consulting focused on climate-responsive architecture, building performance simulation, and urban microclimate.",
        contactEmail: "Email",
        contactPhone: "Phone",
        contactLocation: "Location",
        contactLocationValue: "Bolzano / Bozen, Italy",
        contactProfilesHeading: "Academic & Social Profiles",
        referencesNote:
          "Academic references from Politecnico di Torino collaborators, Tehran University of Art, Aalborg University, Ferdowsi University of Mashhad, and University of Tehran are available upon request.",
        footerTagline: "Bolzano, Italy · Built for fast static hosting"
      },
      researchThemes: [
        {
          index: "01",
          title: "Building Performance Simulation (BPS)",
          detail: "Integrated modeling of energy demand, daylighting, thermal comfort, airflow (CFD), and acoustics across diverse climate zones."
        },
        {
          index: "02",
          title: "Nature-Based Solutions & Urban Microclimate",
          detail: "Quantitative evaluation of urban greening, green-roof heatwave cooling, ecosystem services, and microclimatic resilience."
        },
        {
          index: "03",
          title: "Renewable & Bio-Adaptive Envelopes",
          detail: "Building-Integrated Photovoltaics (BIPV), microalgae photobioreactor façades, biomimetic envelopes, and Phase Change Materials (PCM)."
        },
        {
          index: "04",
          title: "Multi-Objective & Data-Driven Optimization",
          detail: "Evolutionary algorithms, surrogate modeling, sensitivity analysis, and climate-resilient design under future climate change."
        },
        {
          index: "05",
          title: "Geospatial Analysis (GIS) & Remote Sensing",
          detail: "Spatial environmental assessment, Urban Heat Island (UHI) coupling, and urban-scale renewable energy mapping."
        },
        {
          index: "06",
          title: "Human-Centered Design & Immersive Tech",
          detail: "Occupant visual and cognitive performance (EEG/fMRI, circadian lighting) alongside VR/AR/MR tools for sustainable building operation."
        }
      ],
      projects: [
        {
          title: "Resilience Room (Agent-101)",
          category: "AI & Urban Resilience · Hackathon Winner",
          year: "2026",
          description:
            "Winner of the ACS Group Challenge at NOI Hackathon SFSCON Edition (NOI Techpark, Bolzano). Led Team Agent-101 to architect a multi-agent urban crisis decision-support system integrating live South Tyrol open data, verifiable constitutional guardrails, autonomous ministry agents, and human-in-the-loop governance.",
          tags: ["Multi-Agent AI", "Urban Heatwave", "Open Data", "Decision Support"],
          linkLabels: ["GitHub Repository", "NOI Hackathon Project"]
        },
        {
          title: "ChameleonPCM",
          category: "Grasshopper Plugin · Thermal Envelope",
          year: "Open Tool",
          description:
            "Parametric Grasshopper plugin published on Food4Rhino supporting climate-responsive Phase Change Material (PCM) integration and thermal envelope performance evaluation within Rhino/Grasshopper energy modeling pipelines.",
          tags: ["Grasshopper", "Rhino", "PCM", "EnergyPlus"],
          linkLabels: ["Food4Rhino Plugin"]
        },
        {
          title: "BPSimulation Weather File Tools",
          category: "Grasshopper Plugin · Climate Data",
          year: "Open Tool",
          description:
            "Open-access Grasshopper toolkit on Food4Rhino built to parse, inspect, transform, and prepare meteorological weather files (EPW) for reproducible building energy, daylight, and microclimate simulations.",
          tags: ["Grasshopper", "EPW Weather Data", "BPS Workflow", "Python"],
          linkLabels: ["Food4Rhino Plugin"]
        },
        {
          title: "ITMY — 74-City Iran EPW Climate Dataset",
          category: "Open Research Dataset",
          year: "Open Data",
          description:
            "Curated open-source collection of EnergyPlus Weather (EPW) climatic files covering 74 cities across Iran (sourced from BHRC), providing standardized boundary conditions for energy modeling, solar studies, and envelope optimization.",
          tags: ["EnergyPlus", "EPW", "Climate Data", "Open Science"],
          linkLabels: ["GitHub Repository"]
        },
        {
          title: "NbS, Ecosystem Services & Heatwave Cooling",
          category: "Research · Eurac Research, Bolzano",
          year: "2026–Present",
          description:
            "Quantitative urban microclimate and ecosystem service modeling at Eurac Research’s Institute for Renewable Energy, evaluating extensive green-roof cooling effectiveness during present and future climate heatwaves in Bolzano (accepted at CEES 2027).",
          tags: ["Nature-based Solutions", "Urban Microclimate", "ENVI-met / PALM", "Climate Resilience"],
          linkLabels: ["Eurac Research Profile", "CEES 2027"]
        },
        {
          title: "AR & VR Gamification for Low-Carbon Occupant Behavior",
          category: "Funded Research & M.Sc. Thesis",
          year: "2019–2021",
          description:
            "Funded student research project and M.Sc. Sustainable Architecture thesis (Tehran University of Art, Grade 18–19/20) designing Augmented Reality and VR gamification applications to guide occupants in reducing operational CO₂ emissions and energy consumption.",
          tags: ["Augmented Reality", "VR Gamification", "Occupant Behavior", "Carbon Reduction"],
          linkLabels: []
        }
      ],
      education: [
        {
          period: "2026 – Present",
          degree: "Second-Level University Master’s — Building Information Modeling (BIM)",
          institution: "University of Pisa (Università di Pisa)",
          location: "Italy",
          detail: "Specialization: BIM Management, BIM Coordination, BIM Specialist, and Common Data Environment (CDE) Management."
        },
        {
          period: "2022 – 2026",
          degree: "M.Sc. in Environmental and Land Engineering — Climate Change Track",
          institution: "Politecnico di Torino",
          location: "Italy",
          detail: "Master’s Thesis: Optimizing Climate-Responsive PCM Integration in Office Buildings for Energy Efficiency and Comfort in Iran."
        },
        {
          period: "2017 – 2021",
          degree: "M.Sc. in Sustainable Architecture",
          institution: "Tehran University of Art",
          location: "Iran",
          detail: "Master’s Thesis: Feasibility of VR Gamification Tools to Optimize User Behavior in Buildings · Grade: Very Good (18–19/20)."
        },
        {
          period: "2011 – 2016",
          degree: "B.Sc. in Civil Engineering",
          institution: "Islamic Azad University of Mashhad",
          location: "Iran",
          detail: "Secretary, Civil Engineering Students’ Scientific Association."
        }
      ],
      experience: [
        {
          period: "2026 – Present",
          role: "Trainee Researcher — Nature-based Solutions (NbS), Ecosystem Services & Microclimate",
          org: "Eurac Research, Institute for Renewable Energy",
          location: "Bolzano, Italy",
          detail: "Quantitative assessment of Nature-based Solutions, ecosystem services, and urban microclimate in relation to urban spaces and the built environment."
        },
        {
          period: "2019 – 2021",
          role: "Project Researcher (Funded Student Research Project)",
          org: "Tehran University of Art",
          location: "Iran",
          detail: "Creating Tools (Applications) to Guide and Encourage Users to Reduce Carbon Dioxide Emissions and Energy Consumption in Buildings Using Augmented Reality."
        },
        {
          period: "2020 – Present",
          role: "Sustainability Consultant",
          org: "UpGreenGrade Institute",
          location: "Consulting & Education",
          detail: "Advising on sustainable architecture, building performance modeling, and climate-responsive design strategies."
        },
        {
          period: "2021 – 2022",
          role: "Sustainability Consultant",
          org: "Organization for Renovation, Development, and Equipping of Schools in Iran",
          location: "Iran",
          detail: "Envelope performance consulting for energy-efficient and daylight-optimized educational buildings."
        }
      ],
      teaching: [
        { period: "2023", role: "Adjunct Professor", org: "University of Kurdistan" },
        { period: "2022", role: "Adjunct Professor", org: "Khavaran University" },
        { period: "2020 – Present", role: "Instructor", org: "UpGreenGrade Institute" },
        { period: "2022", role: "Instructor", org: "Modern Mehraz Asia / I.R.T.V.T.O." },
        { period: "2017 – 2018", role: "Instructor", org: "Mehraz 8 Institute" }
      ],
      awards: [
        {
          year: "Dec 2026 – Jun 2027",
          title: "Selected Researcher — Google Antigravity for Science Program",
          org: "Google",
          detail: "Selected among 10,000 scientists globally, receiving a 6-month highest-tier grant for frontier AI models and specialized scientific workflow plugins to accelerate academic research."
        },
        {
          year: "November 2026",
          title: "Winner — ACS Group Challenge, NOI Hackathon SFSCON Edition",
          org: "NOI Techpark · Bolzano, Italy",
          detail: "Team Leader of Agent-101, developing Resilience Room — an AI-powered multi-agent decision-support system for urban emergency management."
        },
        {
          year: "2026",
          title: "ChatGPT for Academic Researchers",
          org: "OpenAI",
          detail: "Accepted into the academic research program with a 12-month ChatGPT Plus research workspace."
        },
        {
          year: "2022",
          title: "3rd Place Mentor — U.S. Department of Energy Solar Decathlon",
          org: "Tehran University of Art, Iran",
          detail: "Mentored a student team in the international U.S. DOE Solar Decathlon competition, guiding sustainable building design solutions."
        },
        {
          year: "2017 & 2011",
          title: "National University Entrance Exam Distinctions",
          org: "Iran",
          detail: "Ranked 35th among ~10,000 candidates for the M.S. national entrance exam (2017); ranked 1,400th nationally in Mathematics & Physics (2011)."
        }
      ],
      peerReviewPublishers: [
        "Elsevier (13 Q1 Journals)",
        "Nature & Springer Nature",
        "MDPI (4 Q1 Journals)",
        "Taylor & Francis, University of Tehran & Conference"
      ],
      skills: [
        {
          category: "Building Performance Simulation",
          sublabels: ["Energy & Thermal", "Daylighting & Lighting", "Airflow & CFD", "Acoustics"]
        },
        {
          category: "Urban Microclimate & Environmental",
          sublabels: ["Microclimate & GIS"]
        },
        {
          category: "Computational Modeling & BIM",
          sublabels: ["Design & Parametric"]
        },
        {
          category: "Multi-Objective Optimization",
          sublabels: ["Evolutionary & Parametric"]
        },
        {
          category: "Programming, Data Science & AI",
          sublabels: ["Computational Methods"]
        },
        {
          category: "Human-Centered & Research Tools",
          sublabels: ["Circadian & Neuro-Architecture", "Analysis & Synthesis"]
        }
      ],
      languages: [
        { name: "Persian", level: "Native", code: "C2+" },
        { name: "English", level: "Fluent", code: "C1/C2" },
        { name: "Italian", level: "Intermediate", code: "B1" },
        { name: "French", level: "Elementary", code: "A1" }
      ],
      profilesSub: {
        googleScholar: "H-index 9 · Citation Profile",
        orcid: "0000-0002-1446-2500",
        researchGate: "Publications & Full-Text Preprints",
        linkedin: "linkedin.com/in/hamedsangin",
        github: "@hamedsangin · Open Source & Datasets",
        eurac: "Institute for Renewable Energy · Bolzano",
        x: "@HamedSangin",
        telegram: "@sir_architect",
        instagram: "@hamed.sangin",
        food4rhino: "ChameleonPCM & BPSimulation Weather Tools"
      }
    },

    // =========================================================================
    // ITALIAN
    // =========================================================================
    it: {
      meta: {
        title: "Hamed Sangin — Ricercatore in Ambiente Costruito Sostenibile ed Energia",
        description:
          "Portfolio accademico e CV di Hamed Sangin, ricercatore interdisciplinare presso Eurac Research (Bolzano) specializzato in simulazione delle prestazioni energetiche degli edifici, Nature-based Solutions, microclima urbano, BIPV e ottimizzazione multi-obiettivo."
      },
      ui: {
        skipToContent: "Vai al contenuto principale",
        nav: {
          about: "Profilo",
          research: "Ricerca",
          tools: "Strumenti",
          publications: "Pubblicazioni",
          experience: "Esperienza",
          skills: "Competenze",
          contact: "Contatti"
        },
        downloadCv: "Scarica CV (PDF)",
        downloadFullCv: "Scarica CV completo (PDF)",
        explorePublications: "Esplora le pubblicazioni",
        sendEmail: "Invia un'email",
        emailQuickLink: "Email",
        webToolsQuickLink: "Strumenti Web",
        revealEmail: "Mostra email",
        revealPhone: "Mostra numero",
        botProtectedNote: "Protetti dai bot automatici — clicca per visualizzare o scrivere direttamente.",
        copy: "Copia",
        copied: "Copiato ✓",
        cite: "Cita",
        doi: "DOI",
        link: "Link",
        catalog: "Catalogo",
        backToTop: "Torna su",
        searchPlaceholder: "Cerca per titolo, rivista, tema o anno...",
        noMatchesPubs: "Nessuna pubblicazione trovata. Prova a rimuovere i filtri o la ricerca.",
        noMatchesManuscripts: "Nessun manoscritto trovato.",
        noMatchesConf: "Nessun contributo a conferenza trovato.",
        noMatchesBooks: "Nessun libro trovato.",
        langMenuLabel: "Seleziona lingua",
        switchToLight: "Passa alla modalità chiara",
        switchToDark: "Passa alla modalità scura",
        openMenu: "Apri il menu di navigazione",
        tabs: {
          published: "Articoli su rivista",
          inProgress: "In corso",
          conferences: "Conferenze",
          books: "Libri"
        },
        tiers: {
          all: "Tutti",
          Q1: "Q1",
          Q2: "Q2",
          other: "Q3 e altri"
        },
        statuses: {
          "Under Revisions": "In revisione",
          "Under Review": "Sotto peer-review",
          "Peer-Reviewed": "Peer-Reviewed",
          "Preprint": "Preprint",
          "Author": "Autore",
          "Translator": "Traduttore",
          "Translator (English to Persian)": "Traduttore (Inglese → Persiano)",
          "Oral": "Orale",
          "Paper — Accepted / To be Presented": "Articolo — Accettato / In presentazione",
          "Short Paper — Accepted": "Short Paper — Accettato",
          "Oral Presentation": "Presentazione orale"
        },
        nlaiCatalog: "Catalogo della Biblioteca Nazionale dell'Iran"
      },
      hero: {
        eyebrow: "Bolzano, Italia · Eurac Research · Ambiente Costruito Sostenibile",
        name: "Hamed Sangin",
        leadHtml:
          "Progettare <em>ambienti costruiti climaticamente responsivi</em> attraverso simulazione prestazionale, Nature-based Solutions e ottimizzazione multi-obiettivo.",
        summary:
          "Ricercatore interdisciplinare attivo tra energia sostenibile, ingegneria ambientale, architettura sostenibile e ambiente costruito resiliente al clima. Laureato magistrale sia in Ingegneria per l'Ambiente e il Territorio (indirizzo Cambiamenti Climatici, Politecnico di Torino) sia in Architettura Sostenibile (Tehran University of Art), sono attualmente Trainee Researcher presso l'Istituto per le Energie Rinnovabili di Eurac Research a Bolzano, dove mi occupo di valutazione quantitativa di Nature-based Solutions, servizi ecosistemici e microclima urbano.",
        secondarySummary:
          "La mia ricerca abbraccia simulazione energetica e illuminotecnica degli edifici, comfort termico, facciate integrate rinnovabili e biologiche e sviluppo di strumenti computazionali — supportata da un H-index pari a 9 su Google Scholar, plugin open-access per Grasshopper, attività didattica universitaria e peer-review per oltre 20 riviste internazionali.",
        figureTitle: "Luce naturale, involucri adattivi e microclima urbano",
        figureMeta: "46.4983° N, 11.3548° E · Bolzano / Bozen, Italia",
        appointmentLabel: "Posizione attuale",
        appointmentRole: "Trainee Researcher — NbS, Servizi Ecosistemici e Microclima",
        appointmentOrg: "Eurac Research · Istituto per le Energie Rinnovabili (2026–Presente)",
        stats: [
          { value: "9", label: "H-Index su Google Scholar" },
          { value: "14", label: "Articoli pubblicati e preprint" },
          { value: "23+", label: "Riviste peer-reviewed" },
          { value: "5", label: "Libri scritti e tradotti" }
        ]
      },
      sections: {
        researchKicker: "01 / Ricerca e Progetti",
        researchTitle: "Agenda di ricerca e progetti selezionati",
        researchSubtitle:
          "Integrazione di fisica tecnica ambientale, architettura parametrica e simulazione data-driven per sistemi urbani ed edilizi a basse emissioni e centrati sull'uomo.",
        researchThemesHeading: "Linee di ricerca principali",
        projectsHeading: "Software, dataset aperti e progetti in evidenza",
        labBannerKicker: "Laboratorio Web Interattivo · Strumenti Gratuiti",
        labBannerTitle: "Calcolatori Aperti per la Fisica dell'Edificio",
        labBannerDesc:
          "Analizza file climatici EnergyPlus (.epw), quantifica l'impatto dell'Isola di Calore Urbana (UHI) sulla resa fotovoltaica e dimensiona involucri con PCM — 100% nel browser.",
        labBannerCta: "Apri il Laboratorio",
        pubKicker: "02 / Pubblicazioni",
        pubTitle: "Produzione scientifica",
        pubSubtitle:
          "Articoli su riviste internazionali Q1–Q3, manoscritti in revisione, atti di conferenze internazionali e volumi pubblicati o tradotti.",
        pubSubmittedHeading: "In revisione e sotto peer-review",
        pubInPrepHeading: "Manoscritti in preparazione",
        expKicker: "03 / Percorso",
        expTitle: "Formazione, esperienza e riconoscimenti",
        expSubtitle:
          "Formazione accademica tra Italia e Iran affiancata da ricerca interdisciplinare, consulenza per la sostenibilità, docenza universitaria e revisione scientifica.",
        educationHeading: "Formazione accademica",
        experienceHeading: "Ricerca e consulenza",
        teachingHeading: "Docenza e formazione",
        awardsHeading: "Premi, borse di ricerca e competizioni",
        peerReviewSummary: "Peer-review accademica — Riviste internazionali e conferenze",
        peerReviewMeta: "23 Riviste · UIA 2023",
        certificatesSummary: "Corsi specialistici e certificazioni verificate",
        certificatesMeta: "25 Certificati",
        skillsKicker: "04 / Competenze",
        skillsTitle: "Competenze tecniche e computazionali",
        skillsSubtitle:
          "Motori di simulazione energetica, modelli di microclima urbano, ottimizzazione multi-obiettivo, flussi di lavoro BIM e strumenti scientifici in Python.",
        languagesHeading: "Lingue",
        contactKicker: "05 / Contatti",
        contactTitle: "Collaborazioni e contatti",
        contactCopy:
          "Sono disponibile per collaborazioni di ricerca, posizioni di dottorato o post-doc, seminari su invito, attività di peer-review e consulenza in architettura sostenibile, simulazione edilizia e microclima urbano.",
        contactEmail: "Email",
        contactPhone: "Telefono",
        contactLocation: "Sede",
        contactLocationValue: "Bolzano / Bozen, Italia",
        contactProfilesHeading: "Profili accademici e social",
        referencesNote:
          "Le referenze accademiche (Tehran University of Art, Aalborg University, Ferdowsi University of Mashhad e University of Tehran) sono disponibili su richiesta.",
        footerTagline: "Bolzano, Italia · Sito statico ad alte prestazioni"
      },
      researchThemes: [
        {
          index: "01",
          title: "Simulazione prestazionale degli edifici (BPS)",
          detail: "Modellazione integrata di energia, luce naturale, comfort termico, ventilazione (CFD) e acustica in diversi contesti climatici."
        },
        {
          index: "02",
          title: "Nature-based Solutions e microclima urbano",
          detail: "Valutazione quantitativa del verde urbano, raffrescamento dei tetti verdi durante le ondate di calore, servizi ecosistemici e resilienza microclimatica."
        },
        {
          index: "03",
          title: "Involucri rinnovabili e bio-adattivi",
          detail: "Fotovoltaico integrato negli edifici (BIPV), facciate fotobioreattore a microalghe, involucri biomimetici e materiali a cambiamento di fase (PCM)."
        },
        {
          index: "04",
          title: "Ottimizzazione multi-obiettivo e data-driven",
          detail: "Algoritmi evolutivi, modelli surrogati, analisi di sensitività e progettazione edilizia resiliente agli scenari climatici futuri."
        },
        {
          index: "05",
          title: "Analisi geospaziale (GIS) e telerilevamento",
          detail: "Valutazione ambientale spaziale, accoppiamento con l'Isola di Calore Urbana (UHI) e mappatura del potenziale rinnovabile a scala urbana."
        },
        {
          index: "06",
          title: "Progettazione centrata sull'uomo e XR",
          detail: "Prestazioni visive e cognitive degli occupanti (EEG/fMRI, luce circadiana) e tecnologie VR/AR/MR per la gestione sostenibile degli edifici."
        }
      ],
      projects: [
        {
          title: "Resilience Room (Agent-101)",
          category: "AI e Resilienza Urbana · Vincitore Hackathon",
          year: "2026",
          description:
            "Vincitore della ACS Group Challenge al NOI Hackathon SFSCON Edition (NOI Techpark, Bolzano). Team Leader di Agent-101 per lo sviluppo di un sistema multi-agente di supporto decisionale per emergenze urbane basato su open data dell'Alto Adige e supervisione human-in-the-loop.",
          tags: ["AI Multi-Agente", "Ondate di calore", "Open Data", "Supporto decisionale"],
          linkLabels: ["Repository GitHub", "Progetto NOI Hackathon"]
        },
        {
          title: "ChameleonPCM",
          category: "Plugin Grasshopper · Involucro termico",
          year: "Strumento Open",
          description:
            "Plugin parametrico per Grasshopper pubblicato su Food4Rhino per integrare materiali a cambiamento di fase (PCM) climaticamente responsivi nei flussi di simulazione energetica in Rhino/Grasshopper.",
          tags: ["Grasshopper", "Rhino", "PCM", "EnergyPlus"],
          linkLabels: ["Plugin su Food4Rhino"]
        },
        {
          title: "BPSimulation Weather File Tools",
          category: "Plugin Grasshopper · Dati climatici",
          year: "Strumento Open",
          description:
            "Toolkit open-access per Grasshopper su Food4Rhino progettato per leggere, verificare, modificare e preparare file climatici EPW per simulazioni energetiche, illuminotecniche e microclimatiche riproducibili.",
          tags: ["Grasshopper", "File EPW", "Flusso BPS", "Python"],
          linkLabels: ["Plugin su Food4Rhino"]
        },
        {
          title: "ITMY — Dataset climatico EPW di 74 città iraniane",
          category: "Dataset di ricerca aperto",
          year: "Open Data",
          description:
            "Raccolta open-source di file climatici EnergyPlus Weather (EPW) per 74 città dell'Iran (fonte BHRC), pensata per offrire condizioni al contorno standardizzate per la modellazione energetica e l'ottimizzazione dell'involucro.",
          tags: ["EnergyPlus", "EPW", "Dati climatici", "Open Science"],
          linkLabels: ["Repository GitHub"]
        },
        {
          title: "NbS, Servizi Ecosistemici e Raffrescamento da Ondate di Calore",
          category: "Ricerca · Eurac Research, Bolzano",
          year: "2026–Presente",
          description:
            "Modellazione quantitativa del microclima urbano e dei servizi ecosistemici presso l'Istituto per le Energie Rinnovabili di Eurac Research, valutando l'efficacia dei tetti verdi estensivi durante ondate di calore presenti e future a Bolzano (accettato a CEES 2027).",
          tags: ["Nature-based Solutions", "Microclima urbano", "ENVI-met / PALM", "Resilienza climatica"],
          linkLabels: ["Profilo Eurac Research", "CEES 2027"]
        },
        {
          title: "AR e Gamification VR per comportamenti a basse emissioni",
          category: "Ricerca finanziata e Tesi Magistrale",
          year: "2019–2021",
          description:
            "Progetto di ricerca finanziato e tesi magistrale in Architettura Sostenibile (Tehran University of Art, voto 18–19/20) dedicati ad applicazioni di Realtà Aumentata e gamification VR per guidare gli utenti verso minori consumi energetici ed emissioni di CO₂.",
          tags: ["Realtà Aumentata", "Gamification VR", "Comportamento utenti", "Riduzione CO₂"],
          linkLabels: []
        }
      ],
      education: [
        {
          period: "2026 – Presente",
          degree: "Master Universitario di II Livello — Building Information Modeling (BIM)",
          institution: "Università di Pisa",
          location: "Italia",
          detail: "Specializzazione: BIM Management, BIM Coordination, BIM Specialist e gestione di Ambienti di Condivisione Dati (CDE)."
        },
        {
          period: "2022 – 2026",
          degree: "Laurea Magistrale in Environmental and Land Engineering — Climate Change Track",
          institution: "Politecnico di Torino",
          location: "Italia",
          detail: "Tesi magistrale: Optimizing Climate-Responsive PCM Integration in Office Buildings for Energy Efficiency and Comfort in Iran."
        },
        {
          period: "2017 – 2021",
          degree: "Laurea Magistrale (M.Sc.) in Sustainable Architecture",
          institution: "Tehran University of Art",
          location: "Iran",
          detail: "Tesi magistrale: Feasibility of VR Gamification Tools to Optimize User Behavior in Buildings · Valutazione: Ottimo (18–19/20)."
        },
        {
          period: "2011 – 2016",
          degree: "Laurea Triennale (B.Sc.) in Civil Engineering",
          institution: "Islamic Azad University of Mashhad",
          location: "Iran",
          detail: "Segretario dell'Associazione Scientifica degli Studenti di Ingegneria Civile."
        }
      ],
      experience: [
        {
          period: "2026 – Presente",
          role: "Trainee Researcher — Nature-based Solutions (NbS), Servizi Ecosistemici e Microclima",
          org: "Eurac Research, Istituto per le Energie Rinnovabili",
          location: "Bolzano, Italia",
          detail: "Valutazione quantitativa di Nature-based Solutions, servizi ecosistemici e microclima urbano in relazione agli spazi urbani e all'ambiente costruito."
        },
        {
          period: "2019 – 2021",
          role: "Ricercatore di progetto (Progetto di ricerca finanziato)",
          org: "Tehran University of Art",
          location: "Iran",
          detail: "Sviluppo di applicazioni in Realtà Aumentata per guidare e incentivare gli utenti a ridurre emissioni di CO₂ e consumi energetici negli edifici."
        },
        {
          period: "2020 – Presente",
          role: "Consulente per la sostenibilità",
          org: "UpGreenGrade Institute",
          location: "Consulenza e Formazione",
          detail: "Consulenza in architettura sostenibile, modellazione prestazionale degli edifici e strategie progettuali climaticamente responsive."
        },
        {
          period: "2021 – 2022",
          role: "Consulente per la sostenibilità",
          org: "Organization for Renovation, Development, and Equipping of Schools in Iran",
          location: "Iran",
          detail: "Consulenza sulle prestazioni dell'involucro per edifici scolastici efficienti dal punto di vista energetico e illuminotecnico."
        }
      ],
      teaching: [
        { period: "2023", role: "Docente a contratto", org: "University of Kurdistan" },
        { period: "2022", role: "Docente a contratto", org: "Khavaran University" },
        { period: "2020 – Presente", role: "Formatore", org: "UpGreenGrade Institute" },
        { period: "2022", role: "Formatore", org: "Modern Mehraz Asia / I.R.T.V.T.O." },
        { period: "2017 – 2018", role: "Formatore", org: "Mehraz 8 Institute" }
      ],
      awards: [
        {
          year: "Dic 2026 – Giu 2027",
          title: "Ricercatore selezionato — Google Antigravity for Science Program",
          org: "Google",
          detail: "Selezionato tra 10.000 scienziati a livello globale, con grant di 6 mesi di fascia massima per modelli AI di frontiera e plugin scientifici dedicati alla ricerca accademica."
        },
        {
          year: "Novembre 2026",
          title: "Vincitore — ACS Group Challenge, NOI Hackathon SFSCON Edition",
          org: "NOI Techpark · Bolzano, Italia",
          detail: "Team Leader di Agent-101 per lo sviluppo di Resilience Room, sistema multi-agente AI a supporto della gestione delle emergenze urbane."
        },
        {
          year: "2026",
          title: "ChatGPT for Academic Researchers",
          org: "OpenAI",
          detail: "Ammesso al programma accademico con accesso per 12 mesi allo spazio di ricerca ChatGPT Plus."
        },
        {
          year: "2022",
          title: "Mentore 3° posto — U.S. Department of Energy Solar Decathlon",
          org: "Tehran University of Art, Iran",
          detail: "Mentoring di un team studentesco nella competizione internazionale U.S. DOE Solar Decathlon per soluzioni di progettazione sostenibile."
        },
        {
          year: "2017 e 2011",
          title: "Riconoscimenti agli esami nazionali di ammissione universitaria",
          org: "Iran",
          detail: "35° posto su circa 10.000 candidati all'esame nazionale magistrale (2017); 1.400° a livello nazionale in Matematica e Fisica (2011)."
        }
      ],
      peerReviewPublishers: [
        "Elsevier (13 Riviste Q1)",
        "Nature e Springer Nature",
        "MDPI (4 Riviste Q1)",
        "Taylor & Francis, Università di Teheran e Conferenze"
      ],
      skills: [
        {
          category: "Simulazione prestazionale (BPS)",
          sublabels: ["Energia e Termica", "Luce naturale e Illuminazione", "Flussi d'aria e CFD", "Acustica"]
        },
        {
          category: "Microclima urbano e ambiente",
          sublabels: ["Microclima e GIS"]
        },
        {
          category: "Modellazione computazionale e BIM",
          sublabels: ["Progettazione e Parametrico"]
        },
        {
          category: "Ottimizzazione multi-obiettivo",
          sublabels: ["Evolutiva e Parametrica"]
        },
        {
          category: "Programmazione, Data Science e AI",
          sublabels: ["Metodi computazionali"]
        },
        {
          category: "Fattori umani e strumenti di ricerca",
          sublabels: ["Luce circadiana e Neuro-Architettura", "Analisi e Sintesi"]
        }
      ],
      languages: [
        { name: "Persiano", level: "Madrelingua", code: "C2+" },
        { name: "Inglese", level: "Fluente", code: "C1/C2" },
        { name: "Italiano", level: "Intermedio", code: "B1" },
        { name: "Francese", level: "Base", code: "A1" }
      ],
      profilesSub: {
        googleScholar: "H-index 9 · Profilo citazioni",
        orcid: "0000-0002-1446-2500",
        researchGate: "Pubblicazioni e preprint",
        linkedin: "linkedin.com/in/hamedsangin",
        github: "@hamedsangin · Open Source e Dataset",
        eurac: "Istituto per le Energie Rinnovabili · Bolzano",
        x: "@HamedSangin",
        telegram: "@sir_architect",
        instagram: "@hamed.sangin",
        food4rhino: "Plugin ChameleonPCM e BPSimulation Weather Tools"
      }
    },

    // =========================================================================
    // GERMAN
    // =========================================================================
    de: {
      meta: {
        title: "Hamed Sangin — Forscher für klimagerechtes Bauen & nachhaltige Energie",
        description:
          "Akademisches Portfolio und Lebenslauf von Hamed Sangin, interdisziplinärer Forscher bei Eurac Research (Bozen, Italien) mit Schwerpunkt Gebäudesimulation, naturbasierte Lösungen (NbS), Stadtklima, BIPV und Mehrzieloptimierung."
      },
      ui: {
        skipToContent: "Zum Hauptinhalt springen",
        nav: {
          about: "Über mich",
          research: "Forschung",
          tools: "Tools",
          publications: "Publikationen",
          experience: "Werdegang",
          skills: "Kompetenzen",
          contact: "Kontakt"
        },
        downloadCv: "Lebenslauf (PDF)",
        downloadFullCv: "Vollständigen CV laden (PDF)",
        explorePublications: "Publikationen ansehen",
        sendEmail: "E-Mail senden",
        emailQuickLink: "E-Mail",
        webToolsQuickLink: "Web-Tools",
        revealEmail: "E-Mail anzeigen",
        revealPhone: "Nummer anzeigen",
        botProtectedNote: "Vor automatisierten Bots geschützt — zum Anzeigen oder Schreiben klicken.",
        copy: "Kopieren",
        copied: "Kopiert ✓",
        cite: "Zitieren",
        doi: "DOI",
        link: "Link",
        catalog: "Katalog",
        backToTop: "Nach oben",
        searchPlaceholder: "Nach Titel, Zeitschrift, Thema oder Jahr suchen...",
        noMatchesPubs: "Keine passenden Publikationen gefunden. Bitte Filter oder Suche zurücksetzen.",
        noMatchesManuscripts: "Keine passenden Manuskripte gefunden.",
        noMatchesConf: "Keine passenden Konferenzbeiträge gefunden.",
        noMatchesBooks: "Keine passenden Bücher gefunden.",
        langMenuLabel: "Sprache auswählen",
        switchToLight: "Zum hellen Modus wechseln",
        switchToDark: "Zum dunklen Modus wechseln",
        openMenu: "Navigationsmenü öffnen",
        tabs: {
          published: "Fachartikel",
          inProgress: "In Arbeit",
          conferences: "Konferenzen",
          books: "Bücher"
        },
        tiers: {
          all: "Alle",
          Q1: "Q1",
          Q2: "Q2",
          other: "Q3 & Sonstige"
        },
        statuses: {
          "Under Revisions": "In Überarbeitung",
          "Under Review": "Im Peer-Review",
          "Peer-Reviewed": "Peer-Reviewed",
          "Preprint": "Preprint",
          "Author": "Autor",
          "Translator": "Übersetzer",
          "Translator (English to Persian)": "Übersetzer (Englisch → Persisch)",
          "Oral": "Vortrag",
          "Paper — Accepted / To be Presented": "Beitrag — Angenommen / Vortrag geplant",
          "Short Paper — Accepted": "Short Paper — Angenommen",
          "Oral Presentation": "Mündlicher Vortrag"
        },
        nlaiCatalog: "Katalog der Nationalbibliothek Irans"
      },
      hero: {
        eyebrow: "Bozen, Italien · Eurac Research · Klimagerechte gebaute Umwelt",
        name: "Hamed Sangin",
        leadHtml:
          "Gestaltung <em>klimagerechter gebauter Umwelten</em> durch Gebäudesimulation, naturbasierte Lösungen und Mehrzieloptimierung.",
        summary:
          "Interdisziplinärer Forscher an der Schnittstelle von nachhaltiger Energie, Umweltingenieurwesen, nachhaltiger Architektur und klimaresilientem Bauen. Mit zwei Masterabschlüssen in Environmental and Land Engineering (Schwerpunkt Klimawandel, Politecnico di Torino) und Nachhaltiger Architektur (Tehran University of Art) forsche ich derzeit als Trainee Researcher am Institut für Erneuerbare Energie von Eurac Research in Bozen zur quantitativen Bewertung naturbasierter Lösungen (NbS), Ökosystemleistungen und urbaner Mikroklimata.",
        secondarySummary:
          "Meine Schwerpunkte umfassen Gebäudeperformance-Simulation, Mehrzieloptimierung von Energie und Tageslicht, thermischen Komfort, gebäudeintegrierte erneuerbare und biologische Fassadensysteme sowie die Entwicklung eigener Simulationstools — belegt durch einen Google-Scholar-H-Index von 9, Open-Access-Grasshopper-Plugins, universitäre Lehre und Peer-Review für über 20 internationale Fachzeitschriften.",
        figureTitle: "Tageslicht, adaptive Fassaden & urbanes Mikroklima",
        figureMeta: "46.4983° N, 11.3548° E · Bozen / Bolzano, Italien",
        appointmentLabel: "Aktuelle Position",
        appointmentRole: "Trainee Researcher — NbS, Ökosystemleistungen & Mikroklima",
        appointmentOrg: "Eurac Research · Institut für Erneuerbare Energie (2026–Heute)",
        stats: [
          { value: "9", label: "Google Scholar H-Index" },
          { value: "14", label: "Fachartikel & Preprints" },
          { value: "23+", label: "Begutachtete Fachzeitschriften" },
          { value: "5", label: "Verfasste & übersetzte Bücher" }
        ]
      },
      sections: {
        researchKicker: "01 / Forschung & Projekte",
        researchTitle: "Forschungsagenda & ausgewählte Projekte",
        researchSubtitle:
          "Verbindung von Bauphysik, parametrischer Architektur und datengetriebener Simulation für CO₂-arme, menschenzentrierte Stadt- und Gebäudesysteme.",
        researchThemesHeading: "Zentrale Forschungsfelder",
        projectsHeading: "Softwaretools, offene Datensätze & ausgewählte Projekte",
        labBannerKicker: "Interaktives Web-Labor · Kostenlose Tools",
        labBannerTitle: "Offene Bauphysik- & Simulations-Tools",
        labBannerDesc:
          "EnergyPlus-Wetterdateien (.epw) analysieren, UHI-Effekte auf PV-Erträge und Gründach-Kühlung berechnen sowie klimagerechte PCM-Hüllen auslegen — 100 % lokal im Browser.",
        labBannerCta: "Zum Web-Labor",
        pubKicker: "02 / Publikationen",
        pubTitle: "Wissenschaftliche Veröffentlichungen",
        pubSubtitle:
          "Peer-reviewte Fachartikel in Q1–Q3-Zeitschriften, eingereichte Manuskripte, internationale Konferenzbeiträge sowie Fachbücher und Übersetzungen.",
        pubSubmittedHeading: "In Überarbeitung & im Begutachtungsverfahren",
        pubInPrepHeading: "Manuskripte in Vorbereitung",
        expKicker: "03 / Werdegang",
        expTitle: "Ausbildung, Erfahrung & Auszeichnungen",
        expSubtitle:
          "Akademische Laufbahn in Italien und Iran verbunden mit interdisziplinärer Forschung, Nachhaltigkeitsberatung, Hochschullehre und internationalem Peer-Review.",
        educationHeading: "Akademische Ausbildung",
        experienceHeading: "Forschung & Beratung",
        teachingHeading: "Lehre & akademische Dozententätigkeit",
        awardsHeading: "Auszeichnungen, Stipendien & Wettbewerbe",
        peerReviewSummary: "Wissenschaftliches Peer-Review — Fachzeitschriften & Konferenzen",
        peerReviewMeta: "23 Zeitschriften · UIA 2023",
        certificatesSummary: "Weiterbildungen & verifizierte Zertifikate",
        certificatesMeta: "25 Zertifikate",
        skillsKicker: "04 / Kompetenzen",
        skillsTitle: "Technische & rechnergestützte Fähigkeiten",
        skillsSubtitle:
          "Simulationsumgebungen, Stadtklimamodelle, Mehrzieloptimierung, BIM-Prozesse und wissenschaftliche Python-Workflows.",
        languagesHeading: "Sprachen",
        contactKicker: "05 / Kontakt",
        contactTitle: "Vernetzen & Zusammenarbeiten",
        contactCopy:
          "Ich freue mich über Forschungskooperationen, Promotions- oder Forschungsanfragen, Gastvorträge, Peer-Review-Anfragen sowie Nachhaltigkeitsberatung rund um klimagerechte Architektur, Gebäudesimulation und urbanes Mikroklima.",
        contactEmail: "E-Mail",
        contactPhone: "Telefon",
        contactLocation: "Standort",
        contactLocationValue: "Bozen / Bolzano, Italien",
        contactProfilesHeading: "Wissenschaftliche & soziale Profile",
        referencesNote:
          "Akademische Referenzen (Tehran University of Art, Aalborg University, Ferdowsi University of Mashhad und University of Tehran) sind auf Anfrage verfügbar.",
        footerTagline: "Bozen, Italien · Optimiert für schnelles Static Hosting"
      },
      researchThemes: [
        {
          index: "01",
          title: "Gebäudeperformance-Simulation (BPS)",
          detail: "Integrierte Modellierung von Energiebedarf, Tageslicht, thermischem Komfort, Strömung (CFD) und Raumakustik in verschiedenen Klimazonen."
        },
        {
          index: "02",
          title: "Naturbasierte Lösungen & Stadtklima",
          detail: "Quantitative Bewertung urbaner Begrünung, Kühlung durch Gründächer bei Hitzewellen, Ökosystemleistungen und mikroklimatischer Resilienz."
        },
        {
          index: "03",
          title: "Erneuerbare & bio-adaptive Gebäudehüllen",
          detail: "Gebäudeintegrierte Photovoltaik (BIPV), Mikroalgen-Photobioreaktorfassaden, biomimetische Hüllen und Phasenwechselmaterialien (PCM)."
        },
        {
          index: "04",
          title: "Mehrziel- & datengetriebene Optimierung",
          detail: "Evolutionäre Algorithmen, Surrogatmodelle, Sensitivitätsanalysen und klimaresiliente Gebäudeplanung unter künftigem Klimawandel."
        },
        {
          index: "05",
          title: "Geodatenanalyse (GIS) & Fernerkundung",
          detail: "Räumliche Umweltbewertung, Kopplung städtischer Wärmeinseln (UHI) und Potenzialkartierung erneuerbarer Energien im Stadtraum."
        },
        {
          index: "06",
          title: "Nutzerzentriertes Design & Immersive Tech",
          detail: "Visuelle und kognitive Nutzerleistung (EEG/fMRT, zirkadianes Licht) sowie VR/AR/MR-Anwendungen für nachhaltigen Gebäudebetrieb."
        }
      ],
      projects: [
        {
          title: "Resilience Room (Agent-101)",
          category: "KI & Urbane Resilienz · Hackathon-Gewinner",
          year: "2026",
          description:
            "Gewinner der ACS Group Challenge beim NOI Hackathon SFSCON Edition (NOI Techpark, Bozen). Teamleiter von Agent-101 für ein KI-gestütztes Multi-Agenten-Entscheidungssystem für urbane Krisen mit Live-Open-Data aus Südtirol und Human-in-the-Loop-Governance.",
          tags: ["Multi-Agenten-KI", "Urbane Hitzewelle", "Open Data", "Entscheidungsunterstützung"],
          linkLabels: ["GitHub-Repository", "NOI-Hackathon-Projekt"]
        },
        {
          title: "ChameleonPCM",
          category: "Grasshopper-Plugin · Thermische Hülle",
          year: "Open Tool",
          description:
            "Auf Food4Rhino veröffentlichtes parametrisches Grasshopper-Plugin zur klimagerechten Integration von Phasenwechselmaterialien (PCM) und Bewertung thermischer Gebäudehüllen in Rhino/Grasshopper.",
          tags: ["Grasshopper", "Rhino", "PCM", "EnergyPlus"],
          linkLabels: ["Food4Rhino-Plugin"]
        },
        {
          title: "BPSimulation Weather File Tools",
          category: "Grasshopper-Plugin · Klimadaten",
          year: "Open Tool",
          description:
            "Offenes Grasshopper-Toolkit auf Food4Rhino zum Auslesen, Prüfen, Transformieren und Aufbereiten von EPW-Wetterdateien für reproduzierbare Energie-, Tageslicht- und Mikroklimasimulationen.",
          tags: ["Grasshopper", "EPW-Wetterdaten", "BPS-Workflow", "Python"],
          linkLabels: ["Food4Rhino-Plugin"]
        },
        {
          title: "ITMY — EPW-Klimadatensatz für 74 Städte im Iran",
          category: "Offener Forschungsdatensatz",
          year: "Open Data",
          description:
            "Kuratierte Open-Source-Sammlung von EnergyPlus-Wetterdateien (EPW) für 74 iranische Städte (Quelle: BHRC) als standardisierte Grundlage für Energiesimulationen, Solarstudien und Fassadenoptimierungen.",
          tags: ["EnergyPlus", "EPW", "Klimadaten", "Open Science"],
          linkLabels: ["GitHub-Repository"]
        },
        {
          title: "NbS, Ökosystemleistungen & Kühlung bei Hitzewellen",
          category: "Forschung · Eurac Research, Bozen",
          year: "2026–Heute",
          description:
            "Quantitative Mikroklima- und Ökosystemmodellierung am Institut für Erneuerbare Energie von Eurac Research zur Kühlwirkung extensiver Gründächer bei gegenwärtigen und künftigen Hitzewellen in Bozen (angenommen bei CEES 2027).",
          tags: ["Naturbasierte Lösungen", "Stadtklima", "ENVI-met / PALM", "Klimaresilienz"],
          linkLabels: ["Eurac-Research-Profil", "CEES 2027"]
        },
        {
          title: "AR & VR-Gamification für klimafreundliches Nutzerverhalten",
          category: "Geförderte Forschung & Masterarbeit",
          year: "2019–2021",
          description:
            "Gefördertes Forschungsprojekt und Masterarbeit in Nachhaltiger Architektur (Tehran University of Art, Note 18–19/20) zur Entwicklung von Augmented-Reality- und VR-Gamification-Tools zur Senkung von CO₂-Emissionen und Energieverbrauch in Gebäuden.",
          tags: ["Augmented Reality", "VR-Gamification", "Nutzerverhalten", "CO₂-Reduktion"],
          linkLabels: []
        }
      ],
      education: [
        {
          period: "2026 – Heute",
          degree: "Universitätsmaster 2. Grades — Building Information Modeling (BIM)",
          institution: "Universität Pisa (Università di Pisa)",
          location: "Italien",
          detail: "Schwerpunkt: BIM-Management, BIM-Koordination, BIM-Spezialist und Common Data Environment (CDE)-Management."
        },
        {
          period: "2022 – 2026",
          degree: "M.Sc. in Environmental and Land Engineering — Schwerpunkt Klimawandel",
          institution: "Politecnico di Torino",
          location: "Italien",
          detail: "Masterarbeit: Optimizing Climate-Responsive PCM Integration in Office Buildings for Energy Efficiency and Comfort in Iran."
        },
        {
          period: "2017 – 2021",
          degree: "M.Sc. in Nachhaltiger Architektur",
          institution: "Tehran University of Art",
          location: "Iran",
          detail: "Masterarbeit: Feasibility of VR Gamification Tools to Optimize User Behavior in Buildings · Note: Sehr gut (18–19/20)."
        },
        {
          period: "2011 – 2016",
          degree: "B.Sc. in Bauingenieurwesen (Civil Engineering)",
          institution: "Islamic Azad University of Mashhad",
          location: "Iran",
          detail: "Sekretär der Wissenschaftlichen Studierendenvereinigung für Bauingenieurwesen."
        }
      ],
      experience: [
        {
          period: "2026 – Heute",
          role: "Trainee Researcher — Naturbasierte Lösungen (NbS), Ökosystemleistungen & Mikroklima",
          org: "Eurac Research, Institut für Erneuerbare Energie",
          location: "Bozen, Italien",
          detail: "Quantitative Bewertung naturbasierter Lösungen, Ökosystemleistungen und urbaner Mikroklimata im Zusammenspiel mit städtischen Räumen und Gebäuden."
        },
        {
          period: "2019 – 2021",
          role: "Projektforscher (Gefördertes Forschungsprojekt)",
          org: "Tehran University of Art",
          location: "Iran",
          detail: "Entwicklung von Augmented-Reality-Anwendungen zur Unterstützung von Gebäudenutzern bei der Reduktion von CO₂-Emissionen und Energieverbrauch."
        },
        {
          period: "2020 – Heute",
          role: "Nachhaltigkeitsberater",
          org: "UpGreenGrade Institute",
          location: "Beratung & Weiterbildung",
          detail: "Beratung zu nachhaltiger Architektur, Gebäudesimulation und klimagerechten Entwurfsstrategien."
        },
        {
          period: "2021 – 2022",
          role: "Nachhaltigkeitsberater",
          org: "Organization for Renovation, Development, and Equipping of Schools in Iran",
          location: "Iran",
          detail: "Fassaden- und Energieberatung für tageslicht- und energieoptimierte Schulgebäude."
        }
      ],
      teaching: [
        { period: "2023", role: "Lehrbeauftragter", org: "University of Kurdistan" },
        { period: "2022", role: "Lehrbeauftragter", org: "Khavaran University" },
        { period: "2020 – Heute", role: "Dozent", org: "UpGreenGrade Institute" },
        { period: "2022", role: "Dozent", org: "Modern Mehraz Asia / I.R.T.V.T.O." },
        { period: "2017 – 2018", role: "Dozent", org: "Mehraz 8 Institute" }
      ],
      awards: [
        {
          year: "Dez 2026 – Jun 2027",
          title: "Ausgewählter Forscher — Google Antigravity for Science Program",
          org: "Google",
          detail: "Ausgewählt unter 10.000 Wissenschaftler:innen weltweit mit 6-monatiger Spitzenförderung für modernste KI-Modelle und wissenschaftliche Workflow-Plugins."
        },
        {
          year: "November 2026",
          title: "Gewinner — ACS Group Challenge, NOI Hackathon SFSCON Edition",
          org: "NOI Techpark · Bozen, Italien",
          detail: "Teamleiter von Agent-101 zur Entwicklung von Resilience Room, einem KI-gestützten Multi-Agenten-Entscheidungssystem für urbanes Krisenmanagement."
        },
        {
          year: "2026",
          title: "ChatGPT for Academic Researchers",
          org: "OpenAI",
          detail: "Aufnahme in das akademische Forschungsprogramm mit 12-monatigem ChatGPT-Plus-Forschungszugang."
        },
        {
          year: "2022",
          title: "3. Platz als Mentor — U.S. Department of Energy Solar Decathlon",
          org: "Tehran University of Art, Iran",
          detail: "Betreuung eines Studierendenteams im internationalen U.S.-DOE-Solar-Decathlon-Wettbewerb für nachhaltige Gebäudeentwürfe."
        },
        {
          year: "2017 & 2011",
          title: "Auszeichnungen bei nationalen Universitäts-Aufnahmeprüfungen",
          org: "Iran",
          detail: "Rang 35 unter ca. 10.000 Teilnehmenden in der nationalen Master-Aufnahmeprüfung (2017); Rang 1.400 landesweit in Mathematik & Physik (2011)."
        }
      ],
      peerReviewPublishers: [
        "Elsevier (13 Q1-Zeitschriften)",
        "Nature & Springer Nature",
        "MDPI (4 Q1-Zeitschriften)",
        "Taylor & Francis, Universität Teheran & Konferenz"
      ],
      skills: [
        {
          category: "Gebäudeperformance-Simulation",
          sublabels: ["Energie & Thermik", "Tageslicht & Beleuchtung", "Strömung & CFD", "Akustik"]
        },
        {
          category: "Stadtklima & Umweltsimulation",
          sublabels: ["Mikroklima & GIS"]
        },
        {
          category: "Parametrisches Design & BIM",
          sublabels: ["Entwurf & Modellierung"]
        },
        {
          category: "Mehrzieloptimierung",
          sublabels: ["Evolutionär & Parametrisch"]
        },
        {
          category: "Programmierung, Data Science & KI",
          sublabels: ["Rechnergestützte Methoden"]
        },
        {
          category: "Nutzerfokus & Forschungstools",
          sublabels: ["Zirkadianik & Neuroarchitektur", "Analyse & Synthese"]
        }
      ],
      languages: [
        { name: "Persisch", level: "Muttersprache", code: "C2+" },
        { name: "Englisch", level: "Fließend", code: "C1/C2" },
        { name: "Italienisch", level: "Mittelstufe", code: "B1" },
        { name: "Französisch", level: "Grundkenntnisse", code: "A1" }
      ],
      profilesSub: {
        googleScholar: "H-Index 9 · Zitationsprofil",
        orcid: "0000-0002-1446-2500",
        researchGate: "Publikationen & Volltext-Preprints",
        linkedin: "linkedin.com/in/hamedsangin",
        github: "@hamedsangin · Open Source & Datensätze",
        eurac: "Institut für Erneuerbare Energie · Bozen",
        x: "@HamedSangin",
        telegram: "@sir_architect",
        instagram: "@hamed.sangin",
        food4rhino: "ChameleonPCM & BPSimulation Weather Tools"
      }
    },

    // =========================================================================
    // FRENCH
    // =========================================================================
    fr: {
      meta: {
        title: "Hamed Sangin — Chercheur en environnement bâti durable et énergie",
        description:
          "Portfolio académique et CV de Hamed Sangin, chercheur interdisciplinaire à Eurac Research (Bolzano, Italie), spécialisé en simulation énergétique des bâtiments, solutions fondées sur la nature, microclimat urbain, BIPV et optimisation multi-objectif."
      },
      ui: {
        skipToContent: "Aller au contenu principal",
        nav: {
          about: "À propos",
          research: "Recherche",
          tools: "Outils",
          publications: "Publications",
          experience: "Parcours",
          skills: "Compétences",
          contact: "Contact"
        },
        downloadCv: "Télécharger CV (PDF)",
        downloadFullCv: "Télécharger le CV complet (PDF)",
        explorePublications: "Voir les publications",
        sendEmail: "Envoyer un e-mail",
        emailQuickLink: "E-mail",
        webToolsQuickLink: "Outils Web",
        revealEmail: "Afficher l'e-mail",
        revealPhone: "Afficher le numéro",
        botProtectedNote: "Protégés contre les bots automatisés — cliquez pour afficher ou écrire directement.",
        copy: "Copier",
        copied: "Copié ✓",
        cite: "Citer",
        doi: "DOI",
        link: "Lien",
        catalog: "Catalogue",
        backToTop: "Haut de page",
        searchPlaceholder: "Rechercher par titre, revue, thème ou année...",
        noMatchesPubs: "Aucune publication correspondante. Essayez de réinitialiser la recherche ou le filtre.",
        noMatchesManuscripts: "Aucun manuscrit correspondant.",
        noMatchesConf: "Aucune communication trouvée.",
        noMatchesBooks: "Aucun ouvrage trouvé.",
        langMenuLabel: "Choisir la langue",
        switchToLight: "Passer en mode clair",
        switchToDark: "Passer en mode sombre",
        openMenu: "Ouvrir le menu de navigation",
        tabs: {
          published: "Articles de revue",
          inProgress: "En cours",
          conferences: "Conférences",
          books: "Ouvrages"
        },
        tiers: {
          all: "Tous",
          Q1: "Q1",
          Q2: "Q2",
          other: "Q3 et autres"
        },
        statuses: {
          "Under Revisions": "En révision",
          "Under Review": "En évaluation",
          "Peer-Reviewed": "Comité de lecture",
          "Preprint": "Prépublication",
          "Author": "Auteur",
          "Translator": "Traducteur",
          "Translator (English to Persian)": "Traducteur (Anglais → Persan)",
          "Oral": "Oral",
          "Paper — Accepted / To be Presented": "Article — Accepté / À présenter",
          "Short Paper — Accepted": "Article court — Accepté",
          "Oral Presentation": "Présentation orale"
        },
        nlaiCatalog: "Catalogue de la Bibliothèque nationale d'Iran"
      },
      hero: {
        eyebrow: "Bolzano, Italie · Eurac Research · Environnements bâtis durables",
        name: "Hamed Sangin",
        leadHtml:
          "Concevoir des <em>environnements bâtis adaptés au climat</em> par la simulation de performance, les solutions fondées sur la nature et l'optimisation multi-objectif.",
        summary:
          "Chercheur interdisciplinaire à la croisée de l'énergie durable, du génie environnemental, de l'architecture durable et de la résilience climatique du bâti. Titulaire de deux Masters — en Ingénierie de l'Environnement et du Territoire (parcours Changement Climatique, Politecnico di Torino) et en Architecture Durable (Tehran University of Art) —, je suis actuellement chercheur stagiaire à l'Institut des Énergies Renouvelables d'Eurac Research à Bolzano, où j'évalue quantitativement les solutions fondées sur la nature (NbS), les services écosystémiques et le microclimat urbain.",
        secondarySummary:
          "Mes travaux couvrent la simulation énergétique et lumineuse, le confort thermique, les façades renouvelables et biologiques intégrées ainsi que le développement d'outils computationnels — soutenus par un indice H de 9 sur Google Scholar, des plugins Grasshopper en libre accès, l'enseignement universitaire et l'évaluation par les pairs pour plus de 20 revues internationales.",
        figureTitle: "Lumière naturelle, enveloppes adaptatives et microclimat urbain",
        figureMeta: "46.4983° N, 11.3548° E · Bolzano / Bozen, Italie",
        appointmentLabel: "Poste actuel",
        appointmentRole: "Chercheur stagiaire — NbS, services écosystémiques et microclimat",
        appointmentOrg: "Eurac Research · Institut des Énergies Renouvelables (2026–Présent)",
        stats: [
          { value: "9", label: "Indice H sur Google Scholar" },
          { value: "14", label: "Articles publiés et préprints" },
          { value: "23+", label: "Revues évaluées (peer-review)" },
          { value: "5", label: "Ouvrages écrits et traduits" }
        ]
      },
      sections: {
        researchKicker: "01 / Recherche et Projets",
        researchTitle: "Axes de recherche et réalisations",
        researchSubtitle:
          "Relier physique environnementale, architecture paramétrique et simulation orientée données pour des bâtiments et espaces urbains bas carbone centrés sur l'humain.",
        researchThemesHeading: "Axes de recherche principaux",
        projectsHeading: "Logiciels, jeux de données ouverts et projets phares",
        labBannerKicker: "Laboratoire Web Interactif · Outils Gratuits",
        labBannerTitle: "Calculateurs Ouverts en Physique du Bâtiment",
        labBannerDesc:
          "Analysez des fichiers météo EnergyPlus (.epw), quantifiez l'effet d'îlot de chaleur urbain (ICU) sur le photovoltaïque et dimensionnez des enveloppes PCM — 100 % dans le navigateur.",
        labBannerCta: "Ouvrir le laboratoire",
        pubKicker: "02 / Publications",
        pubTitle: "Production scientifique",
        pubSubtitle:
          "Articles dans des revues à comité de lecture (Q1–Q3), manuscrits en évaluation, actes de conférences internationales et ouvrages publiés ou traduits.",
        pubSubmittedHeading: "En révision et en évaluation",
        pubInPrepHeading: "Manuscrits en préparation",
        expKicker: "03 / Parcours",
        expTitle: "Formation, expérience et distinctions",
        expSubtitle:
          "Formation académique entre l'Italie et l'Iran alliée à la recherche interdisciplinaire, au conseil en durabilité, à l'enseignement et à l'expertise scientifique.",
        educationHeading: "Formation",
        experienceHeading: "Recherche et conseil",
        teachingHeading: "Enseignement universitaire et formations",
        awardsHeading: "Prix, bourses et distinctions",
        peerReviewSummary: "Évaluation par les pairs — Revues internationales et conférences",
        peerReviewMeta: "23 Revues · UIA 2023",
        certificatesSummary: "Formations spécialisées et certificats vérifiés",
        certificatesMeta: "25 Certificats",
        skillsKicker: "04 / Compétences",
        skillsTitle: "Compétences techniques et computationnelles",
        skillsSubtitle:
          "Moteurs de simulation du bâtiment, modèles de microclimat urbain, optimisation multi-objectif, workflows BIM et outils scientifiques Python.",
        languagesHeading: "Langues",
        contactKicker: "05 / Contact",
        contactTitle: "Échanger et collaborer",
        contactCopy:
          "Je suis ouvert aux collaborations de recherche, opportunités doctorales ou postdoctorales, conférences invitées, évaluations d'articles et missions de conseil en architecture durable, simulation énergétique et microclimat urbain.",
        contactEmail: "E-mail",
        contactPhone: "Téléphone",
        contactLocation: "Localisation",
        contactLocationValue: "Bolzano / Bozen, Italie",
        contactProfilesHeading: "Profils académiques et réseaux",
        referencesNote:
          "Les références académiques (Tehran University of Art, Aalborg University, Ferdowsi University of Mashhad et University of Tehran) sont disponibles sur demande.",
        footerTagline: "Bolzano, Italie · Site statique haute performance"
      },
      researchThemes: [
        {
          index: "01",
          title: "Simulation de performance des bâtiments (BPS)",
          detail: "Modélisation intégrée de l'énergie, de l'éclairage naturel, du confort thermique, de l'aéraulique (CFD) et de l'acoustique sous divers climats."
        },
        {
          index: "02",
          title: "Solutions fondées sur la nature et microclimat urbain",
          detail: "Évaluation quantitative de la végétalisation urbaine, du rafraîchissement des toitures végétalisées en canicule et des services écosystémiques."
        },
        {
          index: "03",
          title: "Enveloppes renouvelables et bio-adaptatives",
          detail: "Photovoltaïque intégré au bâti (BIPV), façades photobioréacteurs à microalgues, enveloppes biomimétiques et matériaux à changement de phase (MCP)."
        },
        {
          index: "04",
          title: "Optimisation multi-objectif et science des données",
          detail: "Algorithmes évolutionnaires, métamodèles, analyses de sensibilité et conception résiliente face au changement climatique futur."
        },
        {
          index: "05",
          title: "Analyse géospatiale (SIG) et télédétection",
          detail: "Évaluation environnementale spatiale, couplage d'îlots de chaleur urbains (ICU) et cartographie du potentiel énergétique urbain."
        },
        {
          index: "06",
          title: "Conception centrée sur l'humain et XR",
          detail: "Performance visuelle et cognitive des occupants (EEG/IRMf, lumière circadienne) et outils VR/AR/MR pour l'exploitation durable des bâtiments."
        }
      ],
      projects: [
        {
          title: "Resilience Room (Agent-101)",
          category: "IA & Résilience Urbaine · Lauréat Hackathon",
          year: "2026",
          description:
            "Lauréat du défi ACS Group au NOI Hackathon SFSCON Edition (NOI Techpark, Bolzano). Chef d'équipe d'Agent-101 pour un système multi-agents d'aide à la décision de crise urbaine intégrant les données ouvertes du Tyrol du Sud et une gouvernance humaine.",
          tags: ["IA Multi-Agents", "Canicule urbaine", "Données ouvertes", "Aide à la décision"],
          linkLabels: ["Dépôt GitHub", "Projet NOI Hackathon"]
        },
        {
          title: "ChameleonPCM",
          category: "Plugin Grasshopper · Enveloppe thermique",
          year: "Outil ouvert",
          description:
            "Plugin paramétrique Grasshopper publié sur Food4Rhino facilitant l'intégration climatique de matériaux à changement de phase (MCP) et l'analyse thermique d'enveloppes dans Rhino/Grasshopper.",
          tags: ["Grasshopper", "Rhino", "MCP / PCM", "EnergyPlus"],
          linkLabels: ["Plugin Food4Rhino"]
        },
        {
          title: "BPSimulation Weather File Tools",
          category: "Plugin Grasshopper · Données climatiques",
          year: "Outil ouvert",
          description:
            "Boîte à outils Grasshopper en libre accès sur Food4Rhino pour analyser, inspecter, transformer et préparer des fichiers météo EPW dédiés aux simulations énergétiques, lumineuses et microclimatiques.",
          tags: ["Grasshopper", "Fichiers EPW", "Flux BPS", "Python"],
          linkLabels: ["Plugin Food4Rhino"]
        },
        {
          title: "ITMY — Jeu de données climatiques EPW (74 villes d'Iran)",
          category: "Jeu de données ouvert",
          year: "Open Data",
          description:
            "Collection open-source de fichiers météorologiques EnergyPlus (EPW) couvrant 74 villes d'Iran (source BHRC), offrant des conditions climatiques normalisées pour la modélisation énergétique et l'optimisation d'enveloppes.",
          tags: ["EnergyPlus", "EPW", "Données climatiques", "Science ouverte"],
          linkLabels: ["Dépôt GitHub"]
        },
        {
          title: "NbS, services écosystémiques et rafraîchissement en canicule",
          category: "Recherche · Eurac Research, Bolzano",
          year: "2026–Présent",
          description:
            "Modélisation quantitative du microclimat urbain et des services écosystémiques à Eurac Research, évaluant l'effet rafraîchissant des toitures végétalisées extensives lors de canicules présentes et futures à Bolzano (accepté à CEES 2027).",
          tags: ["Solutions fondées sur la nature", "Microclimat urbain", "ENVI-met / PALM", "Résilience climatique"],
          linkLabels: ["Profil Eurac Research", "CEES 2027"]
        },
        {
          title: "RA et gamification RV pour la sobriété énergétique",
          category: "Recherche financée et Mémoire de Master",
          year: "2019–2021",
          description:
            "Projet financé et mémoire de Master en Architecture Durable (Tehran University of Art, note 18–19/20) concevant des applications de Réalité Augmentée et de gamification RV pour réduire les émissions de CO₂ et la consommation énergétique des bâtiments.",
          tags: ["Réalité Augmentée", "Gamification RV", "Comportement occupant", "Bas carbone"],
          linkLabels: []
        }
      ],
      education: [
        {
          period: "2026 – Présent",
          degree: "Master Universitaire de 2e niveau — Building Information Modeling (BIM)",
          institution: "Université de Pise (Università di Pisa)",
          location: "Italie",
          detail: "Spécialisation : BIM Management, coordination BIM, BIM Specialist et gestion d'environnements de données communs (CDE)."
        },
        {
          period: "2022 – 2026",
          degree: "Master (M.Sc.) en Génie de l'Environnement et du Territoire — Changement Climatique",
          institution: "Politecnico di Torino",
          location: "Italie",
          detail: "Mémoire : Optimizing Climate-Responsive PCM Integration in Office Buildings for Energy Efficiency and Comfort in Iran."
        },
        {
          period: "2017 – 2021",
          degree: "Master (M.Sc.) en Architecture Durable",
          institution: "Tehran University of Art",
          location: "Iran",
          detail: "Mémoire : Feasibility of VR Gamification Tools to Optimize User Behavior in Buildings · Mention : Très Bien (18–19/20)."
        },
        {
          period: "2011 – 2016",
          degree: "Licence (B.Sc.) en Génie Civil",
          institution: "Islamic Azad University of Mashhad",
          location: "Iran",
          detail: "Secrétaire de l'Association scientifique des étudiants en génie civil."
        }
      ],
      experience: [
        {
          period: "2026 – Présent",
          role: "Chercheur stagiaire — Solutions fondées sur la nature (NbS), services écosystémiques et microclimat",
          org: "Eurac Research, Institut des Énergies Renouvelables",
          location: "Bolzano, Italie",
          detail: "Évaluation quantitative des solutions fondées sur la nature, des services écosystémiques et du microclimat en lien avec l'espace urbain et le bâti."
        },
        {
          period: "2019 – 2021",
          role: "Chercheur de projet (Projet étudiant financé)",
          org: "Tehran University of Art",
          location: "Iran",
          detail: "Création d'applications en Réalité Augmentée pour guider et encourager les occupants à réduire leurs émissions de CO₂ et consommations énergétiques."
        },
        {
          period: "2020 – Présent",
          role: "Consultant en durabilité",
          org: "UpGreenGrade Institute",
          location: "Conseil et Formation",
          detail: "Conseil en architecture durable, modélisation des performances énergétiques et stratégies de conception bioclimatique."
        },
        {
          period: "2021 – 2022",
          role: "Consultant en durabilité",
          org: "Organization for Renovation, Development, and Equipping of Schools in Iran",
          location: "Iran",
          detail: "Conseil en performance d'enveloppe pour l'efficacité énergétique et l'éclairage naturel d'établissements scolaires."
        }
      ],
      teaching: [
        { period: "2023", role: "Professeur vacataire", org: "University of Kurdistan" },
        { period: "2022", role: "Professeur vacataire", org: "Khavaran University" },
        { period: "2020 – Présent", role: "Formateur", org: "UpGreenGrade Institute" },
        { period: "2022", role: "Formateur", org: "Modern Mehraz Asia / I.R.T.V.T.O." },
        { period: "2017 – 2018", role: "Formateur", org: "Mehraz 8 Institute" }
      ],
      awards: [
        {
          year: "Déc 2026 – Juin 2027",
          title: "Chercheur sélectionné — Google Antigravity for Science Program",
          org: "Google",
          detail: "Sélectionné parmi 10 000 scientifiques dans le monde, bénéficiant d'une bourse de 6 mois donnant accès aux modèles d'IA avancés et aux plugins de recherche scientifique."
        },
        {
          year: "Novembre 2026",
          title: "Lauréat — Défi ACS Group, NOI Hackathon SFSCON Edition",
          org: "NOI Techpark · Bolzano, Italie",
          detail: "Chef d'équipe d'Agent-101, concepteur de Resilience Room — un système multi-agents d'aide à la décision pour la gestion de crises urbaines."
        },
        {
          year: "2026",
          title: "ChatGPT for Academic Researchers",
          org: "OpenAI",
          detail: "Sélectionné dans le programme de recherche académique avec un espace ChatGPT Plus dédié pendant 12 mois."
        },
        {
          year: "2022",
          title: "Mentor 3e place — U.S. Department of Energy Solar Decathlon",
          org: "Tehran University of Art, Iran",
          detail: "Encadrement d'une équipe étudiante lors de la compétition internationale Solar Decathlon pour la conception de bâtiments durables."
        },
        {
          year: "2017 et 2011",
          title: "Distinctions aux concours nationaux d'entrée universitaire",
          org: "Iran",
          detail: "Classé 35e sur ~10 000 candidats au concours national de Master (2017) ; classé 1 400e au niveau national en Mathématiques et Physique (2011)."
        }
      ],
      peerReviewPublishers: [
        "Elsevier (13 revues Q1)",
        "Nature et Springer Nature",
        "MDPI (4 revues Q1)",
        "Taylor & Francis, Université de Téhéran et Conférence"
      ],
      skills: [
        {
          category: "Simulation de performance (BPS)",
          sublabels: ["Énergie et thermique", "Lumière naturelle et éclairage", "Aéraulique et CFD", "Acoustique"]
        },
        {
          category: "Microclimat urbain et environnement",
          sublabels: ["Microclimat et SIG"]
        },
        {
          category: "Modélisation paramétrique et BIM",
          sublabels: ["Conception et paramétrique"]
        },
        {
          category: "Optimisation multi-objectif",
          sublabels: ["Évolutionnaire et paramétrique"]
        },
        {
          category: "Programmation, Data Science et IA",
          sublabels: ["Méthodes computationnelles"]
        },
        {
          category: "Facteurs humains et outils de recherche",
          sublabels: ["Circadien et neuro-architecture", "Analyse et synthèse"]
        }
      ],
      languages: [
        { name: "Persan", level: "Langue maternelle", code: "C2+" },
        { name: "Anglais", level: "Courant", code: "C1/C2" },
        { name: "Italien", level: "Intermédiaire", code: "B1" },
        { name: "Français", level: "Élémentaire", code: "A1" }
      ],
      profilesSub: {
        googleScholar: "Indice H 9 · Citations",
        orcid: "0000-0002-1446-2500",
        researchGate: "Publications et prépublications",
        linkedin: "linkedin.com/in/hamedsangin",
        github: "@hamedsangin · Open Source et Données",
        eurac: "Institut des Énergies Renouvelables · Bolzano",
        x: "@HamedSangin",
        telegram: "@sir_architect",
        instagram: "@hamed.sangin",
        food4rhino: "Plugins ChameleonPCM et BPSimulation Weather Tools"
      }
    },

    // =========================================================================
    // PERSIAN (RTL)
    // =========================================================================
    fa: {
      meta: {
        title: "حامد سنگین — پژوهشگر محیط مصنوع هم‌اقلیم و انرژی پایدار",
        description:
          "وب‌سایت علمی و رزومه حامد سنگین، پژوهشگر میان‌رشته‌ای در Eurac Research (بولزانو، ایتالیا) در حوزه شبیه‌سازی عملکرد ساختمان، راهکارهای مبتنی بر طبیعت (NbS)، خرداقلیم شهری، BIPV و بهینه‌سازی چندهدفه."
      },
      ui: {
        skipToContent: "رفتن به محتوای اصلی",
        nav: {
          about: "درباره من",
          research: "پژوهش و پروژه‌ها",
          tools: "ابزارها",
          publications: "انتشارات",
          experience: "سوابق",
          skills: "مهارت‌ها",
          contact: "تماس"
        },
        downloadCv: "دانلود رزومه (PDF)",
        downloadFullCv: "دانلود رزومه کامل (PDF)",
        explorePublications: "مشاهده مقالات و انتشارات",
        sendEmail: "ارسال ایمیل",
        emailQuickLink: "ایمیل",
        webToolsQuickLink: "ابزارهای وب",
        revealEmail: "نمایش ایمیل",
        revealPhone: "نمایش شماره",
        botProtectedNote: "شماره تماس و ایمیل در برابر ربات‌های جمع‌آوری داده محافظت شده‌اند — برای نمایش کلیک کنید.",
        copy: "کپی",
        copied: "کپی شد ✓",
        cite: "استناد",
        doi: "DOI",
        link: "لینک",
        catalog: "کتابخانه ملی",
        backToTop: "بازگشت به بالا",
        searchPlaceholder: "جستجو بر اساس عنوان، ژورنال، کلیدواژه یا سال...",
        noMatchesPubs: "مقاله‌ای با این مشخصات یافت نشد. فیلتر یا عبارت جستجو را پاک کنید.",
        noMatchesManuscripts: "پیش‌نویس یا مقاله در دست بررسی مرتبطی یافت نشد.",
        noMatchesConf: "مقاله کنفرانسی با این مشخصات یافت نشد.",
        noMatchesBooks: "کتابی با این مشخصات یافت نشد.",
        langMenuLabel: "انتخاب زبان",
        switchToLight: "تغییر به حالت روشن",
        switchToDark: "تغییر به حالت تاریک",
        openMenu: "باز کردن منو",
        tabs: {
          published: "مقالات ژورنالی",
          inProgress: "در دست داوری و نگارش",
          conferences: "کنفرانس‌ها",
          books: "کتاب‌ها"
        },
        tiers: {
          all: "همه",
          Q1: "Q1",
          Q2: "Q2",
          other: "Q3 و سایر"
        },
        statuses: {
          "Under Revisions": "در مرحله اصلاحات",
          "Under Review": "در حال داوری",
          "Peer-Reviewed": "علمی-پژوهشی",
          "Preprint": "پیش‌انتشار",
          "Author": "مؤلف",
          "Translator": "مترجم",
          "Translator (English to Persian)": "مترجم (انگلیسی به فارسی)",
          "Oral": "سخنرانی",
          "Paper — Accepted / To be Presented": "مقاله — پذیرفته‌شده / در انتظار ارائه",
          "Short Paper — Accepted": "مقاله کوتاه — پذیرفته‌شده",
          "Oral Presentation": "ارائه شفاهی"
        },
        nlaiCatalog: "فهرست کتابخانه ملی ایران"
      },
      hero: {
        eyebrow: "بولزانو، ایتالیا · Eurac Research · محیط مصنوع پایدار و هم‌اقلیم",
        name: "حامد سنگین",
        leadHtml:
          "طراحی <em>محیط‌های مصنوع هم‌اقلیم و تاب‌آور</em> از طریق شبیه‌سازی عملکرد ساختمان، راهکارهای مبتنی بر طبیعت و بهینه‌سازی چندهدفه.",
        summary:
          "پژوهشگر میان‌رشته‌ای در تقاطع انرژی پایدار، مهندسی محیط‌زیست، معماری پایدار و محیط‌های مصنوع هم‌اقلیم. دارای دو مدرک کارشناسی‌ارشد در مهندسی محیط‌زیست و زمین (گرایش تغییرات اقلیمی، پلی‌تکنیک تورین) و معماری پایدار (دانشگاه هنر تهران). هم‌اکنون به‌عنوان پژوهشگر کارآموز در مؤسسه انرژی‌های تجدیدپذیر Eurac Research در بولزانوی ایتالیا بر ارزیابی کمی راهکارهای مبتنی بر طبیعت (NbS)، خدمات اکوسیستمی و خرداقلیم شهری فعالیت می‌کنم.",
        secondarySummary:
          "حوزه پژوهش من شامل شبیه‌سازی عملکرد ساختمان، بهینه‌سازی چندهدفه انرژی و نور روز، آسایش حرارتی، نماهای تجدیدپذیر و زیست‌محور و توسعه ابزارهای محاسباتی است؛ با شاخص H برابر ۹ در Google Scholar، افزونه‌های متن‌باز Grasshopper، سابقه تدریس دانشگاهی و داوری علمی در بیش از ۲۰ ژورنال معتبر بین‌المللی.",
        figureTitle: "نور روز، پوسته‌های تطبیقی و خرداقلیم شهری",
        figureMeta: "46.4983° N, 11.3548° E · بولزانو، ایتالیا",
        appointmentLabel: "موقعیت فعلی",
        appointmentRole: "پژوهشگر کارآموز — راهکارهای مبتنی بر طبیعت (NbS)، خدمات اکوسیستمی و خرداقلیم",
        appointmentOrg: "Eurac Research · مؤسسه انرژی‌های تجدیدپذیر (۲۰۲۶ تاکنون)",
        stats: [
          { value: "9", label: "شاخص H در Google Scholar" },
          { value: "14", label: "مقاله منتشرشده و پیش‌انتشار" },
          { value: "23+", label: "ژورنال بین‌المللی داوری‌شده" },
          { value: "5", label: "کتاب تألیفی و ترجمه‌شده" }
        ]
      },
      sections: {
        researchKicker: "۰۱ / پژوهش و پروژه‌ها",
        researchTitle: "محورهای پژوهشی و پروژه‌های منتخب",
        researchSubtitle:
          "پیوند فیزیک محیط‌زیست، معماری پارامتریک و شبیه‌سازی داده‌محور برای ارزیابی سامانه‌های شهری و ساختمانی کم‌کربن و انسان‌محور.",
        researchThemesHeading: "علایق و محورهای اصلی پژوهش",
        projectsHeading: "افزونه‌ها، مجموعه‌داده‌های باز و پروژه‌های شاخص",
        labBannerKicker: "آزمایشگاه آنلاین · ابزارهای رایگان شبیه‌سازی",
        labBannerTitle: "ابزارهای تعاملی فیزیک ساختمان و اقلیم",
        labBannerDesc:
          "تحلیل آنلاین فایل‌های اقلیمی EnergyPlus (EPW)، محاسبه اثر جزیره حرارتی شهری (UHI) بر راندمان پنل‌های خورشیدی و انتخاب دمای ذوب PCM — کاملاً رایگان و مستقیم در مرورگر.",
        labBannerCta: "ورود به آزمایشگاه ابزارها",
        pubKicker: "۰۲ / انتشارات علمی",
        pubTitle: "مقالات، کنفرانس‌ها و کتاب‌ها",
        pubSubtitle:
          "مقالات منتشرشده در ژورنال‌های بین‌المللی Q1 تا Q3، پژوهش‌های در دست داوری، ارائه‌های کنفرانسی و کتاب‌های تألیفی و ترجمه‌شده.",
        pubSubmittedHeading: "مقالات در حال داوری و اصلاح",
        pubInPrepHeading: "مقالات در دست نگارش",
        expKicker: "۰۳ / پیشینه علمی و حرفه‌ای",
        expTitle: "تحصیلات، سوابق کاری و افتخارات",
        expSubtitle:
          "آموزش دانشگاهی در ایتالیا و ایران در کنار پژوهش میان‌رشته‌ای، مشاوره پایداری، تدریس دانشگاهی و داوری علمی بین‌المللی.",
        educationHeading: "سوابق تحصیلی",
        experienceHeading: "سوابق پژوهشی و مشاوره‌ای",
        teachingHeading: "سوابق تدریس دانشگاهی و تخصصی",
        awardsHeading: "جوایز، بورسیه‌های علمی و رقابت‌ها",
        peerReviewSummary: "داوری علمی مقالات — ژورنال‌ها و کنفرانس‌های بین‌المللی",
        peerReviewMeta: "۲۳ ژورنال · UIA 2023",
        certificatesSummary: "دوره‌های تخصصی و گواهینامه‌های معتبر",
        certificatesMeta: "۲۵ گواهینامه",
        skillsKicker: "۰۴ / توانمندی‌ها",
        skillsTitle: "مهارت‌های فنی و محاسباتی",
        skillsSubtitle:
          "موتورهای شبیه‌سازی ساختمان، مدل‌سازی خرداقلیم شهری، بهینه‌سازی چندهدفه، فرآیندهای BIM و علم داده با پایتون.",
        languagesHeading: "زبان‌ها",
        contactKicker: "۰۵ / ارتباط با من",
        contactTitle: "همکاری پژوهشی و تماس",
        contactCopy:
          "از همکاری‌های پژوهشی بین‌المللی، فرصت‌های دکتری یا پسادکتری، سخنرانی‌های علمی، دعوت به داوری مقالات و مشاوره در حوزه معماری هم‌اقلیم، شبیه‌سازی انرژی ساختمان و خرداقلیم شهری استقبال می‌کنم.",
        contactEmail: "ایمیل",
        contactPhone: "تلفن",
        contactLocation: "محل سکونت",
        contactLocationValue: "بولزانو، ایتالیا",
        contactProfilesHeading: "پروفایل‌های علمی و شبکه‌های اجتماعی",
        referencesNote:
          "اطلاعات معرف‌های علمی (دانشگاه هنر تهران، دانشگاه آلبورگ، دانشگاه فردوسی مشهد و دانشگاه تهران) در صورت درخواست ارائه می‌شود.",
        footerTagline: "بولزانو، ایتالیا · طراحی‌شده برای میزبانی استاتیک سریع"
      },
      researchThemes: [
        {
          index: "01",
          title: "شبیه‌سازی عملکرد ساختمان (BPS)",
          detail: "مدل‌سازی یکپارچه مصرف انرژی، نور روز، آسایش حرارتی، جریان هوا (CFD) و آکوستیک در اقلیم‌های متنوع."
        },
        {
          index: "02",
          title: "راهکارهای مبتنی بر طبیعت و خرداقلیم شهری",
          detail: "ارزیابی کمی فضای سبز شهری، سرمایش بام‌های سبز در موج‌های گرمایی، خدمات اکوسیستمی و تاب‌آوری خرداقلیمی."
        },
        {
          index: "03",
          title: "پوسته‌های تجدیدپذیر و زیست‌تطبیقی",
          detail: "فتوولتائیک یکپارچه با ساختمان (BIPV)، نماهای فتوبیورآکتور ریزجلبکی، پوسته‌های بیومیمتیک و مصالح تغییرفازدهنده (PCM)."
        },
        {
          index: "04",
          title: "بهینه‌سازی چندهدفه و داده‌محور",
          detail: "الگوریتم‌های تکاملی، مدل‌های جایگزین، تحلیل حساسیت و طراحی ساختمان‌های تاب‌آور در برابر تغییرات اقلیمی آینده."
        },
        {
          index: "05",
          title: "تحلیل مکانی (GIS) و سنجش از دور",
          detail: "ارزیابی محیط‌زیستی مکانی، مدل‌سازی اثر جزیره حرارتی شهری (UHI) و پتانسیل‌سنجی انرژی‌های تجدیدپذیر در مقیاس شهری."
        },
        {
          index: "06",
          title: "طراحی انسان‌محور و فناوری‌های همه‌جانبه",
          detail: "بررسی عملکرد دیداری و شناختی کاربران (EEG/fMRI و نور شبانه‌روزی) همراه با ابزارهای VR/AR/MR در بهره‌برداری پایدار."
        }
      ],
      projects: [
        {
          title: "Resilience Room (Agent-101)",
          category: "هوش مصنوعی و تاب‌آوری شهری · برنده هکاتون",
          year: "2026",
          description:
            "برنده چالش ACS Group در هکاتون NOI SFSCON Edition (پارک فناوری NOI، بولزانو). سرپرست تیم Agent-101 برای طراحی سامانه چندعاملی هوش مصنوعی مدیریت بحران شهری با اتصال به داده‌های باز زنده تیرول جنوبی و تصمیم‌گیری با حضور انسان.",
          tags: ["هوش مصنوعی چندعاملی", "موج گرمای شهری", "داده باز", "پشتیبان تصمیم"],
          linkLabels: ["مخزن GitHub", "صفحه پروژه در NOI Hackathon"]
        },
        {
          title: "ChameleonPCM",
          category: "افزونه Grasshopper · پوسته حرارتی",
          year: "ابزار آزاد",
          description:
            "افزونه پارامتریک Grasshopper منتشرشده در Food4Rhino برای یکپارچه‌سازی مصالح تغییرفازدهنده (PCM) هم‌اقلیم و ارزیابی عملکرد حرارتی پوسته ساختمان در محیط Rhino/Grasshopper.",
          tags: ["Grasshopper", "Rhino", "PCM", "EnergyPlus"],
          linkLabels: ["صفحه افزونه در Food4Rhino"]
        },
        {
          title: "BPSimulation Weather File Tools",
          category: "افزونه Grasshopper · داده‌های اقلیمی",
          year: "ابزار آزاد",
          description:
            "مجموعه ابزار متن‌باز Grasshopper در Food4Rhino برای خواندن، بررسی، ویرایش و آماده‌سازی فایل‌های هواشناسی EPW جهت شبیه‌سازی‌های تکرارپذیر انرژی، نور روز و خرداقلیم.",
          tags: ["Grasshopper", "فایل اقلیمی EPW", "شبیه‌سازی BPS", "Python"],
          linkLabels: ["صفحه افزونه در Food4Rhino"]
        },
        {
          title: "ITMY — مجموعه فایل‌های اقلیمی EPW ۷۴ شهر ایران",
          category: "مجموعه‌داده پژوهشی باز",
          year: "داده باز",
          description:
            "مخزن متن‌باز شامل فایل‌های هواشناسی EnergyPlus (EPW) برای ۷۴ شهر ایران (برگرفته از مرکز تحقیقات راه، مسکن و شهرسازی) به‌عنوان مرجع استاندارد برای مدل‌سازی انرژی و بهینه‌سازی پوسته.",
          tags: ["EnergyPlus", "EPW", "داده اقلیمی", "علم باز"],
          linkLabels: ["مخزن GitHub"]
        },
        {
          title: "راهکارهای مبتنی بر طبیعت، خدمات اکوسیستمی و سرمایش در موج گرما",
          category: "پژوهش · Eurac Research، بولزانو",
          year: "2026–اکنون",
          description:
            "مدل‌سازی کمی خرداقلیم شهری و خدمات اکوسیستمی در مؤسسه انرژی‌های تجدیدپذیر Eurac Research با تمرکز بر اثر سرمایشی بام‌های سبز گسترده در موج‌های گرمایی حال و آینده بولزانو (پذیرفته‌شده در CEES 2027).",
          tags: ["راهکارهای مبتنی بر طبیعت", "خرداقلیم شهری", "ENVI-met / PALM", "تاب‌آوری اقلیمی"],
          linkLabels: ["پروفایل Eurac Research", "کنفرانس CEES 2027"]
        },
        {
          title: "واقعیت افزوده و بازی‌وارسازی VR برای رفتار کم‌کربن کاربران",
          category: "پژوهش مصوب و پایان‌نامه کارشناسی‌ارشد",
          year: "2019–2021",
          description:
            "طرح پژوهشی دانشجویی مصوب و پایان‌نامه ارشد معماری پایدار (دانشگاه هنر تهران، نمره عالی ۱۸–۱۹ از ۲۰) با هدف ساخت ابزارهای واقعیت افزوده و بازی‌وارسازی VR جهت کاهش مصرف انرژی و انتشار CO₂ در ساختمان‌ها.",
          tags: ["واقعیت افزوده (AR)", "بازی‌وارسازی VR", "رفتار کاربر", "کاهش کربن"],
          linkLabels: []
        }
      ],
      education: [
        {
          period: "2026 – اکنون",
          degree: "مستر سطح دوم دانشگاهی — مدل‌سازی اطلاعات ساختمان (BIM)",
          institution: "دانشگاه پیزا (Università di Pisa)",
          location: "ایتالیا",
          detail: "گرایش: مدیریت BIM، هماهنگی BIM، متخصص BIM و مدیریت محیط داده مشترک (CDE)."
        },
        {
          period: "2022 – 2026",
          degree: "کارشناسی‌ارشد مهندسی محیط‌زیست و زمین — گرایش تغییرات اقلیمی",
          institution: "پلی‌تکنیک تورین (Politecnico di Torino)",
          location: "ایتالیا",
          detail: "پایان‌نامه: بهینه‌سازی یکپارچه‌سازی مصالح PCM هم‌اقلیم در ساختمان‌های اداری برای بهره‌وری انرژی و آسایش حرارتی در ایران."
        },
        {
          period: "2017 – 2021",
          degree: "کارشناسی‌ارشد معماری پایدار",
          institution: "دانشگاه هنر تهران",
          location: "ایران",
          detail: "پایان‌نامه: امکان‌سنجی ابزارهای بازی‌وارسازی واقعیت مجازی برای بهینه‌سازی رفتار کاربران در ساختمان · نمره: عالی (۱۸–۱۹ از ۲۰)."
        },
        {
          period: "2011 – 2016",
          degree: "کارشناسی مهندسی عمران",
          institution: "دانشگاه آزاد اسلامی مشهد",
          location: "ایران",
          detail: "دبیر انجمن علمی دانشجویان مهندسی عمران."
        }
      ],
      experience: [
        {
          period: "2026 – اکنون",
          role: "پژوهشگر کارآموز — راهکارهای مبتنی بر طبیعت (NbS)، خدمات اکوسیستمی و خرداقلیم",
          org: "Eurac Research، مؤسسه انرژی‌های تجدیدپذیر",
          location: "بولزانو، ایتالیا",
          detail: "ارزیابی کمی راهکارهای مبتنی بر طبیعت، خدمات اکوسیستمی و خرداقلیم شهری در ارتباط با فضاهای شهری و محیط مصنوع."
        },
        {
          period: "2019 – 2021",
          role: "پژوهشگر طرح (پروژه پژوهشی مصوب دانشجویی)",
          org: "دانشگاه هنر تهران",
          location: "ایران",
          detail: "ساخت ابزارها و اپلیکیشن‌های واقعیت افزوده برای هدایت و ترغیب کاربران به کاهش انتشار دی‌اکسید کربن و مصرف انرژی در ساختمان‌ها."
        },
        {
          period: "2020 – اکنون",
          role: "مشاور پایداری",
          org: "مؤسسه UpGreenGrade",
          location: "مشاوره و آموزش",
          detail: "مشاوره در زمینه معماری پایدار، مدل‌سازی عملکرد ساختمان و راهبردهای طراحی هم‌اقلیم."
        },
        {
          period: "2021 – 2022",
          role: "مشاور پایداری",
          org: "سازمان نوسازی، توسعه و تجهیز مدارس کشور",
          location: "ایران",
          detail: "مشاوره عملکرد پوسته برای طراحی مدارس کارآمد از نظر مصرف انرژی و بهره‌گیری بهینه از نور روز."
        }
      ],
      teaching: [
        { period: "2023", role: "مدرس مدعو دانشگاه", org: "دانشگاه کردستان" },
        { period: "2022", role: "مدرس مدعو دانشگاه", org: "مؤسسه آموزش عالی خاوران" },
        { period: "2020 – اکنون", role: "مدرس", org: "مؤسسه UpGreenGrade" },
        { period: "2022", role: "مدرس", org: "مهراز آسیا مدرن / سازمان فنی و حرفه‌ای" },
        { period: "2017 – 2018", role: "مدرس", org: "مؤسسه مهراز ۸" }
      ],
      awards: [
        {
          year: "دسامبر 2026 – ژوئن 2027",
          title: "پژوهشگر برگزیده — برنامه Google Antigravity for Science",
          org: "گوگل (Google)",
          detail: "انتخاب‌شده در میان ۱۰٬۰۰۰ دانشمند برگزیده جهان، با دریافت گرنت ۶ماهه بالاترین سطح برای مدل‌های پیشرفته هوش مصنوعی و افزونه‌های علمی پژوهشی."
        },
        {
          year: "نوامبر 2026",
          title: "برنده چالش ACS Group — هکاتون NOI SFSCON Edition",
          org: "NOI Techpark · بولزانو، ایتالیا",
          detail: "سرپرست تیم Agent-101 و توسعه‌دهنده Resilience Room، سامانه چندعاملی هوش مصنوعی برای مدیریت بحران شهری."
        },
        {
          year: "2026",
          title: "برنامه ChatGPT for Academic Researchers",
          org: "OpenAI",
          detail: "پذیرفته‌شده در برنامه پژوهشگران دانشگاهی با فضای کاری ۱۲ماهه ChatGPT Plus برای پژوهش‌های علمی."
        },
        {
          year: "2022",
          title: "کسب رتبه سوم به‌عنوان منتور — رقابت Solar Decathlon وزارت انرژی آمریکا",
          org: "دانشگاه هنر تهران، ایران",
          detail: "هدایت و منتورینگ تیم دانشجویی در رقابت بین‌المللی Solar Decathlon برای ارائه راهکارهای طراحی ساختمان پایدار."
        },
        {
          year: "2017 و 2011",
          title: "رتبه‌های برتر کنکور سراسری دانشگاه‌ها",
          org: "ایران",
          detail: "رتبه ۳۵ در میان نزدیک به ۱۰٬۰۰۰ داوطلب کنکور کارشناسی‌ارشد (۲۰۱۷) و رتبه ۱۴۰۰ کشوری در کنکور ریاضی و فیزیک (۲۰۱۱)."
        }
      ],
      peerReviewPublishers: [
        "الزویر — Elsevier (۱۳ ژورنال Q1)",
        "نیچر و اشپرینگر — Nature & Springer Nature",
        "ام‌دی‌پی‌آی — MDPI (۴ ژورنال Q1)",
        "تیلور و فرانسیس، دانشگاه تهران و کنفرانس بین‌المللی"
      ],
      skills: [
        {
          category: "شبیه‌سازی عملکرد ساختمان (BPS)",
          sublabels: ["انرژی و حرارتی", "نور روز و روشنایی", "جریان هوا و CFD", "آکوستیک"]
        },
        {
          category: "خرداقلیم شهری و محیط‌زیست",
          sublabels: ["خرداقلیم و GIS"]
        },
        {
          category: "مدل‌سازی محاسباتی و BIM",
          sublabels: ["طراحی و پارامتریک"]
        },
        {
          category: "بهینه‌سازی چندهدفه",
          sublabels: ["تکاملی و پارامتریک"]
        },
        {
          category: "برنامه‌نویسی، علم داده و هوش مصنوعی",
          sublabels: ["روش‌های محاسباتی"]
        },
        {
          category: "طراحی انسان‌محور و ابزارهای پژوهش",
          sublabels: ["نور شبانه‌روزی و نورومعماری", "تحلیل و پژوهش"]
        }
      ],
      languages: [
        { name: "فارسی", level: "زبان مادری", code: "C2+" },
        { name: "انگلیسی", level: "مسلط", code: "C1/C2" },
        { name: "ایتالیایی", level: "متوسط", code: "B1" },
        { name: "فرانسوی", level: "مقدماتی", code: "A1" }
      ],
      profilesSub: {
        googleScholar: "شاخص H برابر ۹ · پروفایل استنادات",
        orcid: "0000-0002-1446-2500",
        researchGate: "مقالات و فایل‌های کامل پژوهشی",
        linkedin: "linkedin.com/in/hamedsangin",
        github: "@hamedsangin · پروژه‌های متن‌باز و داده‌ها",
        eurac: "مؤسسه انرژی‌های تجدیدپذیر · بولزانو",
        x: "@HamedSangin",
        telegram: "@sir_architect",
        instagram: "@hamed.sangin",
        food4rhino: "افزونه‌های ChameleonPCM و BPSimulation Weather Tools"
      }
    }
  }
};
