export const research = [
  {
    slug: "hagendorff-2023-machine-psychology",
    title: "Machine Psychology",
    authors: "Thilo Hagendorff, Ishita Dasgupta, Marcel Binz, Stephanie C. Y. Chan, Andrew Lampinen, Jane X. Wang, Zeynep Akata, and Eric Schulz",
    year: 2023, type: "Preprint", status: "arXiv preprint",
    venue: "arXiv", identifier: "arXiv:2303.13988",
    url: "https://arxiv.org/abs/2303.13988", pdf: "https://arxiv.org/pdf/2303.13988",
    topics: ["Field definitions", "Behavioral methods", "LLM research"],
    summary: "A foundational proposal for studying large language models with psychology-inspired behavioral experiments, moving beyond capability benchmarks toward explanations of behavioral patterns.",
    relevance: "Introduces machine psychology as an approach to investigating LLM behavior using theories, experimental paradigms, and analytical methods from psychology and behavioral science.",
    method: "Conceptual review and synthesis of theoretical perspectives, experimental paradigms, and computational analysis techniques.",
    note: "This is the 2023 arXiv preprint. A later, distinct review article by overlapping authors appeared in Science Advances in 2026."
  },
  {
    slug: "han-2026-personality-illusion",
    title: "The Personality Illusion: Revealing Dissociation Between Self-Reports & Behavior in LLMs",
    authors: "Pengrui Han, Rafal Kocielnik, Peiyang Song, Ramit Debnath, Dean Mobbs, Anima Anandkumar, and R. Michael Alvarez",
    year: 2026, type: "Conference paper", status: "ICML 2026 proceedings",
    venue: "Proceedings of the 43rd International Conference on Machine Learning, PMLR 306",
    identifier: "arXiv:2509.03730",
    url: "https://arxiv.org/abs/2509.03730",
    publisher: "https://proceedings.mlr.press/v306/han26n.html",
    pdf: "https://arxiv.org/pdf/2509.03730",
    topics: ["Psychometrics & self-reports", "Personality", "Behavioral validity"],
    summary: "Examines whether LLM self-reported personality traits predict behavior. The work reports dissociations between questionnaire-style self-reports and behavioral measures.",
    relevance: "A direct contribution to machine psychometrics and construct validity, testing whether psychological self-report measures retain predictive meaning when applied to LLMs.",
    method: "Empirical evaluation of personality-related self-reports, behavioral tasks, training stages, and persona interventions.",
    note: "The work first appeared as an arXiv preprint in 2025 and was published in the ICML 2026 proceedings. The proceedings page is the preferred publication link."
  },
  {
    slug: "kocielnik-2026-rethinking-psychometrics",
    title: "Rethinking Psychometric Evaluation of LLMs: When and Why Self-Reports Predict Behavior",
    authors: "Rafal Kocielnik, Pengrui Han, Peiyang Song, Myrl G. Marmarelis, Ramit Debnath, Dean Mobbs, Anima Anandkumar, and R. Michael Alvarez",
    year: 2026, type: "Conference paper / preprint", status: "Preprint; NeurIPS 2026 listing to confirm",
    venue: "NeurIPS 2026 (publication metadata to confirm)",
    identifier: "arXiv:2606.12730",
    url: "https://arxiv.org/abs/2606.12730", pdf: "https://arxiv.org/pdf/2606.12730",
    topics: ["Psychometrics & self-reports", "Behavioral validity", "Measurement"],
    summary: "Investigates when LLM self-reports predict behavior, including the role of context, identity prompting, and behavior-specific intentions.",
    relevance: "Develops the question raised by earlier self-report research: under what conditions do self-reports have behavioral validity, and when do they fail?",
    method: "Empirical evaluation across behavioral tasks and language models, varying conversational context and identity induction.",
    note: "The arXiv record is dated June 2026. Keep the conference status provisional until the official proceedings record is confirmed."
  },
  {
    slug: "kocielnik-2026-representational-control",
    title: "Representational Control over Self-Report & Behavior Coherence in LLM Risk-Taking",
    authors: "Rafal Kocielnik, Peiyang Song, Pengrui Han, Myrl G. Marmarelis, Ramit Debnath, Dean Mobbs, and R. Michael Alvarez",
    year: 2026, type: "Preprint", status: "arXiv preprint",
    venue: "arXiv", identifier: "arXiv:2610.04125",
    url: "https://arxiv.org/abs/2610.04125", pdf: "https://arxiv.org/pdf/2610.04125",
    topics: ["Psychometrics & self-reports", "Behavioral validity", "Mechanistic interventions"],
    summary: "Studies whether interventions to internal representations can make LLM self-reports and risk-taking behavior more coherent, or push the two channels apart.",
    relevance: "Connects psychometric measurement with mechanistic intervention, asking whether reported dispositions and behavioral tendencies share controllable internal representations.",
    method: "Activation-steering experiments across open-weight LLMs, behavioral tasks, and psychometric instruments.",
    note: "Preprint submitted October 2026. Treat findings as preprint-stage unless a peer-reviewed publication is independently confirmed."
  },
  {
    slug: "machine-psychometrics-2026",
    title: "Machine Psychometrics: A Mathematical Psychology of Artificial Intelligence",
    authors: "Alex Bogdan and Adrian de Valois-Franklin",
    year: 2026, type: "Preprint", status: "Conceptual preprint",
    venue: "arXiv", identifier: "arXiv:2605.23952",
    url: "https://arxiv.org/abs/2605.23952", pdf: "https://arxiv.org/pdf/2605.23952",
    topics: ["Field definitions", "Psychometrics & self-reports", "Measurement"],
    summary: "Proposes a mathematical-psychology approach to measuring behavioral, metacognitive, communicative, and self-modeling dispositions in artificial agents.",
    relevance: "Offers a proposed measurement framework adjacent to machine psychology, including multidimensional profiling and protocols for interpreting measurements.",
    method: "Conceptual and methodological proposal drawing on psychometric and mathematical-psychology approaches.",
    note: "This is a preprint proposing a framework, not a validated instrument. Do not describe its proposed dimensions as empirically validated without further evidence."
  },
  {
    slug: "machine-psychology-language-models-2026",
    title: "Machine psychology for language models",
    authors: "Thilo Hagendorff, Ishita Dasgupta, Marcel Binz, Stephanie Chan, Andrew Lampinen, Jane X. Wang, Zeynep Akata, and Eric Schulz",
    year: 2026, type: "Journal review", status: "Peer-reviewed journal article",
    venue: "Science Advances, 12(44), eaec1912",
    identifier: "DOI: 10.1126/sciadv.aec1912",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13718702/",
    publisher: "https://pubmed.ncbi.nlm.nih.gov/42950038/",
    topics: ["Field definitions", "Behavioral methods", "LLM research"],
    summary: "Reviews how psychology-inspired experiments can be used to study LLM behavior, covering theoretical perspectives, experimental paradigms, computational analysis, methodological caveats, and future directions.",
    relevance: "A review article explicitly describing machine psychology for LLMs and distinguishing behavioral explanation from benchmark scoring and mechanistic interpretability.",
    method: "Review and synthesis of existing research, theoretical perspectives, experimental paradigms, and methodological recommendations.",
    note: "The PMC record identifies this as a Science Advances article published October 30, 2026. Confirm the final issue metadata against the publisher record during editorial review."
  }
];

export const topics = [...new Set(research.flatMap((item) => item.topics))].sort();
