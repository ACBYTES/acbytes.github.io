import type { IllustrationKind } from "@/components/shared/illustrations"
import type { StoryStep } from "@/components/shared/sticky-story"

export interface ProjectDetail {
  topic: string
  description: string
  technicalPoints: string[]
  codeExample?: string
}

/** The client-facing story. Qualitative statements only, drawn from the delivered work. */
export interface ProjectStory {
  headline: string
  industry: string
  summary: string
  challenge: string
  delivered: string[]
  impact: string[]
  illustration: IllustrationKind
  /** Owner-approved figures. */
  stats?: Array<{ value: string; label: string }>
  ecosystem?: ProjectEcosystem
  capabilities?: StoryStep[]
  audiences?: Array<{ title: string; body: string }>
  partnership?: { title: string; body: string }
}

export interface ProjectEcosystem {
  title: string
  body: string
  /** Six modules, placed left column then right column. */
  modules: Array<{ icon: string; label: string }>
}

export interface Project {
  slug: string
  title: string
  story: ProjectStory
  href?: string
  company: string
  description: string
  techStack: string[]
  category: string
  /** Figure carried over from the previous site. Rendered only once `savingsApproved` is true. */
  savings?: string
  savingsApproved?: boolean
  details: ProjectDetail[]
}

export const projectsData: Project[] = [
  {
    slug: "attarteam",
    title: "attarteam.com",
    href: "https://attarteam.com",
    company: "Nima Attar Inc.",
    category: "Team platform",
    description: "A custom business management and professional development platform for a large financial-services organization.",
    techStack: [],
    details: [],
    story: {
      headline: "A digital ecosystem for growing financial organizations",
      industry: "Financial services",
      summary:
        "A custom platform connecting thousands of professionals through centralized training, organizational resources, leadership information and digital business operations.",
      challenge:
        "As the organization grew, training scattered, information became hard to keep current, and leaders struggled to keep everyone aligned. Off-the-shelf tools each solved one piece, and none of them fit how the organization works.",
      delivered: [
        "A private member portal that brings tools and resources together",
        "A training environment with protected video and controlled access",
        "A searchable leadership directory with professional profiles",
        "Recruitment and licensing counters for the people who need them",
        "Reusable digital forms and submissions",
        "Central tools for administrators to manage it all",
      ],
      impact: [
        "Members, leaders and administrators share one consistent place",
        "Valuable training material stays with its intended audience",
        "Experience and achievement across the organization are easy to discover",
        "New capabilities are added without starting over on new software",
      ],
      illustration: "organization",
      stats: [
        { value: "2K+", label: "active users" },
        { value: "10K+", label: "logins every month" },
      ],
      ecosystem: {
        title: "One private environment. Every part of the organization.",
        body: "The member portal opens into everything a large professional team relies on, with each person reaching what their role allows.",
        modules: [
          { icon: "training", label: "Training" },
          { icon: "video", label: "Protected video" },
          { icon: "leadership", label: "Leadership" },
          { icon: "growth", label: "Growth metrics" },
          { icon: "forms", label: "Digital forms" },
          { icon: "admin", label: "Administration" },
        ],
      },
      capabilities: [
        {
          title: "Centralized business operations",
          problem: "One workspace for the whole organization",
          body: "Members find tools, resources and information in a single private environment, instead of across unrelated systems. New capabilities join the same place.",
          gains: ["One destination", "Consistent experience", "Ready to expand"],
          illustration: "organization",
        },
        {
          title: "Professional training",
          problem: "Knowledge that reaches the right people",
          body: "Training is organized into structured resources and private video, with access tied to eligibility, prerequisites and completion. The material the organization invests in stays protected.",
          gains: ["Structured learning", "Private video", "Controlled access"],
          illustration: "training",
        },
        {
          title: "Leadership and team visibility",
          problem: "The people behind the organization",
          body: "A directory of leaders to search, filter and explore, with career stories, languages, licensed regions and achievements. Members discover experience they can learn from.",
          gains: ["Searchable profiles", "Career stories", "Stronger connections"],
          illustration: "directory",
        },
        {
          title: "Growth and performance insights",
          problem: "A clearer view of expansion",
          body: "Selected recruitment and licensing counters are presented to the appropriate people, so growth across the organization is easier to see.",
          gains: ["Recruitment counters", "Licensing counters", "Shared visibility"],
          illustration: "growth",
        },
        {
          title: "Digital forms and administration",
          problem: "Structure for everyday processes",
          body: "Reusable forms and submissions give processes structure, and administrators manage content, access and resources from one place.",
          gains: ["Reusable forms", "Central management", "Consistent processes"],
          illustration: "forms",
        },
      ],
      audiences: [
        { title: "Team members", body: "Training, resources and organizational information in one place." },
        { title: "Leaders", body: "Greater professional visibility and the information to develop their teams." },
        { title: "Administrators", body: "Central tools to manage resources and support daily processes." },
        { title: "Management", body: "Visibility, consistency and a foundation for what comes next." },
      ],
      partnership: {
        title: "Built once. Evolving ever since.",
        body: "The platform runs in production while we keep improving it, refining how it works and adding new capabilities. As the organization changes, the platform changes with it.",
      },
    },
  },
  {
    slug: "paragon-professionals",
    title: "ParagonProfessionals.ca",
    story: {
      headline: "One home for a growing advisory team",
      industry: "Financial services",
      summary: "A single platform where advisors train, track their progress and complete licensing, while leadership sees how the team is doing.",
      challenge: "Licensing paperwork, daily reporting and team coordination depended on repetitive manual work. Administrators fed data in by hand, and advisors filled in forms that could have prepared themselves.",
      delivered: [
        "A private training library that protects the firm's content while keeping it easy to reach",
        "Guided licensing, with documents prepared from information the firm already holds",
        "Progress views and reports for advisors, team leaders and administrators",
        "Event registration, ticketing and payments managed in the same place",
        "Daily reports gathered and processed automatically",
      ],
      impact: [
        "Administrators no longer feed daily report data in by hand",
        "Licensing documents are prepared from information the firm already holds",
        "Leadership can see where each application and each team member stands",
        "Staff manage content, roles and settings without waiting on a developer",
      ],
      illustration: "portal",
    },
    href: "https://paragonprofessionals.ca",
    company: "Boushehri Financial Consulting",
    description:
      "A robust platform supporting over 1,000 users at Boushehri Financial Consulting, designed to streamline operations, enhance content management, and track team progress.",
    techStack: ["C#", ".NET Core", "SQL Server", "Javascript", "JQuery", "HTML"],
    category: "Front/Back Office Platforms",
    savings: "15 hours/day",
    savingsApproved: false,
    details: [
      {
        topic: "Collaboration & Communication",
        description: "Successfully communicated workflows and ideas with non-technical stakeholders and administration teams, translating their needs into practical technical solutions.",
        technicalPoints: [
          "Led discovery sessions with administrative teams to translate daily workflows into structured technical requirements.",
          "Designed low-friction interfaces and dashboards that reflect non-technical user feedback and usage habits.",
          "Created internal documentation and visual flowcharts to communicate system behavior to stakeholders without technical jargon.",
          "Built configurable tools that allow non-developers to manage roles, content, and settings without engineering involvement.",
          "Used prototypes and wireframes during early-stage planning to align expectations between developers and business leaders.",
          "Maintained consistent feedback loops with end-users, ensuring rapid iteration and adoption of new features."
        ],
      },
      {
        topic: "Content Security & Accessibility",
        description:
          "Built a secure HLS-like video streaming system and a video library to prevent unauthorized downloads, ensuring content privacy and controlled access.",
        technicalPoints: [
          "Developed a token-secured video delivery system simulating HLS streaming to prevent direct download and unauthorized sharing.",
          "Integrated user role-based access to control who can view, manage, or contribute video content across different teams.",
          "Added watermark overlays tied to each user’s identity to deter screen recording and unauthorized redistribution.",
        ],
      },
      {
        topic: "Automation & Tracking",
        description: "Automated governmental licensing processes with detailed progress trackers, document generators, and reports, saving advisors hours on repetitive tasks.",
        technicalPoints: [
          "Developed dynamic editors to create government licensing documents based on advisor and client data.",
          "Integrated workflow automation with task triggers and due-date tracking for each licensing stage.",
          "Built custom PDF generators using data-driven templates to eliminate manual document preparation.",
          "Implemented status tracking for every application, ensuring accountability and real-time visibility.",
          "Designed role-based dashboards showing licensing progress, pending actions, and document readiness.",
          "Created exportable reports with filters by advisor, region, and status to support data-driven decisions."
        ],
      },
      {
        topic: "Optimization & Performance",
        description: "Utilized IMemoryCache to reduce repetitive SQL calls and calculations, improving system performance and scalability. Developed custom C# attributes to streamline SQL operations and enhance database efficiency.",
        technicalPoints: [
          "Implemented async/await patterns throughout the application to support high-concurrency scenarios.",
          "Used IMemoryCache and custom cache invalidation strategies to reduce redundant SQL calls and improve response times.",
          "Integrated JWT-based authentication with built-in rate limiting to secure endpoints and prevent abuse.",
          "Developed custom C# attributes for mapping SQL queries and models, significantly reducing boilerplate and improving maintainability."
        ],
      },
      {
        topic: "Team Management",
        description: "Developed role-based access systems for career progression, interactive admin panels for real-time team insights, and tools for event ticketing, RSVP, and payment handling.",
        technicalPoints: [
          "Implemented real-time team updates and admin alerts for immediate feedback and coordination.",
          "Built a drag-and-drop interface and document handling for non-technical users.",
          "Designed responsive, paginated data tables with virtual scrolling to support thousands of records without performance loss.",
          "Developed dynamic role-based access control (RBAC) to enable career-based permission tiers and internal progression visibility.",
          "Added self-serve tools for team leaders to manage event RSVPs, ticketing, and payment tracking with exportable reports."
        ],
      },
      {
        topic: "Technical Innovations",
        description: "Created JSON-to-property JavaScript libraries for dynamic UI updates and implemented SMTP email systems for seamless communication with team members.",
        technicalPoints: [
          "Developed a custom JavaScript library that maps JSON data directly to UI components, enabling highly dynamic and reusable front-end experiences.",
          "Created a modular SMTP email service in .NET with templated messaging for system alerts, onboarding flows, and user engagement.",
          "Engineered low-code UI definitions driven by backend data models to allow for scalable page rendering without rewriting front-end logic.",
          "Designed internal debugging tools that expose structured logs, event states, and user actions to reduce troubleshooting time.",
          "Introduced dev-time productivity boosters like code generation scripts and reusable C# annotations to cut down boilerplate."
        ],
      },
      {
        topic: "Background Services",
        description: "Eliminated manual data-feeding of the administration team, by implementing required background services to retrieve and process all reports automatically on a daily basis.",
        technicalPoints: [
          "Created scheduled background services using `IHostedService` to automate daily report generation and delivery.",
          "Integrated with third-party APIs and internal databases to pull, normalize, and consolidate data without manual intervention.",
          "Implemented retry policies and failover handling to ensure background tasks complete even in unstable network conditions.",
          "Generated and cached daily reports in various formats with minimal processing delay.",
          "Built an admin interface for viewing background task status, last run timestamps, and triggering manual reruns if needed."
        ],
      }
    ],
  },
  {
    slug: "moneyex",
    title: "MoneyEX.ca",
    story: {
      headline: "A currency exchange that is easier to choose",
      industry: "Currency exchange",
      summary: "A customer-facing website that makes comparing rates simple, backed by tools that let the team run it themselves.",
      challenge: "Exchange customers want to compare rates quickly before they commit. MoneyEX needed a site that made that comparison effortless and gave its own team the tools to manage what customers see.",
      delivered: [
        "A distinctive public website built around the customer's decision",
        "Rate comparison tools for clients",
        "Administration tools for the MoneyEX team",
      ],
      impact: [
        "Clients compare exchange rates more easily",
        "The team manages the site through its own administration tools",
        "A stronger first impression for people choosing where to exchange",
      ],
      illustration: "website",
    },
    href: "https://moneyex.ca",
    company: "MoneyEX Inc.",
    description: "An eye-catching website with numerous administration and comparison tools, that successfully increased the sales and eased the rate comparison for MoneyEX exchange clients.",
    techStack: ["C#", "ASP.NET Razor", "MS-SQL"],
    category: "Website & Admin Platform",
    savings: "5× more leads",
    savingsApproved: false,
    details: [
    ],
  },
  {
    slug: "admin-assistance",
    title: "Admin Assistance Master App",
    story: {
      headline: "A back office with the busywork taken out",
      industry: "Financial services",
      summary: "Five connected tools that handle the checks, leaderboards and reports an admin team used to assemble by hand.",
      challenge: "Every day the administrative team repeated the same licensing checks, contest standings and milestone tracking, much of it by moving information between websites that do not talk to each other.",
      delivered: [
        "Daily licensing checks that run from one screen",
        "Contest leaderboards and milestone tracking produced automatically",
        "Information gathered from outside websites without manual copying",
        "Validation and alerts that surface missing or incorrect data",
        "Hands-on onboarding, written guides and weekly feedback rounds",
      ],
      impact: [
        "The team has more room for strategic priorities",
        "Fewer opportunities for manual errors in routine work",
        "Faster, more dependable reports",
        "Staff can adjust the rules themselves as the business changes",
      ],
      illustration: "automation",
    },
    company: "Boushehri Financial Consulting",
    description:
      "Developed a suite of five apps that automated 60% of the administrative workload for Boushehri Financial Consulting, allowing the team to focus on strategic priorities.",
    techStack: ["C#", "WinForms"],
    category: "Daily Task Automations",
    savings: "8 hours/day",
    savingsApproved: false,
    details: [
      {
        topic: "Process Automation",
        description: "Streamlined repetitive daily tasks like licensing checks, contest leaderboard generation, and milestone tracking, reducing manual effort significantly (An Approximately 60-70% workload reduction).",
        technicalPoints: [
          "Automated daily licensing workflows, contest leaderboard updates, and milestone tracking.",
          "Used WinForms with modular task runners to consolidate multiple admin tasks into a single streamlined interface.",
          "Added notification and logging systems to track automation results and alert users to missing or incorrect data.",
          "Created form-driven rule engines that allow changes to automation logic without needing to modify code.",
          "Reduced human errors by introducing validation layers and confirmation steps for key operations."
        ],
      },
      {
        topic: "Technical Adaptability",
        description: "Designed workarounds for websites lacking APIs, using HTTPClient and multi-threading to optimize data processing and report generation.",
        technicalPoints: [
          "Implemented DOM parsing with HtmlAgilityPack to extract structured data from HTML content programmatically.",
          "Utilized multi-threading to parallelize requests across sources, drastically improving data retrieval time.",
          "Adapted to site changes quickly through centralized selectors and config-driven parsing logic."
        ],
      },
      {
        topic: "Improved Efficiency",
        description: "Enhanced data processing speed and accuracy with parallel processing for large datasets, ensuring timely and reliable output.",
        technicalPoints: [
          "Applied parallel processing (`Parallel.ForEach`, `Task.WhenAll`) to boost performance on high-volume data tasks.",
          "Benchmarked and profiled core routines to eliminate bottlenecks and reduce CPU load during peak operations.",
          "Optimized file I/O operations for bulk report generation and data archiving.",
        ],
      },
      {
        topic: "Collaboration & Communication",
        description: "Worked closely with non-technical administrative staff to understand their challenges and implement user-friendly solutions that addressed their pain points effectively.",
        technicalPoints: [
          "Ran live demos with administrative staff to gather early feedback and ensure the software matched real workflows.",
          "Designed intuitive WinForms UIs with labeled tooltips, warnings, and visual states for clarity.",
          "Converted complex logic into user-friendly dropdowns, checkboxes, and auto-filled fields.",
          "Provided onboarding support with written guides and in-app walkthroughs to ensure adoption.",
          "Iterated based on weekly feedback loops to align technical improvements with admin priorities."
        ],
      },
      {
        topic: "Reusability",
        description: "Built all processors as class libraries, that can be reused and compiled on all platforms when needed (Migration from WinForms to ASP.NET).",
        technicalPoints: [
          "Abstracted task logic into reusable .NET class libraries to separate UI from business logic.",
          "Built standardized interfaces across libraries for easy integration from WinForms to ASP.NET projects.",
        ],
      },
    ],
  },
  {
    slug: "student-career-reports",
    title: "Automated Multi-Thread Exam Processor & PDF Report Generator",
    story: {
      headline: "From raw answers to a career report for every student",
      industry: "Education",
      summary: "A school chain turns large sets of questionnaire responses into personal, printable guidance for each student.",
      challenge: "Thousands of questionnaire responses sat alongside job descriptions and education paths in large spreadsheets. Turning that into advice for an individual student was slow, detailed work.",
      delivered: [
        "Automatic scoring of every student's responses",
        "Matching between each student's profile and relevant careers and education paths",
        "A designed, multi-page report for every student, ready for screen or print",
        "Checks for incomplete or malformed records",
      ],
      impact: [
        "Every student receives guidance specific to them",
        "Staff work with finished reports instead of raw spreadsheets",
        "Reports adapt to different school branches",
      ],
      illustration: "reporting",
    },
    company: "Salam School Chain",
    description: "Written in C# for salamsch.com, this application reads multiple large Excel file (Data base), containing thousands of student responses to a multi-choice questionnaire, job titles and descriptions, education paths, etc. Using a specific formula to identify the student’s personality, all the responses are processed and based on their personality, they’re matched with multiple jobs. At last, a PDF file is generated with their information, personality graph, extra information and multiple pages, providing them with the jobs that match their personality and helping them choose the correct education path, learn relevant softwares, etc.",
    techStack: ["C#", "WinForms", "Excel"],
    category: "Data Processing Automations",
    savings: "12 hours/day",
    savingsApproved: false,
    details: [
      {
        topic: "High-Volume Exam Processing & Personality Mapping",
        description: "Engineered a multi-threaded exam processor capable of reading and analyzing thousands of student records from Excel files, applying personality assessment formulas, and matching results with personalized job paths.",
        technicalPoints: [
          "Implemented parallel processing to handle thousands of student entries simultaneously, significantly reducing processing time.",
          "Used ExcelDataReader to parse large multi-sheet Excel files without memory overhead.",
          "Built a custom logic engine to apply psychometric formulas that classify students into personality types.",
          "Mapped each personality type to relevant career paths, job titles, and learning resources based on a configurable ruleset.",
          "Integrated data validation and conflict resolution to handle incomplete or malformed student records."
        ]
      },
      {
        topic: "Automated Multi-Page PDF Report Generation",
        description: "Automatically generated visually rich PDF reports tailored to each student, including personality breakdowns, career suggestions, and software learning paths — designed for both digital delivery and print.",
        technicalPoints: [
          "Generated dynamic multi-page PDFs, including text, charts, and layout controls.",
          "Visualized personality types with color-coded graphs and career suitability scores for better readability.",
          "Dynamically inserted pages based on available data (e.g., job matches, software suggestions, learning paths).",
          "Localized report content using template variables to adapt language and tone for different school branches.",
          "Enabled batch PDF generation and export, with automated file naming and saving by student ID."
        ]
      }
    ],
  },
  {
    slug: "interactive-textbooks",
    title: "Interactive PDF Website for Students",
    story: {
      headline: "Textbooks that answer back",
      industry: "Education",
      summary: "Teachers attach lessons, questions and media to any part of a book, and students open them right where they are reading.",
      challenge: "Students had their books, and teachers had explanations, tests and media, but nothing connected the two at the moment a student needed help with a specific passage.",
      delivered: [
        "Online textbooks with clickable areas placed by teachers and editors",
        "Video, audio, images, questions and tests attached to exact passages",
        "A visual editor that needs no technical knowledge",
        "Progress tracking that shows which parts of a book were explored",
      ],
      impact: [
        "Students reach an explanation from the passage they are studying",
        "Teachers enrich material themselves",
        "Educators see how students engage with each book",
      ],
      illustration: "learning",
    },
    company: "Salam School Chain",
    description: "This website was built to help students to see their books online but with a difference. Through this platform, it was possible for editors and teachers to create questions, tests, videos, images and audios related to each part of the book and using that, they upload all the data above in different parts of the book and when the students click on those specific boxes in their books, they see teachers teaching those parts and see the related information like questions, tests, images, etc... Teachers and editors specify the parts they would like the students to click on in the application and attach the needed data.",
    techStack: ["C#", ".NET Core", "SQL Server"],
    category: "Platforms",
    savings: "6 hours/student",
    savingsApproved: false,
    details: [
      {
        topic: "Interactive PDF Engine & Smart Content Anchoring",
        description: "Developed a custom PDF interaction engine allowing editors and teachers to place interactive hotspots on specific parts of textbooks — linking them to multimedia content, questions, and tests for an enriched student experience.",
        technicalPoints: [
          "Created a mapping system to anchor interactive elements (videos, tests, questions) to specific coordinates in PDF pages.",
          "Built a click-detection layer over rendered textbook pages to trigger content dynamically when students interact with a region.",
          "Stored anchors and linked resources in a normalized SQL schema to allow fast querying and filtering by book, chapter, or page.",
          "Developed a visual editor interface for teachers and editors to assign media content to exact textbook positions without coding.",
          "Ensured support for various media types (MP4, MP3, images, YouTube, text) with secure upload and content preview features."
        ]
      },
      {
        topic: "Content Management & Student Engagement",
        description: "Enabled non-technical educators to manage and enrich textbook content with custom quizzes, videos, and audio — making learning more engaging and accessible for students across the Salam School Chain.",
        technicalPoints: [
          "Designed a role-based content management system (CMS) for teachers and editors to upload and organize educational resources.",
          "Implemented tagging and categorization of content to allow dynamic filtering and personalized student views.",
          "Added progress tracking for student interactions, enabling teachers to monitor which areas of the book were explored.",
          "Integrated user-upload validation and content moderation workflows to ensure educational quality and appropriateness.",
          "Optimized the platform for high concurrent usage by students, using lazy loading and server-side pagination for performance."
        ]
      }
    ],
  },
  {
    slug: "onboarding-assistant",
    title: "Administration Telegram Bot",
    story: {
      headline: "An onboarding guide in every pocket",
      industry: "Financial services",
      summary: "A messaging assistant that walks new members through a new industry and gives clients the information they ask for.",
      challenge: "New team members needed step-by-step guidance, and clients needed information at any hour. Both relied on administrators being available to respond.",
      delivered: [
        "Guided onboarding that remembers where each person left off",
        "Documents and learning material delivered in conversation",
        "Progress tracking for the team",
        "Announcements, task assignment and reports for administrators",
      ],
      impact: [
        "New members can move forward without waiting for a reply",
        "Clients reach the information they need at any time",
        "Less day-to-day support work for administrators",
      ],
      illustration: "chat",
    },
    company: "EG Wealth Inc.",
    description: "Developing an entire administration Telegram bot to manage team members, aid clients with accessing required information at any time, and guide new members with their progress in a new industry.",
    techStack: ["C#", "Telegram API", "LiteDB"],
    category: "Tracking/Content Automation",
    savings: "20 hours/agent",
    savingsApproved: false,
    details: [
      {
        topic: "Team & Client Automation via Telegram Bot",
        description: "Built a fully featured Telegram bot to automate administrative interactions — from guiding new members through onboarding to helping existing agents and clients access documents, track milestones, and get instant support.",
        technicalPoints: [
          "Integrated with Telegram Bot API using `HttpClient` and long polling to handle commands, callbacks, and file uploads.",
          "Designed custom command routing with modular handlers to separate logic for team members, admins, and clients.",
          "Stored structured user data and progress checkpoints in LiteDB for fast and lightweight embedded storage.",
          "Implemented inline keyboards, menus, and multi-step flows for an intuitive messaging-based interface.",
        ],
      },
      {
        topic: "Progress Tracking & Self-Service Content Delivery",
        description:
          "Empowered team members and clients to access resources and track onboarding milestones directly through Telegram — reducing admin load and improving user experience through on-demand automation.",
        technicalPoints: [
          "Created step-by-step onboarding flows with progress memory, allowing users to resume where they left off.",
          "Delivered educational material, documents, and media through structured Telegram messages with embedded buttons.",
          "Logged user interactions to provide analytics on which resources were accessed and where drop-offs occurred.",
          "Enabled admin users to broadcast updates, assign tasks, and get reports directly within Telegram without external tools.",
          "Built a feedback system where users could submit questions or report issues, routed automatically to admin groups."
        ],
      },
    ],
  },
]

export function getProject(slug: string): Project | undefined {
  return projectsData.find((project) => project.slug === slug)
}

/** Stories featured on the homepage, in order. */
export const featuredProjects: Project[] = ["attarteam", "paragon-professionals", "moneyex", "interactive-textbooks"]
  .map(getProject)
  .filter((project): project is Project => project !== undefined)
