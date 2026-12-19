
export type Media = {
  type: "image" | "video";
  src: string;
  alt: string;
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  status: string;
  intro: string;
  problem?: string;
  description?: string;
  outcome?: string;
  role: string;
  period?: string;
  organisation: string;
  overview: string;
  research?: string[];
  productDirection?: string[];
  process?: string[];
  contribution: string[];
  notes: string[];
  media: Media[];
  links?: {
    label: string;
    href: string;
  }[];
};

export const projects: Project[] = [
  {
    slug: "dala-care",
    number: "01",
    title: "Dala Care",
    category: "Digital Health",
    status: "Mobile App Prototype / Web Experience",

    intro:
      "Designing a more accessible digital experience for people navigating their healthcare journey.",

    problem:
      "Healthcare experiences can become difficult to navigate when important information and actions are not clearly organised. Dala Care aimed to bring key patient-facing interactions into a more accessible digital experience.",

    description:
      "A digital health product combining a patient-facing mobile experience with a supporting web experience. The work focused on making essential interactions easier to understand and navigate.",

    role: "Product Designer",
    organisation: "Dala Innovations",

    overview:
      "I worked on the Dala Care mobile application for iOS and Android, as well as the web experience. My responsibilities included interface design, prototyping and collaborating with developers as the product evolved.",

    research: [
      "The team conducted a survey with 48 respondents to gather perspectives that informed the product direction. This was a team research activity, not a study I independently led.",
      "The findings contributed to discussions around patient needs and the direction of the product.",
    ],

    productDirection: [
      "Design patient-facing interfaces that make important information easier to understand.",
      "Create a consistent experience across mobile and web touchpoints.",
      "Explore ways digital tools could support patients in keeping track of their health.",
    ],

    process: [
      "Worked on the structure and interface of the mobile application.",
      "Designed and prototyped the supporting web experience.",
      "Collaborated with developers during the product development process.",
      "Helped guide two interns for approximately two weeks while the senior designer was away.",
    ],

    contribution: [
      "Designed mobile application screens for iOS and Android.",
      "Designed and prototyped the Dala Care website experience.",
      "Worked on interface structure, visual hierarchy and consistency across product touchpoints.",
      "Collaborated with developers and supported design alignment during implementation.",
      "Guided two interns for approximately two weeks during the senior designer's absence.",
    ],

    notes: [
      "Blood pressure monitoring was explored as a product direction, but it should not be presented as a completed feature.",
      "A Bluetooth wrist-monitor concept was proposed but was not implemented.",
      "The work represents my design contribution within a wider product team.",
    ],

    media: [
      {
        type: "video",
        src: "/assets/Dala Care app home screen.mp4",
        alt: "Dala Care mobile application home screen interaction",
      },
      {
        type: "image",
        src: "/assets/Dala Care Splash Screen.png",
        alt: "Dala Care mobile application splash screen",
      },
      {
        type: "video",
        src: "/assets/dala-care app sign in screen.mp4",
        alt: "Dala Care mobile application sign-in interaction",
      },
      {
        type: "video",
        src: "/assets/dala-care app screen.mp4",
        alt: "Dala Care mobile application interface walkthrough",
      },
      {
        type: "image",
        src: "/assets/Dala Care website screenshot (2).png",
        alt: "Dala Care website interface",
      },
    ],

    links: [
      {
        label: "Explore Dala Care App",
        href: "https://dalacare-ai.vercel.app/",
      },
      {
        label: "Visit Dala Care Website",
        href: "https://dalacare.dalainnovation.com/#waitlist",
      },
    ],
  },

  {
    slug: "dala-trading-ai",
    number: "02",
    title: "Dala Trading AI",
    category: "Fintech / Trading",
    status: "Product Prototype",

    intro:
      "Making AI-assisted trading information easier to navigate through a more structured mobile experience.",

    problem:
      "Trading products can present a lot of information at once. For people who are not deeply technical, navigating signals, portfolio information and performance can feel overwhelming.",

    description:
      "A mobile trading product concept designed around AI-assisted trade signals, portfolio information and performance tracking.",

    outcome:
      "The onboarding flow was simplified from six steps to four.",

    role: "Product Designer · Collaboration",
    period: "Approximately 3 months",
    organisation: "Dala Innovations",

    overview:
      "I collaborated with another designer on the Dala Trading AI mobile application. My contribution covered several parts of the product experience, including onboarding, dashboard, trading interfaces, charts and settings.",

    research: [
      "Approximately 10 trader interviews informed the product direction.",
      "The interviews helped the team better understand the needs and expectations of potential users.",
      "I contributed to the design work informed by these discussions rather than independently leading the research.",
    ],

    productDirection: [
      "Make the onboarding experience more direct and easier to complete.",
      "Organise trading information into clearer interface sections.",
      "Present AI-assisted signals and portfolio information in a more understandable way.",
    ],

    process: [
      "Worked collaboratively with another designer on the product interfaces.",
      "Explored and refined the onboarding experience.",
      "Participated in two structured rounds of design reviews.",
      "Worked across the dashboard, trading, chart and settings experiences.",
    ],

    contribution: [
      "Contributed to the mobile application's onboarding experience.",
      "Helped reduce the onboarding flow from six steps to four.",
      "Designed interfaces across the dashboard, trading, chart and settings sections.",
      "Worked on presenting trading signals and portfolio information more clearly.",
      "Collaborated with another designer through structured design reviews.",
    ],

    notes: [
      "The product reached the prototype stage.",
      "Backend development was the next planned stage, but work was paused as the team prioritised Dala Care.",
      "The onboarding improvement refers to the reduction in steps, not a measured increase in completion rates.",
      "This was collaborative work, not a project completed independently.",
    ],

    media: [
      {
        type: "video",
        src: "/assets/Dala trading splash screen.mp4",
        alt: "Dala Trading AI splash screen",
      },
      {
        type: "video",
        src: "/assets/Dala Trading sign in screen.mp4",
        alt: "Dala Trading AI sign-in interface",
      },
      {
        type: "video",
        src: "/assets/Dala Trading app screen.mp4",
        alt: "Dala Trading AI mobile application interface",
      },
      {
        type: "video",
        src: "/assets/Dala Trading app screen (2).mp4",
        alt: "Dala Trading AI additional mobile interface",
      },
      {
        type: "image",
        src: "/assets/Dala Trading Image.png",
        alt: "Dala Trading AI interface presentation",
      },
    ],
  },

  {
    slug: "khayest-cosmetics",
    number: "03",
    title: "Khayest Cosmetics",
    category: "E-commerce / Beauty",
    status: "Live Website",

    intro:
      "Exploring a more considered homepage experience for a cosmetics brand.",

    problem:
      "The project called for a homepage design that communicated the brand's visual direction while presenting its products in a clear and engaging way.",

    description:
      "A client-facing homepage design project completed as part of work with Hoop Interactive.",

    outcome:
      "One of the homepage designs I worked on was selected for implementation.",

    role: "Product Designer · Project-based",
    period: "Hoop Interactive",
    organisation: "Agency Client Project",

    overview:
      "I worked on the desktop homepage design for Khayest Cosmetics within an existing visual direction. My focus was on the layout, presentation and visual hierarchy of the homepage.",

    productDirection: [
      "Work within the established brand direction.",
      "Create a clear homepage structure.",
      "Give product imagery and content an intentional visual hierarchy.",
    ],

    process: [
      "Explored homepage layout options.",
      "Worked through approximately three design iterations.",
      "Refined the design based on project feedback.",
      "One of the homepage designs was selected for implementation.",
    ],

    contribution: [
      "Individually designed the desktop homepage.",
      "Worked within the existing brand direction.",
      "Explored and refined approximately three homepage iterations.",
      "Delivered a design that was selected for implementation.",
    ],

    notes: [
      "My scope was the desktop homepage design.",
      "I did not independently design the entire e-commerce platform.",
      "Product pages, checkout and the complete mobile experience were outside my documented contribution.",
    ],

    media: [
      {
        type: "image",
        src: "/assets/Khayest.png",
        alt: "Khayest Cosmetics homepage design",
      },
    ],

    links: [
      {
        label: "Visit Live Website",
        href: "https://khayest.pk/",
      },
    ],
  },

  {
    slug: "klyx-transport",
    number: "04",
    title: "Klyx Transport System",
    category: "Mobility / Concept",
    status: "Self-initiated Concept",

    intro:
      "Exploring how passengers and drivers could interact through a connected ride-booking experience.",

    problem:
      "Ride-booking involves different user needs on both sides of a journey. The concept explored how passenger and driver experiences could be organised within one connected product.",

    description:
      "A self-initiated transport product concept exploring passenger and driver experiences, including a conversational approach to ride booking.",

    role: "Product Designer",
    period: "Approximately 2 weeks",
    organisation: "Self-initiated Project",

    overview:
      "Klyx was an independent design exploration. I worked on approximately 30 screens across passenger and driver experiences, exploring the structure and interactions needed to support a ride-booking product.",

    productDirection: [
      "Explore separate experiences for passengers and drivers.",
      "Consider a chatbot-assisted approach to ride booking.",
      "Establish reusable interface components and a consistent visual language.",
    ],

    process: [
      "Explored the passenger and driver journeys.",
      "Created wireframes to establish the product structure.",
      "Developed interface components and a design system.",
      "Explored the chatbot-assisted booking interaction.",
    ],

    contribution: [
      "Designed approximately 30 screens across passenger and driver experiences.",
      "Explored a conversational ride-booking interaction.",
      "Created wireframes and reusable interface components.",
      "Developed the visual direction and design system for the concept.",
    ],

    notes: [
      "Klyx is a self-initiated concept, not a launched product.",
      "The project did not involve formal user research or external validation.",
      "Figma Make was used to assist with initial UI ideas.",
      "The concept should be understood as a design exploration rather than a validated transport solution.",
    ],

    media: [
      {
        type: "video",
        src: "/assets/Klyx Sign In screen.mp4",
        alt: "Klyx sign-in interface",
      },
      {
        type: "video",
        src: "/assets/klyx screen.mp4",
        alt: "Klyx transport application interface",
      },
      {
        type: "video",
        src: "/assets/klyx screen (2).mp4",
        alt: "Klyx additional application interface",
      },
      {
        type: "video",
        src: "/assets/klyx splash screen.mp4",
        alt: "Klyx transport application splash screen",
      },
    ],

    links: [
      {
        label: "View Klyx Figma File",
        href: "https://www.figma.com/design/BZeRCXOTtR5C5zlpGJcJhS/KLYX-APP?node-id=0-1&t=ejIMYYYBtf6xcc0i-1",
      },
    ],
  },
];

