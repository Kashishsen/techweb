import type { FestEvent, Speaker, ScheduleItem, Sponsor, GalleryItem, FAQItem } from '../types';

export const FEST_INFO = {
  name: "NIRVAN '26",
  tagline: "Where Ideas Become Innovation",
  college: "Graphic Era Hill University",
  venue: "GEHU Campus, Dehradun",
  dates: "October 12 - 13, 2026",
  email: "nirvan@gehu.in",
  phone: "+91 1256489632",
  totalPrizePool: "₹ 1,50,000+",
  expectedFootfall: "2,000+ Participants",
  totalEvents: "15+ Competitions",
};

export const MOCK_EVENTS: FestEvent[] = [
  {
    id: "hacksprint-4",
    title: "HackSprint 4.0 (Hackathon)",
    category: "hackathon",
    tagline: "24-Hour Non-Stop Innovation & Code Challenge",
    shortDescription: "A high-energy innovation challenge where participants turn ideas into impactful solutions under 24 hours.",
    fullDescription: "HackSprint 4.0 is NIRVAN '26's flagship 24-hour hackathon. Bring your laptop, assemble your team, and build revolutionary web, mobile, AI, or hardware solutions to address real-world problems. Mentors from top tech firms will guide you through brainstorming, prototyping, and final pitching.",
    date: "12 - 13 October 2026",
    time: "10:00 AM (24 Hours)",
    venue: "Innovation Lab & Computer Lab 1",
    teamSize: "2 - 4 Members",
    eligibility: "Open to all enrolled university & college students",
    fee: "₹ 100 per team",
    prizePool: "₹ 50,000",
    prizeBreakdown: [
      { place: "1st Place (Winner)", amount: "₹ 25,000" },
      { place: "2nd Place (Runner Up)", amount: "₹ 15,000" },
      { place: "Best AI Innovation", amount: "₹ 10,000" }
    ],
    rules: [
      "All code must be written during the 24-hour hackathon duration.",
      "Teams can use open-source APIs, libraries, and frameworks.",
      "Plagiarism or pre-built complete applications lead to immediate disqualification.",
      "Final submissions must include a working Git repository link and live demo video/link.",
      "Respect judges and fellow teams throughout the event."
    ],
    timeline: [
      { time: "Day 1 - 10:00 AM", activity: "Opening Keynote & Problem Statements Released" },
      { time: "Day 1 - 01:00 PM", activity: "Mentorship Round 1 (Architecture Review)" },
      { time: "Day 1 - 08:00 PM", activity: "Midway Prototype Evaluation" },
      { time: "Day 2 - 08:00 AM", activity: "Final Code Freeze & Repo Submission" },
      { time: "Day 2 - 10:00 AM", activity: "Pitching Round & Live Demonstrations" }
    ],
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },
  {
    id: "cybershield-ctf",
    title: "CyberShield (CTF Challenge)",
    category: "ctf",
    tagline: "Break the Cipher, Capture the Flag",
    shortDescription: "Put your cybersecurity skills to the test through challenges in cryptography, web security, reverse engineering, and forensics.",
    fullDescription: "CyberShield CTF is a Jeopardy-style cybersecurity competition. Hack your way through escalating difficulty levels including Web Exploitation, Reverse Engineering, Binary Exploitation, Cryptography, OSINT, and Digital Forensics to claim the title of Master Guardian.",
    date: "12 October 2026",
    time: "11:00 AM - 04:00 PM",
    venue: "Computer Lab 2",
    teamSize: "1 - 3 Members",
    eligibility: "Undergraduate & Postgraduate Tech Students",
    fee: "Free Entry",
    prizePool: "₹ 30,000",
    prizeBreakdown: [
      { place: "1st Place", amount: "₹ 18,000" },
      { place: "2nd Place", amount: "₹ 8,000" },
      { place: "First Blood Award", amount: "₹ 4,000" }
    ],
    rules: [
      "Any Denial of Service (DoS/DDoS) attack against the CTF infrastructure is strictly forbidden.",
      "Sharing flags or solution writeups between competing teams is prohibited.",
      "Brute-forcing flag submission boxes will result in IP bans.",
      "Judges' decisions on flag validity are final."
    ],
    timeline: [
      { time: "11:00 AM", activity: "Briefing & Platform Credentials Release" },
      { time: "11:15 AM", activity: "Challenges Unlocked (Phase 1)" },
      { time: "01:30 PM", activity: "Phase 2 Advanced Flags Unlocked" },
      { time: "04:00 PM", activity: "Scoreboard Freeze & Winner Verification" }
    ],
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },
  {
    id: "valox-esports",
    title: "ValoX Arena (Esports)",
    category: "esports",
    tagline: "Tactical FPS Showdown",
    shortDescription: "Experience the ultimate competitive gaming arena where strategy, teamwork, reflexes, and skill come together.",
    fullDescription: "ValoX Arena brings high-stakes competitive gaming to NIRVAN '26. Battle head-to-head in single elimination 5v5 tactical shooter tournament brackets. Out-aim, out-play, and clutch your team to victory on the big stage.",
    date: "12 - 13 October 2026",
    time: "02:00 PM Onwards",
    venue: "Seminar Hall & Gaming Zone",
    teamSize: "5 Players + 1 Sub",
    eligibility: "Open Gaming Enthusiasts",
    fee: "₹ 200 per squad",
    prizePool: "₹ 35,000",
    prizeBreakdown: [
      { place: "1st Place Champions", amount: "₹ 22,000" },
      { place: "2nd Place", amount: "₹ 10,000" },
      { place: "MVP Award", amount: "₹ 3,000" }
    ],
    rules: [
      "Standard competitive tournament rules (5v5 Custom Games).",
      "Players must bring their own peripherals (Mice/Keyboards/Headsets).",
      "Cheating, scripting, or third-party exploits result in immediate ban and forfeiture.",
      "Unsportsmanlike behavior will lead to team warning or disqualification."
    ],
    timeline: [
      { time: "Day 1 - 02:00 PM", activity: "Qualifier Round 1 (Bo1)" },
      { time: "Day 1 - 05:00 PM", activity: "Quarter Finals (Bo1)" },
      { time: "Day 2 - 02:00 PM", activity: "Semi Finals & Grand Finale (Bo3)" }
    ],
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
    featured: true
  },
  {
    id: "genai-workshop",
    title: "Full-Stack AI & Web3 Workshop",
    category: "workshop",
    tagline: "Hands-On Skilling with Industry Mentors",
    shortDescription: "An interactive learning experience designed to bridge theory with practical skills in Generative AI & modern web frameworks.",
    fullDescription: "Join top Google Developer Experts and senior AI architects for an intensive 4-hour hands-on workshop. Build and deploy an AI-powered agent app from scratch using Next.js, OpenAI APIs, and vector databases.",
    date: "13 October 2026",
    time: "10:00 AM - 02:00 PM",
    venue: "Main Auditorium",
    teamSize: "Individual Registration",
    eligibility: "All skill levels welcome (Laptops recommended)",
    fee: "Free Entry (Certificate Included)",
    prizePool: "Goodies & Swag",
    rules: [
      "Participants are required to bring their laptops with Node.js pre-installed.",
      "Certificate of participation awarded to attendees who complete the hands-on project.",
      "Limited seats available (First Come, First Served)."
    ],
    timeline: [
      { time: "10:00 AM", activity: "Introduction to Modern AI Architecture" },
      { time: "11:15 AM", activity: "Live Coding Session: Building AI Agents" },
      { time: "01:00 PM", activity: "Project Deployment & Q&A" }
    ],
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
    featured: false
  },
  {
    id: "quantum-treasure-hunt",
    title: "Quantum Cryptic (Treasure Hunt)",
    category: "treasure-hunt",
    tagline: "Decrypt Clues Across GEHU Campus",
    shortDescription: "A thrilling adventure combining logic, campus exploration, QR ciphers, and high-speed problem solving.",
    fullDescription: "Race against time and rival teams across GEHU Campus! Solve cryptic riddles, scan hidden QR markers, unlock augmented reality checkpoints, and piece together the final master cipher to uncover the hidden treasure.",
    date: "13 October 2026",
    time: "02:00 PM - 05:00 PM",
    venue: "Open Ground & Campus wide",
    teamSize: "3 - 4 Members",
    eligibility: "Open to all registered students",
    fee: "₹ 50 per team",
    prizePool: "₹ 15,000",
    prizeBreakdown: [
      { place: "1st Place Winners", amount: "₹ 10,000" },
      { place: "Fastest Cipher Solver", amount: "₹ 5,000" }
    ],
    rules: [
      "Teams must stay together during the hunt.",
      "Damaging campus property or interfering with other teams will result in disqualification.",
      "Decisions of checkpoint marshals are final."
    ],
    timeline: [
      { time: "02:00 PM", activity: "Clue #1 Released at Open Ground" },
      { time: "04:30 PM", activity: "Final Checkpoint Rush" },
      { time: "05:00 PM", activity: "Treasure Chest Reveal" }
    ],
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
    featured: false
  }
];

