/**
 * LARE Cloud Solutions — courses, workshops and internships.
 *
 * Course list and the standard format (20 days, 2 hours a day) are supplied by
 * the company. Nothing here states fees, syllabus, certificates or trainers —
 * none have been supplied. Workshop topics are drawn from the course areas.
 */

export const COURSE_FORMAT = { days: 20, hoursPerDay: 2 } as const;
export const courseFormatLabel = `${COURSE_FORMAT.days} days · ${COURSE_FORMAT.hoursPerDay} hours a day`;

export type CourseArea = "Development" | "Cloud & security" | "AI & data" | "Career readiness";

export const courseAreas: CourseArea[] = ["Development", "Cloud & security", "AI & data", "Career readiness"];

export type Course = { slug: string; name: string; area: CourseArea };

export const courses: Course[] = [
  { slug: "java-full-stack", name: "Java Full Stack", area: "Development" },
  { slug: "python-full-stack", name: "Python Full Stack", area: "Development" },
  { slug: "frontend", name: "Frontend", area: "Development" },
  { slug: "backend", name: "Backend", area: "Development" },
  { slug: "cloud-computing", name: "Cloud Computing", area: "Cloud & security" },
  { slug: "cyber-security", name: "Cyber Security", area: "Cloud & security" },
  { slug: "artificial-intelligence", name: "Artificial Intelligence", area: "AI & data" },
  { slug: "machine-learning", name: "Machine Learning", area: "AI & data" },
  { slug: "deep-learning", name: "Deep Learning", area: "AI & data" },
  { slug: "data-science", name: "Data Science", area: "AI & data" },
  { slug: "data-analytics-visualization", name: "Data Analytics & Visualization", area: "AI & data" },
  { slug: "aptitude", name: "Aptitude", area: "Career readiness" },
  { slug: "soft-skills-placement-readiness", name: "Soft Skills & Placement Readiness", area: "Career readiness" },
];

// ── Workshops ────────────────────────────────────────────────────────────────

export const workshops = {
  tagline: "Hands-on technical workshops for students and faculty.",
  intro:
    "A college chooses a topic from our course areas and we run a hands-on workshop for its students or faculty.",
  audiences: [
    { name: "Students", body: "Engineering, degree and polytechnic students who want hands-on time with a topic." },
    { name: "Faculty", body: "Teaching staff who want to work through a topic before bringing it into their own classes." },
    { name: "Colleges", body: "Departments and placement cells planning sessions for a batch or a department." },
  ],
  /** Topics = the course areas above, so nothing is offered that is not taught. */
  topics: courseAreas.map((area) => ({
    area,
    items: courses.filter((c) => c.area === area).map((c) => c.name),
  })),
  steps: [
    { step: "Send a request", body: "Tell us the topic, who it is for, roughly how many people, and the dates that suit you." },
    { step: "Agree the details", body: "We confirm the topic, format and dates with you before anything is booked." },
    { step: "Run the workshop", body: "The workshop runs on the agreed date for the agreed audience." },
  ],
  faqs: [
    {
      q: "Which topics can we choose?",
      a: "Any of our course areas: development, cloud and security, AI and data, and career readiness. The full list is on this page.",
    },
    {
      q: "Can a workshop be for faculty rather than students?",
      a: "Yes. Say who the audience is when you send the request.",
    },
    {
      q: "How is a workshop different from a course?",
      a: `A course follows the standard format of ${COURSE_FORMAT.days} days, ${COURSE_FORMAT.hoursPerDay} hours a day. A workshop is a shorter, hands-on session on one topic, agreed with your college.`,
    },
    {
      q: "How do we request one?",
      a: "Use the request form on this page. We will reply to confirm the details, including any cost, before anything is booked.",
    },
  ],
};

// ── Internships ──────────────────────────────────────────────────────────────

/**
 * Internship content. Deliberately makes no promise of jobs, placement or
 * stipends. Durations and the industrial-visit and live-client tracks from the
 * earlier page are not shown (no source).
 */
export const internships = {
  tagline: "Real work, supervised, with something to show for it.",
  intro:
    "Structured internship tracks where students work on a scoped problem under practitioner supervision, and finish with work they can show.",
  audiences: [
    { name: "Students", body: "Engineering, degree and polytechnic students who want supervised, practical work." },
    { name: "Recent graduates", body: "Graduates who want reviewed work to show alongside their qualification." },
    { name: "Colleges", body: "Institutions arranging internships for a batch to meet their programme requirements." },
  ],
  domains: courses.filter((c) => c.area !== "Career readiness").map((c) => c.name),
  tracks: [
    { name: "Short-term internship", body: "One well-defined problem, start to finish. Suited to semester breaks." },
    { name: "Long-term internship", body: "A longer placement working inside an active project, with a formal mid-point review." },
    { name: "Virtual internship", body: "Fully remote and still supervised, for students who cannot relocate." },
    { name: "Hybrid internship", body: "Remote work with on-site sessions for review, pairing and demonstration." },
  ],
  steps: [
    { step: "Apply", body: "Tell us your college, year, domain of interest and when you are available." },
    { step: "Get a scoped problem", body: "You are assigned a real, well-defined problem with a reviewer." },
    { step: "Do the work", body: "Work happens in version control and is code-reviewed as you go." },
    { step: "Finish with evidence", body: "You keep the work you produced, and your institution receives a supervisor's report." },
  ],
  studentsDo: [
    "Work on a scoped, real problem rather than a toy exercise",
    "Commit work to version control and respond to code review",
    "Meet regularly with a reviewer",
    "Produce a piece of work they can show",
  ],
  faqs: [
    {
      q: "Does an internship lead to a job?",
      a: "No job or placement is promised. What you leave with is supervised work you can show, and a supervisor's report describing what you did.",
    },
    {
      q: "Can our college arrange internships for a whole batch?",
      a: "Yes. Use the form and choose College as the applicant type, and we will reply to discuss it.",
    },
    {
      q: "Will it count towards our university's internship requirement?",
      a: "Requirements vary by university. Send us your internship regulation and we will tell you, before you commit, whether a track fits it.",
    },
  ],
};
