/**
 * ============================================================================
 * PORTFOLIO DATA — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Edit any text, links, skills, projects, certifications, or testimonials here
 * without touching layout or component files.
 *
 * CV vs. PROMPT CONFLICTS & RECONCILIATION (CV treated as source of truth):
 * 1. freeCodeCamp Python Certificate Date:
 *    - Prompt stated: (2024)
 *    - CV states: "Scientific Computing with Python, freeCodeCamp (2025)"
 *    -> Resolved using CV: 2025.
 * 2. Prodigy InfoTech Internship Dates:
 *    - Prompt stated: [DATES]
 *    - CV states: "May 2026 – Oct 2026"
 *    -> Resolved using CV: May 2026 – Oct 2026.
 * 3. Cisco Certification Title & Date:
 *    - Prompt stated: "Cisco Introduction to Cybersecurity"
 *    - CV states: "Cisco Introduction to Cybersecurity and Networking Essentials (Nov 2024)"
 *    -> Resolved using CV full title & date.
 * 4. TACSFON LASU General Secretary Dates:
 *    - Prompt stated: "2026/2027 session"
 *    - CV states: "Jun 2026 – Present"
 *    -> Included both: "Jun 2026 – Present (2026/2027 Session)".
 * 5. Ennything AI & CompTIA Security+:
 *    - Mentioned in prompt ("Ennything AI Creative AI training (Nov 2026)",
 *      "CompTIA Security+ (planned)"), not listed on CV. Retained as requested.
 * 6. Additional CV Entries Included:
 *    - Experience: Cyber Security Instructor (GDG on Campus LASU), Cybersecurity
 *      Intern (Redynox, Jul–Aug 2025), Web Development Intern (GAOTek Inc.,
 *      Feb–Jul 2026), WordPress Developer (Bima Maschinen & Zubehör, Jul–Sep 2024),
 *      CAC Registration Expert (DAMOLTIM Global Venture, Jan 2023–May 2025).
 *    - Leadership: Mentorship Core Team Member, GDG on Campus LASU (2026/2027 – Present),
 *      Fresher of the Year, TACSFON LASU (2025).
 *    - Projects: DNS Checker, System Info Tool.
 *    - Skills: C++, Cisco Packet Tracer, Netcat, Burp Suite, Kali Linux, VirtualBox,
 *      Bash, IAM Principles, Vulnerability Assessment, Incident Response.
 *    - Stats: 5+ client websites delivered; 35 mentees trained in Bootcamp 3.0.
 *    - Phone number from CV intentionally excluded per privacy instruction.
 * 7. Attachments:
 *    - Profile photo & CV PDF attached in /public/assets/aistudio/.
 *    - No project screenshots or certificate images were attached; project
 *      `screenshot` and certificate `image` fields are marked as placeholders.
 * ============================================================================
 */

export type ProficiencyLevel = 'Strong' | 'Working knowledge' | 'Learning';

export type ProjectCategory =
  | 'Security'
  | 'AI'
  | 'Backend'
  | 'Web'
  | 'Hackathon';

export interface SkillItem {
  name: string;
  level: ProficiencyLevel;
}

export interface SkillGroup {
  category: string;
  summary: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: 'Security' | 'Development' | 'Leadership' | 'Operations';
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  categories: ProjectCategory[];
  status: string;
  isPlaceholderStatus?: boolean;
  problem: string;
  solution: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  devpostUrl?: string;
  pitchDeckUrl?: string;
  screenshot?: string;
  screenshotPlaceholderLabel?: string;
  accentNote?: string;
}

export interface CertRoadmapItem {
  name: string;
  status: 'Completed' | 'In progress' | 'Planned';
  date: string;
  issuer: string;
  notes: string;
}

export interface PracticePlatformItem {
  name: string;
  focus: string;
  status: string;
  profileUrl?: string;
  isPlaceholder?: boolean;
}

