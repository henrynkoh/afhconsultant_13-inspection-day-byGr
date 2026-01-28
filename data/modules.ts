export interface Module {
  id: number;
  title: string;
  objectives: string[];
  keyContent: string[];
  practicalSteps: string[];
  references: string[];
  discussion: string;
}

export const modules: Module[] = [
  {
    id: 1,
    title: "Introduction to Adult Family Homes (AFH) in Washington State",
    objectives: [
      "Understand AFH basics, regulations, and consultant role",
      "Identify market reality and common failure points",
      "Define consultant role as concierge/advisor"
    ],
    keyContent: [
      "AFH definition: A licensed residential home providing personal care, room, board, and supervision for 2-8 vulnerable adults (WAC 388-76-10000)",
      "Market reality: High demand but low practical guidance; many fail due to unpreparedness for inspections or operations",
      "Consultant role: Act as a concierge—assess client readiness, create timelines, simulate inspections"
    ],
    practicalSteps: [
      "Review DSHS AFH Guidebook for risk factors",
      "Identify client 'niches' (e.g., dementia care)",
      "Create client readiness assessment checklist"
    ],
    references: [
      "WAC 388-76-10000 (definitions)",
      "DSHS RCS SOP Chapter 12 (AFH overview)"
    ],
    discussion: "How does WAC ensure resident safety? (Logical: Minimum standards prevent neglect via inspections every 9-18 months.)"
  },
  {
    id: 2,
    title: "Licensing Process Overview",
    objectives: [
      "Map the full licensing journey from application to operation",
      "Understand timeline constraints and common hurdles",
      "Create client checklists for each stage"
    ],
    keyContent: [
      "Timeline: 12 months from application submission to licensure (DSHS rule)",
      "Steps: Submit application, complete 54-hour AFH Administrator Training, pass background checks, secure local building/septic inspections, prepare for RCS inspection",
      "Common hurdles: Incomplete policies lead to failed inspections; reschedule if unprepared (limited visits allowed)"
    ],
    practicalSteps: [
      "Create a client checklist: Application → Training → Inspections → Follow-up",
      "Use certified mail for notifications",
      "Track deadlines and milestones"
    ],
    references: [
      "WAC 388-76-10020 (application)",
      "WAC 388-76-10031 (7-8 bed homes)",
      "DSHS AFH License Application Instructions"
    ],
    discussion: "Why reschedule an inspection? (Reason: Per RCS, inspectors won't return without written readiness notice, avoiding wasted attempts.)"
  },
  {
    id: 3,
    title: "Preparing the Physical Structure",
    objectives: [
      "Ensure home meets safety and accessibility standards",
      "Identify common physical deficiencies",
      "Prepare for building inspections"
    ],
    keyContent: [
      "Exterior/Interior: Clear pathways, non-slip floors, adequate lighting (at least 30 foot-candles in common areas)",
      "Bedrooms: Minimum 80 sq ft per resident, windows for ventilation",
      "Bathrooms/Kitchen: Grab bars, hot water 100-120°F, locked chemical storage",
      "Emergency features: Smoke detectors, fire extinguishers, evacuation routes"
    ],
    practicalSteps: [
      "Walkthrough simulation: Measure rooms, test alarms",
      "Hire handyman for fixes on inspection day",
      "Document all compliance measures"
    ],
    references: [
      "WAC 388-76-10685 (bedrooms)",
      "WAC 388-76-10750 (safety)",
      "DSHS AFH Initial Inspection Preparation Checklist (e.g., septic compliance)"
    ],
    discussion: "What if a bedroom is undersized? (Logical: Violates WAC 388-76-10690; relocate furniture or deny admission to comply.)"
  },
  {
    id: 4,
    title: "Developing Policies and Procedures",
    objectives: [
      "Craft compliant, practical documents",
      "Understand required vs. best practice policies",
      "Create customizable templates"
    ],
    keyContent: [
      "Required policies: Abuse reporting, infection control, medication disposal",
      "Administrative: Admission agreements, grievance processes",
      "Best practices: Include person-centered elements (e.g., resident input in care)"
    ],
    practicalSteps: [
      "Template creation: Start with DSHS samples, customize for client home",
      "Review annually",
      "Ensure all policies are accessible to staff"
    ],
    references: [
      "WAC 388-76-10255 (infection control)",
      "WAC 388-76-10675 (abuse policies)",
      "RCS Best Practice: Home Maintenance Plan"
    ],
    discussion: "How to handle a policy gap? (Reason: Reference WAC for minimums, add best practices like staff training logs for robustness.)"
  },
  {
    id: 5,
    title: "Resident Rights and Person-Centered Philosophy",
    objectives: [
      "Prioritize dignity and autonomy",
      "Understand legal rights framework",
      "Implement person-centered care practices"
    ],
    keyContent: [
      "Rights: Privacy, refusal of care, financial control",
      "Person-centered: Tailor care to individual needs/emotions",
      "Display: Post Resident Rights, Abuse Reporting posters"
    ],
    practicalSteps: [
      "Role-play scenarios: Resident refuses meds—document, inform family without violating privacy",
      "Create rights education materials",
      "Train staff on autonomy principles"
    ],
    references: [
      "WAC 388-76-10510 (basic rights)",
      "WAC 388-76-10530 (notice of services)",
      "DSHS Training Module 13 (Transforming Lives)"
    ],
    discussion: "Why emphasize rights in inspections? (Logical: Aligns with WAC 388-76-10515; prevents violations via advocacy access.)"
  },
  {
    id: 6,
    title: "Medication Management Systems",
    objectives: [
      "Set up safe, compliant systems",
      "Understand medication administration levels",
      "Handle refusals and errors appropriately"
    ],
    keyContent: [
      "Storage: Locked, cool/dry; log disposals",
      "Administration: Assess needs, allow self-admin with assistance if capable",
      "Records: Daily logs, psychotropic monitoring"
    ],
    practicalSteps: [
      "Demo setup: Use organizers, train on refusal protocols",
      "Have printer ready for inspection docs",
      "Create medication error reporting procedures"
    ],
    references: [
      "WAC 388-76-10430 (system)",
      "WAC 388-76-10485 (storage)",
      "RCS Best Practice: Integrate with care plans"
    ],
    discussion: "Resident alters meds—how respond? (Reason: Per WAC 388-76-10465, prohibit unless prescribed; document to avoid liability.)"
  },
  {
    id: 7,
    title: "Staff and Provider Requirements",
    objectives: [
      "Ensure qualified personnel",
      "Understand training and certification requirements",
      "Maintain proper staff records"
    ],
    keyContent: [
      "Qualifications: Background checks, TB tests, training (e.g., 75-hour caregiver course)",
      "Records: Contact info, certifications; designate resident manager",
      "Best practices: Ongoing CEUs, family involvement in staffing"
    ],
    practicalSteps: [
      "File audit: Compile TB results, training certs",
      "Simulate inspector questions",
      "Create staff onboarding checklist"
    ],
    references: [
      "WAC 388-76-10129 (qualifications)",
      "WAC 388-76-10160 (background)",
      "DSHS RCS SOP for staffing"
    ],
    discussion: "Unqualified staff? (Logical: Violates WAC 388-76-10130; retrain or replace to meet minimums.)"
  },
  {
    id: 8,
    title: "Records and Documentation",
    objectives: [
      "Maintain accurate, accessible records",
      "Understand retention requirements",
      "Organize for quick inspection access"
    ],
    keyContent: [
      "Types: Resident files (care plans, rights notices), staff records, incident logs",
      "Retention: 3 years post-discharge",
      "Best practices: Digital backups, regular audits"
    ],
    practicalSteps: [
      "Organize binders: Label sections",
      "Practice quick retrieval",
      "Implement regular audit schedule"
    ],
    references: [
      "WAC 388-76-10198 (personnel records)",
      "WAC 388-76-10220 (incident log)",
      "RCS Guidebook for risk management"
    ],
    discussion: "Missing record during inspection? (Reason: Print on-site if possible; per WAC, must provide evidence of compliance.)"
  },
  {
    id: 9,
    title: "Inspection Day Preparation and Process",
    objectives: [
      "Simulate and master the initial RCS inspection",
      "Understand inspection process and timeline",
      "Prepare for follow-up if needed"
    ],
    keyContent: [
      "Process: 4-6 hours; review structure, policies, interview on person-centered care",
      "Preparation: Use DSHS Checklist; dedicate day, have handyman/printer ready",
      "Follow-up: Certified letter within 10 days if failed; notify RCS when ready",
      "Outcome: Know pass/fail on-site"
    ],
    practicalSteps: [
      "Mock inspection: Role-play with peers",
      "Fix issues real-time",
      "Create inspection day checklist"
    ],
    references: [
      "WAC 388-76-10910 (inspections)",
      "DSHS AFH Initial Inspection Slideshow",
      "Training Module 7"
    ],
    discussion: "Failed inspection—what next? (Logical: Address deficiencies per letter, resubmit per RCS rules to avoid delays.)"
  },
  {
    id: 10,
    title: "Common Pitfalls and Best Practices",
    objectives: [
      "Avoid errors, optimize operations",
      "Learn from common citations",
      "Implement continuous improvement"
    ],
    keyContent: [
      "Pitfalls: Rushed scheduling, incomplete septic checks, ignoring resident feedback",
      "Best Practices: Maintenance plans, HCBS compliance (effective Jan 2026), resident roster updates",
      "Compliance Tools: Synkwise software for records; community networks for advice"
    ],
    practicalSteps: [
      "Case studies: Analyze failed inspections",
      "Develop client action plans",
      "Create prevention checklists"
    ],
    references: [
      "WAC 388-76-10830 (emergency plans)",
      "DSHS New Rules (HCBS)",
      "RCS SOP Chapter 12"
    ],
    discussion: "Why HCBS matters? (Reason: Enhances quality of life per federal rules, integrated into WAC for home-like settings.)"
  },
  {
    id: 11,
    title: "Top 150 Preparation Questions for AFH Admin Training",
    objectives: [
      "Build expertise through Q&A drills",
      "Understand logical reasoning for compliance",
      "Prepare for inspection questions"
    ],
    keyContent: [
      "Questions categorized by topic: Licensing, Physical Structure, Policies, Rights, Medication, Staff, Records",
      "Each answer references WAC/RCS/best practices",
      "Use for quizzes: Explain logic for each choice"
    ],
    practicalSteps: [
      "Practice drills: Multiple-choice and open-ended",
      "Role-play inspector questions",
      "Create flashcard system"
    ],
    references: [
      "WAC 388-76 (all sections)",
      "DSHS Initial Inspection Preparation Checklist",
      "Training Module 7"
    ],
    discussion: "How to select the right answer? (Logical: Base on WAC minimums, RCS checklists, best practices for optimal outcomes.)"
  },
  {
    id: 12,
    title: "Consulting Skills – Guiding Clients",
    objectives: [
      "Apply knowledge as advisors",
      "Develop client assessment tools",
      "Create effective consulting workflows"
    ],
    keyContent: [
      "Client assessment: Readiness quiz based on checklist",
      "Timeline creation: 12-month plan with milestones",
      "Simulations: Mock inspections, Q&A coaching",
      "Ethics: Assume good intent, provide factual advice without lecturing"
    ],
    practicalSteps: [
      "Portfolio building: Document client cases (anonymized)",
      "Create assessment templates",
      "Develop consulting agreement templates"
    ],
    references: [
      "DSHS RCS Guidebook",
      "Best practices from AFH Council"
    ],
    discussion: "Client unprepared—how advise? (Logical: Reference WAC gaps, suggest reschedule per RCS.)"
  }
];

