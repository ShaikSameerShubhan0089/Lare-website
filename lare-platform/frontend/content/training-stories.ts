import type { CaseStudy, StoryPhoto } from "./knowledge";

/**
 * Real LARE training engagements, written from the event posters, photographs
 * and newspaper coverage the company supplied (frontend/sucess-stories-images).
 * Every name, date, batch number and topic below appears on that material.
 * No outcome figures beyond what the posters state (programme length, batch
 * count): add placement or assessment numbers only once they are on record.
 *
 * `people` holds leadership slugs (content/company.ts → personSlug), so each
 * story's structured data links to the same Person the leadership page defines.
 */

/** How the directors are named everywhere in these stories (company decision). */
export const SAMEER = "Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology";
export const BABU = "Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development";
const SAMEER_SLUG = "shaik-sameer";
const BABU_SLUG = "babu-kottacheruvu-shaik";

const photo = (
  story: string,
  file: string,
  width: number,
  height: number,
  alt: string,
  caption?: string,
): StoryPhoto => ({ src: `/success-stories/${story}/${file}.jpg`, width, height, alt, caption });

// ── Aditya College of Engineering — 20-day MSME RAMP programme ───────────────
const RAMP = "aditya-msme-ramp";
const rampCover = photo(RAMP, "shaik-sameer-babu-kottacheruvu-shaik-review-student-projects", 1600, 898,
  "Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, and Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development, reviewing student projects at Aditya College of Engineering, Madanapalle",
  "Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, and Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development, reviewing the projects students built during the programme.");

// ── Aditya College of Engineering — one-week AI workshop ─────────────────────
const AIW = "aditya-ai-workshop";
const aiwCover = photo(AIW, "shaik-sameer-ai-workshop-inauguration", 1080, 1144,
  "Inauguration of the one-week AI-Powered Application Development workshop at Aditya College of Engineering, Madanapalle, led by Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, and Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development",
  "Inauguration of the one-week AI-Powered Application Development workshop led by Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, and Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development, with the first session under way in the seminar hall.");

// ── Ramaiah University of Applied Sciences — 12-day workshop ─────────────────
const RUAS = "ramaiah-python-cp";
const ruasCover = photo(RUAS, "shaik-sameer-python-workshop-ramaiah-group-photo", 1600, 717,
  `Students of the 12-day Python and competitive programming workshop at Ramaiah University of Applied Sciences, February 2026, conducted by ${SAMEER}`,
  "Participants of the 12-day Python and competitive programming workshop at Ramaiah University of Applied Sciences, February 2026, conducted by Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology.");

// ── RAMP E-SDP batches, Annamayya district ───────────────────────────────────
const ESDP = "ramp-esdp-annamayya";
const bitsCover = photo(ESDP, "bits-ai-fundamentals-class", 1448, 1086,
  "AI Fundamentals + EDP batch in session at Bhaskar Institute of Technology and Science (BITS), Rayachoty",
  "AI Fundamentals + EDP batch in session at BITS.");
const thrinaiCover = photo(ESDP, "thrinai-aptitude-class", 1448, 1086,
  "Aptitude + EDP batch in session at Thrinai College of Pharmacy, Rayachoty",
  "Aptitude + EDP batch in session at Thrinai College of Pharmacy.");

// ── Aditya College of Engineering — recruitment drive ────────────────────────
const DRIVE = "aditya-recruitment-drive";
const driveCover = photo(DRIVE, "shaik-sameer-lare-leadership-with-selected-students", 1600, 717,
  "LARE leadership, Mr. Shiva Naga Teja A, Founder & Chief Executive Officer, Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development, and Mr. Srikanth K, Co-founder & Adviser, with the college Director, Dr. S. Ramalinga Reddy, the Principal, Dr. Rayudu Peyyala, the placement team of Aditya College of Engineering and the selected students",
  "LARE’s leadership, Mr. Shiva Naga Teja A, Founder & Chief Executive Officer; Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology; Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development; and Mr. Srikanth K, Co-founder & Adviser, with the college Director, Dr. S. Ramalinga Reddy, the Principal, Dr. Rayudu Peyyala, the placement team of Aditya College of Engineering and the selected students, at the LARE Cloud Solutions recruitment drive, 31 July 2026.");