export const MOCK_SPEAKERS: Speaker[] = [
  {
    id: "speaker-1",
    name: "Dr. Aarav Sharma",
    designation: "Principal AI Research Scientist",
    organization: "DeepMind Tech Labs",
    shortBio: "Pioneer in Autonomous Multimodal AI Models & Next-Gen Neural Architectures with over 15+ patents.",
    fullBio: "Dr. Aarav Sharma leads AI system research at DeepMind Tech Labs. He has published 30+ papers at NeurIPS, ICML, and CVPR focusing on foundation models, reinforcement learning, and real-time agent execution. At NIRVAN '26, he will share insights on building self-healing AI software.",
    sessionTopic: "Keynote: The Horizon of Autonomous AI Agents",
    sessionTime: "12 Oct 2026 • 10:00 AM",
    sessionVenue: "Main Auditorium",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "speaker-2",
    name: "Priya Malhotra",
    designation: "Head of Product & UX Innovation",
    organization: "Lovable Systems",
    shortBio: "Design leader shaping the future of AI-native user interfaces and human-computer interactions.",
    fullBio: "Priya Malhotra has spent over a decade leading product design teams at top tech unicorns. Her work centers on crafting seamless interactive visual systems, fluid motion micro-interactions, and accessible web experiences for millions of global users.",
    sessionTopic: "Designing Frictionless Interfaces for Tomorrow",
    sessionTime: "12 Oct 2026 • 02:00 PM",
    sessionVenue: "Seminar Hall",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "speaker-3",
    name: "Rohan Varma",
    designation: "Chief Information Security Officer",
    organization: "CloudNova Security",
    shortBio: "Ethical Hacker, Security Researcher, and Cloud Infrastructure Defense Strategist.",
    fullBio: "Rohan Varma has uncovered major vulnerabilities across fortune 500 networks and serves as a cybersecurity advisor for leading cloud platforms. He is a frequent keynote speaker at BlackHat and DEFCON.",
    sessionTopic: "Zero-Trust Architecture & Live Penetration Demo",
    sessionTime: "13 Oct 2026 • 11:00 AM",
    sessionVenue: "Lab 2 Auditorium",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com"
  },
  {
    id: "speaker-4",
    name: "Neha Gupta",
    designation: "Founding Engineer & Developer Relations",
    organization: "DevLabs Global",
    shortBio: "Community Builder, Open Source Advocate, and Full-Stack Engineering Lead.",
    fullBio: "Neha Gupta empowers student developer communities worldwide through open source initiatives, hackathons, and developer tooling. She has mentored over 10,000+ student engineers.",
    sessionTopic: "From College Hackathons to Tech Entrepreneurship",
    sessionTime: "13 Oct 2026 • 03:00 PM",
    sessionVenue: "Innovation Lab",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com"
  }
];

