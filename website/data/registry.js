/* Practitioner Research Project Registry
   ---------------------------------------
   One entry per practitioner research project tracked by the network.
   Edit this file to add or update projects; projects.html renders it.

   Fields:
     title        project name
     lead         lead practitioner-researcher(s)
     setting      practice setting and location
     stage        current stage of the seven-stage cycle (or "Completed")
     status       "active" | "completed" | "published"
     started      year started
     summary      2-3 sentence plain-language description
     results      short list of key results (omit or [] if none yet)
     publications list of citations or links (omit or [] if none yet)
     example      true marks seed/demo entries; remove as real projects join
*/

var REGISTRY = [
  {
    title: "CEASE: Communities Engaged and Advocating for Smoke-free Environments",
    lead: "Payam Sheikhattari and community partners",
    setting: "Community-based, Baltimore, Maryland",
    stage: "Documentation and Presentation",
    status: "published",
    started: 2008,
    summary: "A long-running community-based participatory research initiative on smoking cessation in underserved Baltimore communities. CEASE trained community health workers, delivered cessation programs in community venues, and studied what makes cessation support effective outside clinical settings. Its peer-motivator model and phased program evolution exemplify the practitioner research cycle at community scale.",
    results: [
      "Community-delivered cessation programs achieved quit rates competitive with clinical programs",
      "Peer motivator model strengthened community capacity and trust",
      "Findings informed the practitioner research model presented in the textbook"
    ],
    publications: [
      "Multiple peer-reviewed publications; see the CEASE program literature for the full record."
    ],
    example: false
  },
  {
    title: "Reducing Missed Follow-up Appointments in a Community Clinic",
    lead: "Example entry",
    setting: "Community health center (example)",
    stage: "Design and Innovation",
    status: "active",
    started: 2026,
    summary: "An example entry showing how an active project appears in the registry. A nurse-led team is studying why newly referred patients miss follow-up appointments and is piloting a transportation-aware scheduling protocol based on its findings.",
    results: [
      "Interviews traced a large share of missed appointments to transportation and work-schedule barriers"
    ],
    publications: [],
    example: true
  },
  {
    title: "Improving Discharge Communication for Families with Limited English Proficiency",
    lead: "Example entry",
    setting: "Hospital social work department (example)",
    stage: "Data Collection",
    status: "active",
    started: 2026,
    summary: "An example entry showing an early-stage project. A social work team is documenting how discharge instructions are understood by families with limited English proficiency, combining observation with follow-up phone interviews.",
    results: [],
    publications: [],
    example: true
  }
];
