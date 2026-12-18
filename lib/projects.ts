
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
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "dala-care",
    number: "01",
    title: "Dala Care",
    category: "Digital Health",
    status: "Mobile App Prototype / Web Experience",
    intro:
      "Exploring a more accessible approach to everyday health monitoring through a patient-facing mobile experience and a complementary web prototype.",
    problem:
      "Everyday health monitoring can be difficult to manage, particularly when routine checkups require people to visit healthcare facilities.",
    description:
      "A patient-facing healthcare experience exploring blood pressure monitoring, health information and a complementary web experience.",
    role: "Product Designer",
    organisation: "Dala Innovations",

    overview:
      "Dala Care was a healthcare product initiative focused on making health information and monitoring more accessible. The work involved a patient-facing mobile application for iOS and Android, alongside a web experience. My role was to translate product requirements into clear interfaces, working within the team's existing design system and collaborating with developers and other designers.",

    research: [
      "The team conducted a survey involving 48 respondents to better understand everyday healthcare challenges.",
      "The findings highlighted blood pressure as an important health concern. Respondents also raised difficulties with physically visiting clinics for routine checkups and the tendency for people to self-medicate.",
      "These findings provided context for the team's product discussions. The research was a collaborative team effort, not research I conducted independently."
    ],

    productDirection: [
      "Following the team's discussions, blood pressure monitoring became a key focus of the product concept.",
      "The proposed experience explored tracking blood pressure readings over time and providing health insights based on those readings.",
      "The wider concept also included a Bluetooth-connected blood pressure wrist monitor. These were proposed capabilities, not features I can claim were implemented in the released product."
    ],

    process: [
      "I received product requirements from the product team and translated them into mobile and web interfaces.",
      "I worked within an existing design system rather than creating the product's entire visual language from scratch.",
      "I collaborated directly with developers, explaining design decisions, answering implementation questions and refining interfaces in response to technical feedback.",
      "The team reviewed the designs internally and provided feedback that informed interface refinements, including changes to the homepage and footer arrangement."
    ],

    contribution: [
      "Designed patient-facing mobile app interfaces for both Android and iOS.",
      "Designed screens covering onboarding, dashboard, blood pressure readings, history and charts, health insights, profile and settings.",
      "Prototyped the complementary web experience.",
      "Temporarily took the lead on the website prototype for approximately two weeks while the senior designer was unavailable.",
      "Guided two interns during the website prototyping work and presented the prototype to senior designers.",
      "Worked with developers to communicate interface behaviour, clarify design details and refine the work."
    ],

    notes: [
      "The blood pressure monitoring, Bluetooth integration and automatic health insights described here were proposed design capabilities. They were not implemented in the released version.",
      "The team's review was internal. I am not presenting it as formal external usability testing or claiming that the design was validated with patients.",
      "The released Dala Care AI experience is available separately. Its release should not be interpreted as proof that every proposed mobile app capability was shipped.",
      "I did not design the hospital dashboard or the Bluetooth pairing experience."
    ],

    media: [
      {
        type: "video",
        src: "/assets/Dala Care app home screen.mp4",
        alt: "Dala Care patient app home screen demonstration"
      },
      {
        type: "image",
        src: "/assets/Dala Care Splash Screen.png",
        alt: "Dala Care mobile splash screen"
      },
      {
        type: "video",
        src: "/assets/dala-care app sign in screen.mp4",
        alt: "Dala Care app sign-in demonstration"
      },
      {
        type: "video",
        src: "/assets/dala-care app screen.mp4",
        alt: "Dala Care mobile app interface demonstration"
      },
      {
        type: "image",
        src: "/assets/Dala Care website screenshot (2).png",
        alt: "Dala Care website prototype"
      }
    ],

    links: [
      {
        label: "Explore Dala Care AI",
        href: "https://dalacare-ai.vercel.app/"
      },
      {
        label: "Visit Dala Care website / waitlist",
        href: "https://dalacare.dalainnovation.com/#waitlist"
      }
    ]
  },

  {
    slug: "dala-trading-ai",
    number: "02",
    title: "Dala Trading AI",
    category: "Fintech / Trading",
    status: "Prototype",
    intro:
      "A trading companion concept focused on helping retail traders review activity and make sense of trade-related information.",
    problem:
      "Retail traders need clearer ways to review trading activity and understand information that supports their decisions.",
    description:
      "A trading decision-support concept designed around onboarding, dashboards, trading activity, charts and related interfaces.",
    outcome:
      "Helped simplify the onboarding flow from six steps to four.",
    role: "Product Designer · Collaboration",
    period: "Approximately 3 months",
    organisation: "Dala Innovations",

    overview:
      "Dala Trading AI is a financial decision-support product for African retail traders. It was not an automated trade execution bot. Around 10 trader interviews informed the product direction.",

    contribution: [
      "Collaborated with another designer.",
      "Contributed to onboarding, dashboard, trading, chart, settings and related interfaces.",
      "Helped reduce the onboarding flow from six steps to four.",
      "Completed a high-fidelity working prototype.",
      "Participated in two structured design review rounds."
    ],

    notes: [
      "The prototype was completed and backend development was the next stage. The project was paused when the team prioritised Dala Care.",
      "The exact calculations and recommendation logic are not specified here; no technical or financial outcomes are claimed."
    ],

    media: [
      {
        type: "video",
        src: "/assets/Dala trading splash screen.mp4",
        alt: "Dala Trading AI splash screen demonstration"
      },
      {
        type: "video",
        src: "/assets/Dala Trading sign in screen.mp4",
        alt: "Dala Trading AI sign-in demonstration"
      },
      {
        type: "video",
        src: "/assets/Dala Trading app screen.mp4",
        alt: "Dala Trading AI interface demonstration"
      },
      {
        type: "video",
        src: "/assets/Dala Trading app screen (2).mp4",
        alt: "Dala Trading AI additional interface demonstration"
      },
      {
        type: "image",
        src: "/assets/Dala Trading Image.png",
        alt: "Dala Trading AI app visual"
      }
    ]
  },

  {
    slug: "khayest-cosmetics",
    number: "03",
    title: "Khayest Cosmetics",
    category: "E-commerce / Beauty",
    status: "Live Website",
    intro:
      "A desktop storefront homepage for a beauty brand, designed within an existing visual direction.",
    problem:
      "The brand needed a clear and visually consistent storefront homepage for its online presence.",
    description:
      "Designed the desktop homepage for a beauty e-commerce brand while working within an established visual direction.",
    outcome:
      "One of the homepage designs was selected for implementation.",
    role: "Product Designer · Project-based",
    period: "Hoop Interactive",
    organisation: "Agency Client Project",

    overview:
      "Khayest Cosmetics is an online beauty store based in Peshawar, Pakistan. It was a client of Hoop Interactive.",

    contribution: [
      "Individually designed the desktop homepage/landing page.",
      "Worked within an existing visual direction.",
      "Completed approximately three design iterations.",
      "One design was implemented."
    ],

    notes: [
      "My contribution was the desktop homepage/landing page only. I am not claiming ownership of the full e-commerce platform, product pages, checkout, or complete mobile experience."
    ],

    media: [
      {
        type: "image",
        src: "/assets/Khayest.png",
        alt: "Khayest Cosmetics homepage design"
      }
    ],

    links: [
      {
        label: "Visit live website",
        href: "https://khayest.pk/"
      }
    ]
  },

  {
    slug: "klyx-transport",
    number: "04",
    title: "Klyx Transport System",
    category: "Mobility / Concept",
    status: "Self-initiated Concept",
    intro:
      "A transport product concept exploring passenger and driver experiences, including a conversational ride-booking flow.",
    problem:
      "Booking a ride involves different passenger and driver interactions. This concept explored how a conversational flow could simplify the passenger booking journey.",
    description:
      "A self-initiated transport product concept covering passenger and driver experiences, chatbot interactions and ride booking.",
    role: "Product Designer",
    period: "Approximately 2 weeks",
    organisation: "Self-initiated Project",

    overview:
      "Klyx is a self-initiated transport product concept. It was not launched or developed as a live product.",

    contribution: [
      "Designed approximately 30 screens across passenger and driver experiences.",
      "Explored a chatbot journey from initial interaction through ride selection and booking.",
      "Created wireframes, reusable components and a design system.",
      "Used Figma, with Figma Make supporting initial idea exploration."
    ],

    notes: [
      "There was no formal research, external validation or complete clickable prototype. This is presented as a concept, not a launched product."
    ],

    media: [
      {
        type: "video",
        src: "/assets/Klyx Sign In screen.mp4",
        alt: "Klyx sign-in screen demonstration"
      },
      {
        type: "video",
        src: "/assets/klyx screen.mp4",
        alt: "Klyx interface demonstration"
      },
      {
        type: "video",
        src: "/assets/klyx screen (2).mp4",
        alt: "Klyx additional interface demonstration"
      },
      {
        type: "video",
        src: "/assets/klyx splash screen.mp4",
        alt: "Klyx splash screen demonstration"
      }
    ]
  }
];

export const gallery = [
  {
    title: "Ridexpert",
    type: "Collection",
    images: [
      "/assets/ridexpert-1.png",
      "/assets/ridexpert-2.png",
      "/assets/ridexpert-3.png"
    ]
  },
  {
    title: "GameGreen",
    type: "Collection",
    images: [
      "/assets/gamegreen-1.png",
      "/assets/gamegreen-2.png",
      "/assets/gamegreen-3.png"
    ]
  },
  {
    title: "Gym",
    type: "Design exploration",
    images: ["/assets/gym.png"]
  },
  {
    title: "Payment",
    type: "Design exploration",
    images: ["/assets/payment.png"]
  },
  {
    title: "Beauty",
    type: "Design exploration",
    images: ["/assets/beauty.png"]
  }
];
