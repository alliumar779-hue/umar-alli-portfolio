export type Media = { type: "image" | "video"; src: string; alt: string };
export type Project = {
  slug: string; number: string; title: string; category: string; status: string;
  intro: string; role: string; period: string; organisation: string;
  overview: string; contribution: string[]; notes: string[]; media: Media[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "dala-care", number: "01", title: "Dala Care", category: "Digital health product", status: "Prototype / waitlist",
    intro: "A patient-facing care experience designed to make everyday health monitoring feel clearer and more approachable.",
    role: "Product Designer", period: "Project dates not specified", organisation: "Dala Innovations",
    overview: "Dala Care is a healthcare monitoring product involving a patient-facing mobile application, a website, wearable-related monitoring and an AI care engine. The wider product includes several capabilities beyond my individual contribution.",
    contribution: ["Designed approximately 10 patient-facing mobile screens.", "Contributed approximately 12 website flows and components, co-leading the website prototype with one teammate.", "Temporarily led the prototype for around two weeks while the senior designer was absent.", "Guided two interns and presented the prototype to senior designers.", "Worked with an existing design system."],
    notes: ["The team tested the prototype and changed the homepage/footer arrangement. The exact testing process and further findings are not available.", "The prototype was made available through a waitlist in March 2026. This should not be described as a fully launched commercial product.", "I did not design the hospital dashboard."],
    media: [
      { type: "video", src: "/assets/Dala Care app home screen.mp4", alt: "Dala Care patient app home screen demonstration" },
      { type: "image", src: "/assets/Dala Care Splash Screen.png", alt: "Dala Care mobile splash screen" },
      { type: "video", src: "/assets/dala-care app sign in screen.mp4", alt: "Dala Care app sign-in demonstration" },
      { type: "video", src: "/assets/dala-care app screen.mp4", alt: "Dala Care app screen demonstration" },
      { type: "image", src: "/assets/Dala Care website screenshot (2).png", alt: "Dala Care website prototype" }
    ],
    links: [
      { label: "View Dala Care AI", href: "https://dalacare-ai.vercel.app/" },
      { label: "Visit Dala Care website / waitlist", href: "https://dalacare.dalainnovation.com/#waitlist" }
    ]
  },
  {
    slug: "dala-trading-ai", number: "02", title: "Dala Trading AI", category: "Trading decision-support product", status: "Prototype",
    intro: "A trading companion concept focused on helping retail traders review activity and make sense of trade-related information.",
    role: "Product Designer · Collaboration", period: "Approximately 3 months", organisation: "Dala Innovations",
    overview: "Dala Trading AI is a financial decision-support product for African retail traders. It was not an automated trade execution bot. Around 10 trader interviews informed the product direction.",
    contribution: ["Collaborated with another designer.", "Contributed to onboarding, dashboard, trading, chart, settings and related interfaces.", "Helped reduce the onboarding flow from six steps to four.", "Completed a high-fidelity working prototype.", "Participated in two structured design review rounds."],
    notes: ["The prototype was completed and backend development was the next stage. The project was paused when the team prioritised Dala Care.", "The exact calculations and recommendation logic are not specified here; no technical or financial outcomes are claimed."],
    media: [
      { type: "video", src: "/assets/Dala trading splash screen.mp4", alt: "Dala Trading AI splash screen demonstration" },
      { type: "video", src: "/assets/Dala Trading sign in screen.mp4", alt: "Dala Trading AI sign-in demonstration" },
      { type: "video", src: "/assets/Dala Trading app screen.mp4", alt: "Dala Trading AI interface demonstration" },
      { type: "video", src: "/assets/Dala Trading app screen (2).mp4", alt: "Dala Trading AI additional interface demonstration" },
      { type: "image", src: "/assets/Dala Trading Image.png", alt: "Dala Trading AI app visual" }
    ]
  },
  {
    slug: "khayest-cosmetics", number: "03", title: "Khayest Cosmetics", category: "E-commerce · Beauty", status: "Live website",
    intro: "A desktop storefront homepage for a beauty brand, designed within an existing visual direction.",
    role: "Product Designer · Project-based", period: "Hoop Interactive", organisation: "Agency client project",
    overview: "Khayest Cosmetics is an online beauty store based in Peshawar, Pakistan. It was a client of Hoop Interactive.",
    contribution: ["Individually designed the desktop homepage/landing page.", "Worked within an existing visual direction.", "Completed approximately three design iterations.", "One design was implemented."],
    notes: ["My contribution was the desktop homepage/landing page only. I am not claiming ownership of the full e-commerce platform, product pages, checkout, or complete mobile experience."],
    media: [{ type: "image", src: "/assets/Khayest.png", alt: "Khayest Cosmetics homepage design" }],
    links: [{ label: "Visit live website", href: "https://khayest.pk/" }]
  },
  {
    slug: "klyx-transport", number: "04", title: "Klyx Transport System", category: "Mobility · Self-initiated concept", status: "Concept",
    intro: "A transport product concept exploring passenger and driver experiences, including a conversational ride-booking flow.",
    role: "Product Designer", period: "Approximately 2 weeks", organisation: "Self-initiated project",
    overview: "Klyx is a self-initiated transport product concept. It was not launched or developed as a live product.",
    contribution: ["Designed approximately 30 screens across passenger and driver experiences.", "Explored a chatbot journey from initial interaction through ride selection and booking.", "Created wireframes, reusable components and a design system.", "Used Figma, with Figma Make supporting initial idea exploration."],
    notes: ["There was no formal research, external validation or complete clickable prototype. This is presented as a concept, not a launched product."],
    media: [
      { type: "video", src: "/assets/Klyx Sign In screen.mp4", alt: "Klyx sign-in screen demonstration" },
      { type: "video", src: "/assets/klyx screen.mp4", alt: "Klyx interface demonstration" },
      { type: "video", src: "/assets/klyx screen (2).mp4", alt: "Klyx additional interface demonstration" },
      { type: "video", src: "/assets/klyx splash screen.mp4", alt: "Klyx splash screen demonstration" }
    ]
  }
];

export const gallery = [
  { title: "Ridexpert", type: "Collection", images: ["/assets/ridexpert-1.png", "/assets/ridexpert-2.png", "/assets/ridexpert-3.png"] },
  { title: "GameGreen", type: "Collection", images: ["/assets/gamegreen-1.png", "/assets/gamegreen-2.png", "/assets/gamegreen-3.png"] },
  { title: "Gym", type: "Design exploration", images: ["/assets/gym.png"] },
  { title: "Payment", type: "Design exploration", images: ["/assets/payment.png"] },
  { title: "Beauty", type: "Design exploration", images: ["/assets/beauty.png"] }
];
