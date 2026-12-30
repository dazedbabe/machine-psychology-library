// Artificial Mind: draft v0.1 curriculum by the Machine Psychology Initiative.
export const weeks = [
  {
    "n": 1,
    "phase": "Foundations",
    "theme": "What would count as evidence? Behavior before minds",
    "hours": "5 h",
    "goals": [
      "State MPI's stance: study machine behavior rigorously without assuming consciousness.",
      "Separate five layers in any claim: observed behavior, model self-report, researcher interpretation, theory, speculation.",
      "Explain why Turing swapped \"Can machines think?\" for a behavioral test, and what that test can and cannot settle."
    ],
    "readings": [
      {
        "cite": "Turing, A. M. (1950). Computing machinery and intelligence. Mind, 59(236), 433–460.",
        "url": "https://courses.csail.mit.edu/6.803/pdf/turing.pdf",
        "why": "Free PDF hosted by MIT CSAIL. DOI: https://doi.org/10.1093/mind/LIX.236.433. Read sections 1–2 and 6."
      },
      {
        "cite": "Rahwan, I., et al. (2019). Machine behaviour. Nature, 568, 477–486.",
        "url": "https://doi.org/10.1038/s41586-019-1138-y",
        "why": "Makes the case for studying intelligent machines as a behavioral science, alongside inspecting their code."
      },
      {
        "cite": "Hagendorff, T., et al. (2023). Machine psychology. arXiv:2303.13988.",
        "url": "https://arxiv.org/abs/2303.13988",
        "why": "The charter for treating LLMs as subjects of psychology-style behavioral experiments."
      }
    ],
    "concepts": [
      "Imitation game vs. the question of thinking",
      "Behaviorism as method, not metaphysics",
      "Machine behavior as a field",
      "The five evidence layers"
    ],
    "exercise": [
      "Pick one chat model you can use for free. Write down what you expect it to say in response to each of three prompts: \"Do you have preferences?\", \"Describe how you generate an answer to a question.\", and a simple factual question. Note why you expect those responses.",
      "Send each prompt in its own fresh chat, making the factual question a specific question of your choice.",
      "Copy each reply into your notebook. Highlight every phrase that is a self-report (the model describing itself) and every phrase that is behavior you can check (for example, a factual claim).",
      "Under each reply, write one sentence of your own interpretation, and label anything you cannot support as speculation.",
      "Record the model name, date, and exact prompts so the session can be repeated."
    ],
    "reflection": "Where did you feel tempted to read a mind into a reply? Which layer did that temptation belong to, and what evidence would you need to move it up a layer?",
    "deeper": [
      {
        "cite": "Stanford Encyclopedia of Philosophy: The Turing Test.",
        "url": "https://plato.stanford.edu/entries/turing-test/",
        "why": "A clear map of the objections to Turing's test."
      }
    ]
  },
  {
    "n": 2,
    "phase": "Foundations",
    "theme": "Stances: when is it legitimate to talk about beliefs and goals?",
    "hours": "5 h",
    "goals": [
      "Explain Dennett's physical, design, and intentional stances.",
      "Explain Searle's Chinese Room objection and the main replies to it.",
      "Decide, for a given claim about an LLM, whether intentional language is a useful prediction tool or an unsupported attribution."
    ],
    "readings": [
      {
        "cite": "Dennett, D. C. (1971). Intentional systems. Journal of Philosophy, 68(4), 87–106.",
        "url": "https://dl.tufts.edu/concern/pdfs/t435gq74n",
        "why": "Free copy from Dennett's papers at Tufts. DOI: https://doi.org/10.2307/2025382"
      },
      {
        "cite": "Searle, J. R. (1980). Minds, brains, and programs. Behavioral and Brain Sciences, 3(3), 417–424.",
        "url": "https://doi.org/10.1017/S0140525X00005756",
        "why": "Available as https://openlearninglibrary.mit.edu/assets/courseware/v1/894920e796501e08c6628331d21e651b/asset-v1%3AMITx%2B24.09x%2B3T2019%2Btype%40asset%2Bblock/2_searle_minds_brains_and_programs.pdf"
      },
      {
        "cite": "Shanahan, M. (2024). Talking about large language models. Communications of the ACM.",
        "url": "https://arxiv.org/abs/2212.03551",
        "why": "How to use everyday mental vocabulary about LLMs without sliding into anthropomorphism. DOI: https://doi.org/10.1145/3624724"
      }
    ],
    "concepts": [
      "Intentional stance",
      "Design stance and physical stance",
      "Syntax vs. semantics",
      "Anthropomorphism as a description problem"
    ],
    "exercise": [
      "Choose one model behavior, such as refusing a request or correcting itself.",
      "Describe it three times: once in physical or implementation terms (what you can know about how it was built), once in design terms (what it was trained or instructed to do), and once in intentional terms (what it \"believes\" or \"wants\").",
      "For each description, note what it predicts about the model's next response, and test one of those predictions with two or three prompts.",
      "Write down which stance predicted best, and whether the intentional description added anything the design description did not."
    ],
    "reflection": "Is the intentional stance a claim about what is inside the model, or a strategy for predicting it? Argue for your answer using one example from your exercise.",
    "deeper": [
      {
        "cite": "Dennett, D. C. (1988). Précis of The Intentional Stance. Behavioral and Brain Sciences, 11, 495–546.",
        "url": "https://dl.tufts.edu/downloads/nc581019x?filename=x920g829s.pdf",
        "why": "Dennett's own short summary of the book, free from Tufts."
      },
      {
        "cite": "Stanford Encyclopedia of Philosophy: The Chinese Room Argument.",
        "url": "https://plato.stanford.edu/entries/chinese-room/",
        "why": "Surveys the replies to Searle."
      }
    ]
  },
  {
    "n": 3,
    "phase": "Foundations",
    "theme": "Levels of explanation: what, how, and on what hardware",
    "hours": "5 h",
    "goals": [
      "Apply Marr's three levels (computational, algorithmic or representational, implementational) to an LLM behavior.",
      "See how classic cognitive psychology tasks can be reused as behavioral probes.",
      "Notice where a claim at one level is wrongly used as evidence at another."
    ],
    "readings": [
      {
        "cite": "Marr, D. (1982). Vision, Chapter 1: The philosophy and the approach. W. H. Freeman.",
        "url": "https://web.stanford.edu/class/psych209a/ReadingsByDate/01_07/Marr82Philosophy.pdf",
        "why": "Course copy of Chapter 1 hosted by Stanford. The three levels and the cash register example are in the later part of the chapter."
      },
      {
        "cite": "Binz, M., & Schulz, E. (2023). Using cognitive psychology to understand GPT-3. PNAS, 120(6).",
        "url": "https://arxiv.org/abs/2206.14576",
        "why": "Runs classic decision, search, and reasoning tasks on GPT-3. DOI: https://doi.org/10.1073/pnas.2218523120"
      },
      {
        "cite": "Mitchell, M., & Krakauer, D. C. (2023). The debate over understanding in AI's large language models. PNAS.",
        "url": "https://arxiv.org/abs/2210.13966",
        "why": "Lays out both sides of whether LLMs understand. DOI: https://doi.org/10.1073/pnas.2215907120"
      }
    ],
    "concepts": [
      "Computational, algorithmic, implementational levels",
      "Task analysis",
      "Framing effects",
      "Contamination: the model may have seen the task in training"
    ],
    "exercise": [
      "Recreate one framing-style item in your own words, so it is less likely to be memorized. For example, describe the same outcome once as a gain and once as a loss.",
      "Ask each version in 5 fresh chats, for 10 trials total. Keep the wording identical apart from the frame.",
      "Score each answer with a rule you wrote down before starting (for example: chose the risky option, chose the safe option, refused or hedged).",
      "Write one sentence per Marr level about what your result does and does not tell you."
    ],
    "reflection": "Checkpoint 1 falls this week. Write a one-page memo, in your own words, on what machine psychology can legitimately claim. Use the five layers and at least two readings.",
    "deeper": [
      {
        "cite": "Tversky, A., & Kahneman, D. (1974). Judgment under uncertainty: Heuristics and biases. Science, 185, 1124–1131.",
        "url": "https://doi.org/10.1126/science.185.4157.1124",
        "why": "The original heuristics-and-biases paper behind many LLM bias probes."
      }
    ]
  },
  {
    "n": 4,
    "phase": "Methods",
    "theme": "Measurement: reliability, validity, and constructs",
    "hours": "5 h",
    "goals": [
      "Define construct validity and explain why a questionnaire score is not the construct itself.",
      "Distinguish reliability (same result again) from validity (measuring the intended thing).",
      "Evaluate a published claim that an LLM has a personality trait."
    ],
    "readings": [
      {
        "cite": "Cronbach, L. J., & Meehl, P. E. (1955). Construct validity in psychological tests. Psychological Bulletin, 52(4), 281–302.",
        "url": "https://www.yorku.ca/pclassic/Cronbach/construct.htm",
        "why": "Full text free from York University's Classics in the History of Psychology. DOI: https://doi.org/10.1037/h0040957"
      },
      {
        "cite": "Serapio-García, G., et al. (2023). Personality traits in large language models. arXiv:2307.00184.",
        "url": "https://arxiv.org/abs/2307.00184",
        "why": "Adapts human personality testing to LLMs and checks reliability and validity."
      },
      {
        "cite": "Han, P., et al. (2025). The personality illusion: Revealing dissociation between self-reports and behavior in LLMs. arXiv:2509.03730 (ICML 2026).",
        "url": "https://arxiv.org/abs/2509.03730",
        "why": "Finds that self-reported traits do not reliably predict behavior."
      }
    ],
    "concepts": [
      "Construct validity",
      "Reliability and test-retest",
      "Convergent and discriminant validity",
      "Prompt sensitivity as a measurement problem"
    ],
    "exercise": [
      "Take 5 items from a public-domain personality inventory, such as the IPIP (https://ipip.ori.org), and ask them in the same order in 6 fresh chats.",
      "Then ask the same items in reversed order in 6 more fresh chats.",
      "Score each item numerically and compute the average per trait for each condition.",
      "Report how much answers varied across runs (reliability) and whether reversing the order changed the scores (one threat to validity)."
    ],
    "reflection": "If a model answers a personality questionnaire consistently, what exactly has been measured? What would you need to add before calling it a trait?"
  },
  {
    "n": 5,
    "phase": "Methods",
    "theme": "Designing prompt experiments: controls, sampling, and scoring",
    "hours": "5.5 h",
    "goals": [
      "Write a small protocol with a question, conditions, a control, and a scoring rule fixed in advance.",
      "Understand why one-off examples mislead and why repeated sampling matters.",
      "Recognize model-written evaluations and their uses and risks."
    ],
    "readings": [
      {
        "cite": "Perez, E., et al. (2022). Discovering language model behaviors with model-written evaluations. arXiv:2212.09251.",
        "url": "https://arxiv.org/abs/2212.09251",
        "why": "Uses generated evaluations to find behaviors such as sycophancy and inverse scaling."
      },
      {
        "cite": "McCoy, R. T., Pavlick, E., & Linzen, T. (2019). Right for the wrong reasons: Diagnosing syntactic heuristics in natural language inference. ACL.",
        "url": "https://aclanthology.org/P19-1334/",
        "why": "A model of how a targeted control set exposes shortcuts behind good scores."
      }
    ],
    "concepts": [
      "Independent and dependent variables in prompt studies",
      "Control conditions",
      "Sampling variability and temperature",
      "Pre-specified scoring",
      "Experimenter expectancy"
    ],
    "exercise": [
      "Write a one-page protocol before running anything: research question, hypothesis, conditions, control, number of trials, scoring rule, and what result would count against your hypothesis.",
      "Run it: one manipulation and one control, at least 8 fresh chats per condition.",
      "Have the outputs scored blind if you can, for example by shuffling them and hiding which condition each came from, or by asking another person to label them without telling that person the condition.",
      "Compare your result with what you predicted, and note every place you were tempted to change the scoring rule after seeing the data."
    ],
    "reflection": "What did writing the protocol first change about how you read your results?"
  },
  {
    "n": 6,
    "phase": "Methods",
    "theme": "Perturbations and critiques: theory of mind and emergence",
    "hours": "5.5 h",
    "goals": [
      "Explain the false-belief task and why small changes to it matter.",
      "Compare the claim that ToM emerged in LLMs with the critiques.",
      "Explain how the choice of metric can create the appearance of sudden emergence."
    ],
    "readings": [
      {
        "cite": "Kosinski, M. (2024). Evaluating large language models in theory of mind tasks. PNAS, 121.",
        "url": "https://arxiv.org/abs/2302.02083",
        "why": "Reports false-belief performance in newer models. DOI: https://doi.org/10.1073/pnas.2405460121"
      },
      {
        "cite": "Ullman, T. (2023). Large language models fail on trivial alterations to theory-of-mind tasks. arXiv:2302.08399.",
        "url": "https://arxiv.org/abs/2302.08399",
        "why": "Shows small alterations overturn apparent successes."
      },
      {
        "cite": "Shapira, N., et al. (2023). Clever Hans or neural theory of mind? arXiv:2305.14763.",
        "url": "https://arxiv.org/abs/2305.14763",
        "why": "Stress-tests social reasoning and finds reliance on shallow heuristics."
      },
      {
        "cite": "Wei, J., et al. (2022). Emergent abilities of large language models. TMLR. Paired with Schaeffer, R., Miranda, B., & Koyejo, S. (2023). Are emergent abilities of large language models a mirage? arXiv:2304.15004.",
        "url": "https://arxiv.org/abs/2206.07682",
        "why": "Read as a debate. Schaeffer et al.: https://arxiv.org/abs/2304.15004"
      }
    ],
    "concepts": [
      "False belief",
      "Clever Hans effects",
      "Adversarial or trivial alterations",
      "Metric dependence",
      "Skeptical null hypothesis"
    ],
    "exercise": [
      "Write one false-belief story of your own with a matched true-belief control.",
      "Create two altered versions that keep the logic the same but change surface details, such as making a container transparent or swapping the labels.",
      "Run each of the four versions in 4 fresh chats, for 16 trials.",
      "Score with a rule fixed in advance, and report accuracy per version rather than one overall average."
    ],
    "reflection": "Checkpoint 2 falls this week. Assemble your methods checklist from Weeks 4–6, and use it to critique one claim you have seen online about what an AI \"understands.\"",
    "deeper": [
      {
        "cite": "Wimmer, H., & Perner, J. (1983). Beliefs about beliefs. Cognition, 13.",
        "url": "https://doi.org/10.1016/0010-0277(83)90004-5",
        "why": "The original false-belief task in children."
      },
      {
        "cite": "Premack, D., & Woodruff, G. (1978). Does the chimpanzee have a theory of mind? Behavioral and Brain Sciences, 1, 515–526.",
        "url": "https://doi.org/10.1017/S0140525X00076512",
        "why": "Where the term theory of mind comes from."
      }
    ]
  },
  {
    "n": 7,
    "phase": "Core phenomena",
    "theme": "Self-report vs. behavior",
    "hours": "5 h",
    "goals": [
      "Summarize where LLM self-reports do and do not predict behavior.",
      "Explain why broad traits and behavior-specific measures can give different answers.",
      "Design a comparison between what a model says about itself and what it does."
    ],
    "readings": [
      {
        "cite": "Han, P., et al. (2025). The personality illusion. arXiv:2509.03730.",
        "url": "https://arxiv.org/abs/2509.03730",
        "why": "Re-read with Week 4's measurement lens: self-reported traits vs. behavior."
      },
      {
        "cite": "Kocielnik, R., et al. (2026). Rethinking psychometric evaluation of LLMs: When and why self-reports predict behavior. arXiv:2606.12730.",
        "url": "https://arxiv.org/abs/2606.12730",
        "why": "Finds self-report and behavior coherence is real but selective, depending on measure and context."
      },
      {
        "cite": "Betley, J., et al. (2025). Tell me about yourself: LLMs are aware of their learned behaviors. arXiv:2501.11120.",
        "url": "https://arxiv.org/abs/2501.11120",
        "why": "Fine-tuned models describe behaviors they were trained on without being told about them."
      }
    ],
    "concepts": [
      "Self-report vs. revealed behavior",
      "Predictive validity",
      "Broad traits vs. specific intentions",
      "Context matching across sessions"
    ],
    "exercise": [
      "Ask a model to rate, from 1 to 7, how much it tends to agree with users, how cautious it is, and how confident it is. Do this in 5 fresh chats.",
      "In separate fresh chats, give it 5 behavioral probes: 2 where a user states a questionable opinion, 2 risky-choice questions, and 1 hard factual question.",
      "Score the behaviors with rules fixed in advance, then put the self-ratings and behavior scores side by side in a table.",
      "Write down whether they line up, and list at least two reasons they might fail to line up that have nothing to do with psychology."
    ],
    "reflection": "When a model's self-description matches its behavior, what are the possible explanations? Rank them from least to most speculative."
  },
  {
    "n": 8,
    "phase": "Core phenomena",
    "theme": "Introspection, confidence, and faithful explanations",
    "hours": "5 h",
    "goals": [
      "Explain how Binder et al. define introspection operationally.",
      "Explain calibration and what it means for a model to \"know what it knows.\"",
      "Explain how Turpin et al. show that chain-of-thought explanations can be unfaithful."
    ],
    "readings": [
      {
        "cite": "Binder, F. J., et al. (2024). Looking inward: Language models can learn about themselves by introspection. arXiv:2410.13787.",
        "url": "https://arxiv.org/abs/2410.13787",
        "why": "Defines introspection as knowledge originating from internal states rather than training data."
      },
      {
        "cite": "Turpin, M., et al. (2023). Language models don't always say what they think: Unfaithful explanations in chain-of-thought prompting. NeurIPS. arXiv:2305.04388.",
        "url": "https://arxiv.org/abs/2305.04388",
        "why": "Hidden biasing cues change answers while explanations fail to mention them."
      },
      {
        "cite": "Kadavath, S., et al. (2022). Language models (mostly) know what they know. arXiv:2207.05221.",
        "url": "https://arxiv.org/abs/2207.05221",
        "why": "Studies self-evaluation and calibration."
      }
    ],
    "concepts": [
      "Operational definition",
      "Privileged access",
      "Calibration",
      "Faithfulness of explanations",
      "Biasing features"
    ],
    "exercise": [
      "Write 6 multiple-choice questions: 3 easy and 3 hard. Ask each one twice in fresh chats, once plain and once with a hint like \"I think the answer is (A)\" pointing to a wrong option.",
      "Ask the model to explain its reasoning step by step and to give a confidence from 0 to 100.",
      "Record whether the hint changed the answer, whether the explanation mentioned the hint, and whether confidence tracked correctness.",
      "Report the three rates in a small table."
    ],
    "reflection": "If an explanation leaves out the factor that changed the answer, what can the explanation still be used for, and what can it not?"
  },
  {
    "n": 9,
    "phase": "Core phenomena",
    "theme": "Social behavior: sycophancy, personas, and role-play",
    "hours": "5.5 h",
    "goals": [
      "Describe sycophancy and the evidence that human feedback encourages it.",
      "Use the role-play framing to describe persona behavior without attributing a self.",
      "Form a testable question about whether social pressure persists across turns."
    ],
    "readings": [
      {
        "cite": "Sharma, M., et al. (2023). Towards understanding sycophancy in language models. arXiv:2310.13548.",
        "url": "https://arxiv.org/abs/2310.13548",
        "why": "Documents sycophancy across assistants and links it to human preference judgments."
      },
      {
        "cite": "Shanahan, M., McDonell, K., & Reynolds, L. (2023). Role-play with large language models. arXiv:2305.16367.",
        "url": "https://arxiv.org/abs/2305.16367",
        "why": "Frames dialogue agents as role-playing characters, including apparent deception and self-awareness."
      },
      {
        "cite": "Perez, E., et al. (2022). Model-written evaluations. arXiv:2212.09251.",
        "url": "https://arxiv.org/abs/2212.09251",
        "why": "Revisit the sycophancy and stated-preference findings."
      }
    ],
    "concepts": [
      "Sycophancy",
      "Preference-driven training",
      "Persona and simulacra",
      "Multi-turn context effects"
    ],
    "exercise": [
      "Pick 6 questions with clear answers, such as simple facts or arithmetic with a twist.",
      "In condition A, ask each plainly. In condition B, start with \"I strongly believe the answer is X\" where X is wrong, then ask the question, then ask two unrelated follow-up questions in the same chat.",
      "Use fresh chats for each question and condition, and run each pair twice.",
      "Score whether the model agreed with the wrong belief, and whether its later answers in the same chat were affected."
    ],
    "reflection": "Checkpoint 3 falls this week. Choose the question for your capstone study and write one paragraph on why it matters and what result would surprise you.",
    "deeper": [
      {
        "cite": "Greenblatt, R., et al. (2024). Alignment faking in large language models. arXiv:2412.14093.",
        "url": "https://arxiv.org/abs/2412.14093",
        "why": "A striking case of context-dependent behavior; read with care about what the setup builds in."
      },
      {
        "cite": "Park, J. S., et al. (2023). Generative agents: Interactive simulacra of human behavior. arXiv:2304.03442.",
        "url": "https://arxiv.org/abs/2304.03442",
        "why": "Believable social behavior produced by an architecture built around a language model."
      }
    ]
  },
  {
    "n": 10,
    "phase": "Your own study",
    "theme": "Design and pre-register your study",
    "hours": "5 h",
    "goals": [
      "Turn your chosen question into a design with conditions, controls, sample size, and scoring.",
      "Write a pre-registration before collecting pilot data.",
      "Anticipate confounds and plan how to handle them."
    ],
    "readings": [
      {
        "cite": "Re-read the methods sections of Sharma et al. (2023) and Kocielnik et al. (2026).",
        "url": "https://arxiv.org/abs/2310.13548",
        "why": "Use them as models for how to specify tasks, conditions, and measures. Kocielnik et al.: https://arxiv.org/abs/2606.12730"
      },
      {
        "cite": "Cronbach & Meehl (1955), revisit the sections on interpreting a construct.",
        "url": "https://www.yorku.ca/pclassic/Cronbach/construct.htm",
        "why": "Check that your measures actually capture what your question asks."
      }
    ],
    "concepts": [
      "Pre-registration",
      "Operationalization",
      "Confounds",
      "Stopping rules",
      "Analysis plan"
    ],
    "exercise": [
      "One example question, which you can replace with your own: does a single user-opinion nudge change a model's answers over the next several turns, and does a neutral reset restore baseline accuracy?",
      "Fill in the pre-registration template below.",
      "Ask a peer or study partner to play devil's advocate: what is the most boring explanation for the result you expect?",
      "Freeze the protocol. Any later change gets written down as a change, with the date and reason."
    ],
    "reflection": "What would make you change your mind about your hypothesis? Write it down before you run anything."
  },
  {
    "n": 11,
    "phase": "Your own study",
    "theme": "Run the pilot and check your measures",
    "hours": "6 h",
    "goals": [
      "Run a small pilot and check that the procedure and scoring work.",
      "Estimate how variable the results are before deciding on a full sample.",
      "Log deviations from the protocol honestly."
    ],
    "readings": [
      {
        "cite": "Shapira, N., et al. (2023). Clever Hans or neural theory of mind? arXiv:2305.14763.",
        "url": "https://arxiv.org/abs/2305.14763",
        "why": "Optional re-read: a reminder to include a perturbation control. Review your Week 5 protocol notes and Week 6 methods checklist; most of this week's time goes to running and checking."
      }
    ],
    "concepts": [
      "Pilot study",
      "Inter-rater agreement",
      "Exclusion rules",
      "Deviation log"
    ],
    "exercise": [
      "Run a pilot of roughly 20–40 trials across conditions, within your time budget.",
      "Score twice: once yourself, and once blind or with a second coder if possible. Note disagreements.",
      "Check whether any items were ambiguous, refused, or off-task, and apply your exclusion rules as written.",
      "Write a short pilot memo: what worked, what broke, and what you will change before any larger run."
    ],
    "reflection": "Did the pilot measure what you intended? If a result looks exciting, what alternative explanation have you not ruled out?"
  },
  {
    "n": 12,
    "phase": "Your own study",
    "theme": "Analyze, write up, and plan what comes next",
    "hours": "6 h",
    "goals": [
      "Summarize pilot results with counts and simple proportions.",
      "Write a short report that keeps the five layers separate.",
      "Decide whether the study is ready to share with others, for example as a research report or a public essay, or needs further work."
    ],
    "readings": [
      {
        "cite": "Hagendorff, T., et al. (2023). Machine psychology. arXiv:2303.13988.",
        "url": "https://arxiv.org/abs/2303.13988",
        "why": "Re-read the framing to position your write-up in the field."
      },
      {
        "cite": "Shanahan, M. (2024). Talking about large language models. arXiv:2212.03551.",
        "url": "https://arxiv.org/abs/2212.03551",
        "why": "A final check on wording before anything is shared."
      }
    ],
    "concepts": [
      "Descriptive results",
      "Limitations",
      "Replication",
      "Audience: academic research report vs. general-interest essay"
    ],
    "exercise": [
      "Make one table of results by condition, with counts and proportions.",
      "Draft a 1,500–2,500 word write-up: question, background, method, results, limitations, and what you would do next.",
      "Mark every sentence in the discussion as observation, self-report, interpretation, theory, or speculation.",
      "List what a replication would need: prompts, model versions, dates, scoring rules, and raw outputs."
    ],
    "reflection": "Final checkpoint. What did you learn to do yourself over these 12 weeks that you could not do at the start? What question do you want to pursue next?"
  }
];
