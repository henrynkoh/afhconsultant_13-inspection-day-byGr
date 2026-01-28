export interface HCBSRequirement {
  id: number;
  category: string;
  requirement: string;
  description: string;
  reference: string;
  bestPractice: string;
}

export const hcbsRequirements: HCBSRequirement[] = [
  {
    id: 1,
    category: "Individual Initiative & Independence",
    requirement: "Residents control daily schedules, activities, visitors",
    description: "No regimented routines unless clinically justified. Residents have choice in when they wake, eat, bathe, and participate in activities.",
    reference: "42 CFR §441.301(c)(4)(i)",
    bestPractice: "Use person-centered interviews to understand preferences; document in negotiated service plans."
  },
  {
    id: 2,
    category: "Privacy & Dignity",
    requirement: "Private bedrooms/bathrooms where possible; locks on doors; personal belongings",
    description: "Residents have right to privacy in their rooms and bathrooms. Personal items and space are respected.",
    reference: "42 CFR §441.301(c)(4)(ii)",
    bestPractice: "Install locks on bedroom doors; ensure staff knock before entering; respect personal space."
  },
  {
    id: 3,
    category: "Community Integration",
    requirement: "Access to community activities, services, employment; transportation support",
    description: "Residents should have opportunities to participate in community life, not be isolated in the home.",
    reference: "42 CFR §441.301(c)(4)(v)",
    bestPractice: "Provide transportation; support community outings; connect with local resources."
  },
  {
    id: 4,
    category: "Resident Rights & Choice",
    requirement: "Informed choice in services, roommates, food, schedules; grievance processes",
    description: "Residents make decisions about their care, living arrangements, and daily life. Grievance process must be accessible.",
    reference: "WAC 388-76-10510; 42 CFR §441.301(c)(4)(vi)",
    bestPractice: "Document choices in service plans; ensure grievance process is clear and non-retaliatory."
  },
  {
    id: 5,
    category: "Home-Like Environment",
    requirement: "Comfortable furnishings, personal decor, shared/common areas for socializing",
    description: "The home should feel like a home, not an institution. Personal touches and comfortable spaces are essential.",
    reference: "42 CFR §441.301(c)(4)(iii)",
    bestPractice: "Allow residents to decorate rooms; create inviting common areas; avoid institutional appearance."
  },
  {
    id: 6,
    category: "Documentation",
    requirement: "Negotiated service plans reflect person-centered goals; succession plans for continuity",
    description: "Service plans must be developed with resident input and reflect their goals, not just provider convenience.",
    reference: "WAC 388-76-10201; 42 CFR §441.301(c)(4)(iv)",
    bestPractice: "Involve residents in care planning meetings; update plans as goals change; document person-centered approaches."
  },
  {
    id: 7,
    category: "Enforcement",
    requirement: "Non-compliance risks Medicaid funding for HCBS-waiver residents",
    description: "Effective January 1, 2026, non-compliance with HCBS rules can result in loss of Medicaid funding for waiver residents.",
    reference: "DSHS/ALTSA updates 2026",
    bestPractice: "Conduct self-assessments; train staff on HCBS principles; update policies to include HCBS language."
  },
  {
    id: 8,
    category: "Forms & Updates",
    requirement: "Updated Notice of Transfer/Discharge DSHS 15-458 required",
    description: "New forms reflect HCBS requirements and resident rights. Defense screening line active from Jan 5, 2026.",
    reference: "DSHS 15-458 (updated 2026)",
    bestPractice: "Use current forms; ensure all staff understand new requirements; maintain updated forms library."
  }
];

export const hcbsOverview = {
  title: "HCBS Compliance Details (Effective January 1, 2026)",
  description: `Washington State DSHS/ALTSA adopted federal HCBS settings rules (42 CFR §441.301(c)) to ensure AFHs support community integration, choice, and dignity. These requirements emphasize home-like, integrated, resident-directed settings with non-institutional feel, privacy, autonomy, and community access. Inspectors now verify these during licensing/renewals.`,
  keyPoints: [
    "Individual Initiative & Independence — Residents control daily schedules, activities, visitors; no regimented routines unless clinically justified.",
    "Privacy & Dignity — Private bedrooms/bathrooms where possible; locks on doors; personal belongings; confidentiality.",
    "Community Integration — Access to community activities, services, employment; transportation support.",
    "Resident Rights & Choice — Informed choice in services, roommates, food, schedules; grievance processes; no isolation/restraints for convenience.",
    "Home-Like Environment — Comfortable furnishings, personal decor, shared/common areas for socializing.",
    "Documentation — Negotiated service plans reflect person-centered goals; succession plans (WAC 388-76-10201) for continuity.",
    "Enforcement — Non-compliance risks Medicaid funding for HCBS-waiver residents; new forms (e.g., updated Notice of Transfer/Discharge DSHS 15-458) required; defense screening line active from Jan 5, 2026.",
    "Best Practices — Use person-centered interviews; update policies to include HCBS language; train staff on rights/choice."
  ],
  inspectionExample: {
    question: "How do you support resident choice in daily routines?",
    answer: "Per HCBS and WAC 388-76-10510, document in negotiated care plan; allow flexible schedules/meals/visitors unless safety risk.",
    reasoning: "Aligns with HCBS principles of resident control and person-centered care."
  }
};

