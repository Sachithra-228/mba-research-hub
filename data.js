// Edit this file to update the platform. status: "done" | "doing" | "todo"
// Everything below is based on the files in the MBA-Research folder (read 24 Nov 2026).
window.DATA = {
  updated: "2026-12-07",
  months: ["M1", "M2", "M3", "M4", "M5", "M6"],

  projects: [
    /* ---------------------------------------------------------------- */
    {
      id: "tharindu",
      owner: "T.U.M. Mohotti (258528M)",
      short: "Tharindu",
      photo: "img/tharindu.png",
      tagline: "Is Sri Lanka's marina and yacht-repair capability ready for yacht tourism?",
      docs: [
        { name: "Research proposal", file: "docs/tharindu/research-proposal.docx", type: "docx", desc: "Chapters 1 to 3, timeline and references" },
        { name: "Proposal presentation", file: "docs/tharindu/proposal-slides.pptx", type: "pptx", desc: "11 slides: background, problem, significance" },
        { name: "Theory: Resource-Based View", file: "docs/tharindu/theory-rbv.docx", type: "docx", desc: "Why the six factors, grounded in RBV (Barney 1991)" },
        { name: "Factor identification matrix", file: "docs/tharindu/factor-identification.xlsx", type: "xlsx", desc: "16 factors across 24 studies, with counts" },
        { name: "Literature matrix", file: "docs/tharindu/literature-matrix.xlsx", type: "xlsx", desc: "Aim, method, findings and gap for each paper" }
      ],
      folder: "Tharindu Mohotti/",
      title: "Sri Lanka's Readiness for Yacht Tourism",
      subtitle: "Marina infrastructure and repair-service readiness",
      programme: "MBA in Management of Technology, University of Moratuwa. Supervisor: Dr Amila Withanaarachchi",
      stage: "Proposal complete, fieldwork not started",
      description:
        "Sri Lanka has a 1,585 km coastline and a sea area about 8 times its land area, yet yacht tourism is not even accounted for separately. " +
        "Yachts mostly call at Galle only for fuel and water. The study asks whether the country's marina and yacht-repair capability is actually ready, " +
        "not just planned. It treats readiness as a destination-level capability, using the Resource-Based View (Barney 1991).",
      design: [
        ["Approach", "Quantitative, deductive, cross-sectional"],
        ["Framework", "6 independent variables to 1 dependent variable (Readiness for Yacht Tourism Development)"],
        ["Marina dimension", "Berthing capacity, core utilities, marina service quality"],
        ["Repair dimension", "Spare-parts availability, boatyards, technical workforce capability"],
        ["Sample", "Purposive, at least 130 respondents (Cohen 1992: 6 predictors, 80% power, R2 = 0.1)"],
        ["Respondents", "SLPA / SLTDA / CFHC, yacht agents, marina operators, shipyards and boatyards, repair providers, marine tourism providers"],
        ["Instrument", "Online structured questionnaire, 4 sections, 5-point Likert, pilot first"],
        ["Analysis", "SPSS screening, then PLS-SEM (measurement and structural model)"]
      ],
      questions: [
        "RQ1: How adequately do existing marina infrastructure and yacht repair services meet the demands of yacht tourism?",
        "RQ2: What factors are essential for developing marina infrastructure and yacht tourism?",
        "RQ3: What priority measures are needed to improve Sri Lanka's readiness as a yachting destination?"
      ],
      files: [
        ["RESEARCH_PROPOSAL_T_U_M_MOHOTTI_258528M.docx", "Full proposal: Ch.1 Introduction, Ch.2 Literature Review, Ch.3 Methodology, timeline, references"],
        ["New_Assessing Sri Lanka's Readiness...pptx", "11-slide proposal presentation"],
        ["Theory.docx", "Resource-Based View write-up that justifies the six factors"],
        ["Appendix -1 Factor Identification.xlsx", "16 literature factors mapped across 24 studies, with counts"],
        ["Summary 2 - Combined literature matrix.xlsx", "Papers sheet (aim, method, findings, gap) plus a Marina Readiness sheet"]
      ],
      // Official 10-activity timeline from the proposal (Table 1), one row each.
      phases: [
        { name: "Literature review and finalise proposal", status: "done", months: [0], note: "Proposal, slides, theory note and both matrices exist." },
        { name: "Develop structured questionnaire", status: "todo", months: [1], note: "No questionnaire file in the folder yet." },
        { name: "Expert review and pilot test", status: "todo", months: [1, 2] },
        { name: "Revise questionnaire", status: "todo", months: [2] },
        { name: "Main data collection (online + hard copy)", status: "todo", months: [2, 3] },
        { name: "Data screening in SPSS", status: "todo", months: [3] },
        { name: "PLS-SEM measurement and structural model", status: "todo", months: [3, 4] },
        { name: "Interpret findings and discuss", status: "todo", months: [4] },
        { name: "Conclusions and recommendations", status: "todo", months: [5] },
        { name: "Final review and submission", status: "todo", months: [5] }
      ],
      evidence: [
        ["Marina / berthing capacity", 19], ["Environmental management", 13], ["Market demand and attractiveness", 13],
        ["Core utilities", 11], ["Marina service quality", 11], ["Destination and visitor services", 10],
        ["Regulation and clearance", 9], ["Spatial planning", 8], ["Financial feasibility", 7],
        ["Stakeholder participation", 7], ["Safety and security", 6], ["Routes and supply chain", 6],
        ["Workforce skills", 5], ["Repair / boatyard / technical support", 3], ["Smart marina and digital", 3],
        ["Community wellbeing", 1]
      ],
      evidenceNote:
        "Studies out of 24 that cover each factor. Repair and technical support, the core of this thesis, appear in only 3 studies. That supports the gap claim, but it also means the repair-side items will have little prior scale to borrow from.",
      referencesHave: [
        "24 studies in the factor matrix (Wang & Lirn 2024, Chen et al. 2016, Ugolini & Ivaldi 2017, Gracan et al. 2019, Rafajac et al. 2025 and others)",
        "Barney (1991) Resource-Based View",
        "Cohen (1992) sample-size guidance",
        "SLPA Galle marina, SLTDA / ADB Marine Tourism Roadmap 2025, CHEC Port City marina"
      ],
      referencesNeed: [
        ["PLS-SEM method", "Hair, Hult, Ringle & Sarstedt, A Primer on PLS-SEM (latest edition). Cite for the analysis procedure and sample rules."],
        ["Discriminant validity", "Henseler, Ringle & Sarstedt (2015), HTMT criterion. Needed to justify the measurement model checks."],
        ["Reliability and validity", "Fornell & Larcker (1981), for AVE and composite reliability thresholds."],
        ["Destination competitiveness", "Crouch & Ritchie (1999), Dwyer & Kim (2003). Bridges RBV from firms to destinations."],
        ["Resource-based view in tourism", "At least 2 or 3 papers applying RBV to tourism destinations, since Barney (1991) is about firms."],
        ["Purposive / expert sampling", "A methods source justifying purposive sampling with a small, specialised population."],
        ["Repair and refit literature", "More refit, boatyard and superyacht-service studies, since only 3 of 24 cover them."],
        ["Questionnaire design", "Dillman (survey design) and a source for pilot testing."],
        ["Official Sri Lankan data", "SLTDA statistics, SLPA yacht-call records, Galle port documents. Dated and citable."]
      ],
      gaps: [
        "The proposal says six sets of hypotheses were developed, but I could not find the hypothesis statements (H1 to H6) in the text. They need to be written out.",
        "Sample risk: 130 or more purposive respondents from a very small professional population. Check how many such people actually exist in Sri Lanka, and have a fallback (smaller N with PLS-SEM, or a mixed design).",
        "Spare parts and boatyards are separate variables in the framework, but the factor matrix groups them under one factor (repair, maintenance, refit). The split needs a justification.",
        "RQ3 asks for priority measures. A regression-style model alone will not rank priorities. Consider importance-performance analysis (IPA) on the same data.",
        "No ethics statement and no limitations / scope section yet.",
        "The dependent variable (Readiness) needs its own measurement items and a source for them."
      ],
      next: [
        "Write hypotheses H1 to H6 and add them to Chapter 3",
        "Draft the questionnaire with sources for every item, using the matrix as the base",
        "Count the real respondent pool in each of the 5 groups",
        "Add the missing method references (table above)",
        "Book 3 to 5 experts for the pilot and expert review"
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "sachini",
      owner: "Sachini Wijesinghe",
      short: "Sachini",
      photo: "img/sachini.png",
      tagline: "An overview of Creativity and AI: what the literature says so far",
      docs: [
        { name: "Literature chart: Creativity and AI", file: "docs/sachini/Creativity_and_AI_Literature_Chart.xlsx", type: "xlsx", desc: "10 papers: author, year, key findings, summary, theories, method, research questions" },
        { name: "Hubert, Awa & Zabelina 2024", file: "docs/sachini/s41598-024-53303-w.pdf", type: "pdf", desc: "GPT-4 vs 151 people on divergent thinking tasks (Scientific Reports)" },
        { name: "Holzner, Maier & Feuerriegel 2025", file: "docs/sachini/2505.17241v1.pdf", type: "pdf", desc: "Meta-analysis of 28 studies on GenAI and creativity (preprint)" },
        { name: "Haase & Hanel 2023", file: "docs/sachini/10.1016_j.yjoc.2023.100066.pdf", type: "pdf", desc: "Six chatbots vs 100 people on the Alternative Uses Test" },
        { name: "Gaggioli et al. 2025", file: "docs/sachini/2506.10249v2.pdf", type: "pdf", desc: "Extended Creativity framework: Support, Synergy, Symbiosis (preprint)" },
        { name: "Moruzzi 2025", file: "docs/sachini/Philosophy Compass - 2025 - Moruzzi - Artificial Intelligence and Creativity (1).pdf", type: "pdf", desc: "History of the AI creativity debate through Boden's three features" },
        { name: "Ismayilzada et al. 2024", file: "docs/sachini/2410.17218v5.pdf", type: "pdf", desc: "Survey: creativity in AI, progress and challenges (preprint)" },
        { name: "Magrin-Chagnolleau 2026", file: "docs/sachini/2607.20796v1.pdf", type: "pdf", desc: "Can an AI system be creative? Boden's three types (preprint)" },
        { name: "Anantrasirichai & Bull 2022", file: "docs/sachini/s10462-021-10039-7.pdf", type: "pdf", desc: "Review of AI in the creative industries" },
        { name: "Mazzone & Elgammal 2019", file: "docs/sachini/arts-08-00026.pdf", type: "pdf", desc: "Art, creativity and the AICAN system" },
        { name: "Zhou & Lee 2024 (supplementary only)", file: "docs/sachini/pgae052_supplementary_data.pdf", type: "pdf", desc: "Supplementary file only; main PNAS Nexus article still needed" }
      ],
      folder: "Sachini wijesinghe/",
      title: "An Overview of Creativity and AI",
      subtitle: "New start (7 Dec 2026): literature chart first",
      programme: "MBA in Management of Technology, University of Moratuwa (supervisor and deadlines not in the folder)",
      stage: "Starting again: literature chart",
      description:
        "Sachini has started the work again. The first task is a literature chart on 'an overview of Creativity and AI', listing each paper's author, year, key findings, " +
        "summary, theories used, methodology and research questions. Ten papers are charted so far, in two themes: Creativity & AI, and Creativity & AI for idea development. " +
        "Across them, AI matches or beats people on idea-generation tests, people working with AI produce more creative ideas, but those ideas tend to be less diverse. " +
        "Boden's novelty, surprise and value is the theory most papers use.",
      design: [
        ["Chart topic", "An overview of Creativity and AI"],
        ["Chart columns", "Author, year, key findings, summary, theories used, methodology, research questions"],
        ["Themes", "01 Creativity & AI; 02 Creativity & AI for idea development"],
        ["Papers so far", "10 (target about 30)"],
        ["Search tools", "Claude, Consensus, Elicit"]
      ],
      questions: [
        "Research questions for the thesis are not set yet. The chart records each paper's own research questions."
      ],
      files: [],
      phases: [
        { name: "Collect papers on Creativity and AI", status: "doing", months: [0], note: "10 of about 30 collected." },
        { name: "Literature chart", status: "doing", months: [0], note: "10 papers charted; rows ready for more." },
        { name: "Literature review and gap", status: "todo", months: [1, 2] },
        { name: "Theory and conceptual framework", status: "todo", months: [2] },
        { name: "Research design and instrument", status: "todo", months: [2, 3] },
        { name: "Data collection", status: "todo", months: [3, 4] },
        { name: "Analysis", status: "todo", months: [4] },
        { name: "Writing and submission", status: "todo", months: [5] }
      ],
      evidence: null,
      evidenceNote: "Phases are a placeholder template until the programme timeline is confirmed.",
      referencesHave: [
        "10 papers, 2019 to 2026: Mazzone & Elgammal (2019), Anantrasirichai & Bull (2022), Haase & Hanel (2023), Hubert et al. (2024), Zhou & Lee (2024), Ismayilzada et al. (2024), Moruzzi (2025), Holzner et al. (2025), Gaggioli et al. (2025), Magrin-Chagnolleau (2026).",
        "Four are arXiv preprints; check for published versions before citing."
      ],
      referencesNeed: [
        ["More papers", "About 20 more on Creativity and AI, especially AI for idea development."],
        ["Main article for Zhou & Lee (2024)", "Only the supplementary file is in the folder."],
        ["Creativity theory sources", "Boden (2004) itself, plus a core creativity source such as Amabile or Runco & Jaeger (2012)."]
      ],
      gaps: [
        "Only 10 of about 30 papers so far.",
        "Four papers are preprints, and one is only a supplementary file.",
        "Supervisor and deadlines are unknown."
      ],
      next: [
        "Add more papers to the chart (blank rows 11 to 30)",
        "Get the main Zhou & Lee (2024) article",
        "Check each summary against the paper and rewrite it in her own words"
      ]
    }
  ],

  // Items shown on the Overall page.
  overall: {
    summary:
      "Two independent MBA research projects at different stages. Tharindu's is a complete proposal ready to move into questionnaire and fieldwork. " +
      "Sachini has started again (7 Dec 2026) with a literature chart on an overview of Creativity and AI (10 papers so far). They share no content, but they share a method: " +
      "a literature matrix, a clear gap, a framework, then data.",
    shared: [
      "Use the same literature-matrix template for both (aim, method, theory, findings, contribution, gap)",
      "Keep one reference list per project in a consistent style (APA 7)",
      "Agree weekly check-in dates so progress here stays current",
      "Set deadlines for both and put them in this platform"
    ],
    risks: [
      ["High", "Tharindu: respondent pool may be below 130, which could block the quantitative plan."],
      ["Medium", "Sachini: new start; 10 of about 30 papers charted so far."],
      ["Medium", "Both: deadlines and supervisors for Sachini are unknown."],
      ["Medium", "Tharindu: hypotheses and questionnaire not yet written, and the 6-month timeline is tight."]
    ]
  }
};