export const MOCK_SCHEDULE: ScheduleItem[] = [
  // DAY 1
  {
    id: "sch-1",
    day: "day1",
    time: "09:00 AM - 10:00 AM",
    title: "Opening Ceremony & Registrations",
    venue: "Main Auditorium",
    category: "tech",
    description: "Inaugural address by GEHU leadership, lamp lighting, and NIRVAN '26 keynote.",
    highlight: true
  },
  {
    id: "sch-2",
    day: "day1",
    time: "10:00 AM - 11:00 AM",
    title: "Keynote: Autonomous AI Agents by Dr. Aarav Sharma",
    venue: "Main Auditorium",
    category: "tech",
    speaker: "Dr. Aarav Sharma",
    description: "Opening keynote exploring the future of artificial intelligence in software engineering.",
    highlight: true
  },
  {
    id: "sch-3",
    day: "day1",
    time: "10:00 AM - Onwards",
    title: "HackSprint 4.0 Hackathon Kickoff",
    venue: "Innovation Lab & Lab 1",
    category: "tech",
    eventId: "hacksprint-4",
    description: "24-Hour hackathon problem statements released! Coding sprint begins.",
    highlight: true
  },
  {
    id: "sch-4",
    day: "day1",
    time: "11:00 AM - 04:00 PM",
    title: "CyberShield CTF Competition",
    venue: "Computer Lab 2",
    category: "tech",
    eventId: "cybershield-ctf",
    description: "High-intensity Jeopardy-style cybersecurity flag capture tournament."
  },
  {
    id: "sch-5",
    day: "day1",
    time: "01:00 PM - 02:00 PM",
    title: "Networking Lunch & Refreshments",
    venue: "Food Court & Open Canopy",
    category: "design",
    description: "Relax, recharge, and network with participants, mentors, and sponsors."
  },
  {
    id: "sch-6",
    day: "day1",
    time: "02:00 PM - 03:30 PM",
    title: "UX Innovation Masterclass by Priya Malhotra",
    venue: "Seminar Hall",
    category: "design",
    speaker: "Priya Malhotra",
    description: "Interactive session on micro-interactions, motion design, and UI craftsmanship."
  },
  {
    id: "sch-7",
    day: "day1",
    time: "02:00 PM - 06:00 PM",
    title: "ValoX Arena Esports Qualifiers",
    venue: "Gaming Zone (Seminar Hall 2)",
    category: "esports",
    eventId: "valox-esports",
    description: "Qualifying round matches for 5v5 tactical shooter championship."
  },

  // DAY 2
  {
    id: "sch-8",
    day: "day2",
    time: "08:00 AM - 09:00 AM",
    title: "Hackathon Final Code Freeze",
    venue: "Innovation Lab",
    category: "tech",
    eventId: "hacksprint-4",
    description: "All hackathon code repositories and project demos locked."
  },
  {
    id: "sch-9",
    day: "day2",
    time: "10:00 AM - 01:00 PM",
    title: "Full-Stack AI Workshop",
    venue: "Main Auditorium",
    category: "workshop",
    eventId: "genai-workshop",
    speaker: "Neha Gupta",
    description: "Hands-on building of AI-powered web applications.",
    highlight: true
  },
  {
    id: "sch-10",
    day: "day2",
    time: "11:00 AM - 12:30 PM",
    title: "Zero-Trust Security & Live PenTest by Rohan Varma",
    venue: "Computer Lab 2",
    category: "tech",
    speaker: "Rohan Varma",
    description: "Live cybersecurity attack simulation and defense breakdown."
  },
  {
    id: "sch-11",
    day: "day2",
    time: "02:00 PM - 04:30 PM",
    title: "Quantum Cryptic Treasure Hunt",
    venue: "Open Ground & Campus Wide",
    category: "tech",
    eventId: "quantum-treasure-hunt",
    description: "Campus-wide clue decoding challenge and AR cipher hunt."
  },
  {
    id: "sch-12",
    day: "day2",
    time: "02:00 PM - 05:00 PM",
    title: "ValoX Esports Grand Finale",
    venue: "Seminar Hall Main Stage",
    category: "esports",
    eventId: "valox-esports",
    description: "Live streamed finals with spectator seating and shouting commentary.",
    highlight: true
  },
  {
    id: "sch-13",
    day: "day2",
    time: "05:30 PM - 07:00 PM",
    title: "Closing Ceremony & Prize Distribution",
    venue: "Main Auditorium",
    category: "tech",
    description: "Felicitation of winners, trophies, cash prizes, and closing musical performance!",
    highlight: true
  }
];

