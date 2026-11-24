// Edit this file to update the platform. status: "done" | "doing" | "todo"
// Everything below is based on the files in the MBA-Research folder (read 24 Nov 2026).
window.DATA = {
  updated: "2026-11-24",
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
      tagline: "How can AI help micro home-decor owners come up with new product ideas?",
      docs: [
        { name: "Harwood 2023, CHAI-DT", file: "docs/sachini/harwood-2023.pdf", type: "pdf", desc: "Prompting framework for AI in Design Thinking" },
        { name: "Lim 2024, Rapid AIdeation", file: "docs/sachini/lim-2024.pdf", type: "pdf", desc: "Workshop of 21 people using an LLM to ideate" },
        { name: "Wang et al. 2023", file: "docs/sachini/wang-2023.pdf", type: "pdf", desc: "Human vs GPT-4 in product ideation: quality and diversity" },
        { name: "Rafner et al. 2025", file: "docs/sachini/rafner-2025.pdf", type: "pdf", desc: "Agency in human-AI creative collaboration" },
        { name: "Gluscevic 2025, systematic review", file: "docs/sachini/gluscevic-2025.pdf", type: "pdf", desc: "AI in decision-making and product development" },
        { name: "JPIM 2025, issue information", file: "docs/sachini/jpim-2025-issue.pdf", type: "pdf", desc: "Journal contents page only, not a research article" }
      ],
      folder: "Sachini wijesinghe/",
      title: "Human-AI Co-creation for Ideation in New Product Development",
      subtitle: "Sri Lankan micro home-decor businesses (topic chosen by Sachini, 24 Nov 2026)",
      programme: "MBA research (programme, supervisor and deadlines not in the folder)",
      stage: "Topic chosen, literature review underway",
      description:
        "The study looks at how owners of Sri Lankan micro home-decor businesses can use generative AI (ChatGPT and similar tools) as a co-creator " +
        "when they come up with new product ideas. The five papers collected so far agree that humans and AI complement each other: " +
        "humans give more varied ideas, AI gives higher-quality ideas with less variety, and the best results come when the person starts and AI helps revise. " +
        "Those findings come from lab and workshop studies in other countries and mostly from larger organisations. " +
        "Nothing in the folder covers micro businesses or Sri Lanka, which is where this thesis can add something new.",
      design: [
        ["Approach", "Not decided yet (see options below)"],
        ["Context", "Sri Lankan micro home-decor businesses: small owner-run firms making or selling decor items"],
        ["Focus", "The ideation stage of new product development, with generative AI as a partner"],
        ["Option A: experiment", "Owners ideate alone vs with AI, ideas rated for quality and diversity (follows Wang 2023, Lim 2024). Strong evidence, harder to organise"],
        ["Option B: survey", "Use, barriers and perceived benefit of AI in ideation across many owners. Easier to reach, weaker on co-creation itself"],
        ["Option C: interviews / cases", "Depth with 10 to 15 owners on how they actually use AI, and what it changes. Good fit for small, informal businesses"],
        ["Link to papers", "Harwood 2023 (prompting), Lim 2024 (roles of AI), Wang 2023 (quality vs diversity), Rafner 2025 (agency), Gluscevic 2025 (AI in product development)"]
      ],
      questions: [
        "Draft RQ1: How do micro home-decor business owners in Sri Lanka currently use generative AI in generating new product ideas?",
        "Draft RQ2: How does human-AI co-creation affect the quality and diversity of product ideas in these businesses?",
        "Draft RQ3: What barriers and enablers shape adoption of AI for ideation in Sri Lankan micro businesses?",
        "These are drafts from me for Sachini to edit. Final wording depends on the method chosen."
      ],
      files: [
        ["BRANDON HARWOOD 2023.pdf", "CHAI-DT: a prompting framework for ChatGPT to take part in Design Thinking"],
        ["Gionnieve Lim 2024.pdf", "Rapid AIdeation: workshop with 21 people, LLM as consultant or assistant, plus an 'anti-collaboration' pattern"],
        ["Wen Wang et al 2023.pdf", "Human vs GPT-4 in product ideation: quality vs diversity, best mode is human first then GPT revision"],
        ["Janet Rafner 2025.pdf", "Agency in human-AI collaboration, think-aloud study (Creativity Research Journal)"],
        ["Luka GLUSCEVIC 2025.pdf", "Systematic literature review: AI in decision-making and innovation in product development (11 pages)"],
        ["J of Product Innov Manag 2025 - Issue Information.pdf", "Only a journal contents page. Not usable as a source; replace with a real article"]
      ],
      phases: [
        { name: "Collect first readings", status: "doing", months: [0], note: "5 usable papers collected, 1 is only a contents page." },
        { name: "Choose topic and write research questions", status: "doing", months: [0, 1], note: "Topic chosen. Research questions are drafts, method not chosen." },
        { name: "Full literature review and gap", status: "todo", months: [1, 2] },
        { name: "Theory and conceptual framework", status: "todo", months: [2] },
        { name: "Research design and instrument", status: "todo", months: [2, 3] },
        { name: "Pilot and data collection", status: "todo", months: [3, 4] },
        { name: "Analysis", status: "todo", months: [4] },
        { name: "Discussion and conclusions", status: "todo", months: [5] },
        { name: "Final review and submission", status: "todo", months: [5] }
      ],
      evidence: null,
      evidenceNote: "Sachini's phases above are a proposed template. No official timeline is in the folder, so the dates are placeholders to adjust.",
      referencesHave: [
        "Harwood (2023), Lim (2024), Wang, Yang & Sun (2023), Rafner et al. (2025), Gluscevic & Ivanicevic (2025)",
        "All are about generative AI and ideation. Mostly 2023 to 2025, which is good for currency."
      ],
      referencesNeed: [
        ["Micro and small business context", "Sources on micro-enterprise innovation, limited resources and informal firms (Sri Lankan MSME studies, Department of Census and Statistics, SME policy papers)."],
        ["AI adoption in small firms", "Studies on generative AI or digital adoption in SMEs and micro firms. Pair with a framework such as Technology-Organisation-Environment (TOE) or UTAUT."],
        ["Home decor and design industry", "Market and trend sources on home decor, handicraft and furniture in Sri Lanka and online selling, plus design-led product development."],
        ["Creativity theory", "Amabile (1996) or Boden on creativity. Needed to define what 'creative' means in the study."],
        ["Co-creation", "Prahalad & Ramaswamy (2004) on co-creation of value."],
        ["Design thinking", "Brown (2008) or a recent review, because two papers use Design Thinking."],
        ["Human-AI collaboration", "Jarrahi (2018) on human-AI symbiosis, plus a recent review of human-AI teaming."],
        ["Technology adoption", "TAM or UTAUT, if the study looks at why firms or individuals adopt AI for ideation."],
        ["Innovation management", "Core New Product Development sources (e.g. Cooper, Stage-Gate), and real articles from the Journal of Product Innovation Management."],
        ["Research methods", "Whichever design is chosen (experiment, survey, interviews), with its method sources."],
        ["Sri Lankan context", "Any local evidence on AI adoption in firms, if the thesis is set in Sri Lanka."]
      ],
      gaps: [
        "None of the 5 papers is about micro businesses or Sri Lanka. That is the opening for the thesis, but it also means the local and micro-business literature has to be found separately.",
        "The method is not chosen. The three options differ a lot in effort, so this decision comes first.",
        "Reaching owners: micro home-decor businesses are informal and scattered. Decide where to find them (Instagram and Facebook sellers, craft fairs, trade associations) and how many are realistic.",
        "Many micro owners may not use AI at all. A survey could find few users, so the design must allow for that (for example give them a tool in a small workshop).",
        "One file is only a journal contents page. Replace it with an actual article from that journal.",
        "Programme, supervisor and deadline are unknown. The timeline is a guess until these are confirmed."
      ],
      next: [
        "Choose the method (experiment, survey or interviews) and finalise 2 or 3 research questions",
        "Make a literature matrix like Tharindu's for the 5 papers (aim, method, findings, gap)",
        "Search for micro and SME AI-adoption studies and Sri Lankan decor or MSME sources, aim for 15 or more papers",
        "List where 30 or more micro decor owners could be reached",
        "Replace the contents-page PDF with a real paper, and confirm supervisor, format and deadline"
      ]
    }
  ],

  // Items shown on the Overall page.
  overall: {
    summary:
      "Two independent MBA research projects at different stages. Tharindu's is a complete proposal ready to move into questionnaire and fieldwork. " +
      "Sachini's has a chosen topic (human-AI co-creation in Sri Lankan micro home-decor businesses) and now needs a method decision and local literature. They share no content, but they share a method: " +
      "a literature matrix, a clear gap, a framework, then data.",
    shared: [
      "Use the same literature-matrix template for both (aim, method, theory, findings, contribution, gap)",
      "Keep one reference list per project in a consistent style (APA 7)",
      "Agree weekly check-in dates so progress here stays current",
      "Set deadlines for both and put them in this platform"
    ],
    risks: [
      ["High", "Tharindu: respondent pool may be below 130, which could block the quantitative plan."],
      ["High", "Sachini: method not chosen and no local or micro-business literature yet. Both block the proposal."],
      ["Medium", "Both: deadlines and supervisors for Sachini are unknown."],
      ["Medium", "Tharindu: hypotheses and questionnaire not yet written, and the 6-month timeline is tight."]
    ]
  }
};
