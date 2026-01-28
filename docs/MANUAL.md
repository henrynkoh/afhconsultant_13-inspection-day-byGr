## AFH Consultant Curriculum Manual

### 1. Purpose

This manual explains how to use the `AFH Consultant Curriculum` Next.js app to train prospective Adult Family Home (AFH) consultants, advisors, and concierges in Washington State. It is designed to be practical, step-by-step, and aligned with WAC 388-76, DSHS RCS guidance, and AFH best practices.

### 2. Audience

- Prospective AFH consultants, advisors, or "concierge" service providers
- AFH providers/admins preparing for Inspection Day
- Training organizations delivering AFH consultant programs

### 3. System Requirements

- Node.js 18 or higher
- npm or yarn
- Modern browser (Chrome, Edge, Safari, Firefox)

### 4. Installation and Launch

1. Open a terminal and go to the project folder:
   ```bash
   cd afh-consultant-curriculum
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser.

### 5. Navigating the Application

- **Home (`/`)**
  - Overview of the curriculum
  - Quick links to modules, questions, case studies, and HCBS

- **Modules (`/modules`)**
  - 12 modules that mirror the AFH Administrator Training logic
  - Each module has: objectives, key content, practical steps, references, discussion

- **Module Detail (`/modules/[id]`)**
  - Deep dive into one module
  - Use this view when teaching or coaching in that topic area

- **Questions (`/questions`)**
  - Top ~150 preparation questions
  - Filter by category (Licensing, Physical & Safety, Policies/Rights/HCBS, Medication & Care, Staff/Records/Inspection)
  - Toggle answer to reveal **answer**, **reference**, and **reasoning**

- **Case Studies (`/case-studies`)**
  - 12 concise case studies based on common DSHS RCS citation patterns
  - Each includes: scenario, violation, reference, outcome, prevention

- **HCBS (`/hcbs`)**
  - Key HCBS rules effective January 1, 2026
  - Category-based requirements with best practices and inspection example

### 6. Recommended Training Flow

1. **Week 1–2: Foundation**
   - Modules 1–3: AFH basics, licensing, physical structure
   - Use `/modules` and module details for teaching

2. **Week 3–4: Systems & Rights**
   - Modules 4–6: Policies, resident rights, medication management
   - Introduce `/hcbs` alongside resident rights content

3. **Week 5–6: Operations & Inspection**
   - Modules 7–10: Staff, records, Inspection Day, pitfalls
   - Use `/case-studies` to analyze real-world failures

4. **Week 7–8: Mastery & Consulting Skills**
   - Modules 11–12: Top questions + consulting skills
   - Use `/questions` for drills and simulations

### 7. Using the Curriculum with Clients

- **Readiness Assessment**
  - Walk through Modules 1–3 with a client
  - Use questions from `/questions` tagged "Licensing & Process" and "Physical & Safety" as a readiness quiz

- **Inspection Simulation**
  - Use Module 9 content
  - Combine `/modules/9` + `/case-studies` + questions from Inspection categories

- **Corrective Action Planning**
  - Map each case study to specific WACs and best practices
  - Ask clients to design an action plan using the "Prevention" sections

### 8. Customizing Content

- All curriculum data lives in the `data` folder:
  - `modules.ts` – module content
  - `questions.ts` – question bank
  - `caseStudies.ts` – case studies
  - `hcbs.ts` – HCBS requirements

You can safely update these files to localize, add languages, or adapt for other regions (keeping the Washington-specific content clearly labeled).

### 9. Best Practices for Instructors

- Always connect answers back to a specific WAC, RCW, or HCBS requirement.
- Emphasize **reasoning** (why this is the compliant/best answer), not just memorizing.
- Use role-play: one person is the RCS licensor, another is the AFH provider, a third is the consultant.
- Capture questions that come up often and add them to `questions.ts`.

### 10. Maintenance

- Revisit WAC 388-76 and DSHS RCS memos at least annually.
- Update questions and case studies as citation patterns change.
- Check HCBS updates (DSHS/ALTSA) and revise `hcbs.ts` accordingly.