export const MOCK_SPONSORS: Sponsor[] = [
  {
    id: "sp-1",
    name: "TechCorp Global",
    tier: "title",
    logoText: "TECHCORP",
    tagline: "Empowering Next-Gen Innovators",
    website: "https://techcorp.example.com"
  },
  {
    id: "sp-2",
    name: "Zeopto Cloud",
    tier: "title",
    logoText: "ZEOPTO",
    tagline: "Ultra-Fast Serverless Computing",
    website: "https://zeopto.example.com"
  },
  {
    id: "sp-3",
    name: "DevLabs",
    tier: "gold",
    logoText: "DEVLABS",
    tagline: "Developer Tooling Suite",
    website: "https://devlabs.example.com"
  },
  {
    id: "sp-4",
    name: "CloudNova",
    tier: "gold",
    logoText: "CLOUDNOVA",
    tagline: "AI Infrastructure Platform",
    website: "https://cloudnova.example.com"
  },
  {
    id: "sp-5",
    name: "lovable.ai",
    tier: "gold",
    logoText: "LOVABLE.AI",
    tagline: "AI Web Generation Engines",
    website: "https://lovable.ai"
  },
  {
    id: "sp-6",
    name: ".XYZ Domains",
    tier: "gold",
    logoText: ".XYZ",
    tagline: "Domains for the Next Generation",
    website: "https://gen.xyz"
  },
  {
    id: "sp-7",
    name: "GitHub Community",
    tier: "community",
    logoText: "GITHUB COMMUNITY",
    tagline: "Where the World Builds Software",
    website: "https://github.com"
  },
  {
    id: "sp-8",
    name: "GDG GEHU",
    tier: "community",
    logoText: "GDG GEHU",
    tagline: "Google Developer Student Group",
    website: "https://gdg.community.dev"
  },
  {
    id: "sp-9",
    name: "HackNest",
    tier: "community",
    logoText: "HACKNEST",
    tagline: "National Student Hacker Network",
    website: "https://hacknest.example.com"
  }
];

