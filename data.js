/**
 * Structured academic & portfolio dataset for hamedsangin.cv.
 * Edit this file to update publications, projects, roles, or profile links.
 */

window.SITE_DATA = {
  profile: {
    name: "Hamed Sangin",
    role: "Interdisciplinary Built-Environment & Climate Researcher",
    affiliation: "Eurac Research · Institute for Renewable Energy",
    location: "Bolzano, Italy",
    coordinates: "46.4983° N, 11.3548° E",
    // Reversed position-salted XOR vault (decoded only on trusted human interaction)
    contactVault: {
      k: 53,
      e: [88, 83, 32, 100, 61, 49, 62, 11, 10, 52, 21, 107, 110, 126, 118, 109, 11, 72, 86, 87, 32, 32],
      p: [4, 14, 112, 121, 99, 96, 104, 94, 95, 71, 66, 49, 34],
      pd: [4, 14, 112, 121, 113, 106, 103, 81, 77, 76, 73, 49, 41, 57, 46, 45, 14, 4]
    },
    cvPdf: "assets/Hamed_Sangin_CV.pdf?v=2",
    headline:
      "Designing climate-responsive built environments through simulation, nature-based solutions, and data-driven optimization.",
    summary:
      "Interdisciplinary researcher working at the intersection of sustainable energy, environmental engineering, sustainable architecture, and climate-responsive built environments. Holding dual M.Sc. degrees in Environmental and Land Engineering (Climate Change Track, Politecnico di Torino) and Sustainable Architecture (Tehran University of Art), I am currently a Trainee Researcher at Eurac Research’s Institute for Renewable Energy in Bolzano, assessing Nature-based Solutions, ecosystem services, and urban microclimate.",
    secondarySummary:
      "My work spans building performance simulation, multi-objective energy and daylight optimization, thermal comfort, building-integrated renewable and biological façades, and computational tool development — reflected in an H-index of 9 on Google Scholar, open-access Grasshopper plugins, academic teaching, and peer review for over 20 international journals.",
    stats: [
      { value: "9", label: "Google Scholar H-Index" },
      { value: "14", label: "Published Papers & Preprints" },
      { value: "23+", label: "Journals Peer-Reviewed" },
      { value: "5", label: "Authored & Translated Books" }
    ],
    links: {
      googleScholar: "https://scholar.google.com/citations?user=AbOPpfAAAAAJ&hl=en",
      orcid: "https://orcid.org/0000-0002-1446-2500",
      researchGate: "https://www.researchgate.net/profile/Hamed-Sangin",
      github: "https://github.com/hamedsangin",
      eurac: "https://www.eurac.edu/en/people/hamed-sangin",
      linkedin: "https://www.linkedin.com/in/hamedsangin",
      x: "https://x.com/HamedSangin",
      telegram: "https://t.me/sir_architect",
      instagram: "https://www.instagram.com/hamed.sangin/"
    }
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
      featured: true,
      description:
        "Winner of the ACS Group Challenge at NOI Hackathon SFSCON Edition (NOI Techpark, Bolzano). Led Team Agent-101 to architect a multi-agent urban crisis decision-support system integrating live South Tyrol open data, verifiable constitutional guardrails, autonomous ministry agents, and human-in-the-loop governance.",
      tags: ["Multi-Agent AI", "Urban Heatwave", "Open Data", "Decision Support"],
      links: [
        { label: "GitHub Repository", url: "https://github.com/hamedsangin/agent-101-resilience-room" },
        { label: "NOI Hackathon Project", url: "https://hackathon.bz.it/project/agent-101" }
      ]
    },
    {
      title: "ChameleonPCM",
      category: "Grasshopper Plugin · Thermal Envelope",
      year: "Open Tool",
      featured: true,
      description:
        "Parametric Grasshopper plugin published on Food4Rhino supporting climate-responsive Phase Change Material (PCM) integration and thermal envelope performance evaluation within Rhino/Grasshopper energy modeling pipelines.",
      tags: ["Grasshopper", "Rhino", "PCM", "EnergyPlus"],
      links: [
        { label: "Food4Rhino Plugin", url: "https://www.food4rhino.com/en/app/chameleonpcm" }
      ]
    },
    {
      title: "BPSimulation Weather File Tools",
      category: "Grasshopper Plugin · Climate Data",
      year: "Open Tool",
      featured: true,
      description:
        "Open-access Grasshopper toolkit on Food4Rhino built to parse, inspect, transform, and prepare meteorological weather files (EPW) for reproducible building energy, daylight, and microclimate simulations.",
      tags: ["Grasshopper", "EPW Weather Data", "BPS Workflow", "Python"],
      links: [
        { label: "Food4Rhino Plugin", url: "https://www.food4rhino.com/en/app/bpsimulation-weather-file-tools" }
      ]
    },
    {
      title: "ITMY — 74-City Iran EPW Climate Dataset",
      category: "Open Research Dataset",
      year: "Open Data",
      featured: false,
      description:
        "Curated open-source collection of EnergyPlus Weather (EPW) climatic files covering 74 cities across Iran (sourced from BHRC), providing standardized boundary conditions for energy modeling, solar studies, and envelope optimization.",
      tags: ["EnergyPlus", "EPW", "Climate Data", "Open Science"],
      links: [
        { label: "GitHub Repository", url: "https://github.com/hamedsangin/ITMY" }
      ]
    },
    {
      title: "NbS, Ecosystem Services & Heatwave Cooling",
      category: "Research · Eurac Research, Bolzano",
      year: "2026–Present",
      featured: false,
      description:
        "Quantitative urban microclimate and ecosystem service modeling at Eurac Research’s Institute for Renewable Energy, evaluating extensive green-roof cooling effectiveness during present and future climate heatwaves in Bolzano (accepted at CEES 2027).",
      tags: ["Nature-based Solutions", "Urban Microclimate", "ENVI-met / PALM", "Climate Resilience"],
      links: [
        { label: "Eurac Research Profile", url: "https://www.eurac.edu/en/people/hamed-sangin" },
        { label: "CEES 2027", url: "https://events.itecons.pt/cees2027/site/homepage" }
      ]
    },
    {
      title: "AR & VR Gamification for Low-Carbon Occupant Behavior",
      category: "Funded Research & M.Sc. Thesis",
      year: "2019–2021",
      featured: false,
      description:
        "Funded student research project and M.Sc. Sustainable Architecture thesis (Tehran University of Art, Grade 18–19/20) designing Augmented Reality and VR gamification applications to guide occupants in reducing operational CO₂ emissions and energy consumption.",
      tags: ["Augmented Reality", "VR Gamification", "Occupant Behavior", "Carbon Reduction"],
      links: []
    }
  ],

  publications: {
    published: [
      {
        title: "Biomimetic adaptive façades for integrated energy, daylight, and water performance in semi-arid climates",
        journal: "Energy Reports",
        tier: "Q1",
        year: 2026,
        doi: "10.1016/j.egyr.2026.109591",
        url: "https://doi.org/10.1016/j.egyr.2026.109591",
        topics: ["Biomimetic Façade", "Energy & Daylight", "Water Harvesting"]
      },
      {
        title: "Unveiling the Impact of Urban Heat Island (UHI) Effect on Photovoltaic Panel Efficiency: A Case Study in Mashhad, Iran",
        journal: "Energy Reports",
        tier: "Q1",
        year: 2026,
        doi: "10.1016/j.egyr.2026.109044",
        url: "https://doi.org/10.1016/j.egyr.2026.109044",
        topics: ["Urban Heat Island", "Photovoltaics", "Urban Climate"]
      },
      {
        title: "Sequential Multi-Objective Optimization and Post-optimization Sensitivity Analysis of Light Shelf Variables in Semi-Arid Climates",
        journal: "Journal of Daylighting",
        tier: "Q2",
        year: 2026,
        doi: "10.15627/jd.2026.5",
        url: "https://dx.doi.org/10.15627/jd.2026.5",
        topics: ["Light Shelf", "Optimization", "Sensitivity Analysis"]
      },
      {
        title: "Comprehensive assessment of energy, daylight and visual comfort of rooftop and shading building-integrated photovoltaics across desert, steppe, and Mediterranean climates",
        journal: "Advances in Building Energy Research",
        tier: "Q2",
        year: 2025,
        doi: "10.1080/17512549.2025.2562193",
        url: "https://doi.org/10.1080/17512549.2025.2562193",
        topics: ["BIPV", "Visual Comfort", "Multi-Climate"]
      },
      {
        title: "Multi-objective Optimization of Window and Shading Systems for Enhanced Office Building Performance: A Case Study in Qom, Iran",
        journal: "Journal of Daylighting",
        tier: "Q2",
        year: 2025,
        doi: "10.15627/jd.2025.6",
        url: "https://dx.doi.org/10.15627/jd.2025.6",
        topics: ["Shading Systems", "Office Buildings", "Optimization"]
      },
      {
        title: "Optimizing Building Configuration and Orientation for Social Housing Projects in Iran",
        journal: "Iranica Journal of Energy and Environment",
        tier: "Peer-Reviewed",
        year: 2025,
        doi: "ijee.2025.16.02.11",
        url: "https://www.ijee.net/article_201206.html",
        topics: ["Social Housing", "Building Orientation", "Energy Efficiency"]
      },
      {
        title: "Multi-objective optimization of energy and daylight performance for school envelopes in desert, semi-arid, and mediterranean climates of Iran",
        journal: "Building and Environment",
        tier: "Q1",
        year: 2024,
        doi: "10.1016/j.buildenv.2024.111424",
        url: "https://doi.org/10.1016/j.buildenv.2024.111424",
        topics: ["School Envelopes", "Daylighting", "Multi-Objective"]
      },
      {
        title: "Thermal comfort, daylight, and energy performance of envelope-integrated algae-based bioshading and static shading systems through multi-objective optimization",
        journal: "Journal of Building Engineering",
        tier: "Q1",
        year: 2024,
        doi: "10.1016/j.jobe.2024.109435",
        url: "https://doi.org/10.1016/j.jobe.2024.109435",
        topics: ["Algae Bioshading", "Thermal Comfort", "Optimization"]
      },
      {
        title: "A Multi-objective Optimization of Window and Light Shelf Design in Office Buildings to Improve Occupants’ Thermal and Visual Comfort",
        journal: "Journal of Daylighting",
        tier: "Q2",
        year: 2024,
        doi: "10.15627/jd.2024.4",
        url: "https://dx.doi.org/10.15627/jd.2024.4",
        topics: ["Light Shelf", "Thermal Comfort", "Visual Comfort"]
      },
      {
        title: "Enhancing Energy Efficiency in a Hypothetical Building Through Analysis of Orientation, WWR, Shading, Window Shape, and Illuminance Intensity",
        journal: "SSRN",
        tier: "Preprint",
        year: 2024,
        doi: "10.2139/ssrn.4851123",
        url: "https://dx.doi.org/10.2139/ssrn.4851123",
        topics: ["WWR", "Parametric Analysis", "Envelope Design"]
      },
      {
        title: "Optimizing Daylight and Ventilation Performance: A Building Envelope Design Methodology",
        journal: "Buildings",
        tier: "Q1",
        year: 2023,
        doi: "10.3390/buildings13112840",
        url: "https://doi.org/10.3390/buildings13112840",
        topics: ["Daylight & Ventilation", "CFD", "Envelope Design"]
      },
      {
        title: "Multi-objective optimization of building-integrated microalgae photobioreactors for energy and daylighting performance",
        journal: "Journal of Building Engineering",
        tier: "Q1",
        year: 2021,
        doi: "10.1016/j.jobe.2021.102832",
        url: "https://doi.org/10.1016/j.jobe.2021.102832",
        topics: ["Microalgae PBR", "Bio-Façade", "Optimization"]
      },
      {
        title: "Energy Performance of Building Integrated Photovoltaic high-rise building: case study, Tehran, Iran",
        journal: "Energy and Buildings",
        tier: "Q1",
        year: 2021,
        doi: "10.1016/j.enbuild.2020.110707",
        url: "https://doi.org/10.1016/j.enbuild.2020.110707",
        topics: ["BIPV", "High-Rise", "Energy Performance"]
      },
      {
        title: "The Orientation of Village, the Most Important Factor in Rural Sustainability in Cold Climate (Case study: Masuleh and Uramantakht)",
        journal: "Journal of Solar Energy Research",
        tier: "Q3",
        year: 2021,
        doi: "10.22059/jser.2021.315862.1187",
        url: "https://doi.org/10.22059/jser.2021.315862.1187",
        topics: ["Vernacular Architecture", "Solar Orientation", "Cold Climate"]
      }
    ],

    inProgress: [
      {
        title: "A Hybrid Multi-Objective Framework for Optimizing Daylight and Energy Performance in BIPV-Equipped Educational Buildings",
        journal: "Solar Energy",
        tier: "Q1",
        status: "Under Revisions",
        date: "Submitted June 22, 2026"
      },
      {
        title: "Climate-resilient building performance under future climate change and grid decarbonization: A data-driven multi-objective optimization of building energy consumption, indoor discomfort, and carbon emissions",
        journal: "Journal of Daylighting",
        tier: "Q1",
        status: "Under Review",
        date: "Submitted November 25, 2026"
      },
      {
        title: "Reducing energy consumption in buildings with emphasis on optimizing the shutter angle; Using Augmented Reality (AR) Technique",
        journal: "Journal of Daylighting",
        tier: "Q2",
        status: "Under Review",
        date: "Submitted August 13, 2026"
      }
    ],

    inPreparation: [
      "Effects of Light Shelf Design on Brain Activity, Cognitive Performance and Visual Comfort: An EEG Study in a Daylit Office Setting",
      "Toward Healthy Buildings: Reconciling Circadian Light Exposure and Energy Demand Through Dynamic Shading",
      "Climate-Conditioned Causal–Symbolic Framework for Transferable and Uncertainty-Aware Design of PCM-Integrated Building Envelope",
      "Integrating Additive Manufacturing into Construction Planning of Martian Habitat Units",
      "Space Architecture — A Prospective Review on Extraterrestrial Habitat Design",
      "Potentials and applications of parametric-based tools in construction waste management: A review",
      "Simulations of Non-Visual Effects of light in building design: A literature review"
    ],

    conferences: [
      {
        title: "Does extensive green-roof cooling during heatwaves? Present and future climates simulations in Bolzano",
        venue: "4th International Conference on Construction, Energy, Environment and Sustainability (CEES 2027)",
        location: "Aveiro, Portugal",
        format: "Paper — Accepted / To be Presented",
        year: "2027",
        url: "https://events.itecons.pt/cees2027/site/homepage"
      },
      {
        title: "Multi-objective Optimization of Hybrid Biobased and Conventional Shading Systems in Heritage Building Reuse",
        venue: "6th Asian Conference of the International Building Performance Simulation Association (ASim 2026)",
        location: "Singapore",
        format: "Short Paper — Accepted",
        year: "2026",
        url: "https://asim2026.sg/index.php"
      },
      {
        title: "Sustainability Parameters in Villages and its Relationship with Energy Efficiency Optimization of Rural Housing",
        venue: "7th International Conference on New Research in Civil Engineering, Architecture, and Urban Management",
        location: "Oral Presentation",
        format: "Oral Presentation",
        year: "Oral",
        url: "https://dx.doi.org/10.6084/m9.figshare.16823239"
      },
      {
        title: "Potential of Saving Electricity Energy in Common Housing by Photovoltaic Panels in Mashhad with Ladybug",
        venue: "6th International Conference on Solar Energy (ICESE 2018)",
        location: "Oral Presentation",
        format: "Oral Presentation",
        year: "2018",
        url: "https://dx.doi.org/10.6084/m9.figshare.9114656"
      },
      {
        title: "Analysis of roof-mounted photovoltaic systems with Honeybee a plug-in for Grasshopper — The case of an Esfahan rural residential house",
        venue: "6th International Conference on Solar Energy (ICESE 2018)",
        location: "Oral Presentation",
        format: "Oral Presentation",
        year: "2018",
        url: "https://doi.org/10.6084/m9.figshare.26062834.v1"
      },
      {
        title: "The effect of flat roofing materials on Building Heating Energy Consumption (Isfahan Case Study)",
        venue: "First International Conference on Energy Management in Building and Related Technologies",
        location: "Oral Presentation",
        format: "Oral Presentation",
        year: "Oral",
        url: "https://dx.doi.org/10.6084/m9.figshare.11301242"
      }
    ],

    books: [
      {
        title: "Review of Passive Design Strategies in Cooling and Heating",
        role: "Author",
        url: "http://opac.nlai.ir/opac-prod/bibliographic/8689219"
      },
      {
        title: "A Six-step Guide to Designing with Virtual Reality",
        role: "Author",
        url: "http://opac.nlai.ir/opac-prod/bibliographic/8900347"
      },
      {
        title: "A Six-step Guide to Designing with Augmented Reality",
        role: "Author",
        url: "http://opac.nlai.ir/opac-prod/bibliographic/8901146"
      },
      {
        title: "Computational Fluid Dynamics in Building Design",
        role: "Translator (English to Persian)",
        url: "http://opac.nlai.ir/opac-prod/bibliographic/8693142"
      },
      {
        title: "The Architecture of Happiness",
        role: "Translator (English to Persian)",
        url: "http://opac.nlai.ir/opac-prod/bibliographic/8689408"
      }
    ]
  },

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

  experience: {
    research: [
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
      }
    ],
    consulting: [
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
    ]
  },

  awards: [
    {
      year: "Dec 2026 – Jun 2027",
      title: "Selected Researcher — Google Antigravity for Science Program",
      org: "Google",
      detail: "Selected among 10,000 scientists globally, receiving a 6-month highest-tier grant for frontier AI models and specialized scientific workflow plugins to accelerate academic research.",
      url: "https://antigravity.google/use-cases/science"
    },
    {
      year: "November 2026",
      title: "Winner — ACS Group Challenge, NOI Hackathon SFSCON Edition",
      org: "NOI Techpark · Bolzano, Italy",
      detail: "Team Leader of Agent-101, developing Resilience Room — an AI-powered multi-agent decision-support system for urban emergency management.",
      url: "https://hackathon.bz.it/project/agent-101"
    },
    {
      year: "2026",
      title: "ChatGPT for Academic Researchers",
      org: "OpenAI",
      detail: "Accepted into the academic research program with a 12-month ChatGPT Plus research workspace.",
      url: "https://openai.com/index/chatgpt-for-academic-researchers/"
    },
    {
      year: "2022",
      title: "3rd Place Mentor — U.S. Department of Energy Solar Decathlon",
      org: "Tehran University of Art, Iran",
      detail: "Mentored a student team in the international U.S. DOE Solar Decathlon competition, guiding sustainable building design solutions.",
      url: "https://www.energy.gov/cmei/buildings/buildingsnext/2022-design-challenge"
    },
    {
      year: "2017 & 2011",
      title: "National University Entrance Exam Distinctions",
      org: "Iran",
      detail: "Ranked 35th among ~10,000 candidates for the M.S. national entrance exam (2017); ranked 1,400th nationally in Mathematics & Physics (2011).",
      url: null
    }
  ],

  peerReview: [
    {
      publisher: "Elsevier (13 Q1 Journals)",
      journals: [
        { name: "Energy and Buildings", tier: "Q1", url: "https://www.sciencedirect.com/journal/energy-and-buildings" },
        { name: "Building and Environment", tier: "Q1", url: "https://www.sciencedirect.com/journal/building-and-environment" },
        { name: "Journal of Building Engineering", tier: "Q1", url: "https://www.sciencedirect.com/journal/journal-of-building-engineering" },
        { name: "Case Studies in Thermal Engineering", tier: "Q1", url: "https://www.sciencedirect.com/journal/case-studies-in-thermal-engineering" },
        { name: "Energy", tier: "Q1", url: "https://www.sciencedirect.com/journal/energy" },
        { name: "Energy Conversion and Management: X", tier: "Q1", url: "https://www.sciencedirect.com/journal/energy-conversion-and-management-x" },
        { name: "Energy Nexus", tier: "Q1", url: "https://www.sciencedirect.com/journal/energy-nexus" },
        { name: "Engineering Applications of Artificial Intelligence", tier: "Q1", url: "https://www.sciencedirect.com/journal/engineering-applications-of-artificial-intelligence" },
        { name: "Frontiers of Architectural Research", tier: "Q1", url: "https://www.keaipublishing.com/en/journals/frontiers-of-architectural-research" },
        { name: "Next Energy", tier: "Q1", url: "https://www.sciencedirect.com/journal/next-energy" },
        { name: "Physics and Chemistry of the Earth, Parts A/B/C", tier: "Q1", url: "https://www.sciencedirect.com/journal/physics-and-chemistry-of-the-earth-parts-a-b-c" },
        { name: "Resources, Conservation & Recycling Advances", tier: "Q1", url: "https://www.scimagojr.com/journalsearch.php?q=21101081525&tip=sid&clean=0" },
        { name: "Energy Reports", tier: "Q1", url: "https://www.sciencedirect.com/journal/energy-reports" }
      ]
    },
    {
      publisher: "Nature & Springer Nature",
      journals: [
        { name: "Scientific Reports (Nature)", tier: "Q1", url: "https://www.nature.com/srep/" },
        { name: "Discover Sustainability", tier: "Q1", url: "https://link.springer.com/journal/43621" },
        { name: "Energy Efficiency", tier: "Q2", url: "https://link.springer.com/journal/12053" },
        { name: "Discover Cities", tier: "Springer", url: "https://link.springer.com/journal/44327" }
      ]
    },
    {
      publisher: "MDPI (4 Q1 Journals)",
      journals: [
        { name: "Energies", tier: "Q1", url: "https://www.mdpi.com/journal/energies" },
        { name: "ISPRS Int. J. Geo-Information (IJGI)", tier: "Q1", url: "https://www.mdpi.com/journal/ijgi" },
        { name: "Sustainability", tier: "Q1", url: "https://www.mdpi.com/journal/sustainability" },
        { name: "Buildings", tier: "Q1", url: "https://www.mdpi.com/journal/buildings" }
      ]
    },
    {
      publisher: "Taylor & Francis, University of Tehran & Conference",
      journals: [
        { name: "Intelligent Buildings International", tier: "Q2", url: "https://www.tandfonline.com/journals/tibi20" },
        { name: "Journal of Solar Energy Research (JSER)", tier: "Q3", url: "https://jser.ut.ac.ir/" },
        { name: "UIA World Congress of Architects 2023 — Science Track (Copenhagen)", tier: "Double-Blind", url: "https://uia2023cph.org/science-track/" }
      ]
    }
  ],

  skills: [
    {
      category: "Building Performance Simulation",
      groups: [
        { label: "Energy & Thermal", items: ["EnergyPlus", "Honeybee", "Ladybug Tools"] },
        { label: "Daylighting & Lighting", items: ["DIALux evo", "Radiance", "Daysim"] },
        { label: "Airflow & CFD", items: ["Butterfly", "Autodesk CFD", "Eddy3D"] },
        { label: "Acoustics", items: ["ODEON", "Pachyderm"] }
      ]
    },
    {
      category: "Urban Microclimate & Environmental",
      groups: [
        { label: "Microclimate & GIS", items: ["ENVI-met", "Morpho", "Dragonfly", "PALM", "PALM-4U (developing)"] }
      ]
    },
    {
      category: "Computational Modeling & BIM",
      groups: [
        { label: "Design & Parametric", items: ["Revit", "Rhino", "Grasshopper", "BIM / CDE Management"] }
      ]
    },
    {
      category: "Multi-Objective Optimization",
      groups: [
        { label: "Evolutionary & Parametric", items: ["jEPlus", "Galapagos", "Octopus", "Wallacei", "OPOSSUM"] }
      ]
    },
    {
      category: "Programming, Data Science & AI",
      groups: [
        { label: "Computational Methods", items: ["Python", "Machine Learning", "Deep Learning", "App Development"] }
      ]
    },
    {
      category: "Human-Centered & Research Tools",
      groups: [
        { label: "Circadian & Neuro-Architecture", items: ["ALFA", "OWL", "NeuroVision", "EEG", "fMRI"] },
        { label: "Analysis & Synthesis", items: ["NVivo", "EndNote", "VOSviewer"] }
      ]
    }
  ],

  languages: [
    { name: "Persian", level: "Native", code: "C2+" },
    { name: "English", level: "Fluent", code: "C1/C2" },
    { name: "Italian", level: "Intermediate", code: "B1" },
    { name: "French", level: "Elementary", code: "A1" }
  ],

  certificates: [
    { title: "HCIxI: Human-Computer Interaction I: Fundamentals & Design Principles", issuer: "Georgia Institute of Technology", year: "2023", url: "https://courses.edx.org/certificates/fdf9a6e3d263437197a483fd2cdaa8f0" },
    { title: "An Introduction to Consumer Neuroscience & Neuromarketing", issuer: "Copenhagen Business School", year: "2023", url: "https://coursera.org/share/ae5fad5d0f9d5e5182faf6a31b4f2302" },
    { title: "One Click LCA Construction LCA Bootcamp 2023", issuer: "One Click LCA Academy", year: "2023", url: "https://academy.oneclicklca.com/certificates/hs5dv5czsa" },
    { title: "One Click LCA EPD Bootcamp 2023", issuer: "One Click LCA Academy", year: "2023", url: "https://academy.oneclicklca.com/certificates/xf3bvcid9a" },
    { title: "One Click LCA Summer School 2022", issuer: "One Click LCA Academy", year: "2022", url: "https://academy.oneclicklca.com/certificates/fokyebkdje" },
    { title: "Comfort and Health in Buildings", issuer: "Delft University of Technology (TU Delft)", year: "2021", url: "https://courses.edx.org/certificates/7b1cf6ae513e48c3b890a5c4a943b0b7" },
    { title: "Efficient HVAC Systems", issuer: "Delft University of Technology (TU Delft)", year: "2021", url: "https://courses.edx.org/certificates/0f35603e137a45d6abae2e66f7e64a34" },
    { title: "A Sustainable Earth", issuer: "Arizona State University", year: "2021", url: null },
    { title: "Data Science for Construction, Architecture and Engineering", issuer: "National University of Singapore (NUS)", year: "2020", url: "https://courses.edx.org/certificates/d4d75d9aff41446fabe416d288ef52c0" },
    { title: "Applied AI with Deep Learning", issuer: "IBM", year: "2020", url: "https://coursera.org/share/1c15bd2a661a44285bb8af4459a199ab" },
    { title: "Zero-Energy Design: An Approach to Make Your Building Sustainable", issuer: "Delft University of Technology (TU Delft)", year: "2020", url: "https://courses.edx.org/certificates/eb0aaccdd9b246318ca079d0697f4cab" },
    { title: "Energy Supply Systems for Buildings", issuer: "Delft University of Technology (TU Delft)", year: "2020", url: "https://courses.edx.org/certificates/2ecee7a5714349998e800763152848ab" },
    { title: "Introduction to Indoor Air Quality", issuer: "HKUST", year: "2020", url: "https://coursera.org/share/e6c5a678b589f492d130bf1cb1d90196" },
    { title: "Introduction to C# Programming and Unity", issuer: "University of Colorado", year: "2020", url: "https://coursera.org/share/e9ec3a1f33d8c934b5c2de2c6e776361" },
    { title: "Introduction to Sustainability", issuer: "University of Illinois", year: "2020", url: "https://coursera.org/share/bfa3e1a1cb42473647ae4f9374857a6f" },
    { title: "Urban Climate: Keeping Cities Livable with Climate Research", issuer: "Arizona State University", year: "2020", url: null },
    { title: "Google Cloud Fundamentals: Core Infrastructure", issuer: "Google Cloud", year: "2020", url: null },
    { title: "Grasshopper Essential Training", issuer: "LinkedIn Learning", year: "2020", url: null },
    { title: "Large Building Airtightness", issuer: "RDH Building Science", year: "2020", url: null },
    { title: "Planning for Healthy and Happy Communities", issuer: "Arizona State University", year: "2020", url: null },
    { title: "Cars in Cities: Challenges and Alternatives", issuer: "Arizona State University", year: "2020", url: null },
    { title: "Solar Decathlon Building Science Course", issuer: "U.S. Department of Energy", year: "2019", url: null },
    { title: "Prefabricated Construction", issuer: "RDH Building Science", year: "2019", url: null },
    { title: "Glazing and Building Performance", issuer: "RDH Building Science", year: "2019", url: null },
    { title: "Energy Economics, Environment, and Policy", issuer: "Asian Development Bank Institute", year: "Certificate", url: null }
  ]
};
