export interface CaseStudy {
  id: number;
  title: string;
  scenario: string;
  violation: string;
  reference: string;
  outcome: string;
  prevention: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 1,
    title: "Incomplete Medication Logs",
    scenario: "Logs missing signatures/dates for multiple residents.",
    violation: "WAC 388-76-10475 (medication records)",
    reference: "WAC 388-76-10475",
    outcome: "Statement of Deficiencies (SOD); plan of correction required.",
    prevention: "Daily signed logs; weekly audits."
  },
  {
    id: 2,
    title: "No Succession Plan",
    scenario: "No documented backup if provider unavailable.",
    violation: "WAC 388-76-10201 (continuity)",
    reference: "WAC 388-76-10201",
    outcome: "Citation; risk of enforcement if repeated.",
    prevention: "Written plan with contacts; annual review."
  },
  {
    id: 3,
    title: "Missing Evacuation Drill Records",
    scenario: "No logs or proof of drills in past 6 months.",
    violation: "WAC 388-76-10895 (drills every 2 months)",
    reference: "WAC 388-76-10895",
    outcome: "SOD; potential stop-placement if systemic.",
    prevention: "Log drills with photos; schedule bi-monthly."
  },
  {
    id: 4,
    title: "Resident Rights Violation (Refusal Coerced)",
    scenario: "Staff pressured resident to take refused medication.",
    violation: "WAC 388-76-10510 (right to refuse)",
    reference: "WAC 388-76-10510",
    outcome: "Abuse investigation; possible civil penalty.",
    prevention: "Document refusals; notify prescriber; rights training."
  },
  {
    id: 5,
    title: "HCBS Non-Compliance",
    scenario: "Fixed schedules with no resident input on routines/meals.",
    violation: "HCBS rules (42 CFR §441.301) & person-centered care",
    reference: "42 CFR §441.301",
    outcome: "Medicaid compliance risk; updated residency agreement needed.",
    prevention: "Negotiated service plans; flexible choices."
  },
  {
    id: 6,
    title: "Delayed Abuse Reporting",
    scenario: "Observed bruises not reported immediately to hotline.",
    violation: "RCW 74.34 & WAC 388-76-10673 (mandatory reporting)",
    reference: "RCW 74.34; WAC 388-76-10673",
    outcome: "RCS/APS investigation; potential license action.",
    prevention: "Immediate hotline use (1-800-562-6078); staff training."
  },
  {
    id: 7,
    title: "Outdated Care Plan",
    scenario: "Mobility decline not updated in care plan.",
    violation: "WAC 388-76-10350 (updates as needs change)",
    reference: "WAC 388-76-10350",
    outcome: "SOD; health/safety risk cited.",
    prevention: "Annual + change-triggered reviews; resident involvement."
  },
  {
    id: 8,
    title: "License Fee Non-Payment",
    scenario: "Annual fee ($450/bed as of 2025) paid late.",
    violation: "DSHS licensing fees",
    reference: "DSHS fee rules",
    outcome: "Stop-placement order; no new admissions.",
    prevention: "Track deadlines; pay on time."
  },
  {
    id: 9,
    title: "Inadequate Staff Training Documentation",
    scenario: "No proof of completed 12-hour annual continuing education for caregivers.",
    violation: "WAC 388-112A-0110 & 388-76-10129 (training requirements)",
    reference: "WAC 388-112A-0110; WAC 388-76-10129",
    outcome: "SOD; potential stop-placement until records corrected.",
    prevention: "Maintain training logs/certificates; schedule annual CEUs."
  },
  {
    id: 10,
    title: "Failure to Conduct Required Background Checks",
    scenario: "New staff member started work before completing full background check clearance.",
    violation: "WAC 388-76-10160 (background checks)",
    reference: "WAC 388-76-10160",
    outcome: "Citation; possible enforcement action if vulnerable adult exposure occurred.",
    prevention: "Wait for DSHS clearance letter before allowing unsupervised access."
  },
  {
    id: 11,
    title: "Locked Medication Room Left Unsecured",
    scenario: "Inspector finds medication storage room door unlocked during tour.",
    violation: "WAC 388-76-10485 (secure storage)",
    reference: "WAC 388-76-10485",
    outcome: "Immediate correction required; SOD for safety risk.",
    prevention: "Use key/code access only by authorized staff; daily lock checks."
  },
  {
    id: 12,
    title: "No Resident Roster or Census Update",
    scenario: "Home roster not updated after resident discharge; inaccurate bed count reported.",
    violation: "DSHS licensing rules & WAC 388-76-10220 (records)",
    reference: "WAC 388-76-10220",
    outcome: "Citation for inaccurate records; risk during complaint investigations.",
    prevention: "Update roster immediately on admission/discharge; keep digital/paper copy current."
  }
];