export const MOCK_GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Hackathon Night Coding Session",
    year: "NIRVAN '25",
    category: "Hackathon",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
    caption: "Teams working through the midnight hours solving real-world challenges at NIRVAN '25."
  },
  {
    id: "gal-2",
    title: "Robotics & Innovation Arena",
    year: "NIRVAN '25",
    category: "Robotics",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80",
    caption: "Autonomous bot wrestling and obstacle race at GEHU Open Ground."
  },
  {
    id: "gal-3",
    title: "Keynote at Main Auditorium",
    year: "NIRVAN '25",
    category: "Keynote",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80",
    caption: "Packed house of 1,200+ students attending the Tech Keynote address."
  },
  {
    id: "gal-4",
    title: "Esports Arena Championship",
    year: "NIRVAN '24",
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
    caption: "High stakes Valorant tournament grand finale on the big stage screen."
  },
  {
    id: "gal-5",
    title: "Hands-on Workshop Lab",
    year: "NIRVAN '24",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    caption: "Interactive cloud & AI workshop led by industry software mentors."
  },
  {
    id: "gal-6",
    title: "Grand Prize Trophy Felicitation",
    year: "NIRVAN '25",
    category: "Awards",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
    caption: "Winning teams receiving cash prizes and trophies from GEHU dignitaries."
  }
];

export const MOCK_FAQS: FAQItem[] = [
  {
    question: "Who can participate in NIRVAN '26?",
    answer: "NIRVAN '26 is open to all undergraduate and postgraduate students from any recognized college or university. Whether you are in 1st year or final year, you are welcome!",
    category: "general"
  },
  {
    question: "Is there an entry fee for the fest?",
    answer: "General admission to the fest, keynotes, workshops, and exhibition zones is FREE. Specific high-stakes competitive events like the Hackathon or Esports have nominal registration fees as listed on their detail pages.",
    category: "registration"
  },
  {
    question: "Can I participate in multiple events?",
    answer: "Yes! As long as the event schedules do not directly overlap, you can register and participate in multiple hackathons, workshops, and challenges.",
    category: "events"
  },
  {
    question: "How do I reach GEHU Campus, Dehradun?",
    answer: "Graphic Era Hill University is located in Clement Town, Dehradun. It is easily accessible via local city buses, taxis, or auto-rickshaws from Dehradun Railway Station (7 km) and ISBT Bus Terminal (4 km).",
    category: "venue"
  },
  {
    question: "Will accommodation be provided for outstation participants?",
    answer: "Yes, limited hostel accommodation is available on campus for registered outstation hackathon participants on a first-come, first-served basis upon prior request.",
    category: "venue"
  }
];