export const gallery: {
  title: string;
  label: string;
  year: string;
  media: Media[];
}[] = [
  {
    title: "GameGreen",
    label: "gamegreen",
    year: "2024",
    media: [
      {
        type: "image",
        src: "/assets/gamegreen-1.png",
        alt: "GameGreen design exploration",
      },
      {
        type: "image",
        src: "/assets/gamegreen-2.png",
        alt: "GameGreen additional design screen",
      },
      {
        type: "image",
        src: "/assets/gamegreen-3.png",
        alt: "GameGreen additional design screen",
      },
    ],
  },
  {
    title: "Ridexpert",
    label: "ridexpert",
    year: "2024",
    media: [
      {
        type: "image",
        src: "/assets/ridexpert-1.png",
        alt: "Ridexpert design exploration",
      },
      {
        type: "image",
        src: "/assets/ridexpert-2.png",
        alt: "Ridexpert additional design screen",
      },
      {
        type: "image",
        src: "/assets/ridexpert-3.png",
        alt: "Ridexpert additional design screen",
      },
    ],
  },
  {
    title: "Beauty",
    label: "branding concept",
    year: "2025",
    media: [
      {
        type: "image",
        src: "/assets/beauty.png",
        alt: "Beauty branding concept",
      },
    ],
  },
  {
    title: "Gym",
    label: "branding concept",
    year: "2025",
    media: [
      {
        type: "image",
        src: "/assets/gym.png",
        alt: "Gym branding concept",
      },
    ],
  },
  {
    title: "Znextora",
    label: "mobile design",
    year: "2026",
    media: [
      {
        type: "video",
        src: "/assets/znext1.mp4",
        alt: "Znextora mobile design walkthrough",
      },
      {
        type: "video",
        src: "/assets/znext2.mp4",
        alt: "Znextora additional mobile design walkthrough",
      },
    ],
  },
  {
    title: "Still",
    label: "mobile design",
    year: "2026",
    media: [
      {
        type: "image",
        src: "/assets/still.png",
        alt: "Still mobile design",
      },
    ],
  },
];