export interface WritingPost {
  id: string;
  series: string;
  title: string;
  summary: string;
  url?: string;
  isPlaceholderUrl?: boolean;
  readTime: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  securityAngle: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'Certification' | 'Hackathon' | 'Award' | 'Training';
  details: string;
  certificateImage?: string;
  credentialUrl?: string;
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface LearningItem {
  topic: string;
  focus: string;
  progress: number; // 0-100 visual estimate for currently learning tracker
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  isPlaceholder: boolean;
}

export const PORTFOLIO_DATA = {
  // Shown by default. Everything else stays in the data and appears under "Show more projects".
  featuredProjectIds: [
    'lasu-compass-ai',
    'tayora-sustain',
    'phishing-susceptibility-study',
    'mulenet',
    'btlo-privilege-escalation',
    'scopely',
  ] as const,
  featuredExperienceIds: [
    'exp-gdg-instructor',
    'exp-prodigy',
    'exp-redynox',
    'exp-codealpha',
  ] as const,

  identity: {
    fullName: 'Timilehin Oyinlola',
    displayBrand: 'Timilehin Oyinlola',
    shortBrand: 'Timilehin',
    tagline: 'Complexity in simplicity.',
    secondaryMotto: 'Never too late.',
    heroLine: 'Building robust backends, then learning to defend them.',
    location: 'Lagos, Nigeria',
    university: 'Lagos State University (LASU)',
    degree: 'B.Sc. Computer Science (2024 – Present)',
    cgpa: '4.91 / 5.00',
    availabilityNote:
      'Open to six-month SIWES cybersecurity or IT networking internships (March – October, Lagos), freelance web builds, and technical collaborations.',
    profilePhoto: '/assets/aistudio/IMG-20261129-WA0067_fd1d3056.jpg',
    cvDownloadPath: '/assets/aistudio/Timilehin_Oyinlola_CV_58d150dc.pdf',
    siteUrl: 'https://timilehin-oyinlola.github.io/',
    typingRoles: [
      'Aspiring Security Engineer',
      'Blue Team & SOC Analyst in training',
      'Secure Backend Developer',
    ],
    heroBadges: ['Google Cybersecurity Certified', '2x Hackathon Winner'],
  },

  links: {
    formEndpoint: '', // [PLACEHOLDER: Formspree or Web3Forms endpoint. Empty = opens visitor's email app]
    email: 'timilehinoyinlola3@gmail.com',
    whatsapp: 'https://wa.me/2348104599093', // Phone number intentionally never printed in UI
    linkedin: 'https://www.linkedin.com/in/timilehin-oyinlola-228296317',
    github: 'https://github.com/timilehin-oyinlola',
    devpost: 'https://devpost.com/timilehinoyinlola3',
    tryhackme: '', // [PLACEHOLDER: Add TryHackMe profile URL — icon hidden while empty]
    twitter: '', // [PLACEHOLDER: Add X/Twitter profile URL — icon hidden while empty]
    portfolio: 'https://timilehin-oyinlola.github.io/',
  },

  about: {
    pullQuote:
      'I come at security as a developer. I want to understand how the code and infrastructure underneath actually work.',
    paragraphs: [
      'I am a Computer Science undergraduate at Lagos State University (LASU) maintaining a 4.91/5.00 CGPA, transitioning decisively from software engineering into cybersecurity. Having built APIs, payment flows, and production websites, I made the deliberate decision to go all-in on defensive security: blue team work, SOC investigation, log analysis, and secure backend design.',
      'Alongside my studies, I run a freelance web development agency that has shipped 5+ live client websites across Nigeria, Germany, and the UK using Django, React, and WordPress. I believe in "complexity in simplicity": designing clean, maintainable systems that eliminate unnecessary surface area—and in "never too late" as a discipline for mastering hard technical domains.',
      'My long-term vision is straightforward: spend the next 10 to 15 years compounding deep technical mastery as a software and security engineer, and then channel that engineering rigour into building and operating resilient businesses across industries as a large-scale entrepreneur.',
    ],
    quickStats: [
      { label: 'Hackathon Wins', value: '2x', context: 'LASU Compass AI & TAYORA SUSTAIN' },
      { label: 'Certification', value: 'Google', context: 'Cybersecurity Certificate (Jul 2026)' },
      { label: 'Client Websites', value: '5+', context: 'Delivered live across NG, DE & UK' },
      { label: 'Mentees Taught', value: '35', context: 'GDG LASU Bootcamp 3.0 Cyber Track' },
    ],
  },

  securityFocus: {
    interests: [
      {
        title: 'Security Engineering',
        description:
          'Hardening Linux hosts, securing REST APIs with JWT/IAM controls, and writing Python automation for defensive workflows.',
      },
      {
        title: 'Network Security',
        description:
          'Packet inspection, TCP/IP troubleshooting, DNS diagnostics, and reconnaissance with Nmap, Netcat, and Wireshark.',
      },
      {
        title: 'Fraud Detection',
        description:
          'Applying data structures and graph analysis concepts to identify coordinated financial abuse and money mule rings.',
      },
      {
        title: 'Phishing & Social Engineering',
        description:
          'Researching human-factor vulnerabilities among university students through Protection Motivation Theory and awareness series.',
      },
      {
        title: 'GRC & Risk Foundations',
        description:
          'Connecting technical controls, documentation, and security governance frameworks studied through Google Cybersecurity & Mastercard simulations.',
      },
    ],
    certRoadmap: [
      {
        name: 'Google Cybersecurity Professional Certificate',
        status: 'Completed',
        date: 'July 2026',
        issuer: 'Google / Coursera',
        notes: 'Foundational SOC operations, Python automation, Linux, SQL, and incident response.',
      },
      {
        name: 'Cisco CCNA (200-301)',
        status: 'In progress',
        date: 'Exam planned early 2027',
        issuer: 'Cisco',
        notes: 'Routing, switching, IP addressing, VLANs, and network security fundamentals using Cisco Packet Tracer.',
      },
      {
        name: 'CompTIA Security+ (SY0-701)',
        status: 'Planned',
        date: 'Roadmap target',
        issuer: 'CompTIA',
        notes: 'Validating enterprise security architecture, GRC, threat management, and security operations.',
      },
    ] as CertRoadmapItem[],
    handsOnPlatforms: [
      {
        name: 'TryHackMe',
        focus: 'Linux fundamentals, network reconnaissance, and SOC Level 1 defensive rooms.',
        status: 'Active practice',
        profileUrl: '', // [PLACEHOLDER: Add TryHackMe URL]
        isPlaceholder: true,
      },
      {
        name: 'Hack The Box',
        focus: 'Enumeration methodology, port analysis, and foundational box walkthroughs.',
        status: 'Active practice',
        profileUrl: '', // [PLACEHOLDER: Add Hack The Box URL]
        isPlaceholder: true,
      },
      {
        name: 'Blue Team Labs Online',
        focus: 'Linux breach investigation, authentication log parsing, and SUID privilege escalation.',
        status: 'Completed write-up',
        profileUrl: '', // [PLACEHOLDER: Add BTLO profile URL]
        isPlaceholder: true,
      },
      {
        name: 'CTFs & Bootcamp Labs',
        focus: '[PLACEHOLDER: Add specific CTF events/rankings] · Led 5 teams through Tier 1 SOC capstone simulations.',
        status: 'Team coaching',
        isPlaceholder: true,
      },
      {
        name: 'VirtualBox Home Lab',
        focus: '[PLACEHOLDER: Add home lab topology details] · Self-hosted test systems running Kali Linux, Nmap, Netcat, and Wireshark.',
        status: 'Self-hosted',
        isPlaceholder: true,
      },
    ] as PracticePlatformItem[],
  },

  skills: [
    {
      category: 'Security & Networking',
      summary: 'Defensive operations, packet inspection, reconnaissance, and security analysis.',
      items: [
        { name: 'Cybersecurity Fundamentals & IAM', level: 'Strong' },
        { name: 'Linux / UNIX & Bash', level: 'Working knowledge' },
        { name: 'Wireshark & Network Traffic Analysis', level: 'Working knowledge' },
        { name: 'Nmap & Netcat Reconnaissance', level: 'Working knowledge' },
        { name: 'Python SSH Log Parsing & Automation', level: 'Strong' },
        { name: 'SOC Simulations & Incident Response', level: 'Working knowledge' },
        { name: 'Phishing & Social Engineering Analysis', level: 'Strong' },
        { name: 'Vulnerability Assessment & Burp Suite', level: 'Working knowledge' },
        { name: 'System Hardening & Encryption', level: 'Working knowledge' },
        { name: 'Cisco Networking & CCNA', level: 'Learning' },
      ],
    },
    {
      category: 'Backend Engineering',
      summary: 'APIs, relational databases, authentication flows, and automation utilities.',
      items: [
        { name: 'Python (Automation & Socket Programming)', level: 'Strong' },
        { name: 'FastAPI', level: 'Strong' },
        { name: 'Flask', level: 'Working knowledge' },
        { name: 'SQLAlchemy & Alembic', level: 'Working knowledge' },
        { name: 'PostgreSQL & SQL', level: 'Working knowledge' },
        { name: 'JWT Authentication & REST APIs', level: 'Working knowledge' },
        { name: 'Django', level: 'Learning' },
        { name: 'C++', level: 'Working knowledge' },
        { name: 'Java', level: 'Learning' },
      ],
    },
    {
      category: 'Frontend & Web Delivery',
      summary: 'Client websites, responsive interfaces, and CMS hardening.',
      items: [
        { name: 'HTML & CSS', level: 'Working knowledge' },
        { name: 'JavaScript', level: 'Working knowledge' },
        { name: 'WordPress & Elementor', level: 'Working knowledge' },
        { name: 'React', level: 'Learning' },
      ],
    },
    {
      category: 'AI Tooling',
      summary: 'Hackathon AI prototyping and AI-assisted engineering workflows.',
      items: [
        { name: 'Building with Gemma', level: 'Working knowledge' },
        { name: 'AI-Assisted Development & Content', level: 'Working knowledge' },
        { name: 'Structured AI Scoping Workflows', level: 'Working knowledge' },
      ],
    },
    {
      category: 'Tools & Environments',
      summary: 'Version control, virtualization, network simulation, and interface design.',
      items: [
        { name: 'Git & GitHub', level: 'Strong' },
        { name: 'VirtualBox & Kali Linux', level: 'Working knowledge' },
        { name: 'Cisco Packet Tracer', level: 'Working knowledge' },
        { name: 'Figma', level: 'Working knowledge' },
      ],
    },
  ] as SkillGroup[],

  experience: [
    {
      id: 'exp-gdg-instructor',
      role: 'Cyber Security Instructor',
      organization: 'Google Developer Groups on Campus LASU',
      location: 'Lagos, Nigeria',
      period: 'Aug 2026 – Nov 2026',
      type: 'Security',
      highlights: [
        'Led the Cybersecurity & Defense Track of Bootcamp 3.0, a 6-week hands-on program for 35 undergraduates.',
        'Designed and taught the curriculum: Linux terminal, networking and Nmap/Wireshark reconnaissance, Python log-parsing automation, incident response, and a Purple Team capstone.',
        'Taught mentees to detect brute-force attacks with Python scripts that parse SSH authentication logs.',
        'Coached five teams through simulated Tier 1 SOC investigations, ending in written reports and live presentations.',
      ],
    },
    {
      id: 'exp-prodigy',
      role: 'Cybersecurity Developer Intern',
      organization: 'Prodigy InfoTech',
      location: 'Remote',
      period: 'May 2026 – Oct 2026',
      type: 'Security',
      highlights: [
        'Analyzed network traffic and system vulnerabilities in virtualized lab environments.',
        'Implemented encryption algorithms and built Python tools for security analysis.',
      ],
    },
    {
      id: 'exp-gaotek',
      role: 'Web Development Intern',
      organization: 'GAOTek Inc.',
      location: 'Remote',
      period: 'Feb 2026 – Jul 2026',
      type: 'Development',
      highlights: [
        'Researched companies and produced AI-assisted web content for the development team.',
      ],
    },
    {
      id: 'exp-codealpha',
      role: 'Python Developer Intern',
      organization: 'CodeAlpha',
      location: 'Remote',
      period: 'Oct 2025 – Jan 2026',
      type: 'Development',
      highlights: [
        'Built Python automation scripts for repetitive administrative and data-processing tasks.',
        'Managed code with Git and GitHub, keeping version control and documentation consistent.',
      ],
    },
    {
      id: 'exp-redynox',
      role: 'Cybersecurity Intern',
      organization: 'Redynox',
      location: 'Remote',
      period: 'Jul 2025 – Aug 2025',
      type: 'Security',
      highlights: [
        'Ran Nmap and Netcat reconnaissance and vulnerability scanning on a self-hosted test system, mapping open ports, services, and devices.',
        'Identified and documented an exploitable open port as the main finding.',
        'Automated routine log parsing with Python.',
      ],
    },
    {
      id: 'exp-bima',
      role: 'WordPress Developer',
      organization: 'Bima Maschinen & Zubehör',
      location: 'Remote (Germany)',
      period: 'Jul 2024 – Sep 2024',
      type: 'Development',
      highlights: [
        'Built and secured WordPress sites for a German machinery dealer, configuring plugins and hardening against common vulnerabilities.',
      ],
    },
    {
      id: 'exp-freelance',
      role: 'Freelance Web Developer',
      organization: 'Own Agency',
      location: 'Lagos / Remote',
      period: 'Ongoing',
      type: 'Development',
      highlights: [
        'Delivered 5+ live client websites using WordPress and Django for businesses and organizations across Nigeria, the UK, the US, and Germany.',
      ],
    },
    {
      id: 'exp-damoltim',
      role: 'CAC Registration Expert',
      organization: 'DAMOLTIM Global Venture',
      location: 'Nigeria',
      period: 'Jan 2023 – May 2025',
      type: 'Operations',
      highlights: [
        'Managed business registration documentation and compliance filings with precision.',
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: 'lasu-compass-ai',
      title: 'LASU Compass AI',
      categories: ['AI', 'Backend', 'Hackathon'],
      status: '1st Place Winner',
      problem:
        'University students struggle to navigate fragmented administrative procedures such as SIWES onboarding, clearance workflows, and transcript requests.',
      solution:
        'Built the backend for an AI campus assistant featuring a guided procedures directory and an automated PDF letter generator during a 4-hour sprint with Team Pilot at GDGoC LASU "Build with Gemma".',
      stack: ['Python', 'FastAPI', 'Gemma AI', 'PDF Generation'],
      liveUrl: 'https://lasu-compass.vercel.app',
      githubUrl: '', // [PLACEHOLDER: Add GitHub repo URL]
      screenshotPlaceholderLabel: 'Campus Assistant & PDF Generator Preview',
      accentNote: 'GDGoC LASU Build with Gemma · 1st Place',
    },
    {
      id: 'tayora-sustain',
      title: 'TAYORA SUSTAIN',
      categories: ['Backend', 'Hackathon'],
      status: 'Hackathon Winner',
      problem:
        'Textile waste often ends up in landfills due to a lack of structured collection, inventory tracking, and e-commerce workflows for upcycled goods.',
      solution:
        'Engineered the complete backend for a climate/sustainability platform that turns waste clothes into bags and products—implementing JWT auth, relational data models, migrations, media storage, and production cloud deployment.',
      stack: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'JWT', 'Cloudinary', 'Render', 'Neon'],
      liveUrl: 'https://tayorasustain.tiiny.site',
      githubUrl: '', // [PLACEHOLDER: Add GitHub repo URL]
      screenshotPlaceholderLabel: 'Climate & Upcycling Platform Architecture',
      accentNote: 'Full Backend Architecture · Winner',
    },
    {
      id: 'mulenet',
      title: 'MuleNet',
      categories: ['Security', 'AI', 'Hackathon'],
      status: 'Concept',
      isPlaceholderStatus: true, // Prompt gave [CONCEPT / PROTOTYPE / FINALIST] — defaulted neutrally to Concept
      problem:
        'Traditional rule-based fraud filters miss coordinated money mule networks that split illicit transfers across linked accounts.',
      solution:
        'Designed a graph-AI fraud detection concept for Track 5 (Combating Digital Fraud and Financial Crime) of the Zenith Bank Zecathon 6.0 Hackathon to surface suspicious transfer rings.',
      stack: ['Graph AI', 'Fraud Detection', 'Python', 'Security Analytics'],
      githubUrl: '', // [PLACEHOLDER: Add MuleNet GitHub repo URL]
      pitchDeckUrl: '', // [PLACEHOLDER: Add MuleNet pitch deck URL]
      screenshotPlaceholderLabel: 'Graph Fraud Ring Detection Concept',
      accentNote: 'Zenith Bank Zecathon 6.0 · Track 5',
    },
    {
      id: 'scopely',
      title: 'Scopely',
      categories: ['AI', 'Hackathon'],
      status: 'Submitted',
      problem:
        'Early-stage builders often jump into coding without clear user personas, problem boundaries, or MVP scope.',
      solution:
        'Built solo for Devpost "Build With AI: Basics": an AI scoping tool that interviews a founder about a rough idea and outputs a structured scope document (audience, problem, MVP features) as PDF or Markdown.',
      stack: ['Python', 'AI Workflows', 'PDF / Markdown Export'],
      liveUrl: '', // [PLACEHOLDER: Add Scopely demo URL]
      devpostUrl: '', // [PLACEHOLDER: Add Scopely Devpost submission URL]
      githubUrl: '', // [PLACEHOLDER: Add Scopely GitHub repo URL]
      screenshotPlaceholderLabel: 'AI Product Scope Interviewer',
      accentNote: 'Devpost Build With AI: Basics · Solo',
    },
    {
      id: 'phishing-susceptibility-study',
      title: 'Phishing & Social Engineering Susceptibility Study',
      categories: ['Security'],
      status: 'Research Study',
      problem:
        'Campus populations face escalating phishing and social engineering campaigns with limited empirical data on behavioural drivers.',
      solution:
        'LASU final-year research project ("Assessing the Susceptibility of University Students to Phishing and Social Engineering Attacks") conducted by a 5-person team surveying 101 respondents, framed with Protection Motivation Theory.',
      stack: ['Security Research', 'Protection Motivation Theory', 'Survey Analysis', 'Social Engineering'],
      screenshotPlaceholderLabel: '101-Respondent Campus Threat Survey',
      accentNote: 'LASU Research · 101 Respondents',
    },
    {
      id: 'btlo-privilege-escalation',
      title: 'btlo-privilege-escalation',
      categories: ['Security'],
      status: 'Write-up',
      problem:
        'Tracing lateral movement and privilege escalation across compromised Linux hosts requires disciplined log correlation.',
      solution:
        'Blue Team Labs Online incident response investigation and write-up dissecting Linux authentication/system logs to reconstruct the attack path and SUID privilege escalation.',
      stack: ['Linux Logs', 'SUID Escalation', 'Incident Response', 'Blue Team'],
      githubUrl: '', // [PLACEHOLDER: Add btlo-privilege-escalation GitHub repo URL]
      screenshotPlaceholderLabel: 'BTLO Linux Forensics Write-Up',
      accentNote: 'Blue Team Labs Online',
    },
    {
      id: 'dns-checker',
      title: 'DNS Checker',
      categories: ['Security', 'Backend'],
      status: 'Completed',
      problem:
        'Quickly diagnosing DNS misconfigurations and domain propagation anomalies without switching across fragmented CLI utilities.',
      solution:
        'Developed a Python utility for automated domain analysis and DNS troubleshooting.',
      stack: ['Python', 'DNS', 'Networking', 'CLI'],
      githubUrl: '', // [PLACEHOLDER: Add DNS Checker repo URL]
      screenshotPlaceholderLabel: 'Domain & DNS Diagnostic Utility',
    },
    {
      id: 'system-info-tool',
      title: 'System Info Tool',
      categories: ['Security', 'Backend'],
      status: 'Completed',
      problem:
        'Monitoring host diagnostics and network socket state across environments with a lightweight native interface.',
      solution:
        'Built a cross-platform system monitor using Python, Socket programming, and Tkinter.',
      stack: ['Python', 'Socket Programming', 'Tkinter', 'Systems'],
      githubUrl: '', // [PLACEHOLDER: Add System Info Tool repo URL]
      screenshotPlaceholderLabel: 'Cross-Platform Socket & Host Monitor',
    },
    {
      id: 'crudewatch',
      title: 'CrudeWatch',
      categories: ['Backend'],
      status: 'Open Source',
      problem:
        'Motorists lacked reliable, location-aware visibility into fuel availability and station pricing.',
      solution:
        'Created an open-source, location-based fuel tracker backed by Flask, SQLAlchemy, and PostgreSQL.',
      stack: ['Python', 'Flask', 'SQLAlchemy', 'PostgreSQL'],
      githubUrl: '', // [PLACEHOLDER: Add CrudeWatch GitHub repo URL]
      screenshotPlaceholderLabel: 'Open-Source Fuel Tracker API',
    },
    {
      id: 'djangoforgeai',
      title: 'DjangoForgeAI v1.2.7',
      categories: ['Backend', 'AI'],
      status: 'Completed',
      problem:
        'Bootstrapping consistent Django project boilerplate slows down rapid prototyping cycles.',
      solution:
        'Built a Django automation/scaffolding project during #100DaysOfCode to streamline structured backend generation.',
      stack: ['Python', 'Django', 'Automation'],
      githubUrl: '', // [PLACEHOLDER: Add DjangoForgeAI repo URL]
      screenshotPlaceholderLabel: 'Django Project Scaffolding Tool',
    },
    {
      id: 'payroll-tax-system',
      title: 'Employee Payroll & Tax Calculation System',
      categories: ['Backend'],
      status: 'Completed',
      problem:
        'Manual payroll deduction and tax calculations introduce errors in small-team accounting.',
      solution:
        'Collaborated on a Java GUI desktop application automating employee payroll computation and tax deductions.',
      stack: ['Java', 'Desktop GUI', 'Payroll Logic'],
      githubUrl: '', // [PLACEHOLDER: Add Java Payroll repo URL]
      screenshotPlaceholderLabel: 'Java Payroll & Tax Desktop GUI',
    },
    {
      id: 'booksbypearlb',
      title: 'booksbypearlb.com',
      categories: ['Web', 'Backend'],
      status: 'Live Client Build',
      problem:
        'A UK-based independent author needed a direct-to-reader digital bookstore with controlled distribution and custom manual payment verification.',
      solution:
        'Built a production Django e-commerce storefront featuring PDF DRM protection and custom manual payment approval workflows.',
      stack: ['Django', 'Python', 'PDF DRM', 'E-Commerce'],
      liveUrl: 'https://booksbypearlb.com',
      screenshotPlaceholderLabel: 'UK Author Digital Bookstore',
    },
    {
      id: 'primecare-eko',
      title: 'Primecare / Eko Caregivers Training Academy',
      categories: ['Web'],
      status: 'Live Client Build',
      problem:
        'A residential care and rehabilitation centre needed an accessible web presence covering both elder care services and caregiver academy admissions.',
      solution:
        'Designed and shipped a clear, responsive service and training website tailored to families and prospective students.',
      stack: ['Web Development', 'Responsive UI', 'CMS'],
      liveUrl: 'https://primecarerehabilitation.com.ng',
      screenshotPlaceholderLabel: 'Care Centre & Training Academy Portal',
    },
    {
      id: 'bima-maschinen',
      title: 'Bima Maschinen & Zubehör',
      categories: ['Web'],
      status: 'Live Client Build',
      problem:
        'A German machinery dealer required a fast, secure catalog website protected against common CMS exploits.',
      solution:
        'Built and hardened the WordPress/Elementor site remotely, auditing plugins and locking down administrative attack surfaces.',
      stack: ['WordPress', 'Elementor', 'CMS Hardening'],
      liveUrl: 'https://bima-maschinen.de',
      screenshotPlaceholderLabel: 'German Machinery Catalog & Hardening',
    },
    {
      id: 'rccg-revival-center',
      title: 'RCCG Revival Center Texas',
      categories: ['Web'],
      status: 'Live Client Build',
      problem:
        'A growing congregation in Texas needed modern visual iterations and clear event/ministry navigation.',
      solution:
        'Delivered a React church website across multiple redesign iterations focused on clarity, mobile usability, and fast loading.',
      stack: ['React', 'JavaScript', 'Responsive Design'],
      liveUrl: 'https://rccgrevivalcenter.org',
      screenshotPlaceholderLabel: 'React Church Platform Redesign',
    },
    {
      id: 'diagnostic-analysis-systems',
      title: 'Diagnostic & Analysis Systems',
      categories: ['Backend', 'Security'],
      status: 'In progress',
      isPlaceholderStatus: true,
      problem:
        '[PLACEHOLDER: Describe the problem statement for Diagnostic & Analysis Systems.]',
      solution:
        '[PLACEHOLDER: Describe the architecture, implementation details, and outcome for Diagnostic & Analysis Systems.]',
      stack: ['Python', 'Analysis'],
      screenshotPlaceholderLabel: 'Placeholder — Project Details Pending',
    },
  ] as ProjectItem[],

  writing: {
    seriesName: 'Everyday Cybersecurity',
    seriesDescription:
      'A 30-day faceless LinkedIn series translating practical security concepts—passwords, phishing, MFA, network hygiene, and social engineering—for everyday non-technical readers.',
    posts: [
      {
        id: 'post-01',
        series: 'Everyday Cybersecurity',
        title: '[PLACEHOLDER: Day 01 — Add exact LinkedIn post title]',
        summary: 'Demystifying why reuse of a single password turns one breach into multiple account takeovers.',
        url: '', // [PLACEHOLDER: Add LinkedIn post URL]
        isPlaceholderUrl: true,
        readTime: '2 min read',
      },
      {
        id: 'post-02',
        series: 'Everyday Cybersecurity',
        title: '[PLACEHOLDER: Day 07 — Add exact LinkedIn post title]',
        summary: 'How urgency cues and lookalike sender domains trick smart people into clicking phishing links.',
        url: '', // [PLACEHOLDER: Add LinkedIn post URL]
        isPlaceholderUrl: true,
        readTime: '3 min read',
      },
      {
        id: 'post-03',
        series: 'Everyday Cybersecurity',
        title: '[PLACEHOLDER: Day 15 — Add exact LinkedIn post title]',
        summary: 'Why SMS OTPs are better than nothing, and why authenticator apps or passkeys raise the bar.',
        url: '', // [PLACEHOLDER: Add LinkedIn post URL]
        isPlaceholderUrl: true,
        readTime: '2 min read',
      },
      {
        id: 'post-04',
        series: 'Everyday Cybersecurity',
        title: '[PLACEHOLDER: Day 30 — Add exact LinkedIn post title]',
        summary: 'Closing the 30-day series with a realistic personal security checklist anyone can apply in 15 minutes.',
        url: '', // [PLACEHOLDER: Add LinkedIn post URL]
        isPlaceholderUrl: true,
        readTime: '3 min read',
      },
    ] as WritingPost[],
    notesArea: [
      {
        id: 'note-btlo',
        title: 'BTLO Linux Log Analysis & SUID Privilege Escalation',
        category: 'Incident Response Note',
        summary: 'Tracing attacker persistence and SUID binary abuse through auth and system logs.',
        url: '', // [PLACEHOLDER: Add write-up URL]
      },
      {
        id: 'note-ssh',
        title: 'Parsing SSH Authentication Logs for Brute-Force Signals',
        category: 'Blue Team Automation',
        summary: 'Curriculum notes from GDG LASU Bootcamp 3.0 on automating failed-login detection in Python.',
        url: '', // [PLACEHOLDER: Add GitHub/Gist write-up URL]
      },
    ],
  },

  services: [
    {
      index: '01',
      title: 'Business Websites & Landing Pages',
      description:
        'Clean, mobile-first sites built to convert visitors and establish credibility for growing brands and institutions.',
      securityAngle: 'Secure-by-default headers, HTTPS enforcement, and minimal plugin attack surface.',
    },
    {
      index: '02',
      title: 'E-Commerce & Digital Storefronts',
      description:
        'Custom storefronts with inventory workflows, digital asset delivery, and tailored checkout/payment flows.',
      securityAngle: 'Protected asset routes, input validation, and hardened authentication controls.',
    },
    {
      index: '03',
      title: 'Custom Web Apps & Backends',
      description:
        'RESTful APIs, dashboards, and full-stack platforms engineered with FastAPI, Django, Flask, PostgreSQL, and React.',
      securityAngle: 'Role-based access control, JWT lifecycle hygiene, and parameterized queries.',
    },
    {
      index: '04',
      title: 'Website Redesigns & Maintenance',
      description:
        'Modernizing outdated interfaces, fixing slow templates, and keeping production sites reliable over time.',
      securityAngle: 'Dependency updates, WordPress hardening, backup verification, and uptime checks.',
    },
    {
      index: '05',
      title: 'Security Hardening & Awareness Content',
      description:
        'Practical security reviews for small web teams alongside clear educational content for non-technical staff.',
      securityAngle: 'Vulnerability hygiene, phishing readiness, and plain-English defensive training.',
    },
  ] as ServiceItem[],

  achievements: [
    {
      id: 'ach-google-cyber',
      title: 'Google Cybersecurity Professional Certificate',
      issuer: 'Google',
      date: 'July 2026',
      category: 'Certification',
      details: 'Completed 8-course professional track covering Linux, SQL, Python security automation, SIEM/SOC workflows, and incident response.',
      certificateImage: '', // [PLACEHOLDER: Attach certificate image path]
      credentialUrl: '', // [PLACEHOLDER: Add Credly/Coursera verification URL]
    },
    {
      id: 'ach-tayora',
      title: 'Hackathon Winner — TAYORA SUSTAIN',
      issuer: 'Hackathon',
      date: '2026',
      category: 'Hackathon',
      details: 'Built the full FastAPI/PostgreSQL backend with JWT authentication for an upcycling & climate sustainability platform.',
    },
    {
      id: 'ach-lasu-compass',
      title: '1st Place Winner — Build with Gemma Hackathon',
      issuer: 'GDGoC LASU',
      date: '2026',
      category: 'Hackathon',
      details: 'Built LASU Compass AI backend in a 4-hour sprint with Team Pilot, winning 1st place.',
    },
    {
      id: 'ach-ennything-ai',
      title: 'Creative AI Training',
      issuer: 'Ennything AI',
      date: 'Nov 2026',
      category: 'Training',
      details: 'Hands-on training in creative and practical AI tooling workflows.',
      certificateImage: '', // [PLACEHOLDER: Attach certificate image path]
    },
    {
      id: 'ach-mastercard',
      title: 'Mastercard Cybersecurity Job Simulation',
      issuer: 'Forage',
      date: '2025',
      category: 'Certification',
      details: 'Completed simulated security awareness and phishing defense tasks modelled on enterprise SOC workflows.',
      certificateImage: '', // [PLACEHOLDER: Attach certificate image path]
    },
    {
      id: 'ach-fcc-python',
      title: 'Scientific Computing with Python',
      issuer: 'freeCodeCamp',
      date: '2025', // Reconciled from CV (prompt stated 2024; CV states 2025)
      category: 'Certification',
      details: 'Verified Python fundamentals, data structures, networking/socket basics, and algorithmic problem solving.',
      certificateImage: '', // [PLACEHOLDER: Attach certificate image path]
    },
    {
      id: 'ach-fresher-year',
      title: 'Fresher of the Year',
      issuer: 'TACSFON LASU',
      date: '2025',
      category: 'Award',
      details: 'Recognized for leadership, academic excellence, and early community contribution.',
    },
    {
      id: 'ach-cisco',
      title: 'Introduction to Cybersecurity and Networking Essentials',
      issuer: 'Cisco Networking Academy',
      date: 'Nov 2024',
      category: 'Certification',
      details: 'Core networking concepts, threat landscapes, and defensive security principles.',
      certificateImage: '', // [PLACEHOLDER: Attach certificate image path]
    },
  ] as AchievementItem[],

  leadership: [
    {
      id: 'lead-tacsfon',
      role: 'General Secretary',
      organization: 'TACSFON LASU',
      period: 'Jun 2026 – Present (2026/2027 Session)',
      description:
        'Administrative head of an association of roughly 150 computer science students, overseeing records, official communications, and executive operations.',
      highlights: [
        'Manage official correspondence, governance records, and cross-team coordination.',
        'Plan and execute flagship chapter events including the annual executive retreat.',
      ],
    },
    {
      id: 'lead-gdg-mentor',
      role: 'Lead Cybersecurity Mentor & Instructor (Bootcamp 3.0)',
      organization: 'GDG on Campus LASU',
      period: 'Aug 2026 – Nov 2026',
      description:
        'Architected and delivered a 6-week hands-on Cybersecurity & Defense track for 35 undergraduate learners.',
      highlights: [
        'Covered Linux terminal, Nmap/Wireshark recon, Python SSH log parsing, and Tier 1 SOC simulations.',
        'Mentored 5 student teams through Purple Team investigations and live technical presentations.',
      ],
    },
    {
      id: 'lead-gdg-core',
      role: 'Mentorship Core Team Member',
      organization: 'GDG on Campus LASU',
      period: '2026/2027 Session – Present',
      description:
        'Designing structured learning pathways and coordinating technical mentorship sessions across the student developer chapter.',
      highlights: [
        'Shape curriculum tracks and peer-learning workshops for incoming student builders.',
      ],
    },
  ] as LeadershipItem[],

  currentlyLearning: [
    { topic: 'Linux Administration & Hardening', focus: 'Permissions, systemd, log auditing & bash scripting', progress: 78 },
    { topic: 'Git & Collaborative Workflows', focus: 'Branching strategies, rebasing & clean commit history', progress: 85 },
    { topic: 'CCNA (200-301)', focus: 'Routing, VLANs, subnetting & Cisco Packet Tracer labs', progress: 60 },
    { topic: 'SQL & Relational Modeling', focus: 'Query optimization, PostgreSQL & security log querying', progress: 75 },
    { topic: 'FastAPI & Backend Security', focus: 'Async APIs, OAuth2/JWT hardening & rate limiting', progress: 82 },
    { topic: 'CompTIA Security+ Prep', focus: 'GRC, threat architecture & security operations', progress: 45 },
  ] as LearningItem[],

  testimonials: [
    {
      id: 'test-1',
      quote:
        '[PLACEHOLDER TESTIMONIAL] Replace this with a real client quote describing the website project scope, communication speed, and measurable outcome after launch.',
      author: 'Client Name [Placeholder]',
      role: 'Founder / Director',
      organization: 'Client Organization',
      isPlaceholder: true,
    },
    {
      id: 'test-2',
      quote:
        '[PLACEHOLDER TESTIMONIAL] Replace this with feedback from a GDG on Campus LASU Bootcamp 3.0 mentee or fellow hackathon teammate.',
      author: 'Mentee / Collaborator [Placeholder]',
      role: 'Bootcamp 3.0 Participant',
      organization: 'GDG on Campus LASU',
      isPlaceholder: true,
    },
    {
      id: 'test-3',
      quote:
        '[PLACEHOLDER TESTIMONIAL] Replace this with a quote from an international freelance client (e.g., Bima Maschinen & Zubehör or booksbypearlb.com).',
      author: 'International Client [Placeholder]',
      role: 'Business Owner',
      organization: 'Agency Client',
      isPlaceholder: true,
    },
  ] as TestimonialItem[],
};

export const PLACEHOLDER_INVENTORY = [
  'Links: TryHackMe profile URL (currently hidden until provided)',
  'Links: X / Twitter profile URL (currently hidden until provided)',
  'Stats & Practice: Exact CTF event names/rankings and VirtualBox home lab topology notes',
  'Projects: GitHub repository URLs for LASU Compass AI, TAYORA SUSTAIN, MuleNet, Scopely, btlo-privilege-escalation, DNS Checker, System Info Tool, CrudeWatch, DjangoForgeAI v1.2.7, and Employee Payroll & Tax System',
  'Projects: MuleNet pitch deck URL and confirmation of status (currently set neutrally to "Concept")',
  'Projects: Scopely live demo URL and Devpost submission URL',
  'Projects: Diagnostic & Analysis Systems description, tech stack, and links (currently marked "In progress")',
  'Images: Project screenshots and certificate scan images (only profile photo and CV PDF were attached)',
  'Writing: Exact post titles and LinkedIn URLs for the 30-day "Everyday Cybersecurity" series and security notes',
  'Testimonials: 3 real client / mentee quotes replacing the clearly marked placeholder entries',
];
