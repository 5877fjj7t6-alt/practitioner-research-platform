/* ============================================================
   Practitioner Research Companion — content data
   Structured around the seven-stage practitioner research cycle
   from "Practitioner Research for Social Work, Nursing, and the
   Health Professions" (Sheikhattari, Wright, Silver, van der
   Donk & van Lanen, Johns Hopkins University Press, 2022).

   NOTE: All stage descriptions below are original companion
   material written for this app. They reference the book's
   framework but do not reproduce its text. The author team
   should review and refine this content before public release.
   ============================================================ */

const PRC_DATA = {

  appName: "Practitioner Research Companion",

  book: {
    title: "Practitioner Research for Social Work, Nursing, and the Health Professions",
    authors: "Payam Sheikhattari, Michael T. Wright, Gillian B. Silver, Cyrilla van der Donk, and Bas van Lanen",
    publisher: "Johns Hopkins University Press",
    year: 2022,
    url: "https://www.press.jhu.edu/books/title/12229/practitioner-research-social-work-nursing-and-health-professions"
  },

  stages: [
    {
      id: "orientation",
      number: 1,
      title: "Orientation",
      color: "#2a7f8e",
      tagline: "Understand your practice context and discover what deserves attention.",
      overview: "Orientation is where practitioner research begins. Before any hypothesis, there is curiosity about your own practice. In this stage you step back from daily routines to observe your work setting with fresh eyes, notice recurring problems or surprising patterns, and explore what is already known. You gather impressions from colleagues, clients, and the literature, and you begin mapping the landscape of a possible project before committing to a direction.",
      keyActivities: [
        "Reflect systematically on your daily practice and identify situations that puzzle, frustrate, or intrigue you",
        "Talk informally with colleagues, clients, and stakeholders about what they see as pressing issues",
        "Scan professional literature and existing data for what is already known about the issue",
        "Map the context: who is involved, what resources exist, what constraints apply",
        "Keep a reflective journal of observations and emerging questions"
      ],
      outputs: [
        "A shortlist of candidate problem areas grounded in real practice",
        "A context map of stakeholders, resources, and constraints",
        "Initial notes on relevant literature and existing knowledge"
      ],
      pitfalls: [
        "Jumping to a solution before understanding the problem",
        "Choosing a topic because it is fashionable rather than because it matters in your setting",
        "Working alone when colleagues' perspectives would sharpen your view"
      ],
      reflection: [
        "What in my daily work do I keep noticing but never examine?",
        "Whose perspectives on this issue have I not yet heard?",
        "What does the existing evidence say, and what does it leave out about my setting?"
      ]
    },
    {
      id: "focusing",
      number: 2,
      title: "Focusing",
      color: "#1f6f9f",
      tagline: "Narrow a broad concern into a researchable question.",
      overview: "Focusing turns a broad area of concern into a sharp, answerable research question. A good practitioner research question is specific enough to study with the time and resources you have, meaningful enough to improve practice, and open enough that the answer is not predetermined. In this stage you define the problem precisely, clarify the goal of the research, and formulate the main question and sub-questions that will guide everything that follows.",
      keyActivities: [
        "Write a clear problem statement: what is happening, for whom, and why it matters",
        "Define the research goal: what the project should make possible or improve",
        "Draft the main research question and break it into concrete sub-questions",
        "Test the question against feasibility: time, access, skills, resources, ethics",
        "Get feedback on the question from colleagues and, where possible, from those affected"
      ],
      outputs: [
        "A one-paragraph problem statement",
        "A main research question with 2–4 sub-questions",
        "A statement of the research goal and intended use of the findings"
      ],
      pitfalls: [
        "Questions that are too broad to answer or too narrow to matter",
        "Questions whose answer you have already decided",
        "Skipping the feasibility check and discovering mid-project that the data are out of reach"
      ],
      reflection: [
        "If I answered this question fully, what would change in my practice?",
        "Can I realistically answer this with the access, time, and skills I have?",
        "Have the people affected by this problem helped shape the question?"
      ]
    },
    {
      id: "planning",
      number: 3,
      title: "Planning",
      color: "#3a5fa8",
      tagline: "Design the study: methods, participants, ethics, and timeline.",
      overview: "Planning translates your research question into a workable design. You choose methods that fit the question rather than the other way around, decide who will participate and how you will reach them, plan for ethical safeguards and any required approvals, and lay out a realistic timeline. A good plan also anticipates what could go wrong and builds in flexibility, because practice settings rarely cooperate with neat designs.",
      keyActivities: [
        "Choose data collection methods matched to each sub-question (interviews, surveys, observation, document review, existing data)",
        "Define participants or data sources, plus recruitment and sampling approach",
        "Address ethics: consent, confidentiality, data security, and IRB or organizational approval where required",
        "Build a timeline with milestones and a realistic workload estimate",
        "Identify your research team, allies, and the support you will need"
      ],
      outputs: [
        "A written research plan covering methods, participants, ethics, and timeline",
        "Data collection instruments drafted (interview guides, survey items, observation forms)",
        "Approvals obtained or in process"
      ],
      pitfalls: [
        "Choosing a method because it is familiar rather than because it fits the question",
        "Underestimating recruitment time and participant burden",
        "Treating ethics as paperwork instead of as protection for real people"
      ],
      reflection: [
        "Does each planned method clearly serve one of my sub-questions?",
        "What is my plan if recruitment falls short or access changes?",
        "How will participants benefit from, or at least not be burdened by, this study?"
      ]
    },
    {
      id: "data-collection",
      number: 4,
      title: "Data Collection",
      color: "#7d5ba6",
      tagline: "Gather evidence systematically while practice continues around you.",
      overview: "Data collection is where the plan meets reality. The discipline of this stage is consistency: following your protocols, documenting as you go, and keeping data organized and secure. It is also a stage of attentiveness, because unexpected observations during collection are often the seeds of the most useful findings. Practitioner researchers must balance the researcher role with their professional role, and be honest about how the two interact.",
      keyActivities: [
        "Pilot instruments on a small scale and refine before full rollout",
        "Collect data following the protocol, documenting deviations and surprises",
        "Store data securely with consistent naming, backups, and confidentiality protections",
        "Keep a fieldwork log of context, decisions, and early impressions",
        "Monitor progress against the plan and adjust deliberately, not by drift"
      ],
      outputs: [
        "A complete, organized, securely stored dataset",
        "A fieldwork log documenting the collection process and any deviations",
        "Piloted and refined data collection instruments"
      ],
      pitfalls: [
        "Skipping the pilot and discovering flaws after half the data are in",
        "Letting the practitioner role contaminate the researcher role without acknowledging it",
        "Disorganized data storage that makes analysis painful and error-prone"
      ],
      reflection: [
        "Am I collecting what I planned, and if not, is the deviation documented and justified?",
        "What is surprising me, and what might that surprise mean?",
        "Are participants' time and trust being respected in how I collect data?"
      ]
    },
    {
      id: "analysis",
      number: 5,
      title: "Analysis and Conclusion",
      color: "#b3589a",
      tagline: "Make sense of the data and draw conclusions you can defend.",
      overview: "Analysis turns raw data into findings, and conclusions connect those findings back to your research question. Whether your data are qualitative, quantitative, or both, the work is the same in spirit: organize, look for patterns, test those patterns against the evidence, and stay alert to what contradicts your expectations. Conclusions should be claims the data can actually support, stated with appropriate honesty about limitations.",
      keyActivities: [
        "Prepare and organize data for analysis (transcribe, clean, code, tabulate)",
        "Analyze systematically: thematic coding for qualitative data, descriptive and comparative statistics for quantitative data",
        "Look actively for disconfirming evidence and alternative explanations",
        "Answer each sub-question explicitly, then the main question",
        "State limitations honestly and distinguish findings from interpretation"
      ],
      outputs: [
        "Documented analysis (codebooks, themes, tables, figures)",
        "Written answers to each sub-question and the main research question",
        "A limitations statement"
      ],
      pitfalls: [
        "Cherry-picking data that confirm what you hoped to find",
        "Overclaiming: conclusions that outrun what the data support",
        "Analyzing in isolation when a second reader would catch blind spots"
      ],
      reflection: [
        "What evidence would change my conclusion, and did I look for it?",
        "Can someone else follow the path from my data to my conclusions?",
        "What do these findings mean specifically for my practice setting?"
      ]
    },
    {
      id: "design-innovation",
      number: 6,
      title: "Design and Innovation",
      color: "#c9703c",
      tagline: "Turn findings into concrete improvements in practice.",
      overview: "This stage distinguishes practitioner research from research that ends at publication. Here you translate conclusions into action: a redesigned workflow, a new protocol, a training, a policy proposal, a tool. Good innovations are designed with the people who will use them, piloted at small scale, and refined based on what happens. The research cycle often begins again here, as the innovation itself becomes something to study.",
      keyActivities: [
        "Translate each major finding into one or more candidate improvements",
        "Co-design solutions with the colleagues and clients who will live with them",
        "Pilot the innovation at small scale with clear success criteria",
        "Plan for implementation: resources, champions, training, and timing",
        "Decide what to monitor so you will know whether the change works"
      ],
      outputs: [
        "A concrete innovation or improvement plan linked explicitly to findings",
        "Pilot results and refinements",
        "An implementation and monitoring plan"
      ],
      pitfalls: [
        "Designing solutions disconnected from what the data actually showed",
        "Imposing changes on colleagues rather than designing with them",
        "Declaring victory at launch without monitoring whether anything improved"
      ],
      reflection: [
        "Which finding does this innovation answer, and would a skeptic see the link?",
        "Who needs to own this change for it to last beyond me?",
        "How will I know in six months whether this worked?"
      ]
    },
    {
      id: "documentation",
      number: 7,
      title: "Documentation and Presentation",
      color: "#5e8c4a",
      tagline: "Share what you learned so others can use it.",
      overview: "Practitioner research gains its full value when it is shared. Documentation makes the project's reasoning and evidence available to others; presentation adapts the message to different audiences, from a team meeting to a conference to a peer-reviewed journal. Sharing is also reciprocity: participants and colleagues who contributed deserve to hear what came of it. This stage closes the cycle and frequently opens the next one.",
      keyActivities: [
        "Write a project report that documents question, methods, findings, and actions taken",
        "Adapt the message for each audience: team, organization, community, profession",
        "Present findings back to participants and stakeholders first where possible",
        "Consider wider dissemination: conferences, professional outlets, peer-reviewed publication",
        "Archive materials so the project can be understood and built on later"
      ],
      outputs: [
        "A complete project report",
        "Audience-specific presentations or summaries",
        "Submitted or published dissemination products, where pursued"
      ],
      pitfalls: [
        "Writing only for academics when the people who need the findings are practitioners",
        "Letting the report die on a shelf instead of feeding it into decisions",
        "Forgetting to close the loop with participants who gave their time"
      ],
      reflection: [
        "Who most needs to hear these findings, and in what form?",
        "What would I tell a colleague starting a similar project?",
        "What new question has this project surfaced for the next cycle?"
      ]
    }
  ],

  /* Per-stage working checklists used by the project tracker */
  checklists: {
    "orientation": [
      "Kept a reflective journal for at least two weeks",
      "Discussed candidate issues with colleagues and stakeholders",
      "Scanned relevant literature and existing data",
      "Mapped context: stakeholders, resources, constraints",
      "Selected a problem area worth pursuing"
    ],
    "focusing": [
      "Written problem statement drafted",
      "Research goal defined",
      "Main research question formulated",
      "Sub-questions formulated (2–4)",
      "Feasibility check completed (time, access, skills, ethics)",
      "Question reviewed by colleagues or stakeholders"
    ],
    "planning": [
      "Methods chosen and matched to each sub-question",
      "Participants/data sources and recruitment plan defined",
      "Ethics reviewed; consent and confidentiality plan in place",
      "IRB / organizational approval obtained (if required)",
      "Instruments drafted",
      "Timeline with milestones written",
      "Team roles and support identified"
    ],
    "data-collection": [
      "Instruments piloted and refined",
      "Data collection completed per protocol",
      "Deviations documented in fieldwork log",
      "Data stored securely and organized",
      "Progress reviewed against plan"
    ],
    "analysis": [
      "Data prepared (cleaned, transcribed, coded as applicable)",
      "Systematic analysis completed",
      "Disconfirming evidence actively examined",
      "Each sub-question answered in writing",
      "Main question answered in writing",
      "Limitations documented"
    ],
    "design-innovation": [
      "Findings translated into candidate improvements",
      "Solution co-designed with those affected",
      "Pilot completed with success criteria",
      "Implementation plan written",
      "Monitoring plan defined"
    ],
    "documentation": [
      "Project report written",
      "Findings shared with participants/stakeholders",
      "Audience-specific presentations delivered",
      "Wider dissemination pursued (conference, publication) if applicable",
      "Project materials archived",
      "Next-cycle questions noted"
    ]
  },

  /* Practical worksheets shown in the Tools section */
  tools: [
    {
      id: "question-refiner",
      stage: "focusing",
      title: "Research Question Refiner",
      description: "Move from a vague concern to a researchable question in five passes.",
      steps: [
        "Write the concern as one sentence, however vague. (\"Patients keep missing follow-up appointments.\")",
        "Add the population and setting. (\"...among newly referred patients at our clinic.\")",
        "Turn it into an open question starting with how, what, or why — avoid yes/no forms.",
        "Strip anything you cannot observe or measure with your actual access.",
        "Read it aloud to a colleague and ask: is the answer already assumed? If yes, reopen it."
      ]
    },
    {
      id: "stakeholder-map",
      stage: "orientation",
      title: "Stakeholder Mapping Worksheet",
      description: "Identify everyone the project touches before you commit to a direction.",
      steps: [
        "List everyone affected by the problem: clients, colleagues, managers, families, community partners.",
        "For each, note: What do they experience of this problem? What would they want changed?",
        "Mark who has influence over the setting and who has lived experience of the issue.",
        "Identify which stakeholders should help shape the question, not just hear the results.",
        "Note gatekeepers whose support you need for access and approvals."
      ]
    },
    {
      id: "method-matcher",
      stage: "planning",
      title: "Method–Question Matching Grid",
      description: "Check that every sub-question has a method and every method has a purpose.",
      steps: [
        "Write each sub-question in a row.",
        "For each, ask: does answering this require numbers, experiences, observations, or documents?",
        "Assign a primary method per sub-question (survey, interview, focus group, observation, record review).",
        "Cross out any planned method that serves no sub-question; it is scope creep.",
        "Estimate the time cost of each method and check the total against your real availability."
      ]
    },
    {
      id: "ethics-checklist",
      stage: "planning",
      title: "Ethics Quick Screen",
      description: "A first-pass screen before formal ethics or IRB review. It does not replace formal review.",
      steps: [
        "Consent: does every participant know what they are agreeing to, and can they decline without consequence?",
        "Confidentiality: who can access the data, and how are identities protected?",
        "Dual role: where might your practitioner role pressure people to participate?",
        "Burden: what does participation cost people in time, comfort, or risk?",
        "Benefit: what do participants or their community get back?",
        "Approval: does this need IRB or organizational review in your setting? When in doubt, ask."
      ]
    },
    {
      id: "fieldwork-log",
      stage: "data-collection",
      title: "Fieldwork Log Template",
      description: "A running log that protects the integrity of your data collection.",
      steps: [
        "Date, place, and activity for every collection session.",
        "What happened as planned; what deviated and why.",
        "Early impressions and surprises (clearly marked as impressions rather than findings).",
        "Decisions made and their rationale.",
        "Anything affecting data quality: interruptions, refusals, technical problems."
      ]
    },
    {
      id: "findings-to-action",
      stage: "design-innovation",
      title: "Findings-to-Action Bridge",
      description: "Force an explicit link between every proposed change and the evidence behind it.",
      steps: [
        "List each major finding in one sentence.",
        "For each finding, brainstorm 2–3 possible practice responses.",
        "For each response, note: who must be involved, what it costs, what could go wrong.",
        "Select responses where evidence, feasibility, and stakeholder support align.",
        "Define one observable indicator per response that will show whether it worked."
      ]
    },
    {
      id: "audience-planner",
      stage: "documentation",
      title: "Dissemination Audience Planner",
      description: "Plan who hears the findings, in what form, and in what order.",
      steps: [
        "List audiences: participants, team, organization leadership, community, profession.",
        "For each: what do they most need to know, and what decision could they make with it?",
        "Choose the right form per audience: briefing, one-pager, presentation, article.",
        "Sequence matters: participants and close stakeholders generally hear results first.",
        "Set a date for each dissemination product and put it in the project milestones."
      ]
    }
  ],

  glossary: [
    { term: "Practitioner research", def: "Systematic inquiry conducted by professionals into their own practice, with the aim of understanding and improving it." },
    { term: "Research cycle", def: "The staged, iterative process a project moves through; in this framework: Orientation, Focusing, Planning, Data Collection, Analysis and Conclusion, Design and Innovation, Documentation and Presentation." },
    { term: "Problem statement", def: "A concise description of what is happening, for whom, in what context, and why it matters." },
    { term: "Main research question", def: "The single overarching question a project sets out to answer; sub-questions break it into researchable parts." },
    { term: "Feasibility", def: "Whether a question can realistically be answered with the time, access, skills, and resources available." },
    { term: "Stakeholder", def: "Anyone affected by the problem or by the research: clients, colleagues, managers, families, community partners." },
    { term: "Participatory approach", def: "Involving those affected by an issue as partners in shaping the research, not only as subjects of it." },
    { term: "Informed consent", def: "A participant's voluntary agreement to take part, based on a clear understanding of what participation involves." },
    { term: "Confidentiality", def: "Protecting participants' identities and information from disclosure beyond agreed limits." },
    { term: "IRB (Institutional Review Board)", def: "A committee that reviews research involving human subjects to protect participants' rights and welfare." },
    { term: "Dual role", def: "The tension that arises when a researcher is also the participants' practitioner, colleague, or supervisor." },
    { term: "Qualitative data", def: "Non-numeric data (words, observations, images) analyzed for meaning and patterns." },
    { term: "Quantitative data", def: "Numeric data analyzed with counts, comparisons, and statistics." },
    { term: "Mixed methods", def: "A design that combines qualitative and quantitative approaches to answer complementary parts of a question." },
    { term: "Sampling", def: "How participants or data sources are selected, and the reasoning behind that selection." },
    { term: "Pilot", def: "A small-scale trial of an instrument or procedure used to find and fix problems before full use." },
    { term: "Coding (qualitative)", def: "Labeling segments of qualitative data so patterns and themes can be identified systematically." },
    { term: "Triangulation", def: "Using multiple sources, methods, or analysts to strengthen confidence in a finding." },
    { term: "Disconfirming evidence", def: "Data that contradict an emerging conclusion; actively seeking it is a mark of honest analysis." },
    { term: "Limitations", def: "The honest boundaries of what a study can claim, given its design, sample, and context." },
    { term: "Innovation (in practice)", def: "A concrete change to practice (a protocol, workflow, tool, or training) designed in response to findings." },
    { term: "Implementation", def: "The work of putting an innovation into routine use: resources, training, champions, and timing." },
    { term: "Dissemination", def: "Sharing findings in forms suited to each audience, from team briefings to peer-reviewed publication." },
    { term: "Reflective journal", def: "A running personal record of observations, questions, and decisions kept throughout a project." },
    { term: "Evidence-based practice", def: "Integrating the best available research evidence with professional expertise and client values; practitioner research feeds local evidence into this integration." }
  ]
};