// ── Aditya College of Engineering — expert talk ──────────────────────────────
const TALK = "aditya-expert-talk";
const talkCover = photo(TALK, "shaik-sameer-expert-talk-accelerators-incubation", 1600, 1200,
  "Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology at LARE, delivering an expert talk on accelerators and incubation opportunities",
  "Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, delivering the expert talk, 25 July 2026.");

// ── Mother Theresa Institute of Engineering and Technology — upcoming ────────
const MTIET = "mother-theresa-ai-workshop";
const mtietCover = photo(MTIET, "shaik-sameer-mother-theresa-ai-workshop-poster", 1086, 1448,
  "Poster for the one-week workshop on AI-Powered Application Development by Lare Consulting and Technologies at Mother Theresa Institute of Engineering and Technology, 14 to 19 December 2026, with resource persons Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, and Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development",
  "The workshop poster, with resource persons Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, and Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development: 14–19 December 2026, Auditorium.");

export const trainingStories: CaseStudy[] = [
  {
    slug: "shaik-sameer-aditya-msme-ramp-skill-to-solution",
    metaDescription:
      "A 20-day MSME RAMP skill programme at Aditya College of Engineering, Madanapalle, ending in Project Expo 2026 with student-built AI applications.",
    title: "Twenty days from classroom to project expo",
    client: "Aditya College of Engineering, Madanapalle",
    sector: "Higher education",
    service: "MSME RAMP training",
    company: "cloud-solutions",
    year: "2026",
    people: [SAMEER_SLUG, BABU_SLUG],
    challenge:
      "The Department of Artificial Intelligence & Data Science at Aditya College of Engineering ran a 20-day Industrial Skill Development Training Programme under the MSME RAMP (Raising and Accelerating MSME Performance) initiative, with LARE Cloud Solutions as the training partner. The programme was built so that students leave with working software they built and can explain, not just a certificate of attendance.",
    approach: [
      `Programme inaugurated on 6 July 2026 in the college seminar hall. Resource persons: ${BABU}, and ${SAMEER}.`,
      "Twenty days of hands-on, industry-style training under the World Bank–sponsored RAMP Entrepreneurship-cum-Skill Development Programme, covering Python full-stack development with artificial intelligence, with students working in teams on a project of their own.",
      "Every team documented its project on a poster covering the problem, architecture, technology stack and results, the way an engineering team presents to stakeholders.",
      "The programme closed with “Skill to Solution – Project Expo 2026”. Each team launched its poster and presented its project. Projects included Nexora AI (an AI-powered smart job portal), an AI Legal Contract Analyser, CarbonSphere AI, SmartFlow and a Restaurant Booking & Ordering System.",
      "Projects were reviewed by the college Director, Dr. S. Ramalinga Reddy, and by LARE’s directors, Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, and Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development, who signed the project completion reports.",
      "Teams then demonstrated their projects to their juniors, so the learning carries forward in the department.",
    ],
    results: [{ value: 20, label: "Days of industrial training" }],
    cover: rampCover,
    gallery: [
      photo(RAMP, "shaik-sameer-msme-ramp-inaugural-poster", 1024, 1536, "Invitation to the inaugural programme of the 20-day MSME RAMP Industrial Skill Development Training Programme at Aditya College of Engineering, with resource persons Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development, and Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology", "The invitation to the inaugural programme, 6 July 2026, with resource persons Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development, and Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology."),
      photo(RAMP, "shaik-sameer-srikanth-k-esdp-batch-group-photo", 1600, 717, "Mr. Srikanth K, Advisory Committee member, Co-founder & Adviser, and Mr. Shaik Sameer, Founding Committee member, Director of Software Engineering, AI Strategy & Technology, with the students at the closing ceremony of the MSME RAMP workshop at Aditya College of Engineering, Madanapalle", "Mr. Srikanth K, Advisory Committee member, Co-founder & Adviser, and Mr. Shaik Sameer, Founding Committee member, Director of Software Engineering, AI Strategy & Technology, at the closing ceremony of the RAMP workshop at Aditya College of Engineering."),
      rampCover,
      photo(RAMP, "college-director-reviews-projects", 1600, 898, "Dr. S. Ramalinga Reddy, Director of Aditya College of Engineering, reviewing student projects", "Dr. S. Ramalinga Reddy, Director of the college, reviewing the projects."),
      photo(RAMP, "team-rayan-khan-poster", 1600, 898, "Mr. Rayan Khan and team launching their project poster at Skill to Solution – Project Expo 2026", "Mr. Rayan Khan and team launch their project poster."),
      photo(RAMP, "team-rayan-khan-presents", 1600, 898, "Mr. Rayan Khan and team presenting their project", "Mr. Rayan Khan and team present the project they built."),
      photo(RAMP, "team-hemanth-poster", 1600, 898, "Mr. Hemanth and team launching their project poster", "Mr. Hemanth and team."),
      photo(RAMP, "team-lakshmikanth-reddy-poster", 1600, 898, "Mr. Lakshmikanth Reddy and team launching their project poster", "Mr. Lakshmikanth Reddy and team."),
      photo(RAMP, "team-manil-kumar-poster", 1600, 898, "Mr. Manil Kumar and team launching their project poster", "Mr. Manil Kumar and team."),
      photo(RAMP, "team-sai-sanjiv-poster", 1600, 898, "Mr. Sai Sanjiv and team launching their project poster", "Mr. Sai Sanjiv and team."),
      photo(RAMP, "team-hema-varshini-poster", 1600, 898, "Ms. Hema Varshini and team launching their project poster", "Ms. Hema Varshini and team."),
      photo(RAMP, "team-pranitha-poster", 1600, 898, "Ms. Pranitha and team launching their project poster", "Ms. Pranitha and team."),
      photo(RAMP, "team-sannu-arshi-poster", 1600, 898, "Ms. Sannu Arshi and team launching their project poster", "Ms. Sannu Arshi and team."),
      photo(RAMP, "team-shaik-saniya-poster", 1600, 898, "Ms. Shaik Saniya and team launching their project poster", "Ms. Shaik Saniya and team."),
      photo(RAMP, "team-shivani-poster", 1600, 898, "Ms. Shivani and team launching their project poster", "Ms. Shivani and team."),
      photo(RAMP, "team-manil-kumar-demo-juniors", 1600, 898, "Mr. Manil Kumar and team demonstrating their project to junior students", "Mr. Manil Kumar and team demonstrate their project to juniors."),
      photo(RAMP, "team-hema-varshini-demo-juniors", 1600, 898, "Ms. Hema Varshini and team demonstrating their project to junior students", "Ms. Hema Varshini and team demonstrate their project to juniors."),
      photo(RAMP, "team-vyshnavi-demo-juniors", 1600, 898, "Ms. Vyshnavi and team demonstrating their project to junior students", "Ms. Vyshnavi and team demonstrate their project to juniors."),
      photo(RAMP, "shaik-sameer-signs-project-completion-report", 1600, 898, `${SAMEER}, signing a project completion report`, "Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, signs a project completion report."),
      photo(RAMP, "director-babu-signs-completion", 1600, 898, `${BABU}, signing a project completion report`, "Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development, signs a project completion report."),
    ],
  },
  {
    slug: "shaik-sameer-aditya-ai-powered-application-development-workshop",
    metaDescription:
      "A one-week AI-Powered Application Development workshop at Aditya College of Engineering, 30 Nov–5 Dec 2026: generative AI, AI agents and deployment.",
    title: "One week to design, build and deploy with AI",
    client: "Aditya College of Engineering, Madanapalle",
    sector: "Higher education",
    service: "AI workshop",
    company: "cloud-solutions",
    year: "2026",
    people: [SAMEER_SLUG, BABU_SLUG],
    challenge:
      "Third-year B.Tech students in AI & Data Science, CSE and CSE (AI) needed more than theory about generative AI. They needed to build with it. Aditya College of Engineering’s three departments jointly organised a one-week, department-specific workshop on AI-Powered Application Development, delivered by LARE Cloud Solutions from 30 November to 5 December 2026.",
    approach: [
      `Hands-on sessions every day, Monday to Saturday, led by ${SAMEER}, and ${BABU}.`,
      "Training in generative AI, large language models and AI agents, carried through into full-stack development.",
      "Real-world problem solving and mini-project development, so each concept ended in working code.",
      "Industry insights and expert guidance aimed at placements, hackathons and innovation.",
      "The workshop’s inauguration was covered in a local Telugu daily.",
    ],
    covered: {
      title: "What the week covered",
      items: [
        "Generative AI and prompt engineering",
        "Python for AI applications",
        "Intelligent agents and AI APIs",
        "Full-stack development",
        "Deployment and cloud integration",
      ],
    },
    results: [
      { value: 6, label: "Days of hands-on training" },
      { value: 3, label: "Departments taking part" },
    ],
    cover: aiwCover,
    gallery: [
      photo(AIW, "shaik-sameer-ai-workshop-poster", 1040, 720, "Poster for the one-week workshop on AI-Powered Application Development at Aditya College of Engineering, 30 November to 5 December 2026, with resource persons Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, and Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development", "The workshop poster, with resource persons Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, and Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development: 30 Nov – 5 Dec 2026, for III B.Tech students of AI & DS, CSE and CSE (AI)."),
      aiwCover,
      photo(AIW, "shaik-sameer-ai-workshop-newspaper-coverage", 1005, 897, "Telugu newspaper report on the start of the AI application development workshop at Aditya College of Engineering, naming LARE's Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, and Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development", "Press coverage of the workshop’s start, naming Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, and Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development."),
      photo(AIW, "shaik-sameer-babu-kottacheruvu-shaik-ai-workshop-group-photo", 1600, 900, "Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, and Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development, with the college Director, Dr. S. Ramalinga Reddy, the Principal, Dr. Rayudu Peyyala, the Head of AI & DS, Dr. R. MD. Shafi, the Head of CSE, Dr. M. Veeresh Babu, and the workshop participants at Aditya College of Engineering", "Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, and Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development, with the college Director, Dr. S. Ramalinga Reddy, the Principal, Dr. Rayudu Peyyala, the Head of AI & DS, Dr. R. MD. Shafi, the Head of CSE, Dr. M. Veeresh Babu, and the participants."),
      photo(AIW, "shaik-sameer-babu-kottacheruvu-shaik-with-students", 900, 1600, "Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development, and Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, with students of Aditya College of Engineering from the one-week AI-Powered Application Development workshop", "Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development, and Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, with workshop students."),
      photo(AIW, "shaik-sameer-babu-kottacheruvu-shaik-with-students-2", 900, 1600, "Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development, and Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, with students from the AI-Powered Application Development workshop at Aditya College of Engineering", "Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development, and Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, with students from the one-week AI-Powered Application Development workshop at Aditya College of Engineering."),
      photo(AIW, "shaik-sameer-babu-kottacheruvu-shaik-with-mr-sasi-kumar", 900, 1600, "Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development, and Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, with Mr. Sasi Kumar, a student of the AI-Powered Application Development workshop at Aditya College of Engineering", "Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development, and Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, with Mr. Sasi Kumar, a student of the one-week AI-Powered Application Development workshop at Aditya College of Engineering."),
    ],
  },
  {
    slug: "shaik-sameer-ramaiah-python-competitive-programming-workshop",
    metaDescription:
      "A 12-day Python and competitive programming workshop for placement readiness at Ramaiah University of Applied Sciences, Bengaluru, February 2026.",
    title: "Making students placement-ready: 12 days of Python and competitive programming",
    client: "Ramaiah University of Applied Sciences (M.S. Ramaiah), Bengaluru",
    sector: "Higher education",
    service: "Placement readiness",
    company: "cloud-solutions",
    year: "2026",
    people: [SAMEER_SLUG],
    challenge:
      `Campus placement tests reward students who can turn a problem into correct, efficient code under time pressure. In February 2026, LARE Cloud Solutions ran a 12-day workshop in Python and competitive programming at Ramaiah University of Applied Sciences, aimed squarely at placement readiness. It was conducted by ${SAMEER}.`,
    approach: [
      `Twelve days of hands-on training in Python, led by ${SAMEER}, from the fundamentals to writing clean, working programs.`,
      "Competitive programming practice: reading a problem carefully, choosing an approach and getting to a correct, efficient solution against the clock.",
      "Every session pointed at the same goal: being ready for the coding rounds of campus placements.",
    ],
    results: [{ value: 12, label: "Days of training" }],
    cover: ruasCover,
    gallery: [
      ruasCover,
      photo(RUAS, "shaik-sameer-python-workshop-ramaiah-group-photo-2", 1600, 717, `Participants of the workshop conducted by ${SAMEER}, at Ramaiah University of Applied Sciences, February 2026`, "The workshop batch at Ramaiah University of Applied Sciences, February 2026, conducted by Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology."),
      photo(RUAS, "shaik-sameer-python-workshop-ramaiah-session", 1296, 582, `Students in a session of the 12-day Python and competitive programming workshop at Ramaiah University of Applied Sciences, conducted by ${SAMEER}`, "A session of the 12-day Python and competitive programming workshop conducted by Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, at Ramaiah University of Applied Sciences."),
    ],
  },
  {
    slug: "bits-world-bank-ramp-esdp",
    metaDescription:
      "Four World Bank–sponsored RAMP E-SDP batches at Bhaskar Institute of Technology and Science (BITS), Rayachoty, each pairing a job skill with EDP.",
    title: "Four World Bank–sponsored skill programmes at BITS",
    client: "Bhaskar Institute of Technology and Science (BITS), Rayachoty",
    sector: "Government skill development",
    service: "RAMP E-SDP training",
    company: "cloud-solutions",
    year: "2026",
    challenge:
      "The Entrepreneurship-cum-Skill Development Programme (E-SDP) under RAMP (Raising and Accelerating MSME Performance) is sponsored by the World Bank, with AP MSME Development Corporation as nodal agency and CITD’s Hyderabad sub-centre at Vijayawada as implementing agency. Each batch pairs a job skill with entrepreneurship development (EDP). LARE Cloud Solutions trained four batches at Bhaskar Institute of Technology and Science, Ramapuram, Bandlapalle, Rayachoty, in Annamayya district.",
    approach: [
      "AI Fundamentals + EDP (batch ESDP-ANM-03480).",
      "Python + EDP (batch ESDP-ANM-03479).",
      "Java + EDP (batch ESDP-ANM-03478).",
      "Python with Data Science + EDP (batch ESDP-ANM-03481).",
    ],
    results: [{ value: 4, label: "Batches trained" }],
    cover: bitsCover,
    gallery: [
      photo(ESDP, "bits-ai-fundamentals-poster", 1538, 1023, "Banner for the AI Fundamentals + EDP batch at BITS under the World Bank-sponsored RAMP E-SDP", "AI Fundamentals + EDP, batch ESDP-ANM-03480."),
      bitsCover,
      photo(ESDP, "bits-python-poster", 1538, 1023, "Banner for the Python + EDP batch at BITS", "Python + EDP, batch ESDP-ANM-03479."),
      photo(ESDP, "bits-python-class", 1600, 721, "Python + EDP batch in session at BITS", "Python + EDP in session."),
      photo(ESDP, "bits-java-poster", 1538, 1023, "Banner for the Java + EDP batch at BITS", "Java + EDP, batch ESDP-ANM-03478."),
      photo(ESDP, "bits-java-class", 1600, 721, "Java + EDP batch in session at BITS", "Java + EDP in session."),
      photo(ESDP, "bits-python-data-science-poster", 1538, 1023, "Banner for the Python with Data Science + EDP batch at BITS", "Python with Data Science + EDP, batch ESDP-ANM-03481."),
      photo(ESDP, "bits-python-data-science-class", 1600, 721, "Python with Data Science + EDP batch in session at BITS", "Python with Data Science + EDP in session."),
    ],
  },
  {
    slug: "thrinai-world-bank-ramp-esdp",
    metaDescription:
      "Two World Bank–sponsored RAMP E-SDP batches at Thrinai College of Pharmacy, Rayachoty: aptitude and soft skills with entrepreneurship development.",
    title: "Aptitude and soft skills for pharmacy students, under the World Bank’s RAMP",
    client: "Thrinai College of Pharmacy, Rayachoty",
    sector: "Government skill development",
    service: "RAMP E-SDP training",
    company: "cloud-solutions",
    year: "2026",
    challenge:
      "Employability is not only technical. Under the World Bank–sponsored RAMP Entrepreneurship-cum-Skill Development Programme, with AP MSME Development Corporation as nodal agency and CITD’s Hyderabad sub-centre at Vijayawada as implementing agency, LARE Cloud Solutions trained two batches at Thrinai College of Pharmacy, Ramapuram, Bandlapalle, Rayachoty, in Annamayya district, each pairing a core skill with entrepreneurship development (EDP).",
    approach: [
      "Aptitude + EDP (batch ESDP-ANM-03477).",
      "Soft Skills + EDP (batch ESDP-ANM-03482).",
    ],
    results: [{ value: 2, label: "Batches trained" }],
    cover: thrinaiCover,
    gallery: [
      photo(ESDP, "thrinai-aptitude-poster", 1538, 1023, "Banner for the Aptitude + EDP batch at Thrinai College of Pharmacy under the World Bank-sponsored RAMP E-SDP", "Aptitude + EDP, batch ESDP-ANM-03477."),
      thrinaiCover,
      photo(ESDP, "thrinai-softskills-poster", 1537, 1023, "Banner for the Soft Skills + EDP batch at Thrinai College of Pharmacy", "Soft Skills + EDP, batch ESDP-ANM-03482."),
      photo(ESDP, "thrinai-softskills-class", 1600, 716, "Soft Skills + EDP batch in session at Thrinai College of Pharmacy", "Soft Skills + EDP in session."),
    ],
  },
  {
    slug: "shaik-sameer-aditya-campus-recruitment-drive",
    metaDescription:
      "A campus recruitment drive at Aditya College of Engineering, Madanapalle, on 31 July 2026, run end to end on LARE Drive, our own hiring platform.",
    title: "A campus recruitment drive, run on our own platform",
    client: "Aditya College of Engineering, Madanapalle",
    sector: "Higher education",
    service: "Recruitment drive",
    company: "cloud-solutions",
    year: "2026",
    people: [SAMEER_SLUG, BABU_SLUG],
    challenge:
      "On 31 July 2026, LARE Cloud Solutions held a recruitment drive at Aditya College of Engineering, Madanapalle. We ran it the way we recommend institutions run theirs: on LARE Drive, the placement-drive platform we build ourselves.",
    approach: [
      "Candidates took the assessment on LARE Drive in the college’s computer labs.",
      "The drive was coordinated with the college’s placement committee.",
      "Selected students were congratulated by LARE’s leadership, Mr. Shiva Naga Teja A, Founder & Chief Executive Officer; Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology; Mr. Babu Kottacheruvu Shaik, Director of Human Resource, Operations & Business Development; and Mr. Srikanth K, Co-founder & Adviser, together with the college Director, Dr. S. Ramalinga Reddy, the Principal, Dr. Rayudu Peyyala, and the college’s placement team.",
    ],
    results: [],
    cover: driveCover,
    gallery: [
      driveCover,
      photo(DRIVE, "drive-on-lare-drive", 1600, 717, "Students taking a recruitment assessment on LARE Drive in a computer lab", "Conducting the drive on LARE Drive."),
    ],
  },
  {
    slug: "shaik-sameer-aditya-expert-talk-accelerators-incubation",
    metaDescription:
      "An expert talk on accelerators and incubation at Aditya College of Engineering, 25 July 2026: how students can take a product idea to a startup.",
    title: "From idea to startup: an expert talk on incubation",
    client: "Aditya College of Engineering, Madanapalle",
    sector: "Higher education",
    service: "Expert talk",
    company: "cloud-solutions",
    year: "2026",
    people: [SAMEER_SLUG],
    challenge:
      `Students with a product idea rarely know what support exists to turn it into a company. On 25 July 2026, the Department of Artificial Intelligence & Data Science at Aditya College of Engineering, with the college’s Institution’s Innovation Council, invited ${SAMEER} at LARE, to explain it.`,
    approach: [
      "A morning session, 10:00 AM to 1:00 PM, in the college seminar hall, for students, faculty members and research scholars.",
      "Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, walked through the start-up ecosystem, the role and benefits of accelerators and incubators, and the government and private incubation opportunities open to student founders.",
      "The session ended with a practical pathway from idea to startup, and where innovators and entrepreneurs can find support at each step.",
    ],
    covered: {
      title: "Session highlights",
      items: [
        "Understanding start-up ecosystems",
        "Accelerators and incubators: role and benefits",
        "Government and private incubation opportunities",
        "Support for innovators and entrepreneurs",
        "Pathway from idea to startup",
      ],
    },
    results: [],
    cover: talkCover,
    gallery: [
      photo(TALK, "shaik-sameer-expert-talk-poster", 1600, 900, "Poster for the expert talk on accelerators and incubation opportunities by Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, at Aditya College of Engineering, 25 July 2026", "The session poster, with resource person Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology."),
      talkCover,
      photo(TALK, "shaik-sameer-expert-talk-students", 1600, 1200, "Students attending the expert talk by Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology, in a computer lab", "Students, faculty and research scholars at the expert talk by Mr. Shaik Sameer, Director of Software Engineering, AI Strategy & Technology."),
    ],
  },
  {
    slug: "shaik-sameer-mother-theresa-ai-powered-application-development-workshop",
    metaDescription:
      "Coming up: a one-week AI-Powered Application Development workshop at Mother Theresa Institute of Engineering and Technology, Palamaner, 14–19 Dec 2026.",
    title: "Coming up: one week of AI-powered application development at Mother Theresa Institute",
    client: "Mother Theresa Institute of Engineering and Technology, Palamaner",
    sector: "Higher education",
    service: "AI workshop",
    // The poster names Lare Consulting and Technologies as the organiser.
    company: "parent",
    year: "2026",
    people: [SAMEER_SLUG, BABU_SLUG],
    challenge:
      "The Department of Computer Science and Engineering at Mother Theresa Institute of Engineering and Technology (UGC-Autonomous), Palamaner, has invited Lare Consulting and Technologies to run a one-week workshop on AI-Powered Application Development, from 14 to 19 December 2026 (Monday to Saturday) in the institute auditorium.",
    approach: [
      `Resource persons: ${SAMEER}, and ${BABU}.`,
      "Six days of hands-on sessions on building applications with AI, for students of the Department of Computer Science and Engineering.",
      "Convened by Dr. P. C. Prabhu Kumar, Head of the Department of CSE, with the support of the institute’s management and Principal, Dr. M. Lakshmikantha Reddy.",
    ],
    results: [],
    cover: mtietCover,
    gallery: [mtietCover],
  },
];
