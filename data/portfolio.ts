/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text or images anywhere on the site.
 */

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const profile = {
  name: "Abul Hasan",
  title: "Mechanical Engineering Graduate",
  intro:
    "Mechanical Engineering graduate from Chittagong University of Engineering and Technology (CUET) with experience in CFD simulation, engineering analysis and technical problem-solving. Passionate about applying engineering knowledge to solve practical industrial problems.",
  location: "Jaldhaka, Nilphamari, Rangpur, Bangladesh",
  contact: {
    linkedin: {
      label: "linkedin.com/in/abulhasan30",
      href: "https://linkedin.com/in/abulhasan30",
    },
    email: {
      label: "abulhasan0930@gmail.com",
      href: "mailto:abulhasan0930@gmail.com",
    },
    whatsapp: {
      label: "+880 1644-570930",
      href: "https://wa.me/8801644570930",
    },
  },
  heroPortrait: {
    src: "/images/hero-portrait.jpg",
    alt: "Portrait of Abul Hasan",
    width: 372,
    height: 496,
  } as Photo,
};

export const about = {
  paragraphs: [
    "I am a Mechanical Engineering graduate with a strong interest in engineering design, computational simulation and solving real-world engineering challenges. Throughout my academic journey, I have developed practical experience in Computational Fluid Dynamics (CFD), engineering analysis, numerical simulation and research through academic projects, my undergraduate thesis and conference publication.",
    "Beyond academics, I have actively participated in leadership roles, technical organizations, workshops and volunteer activities, which have strengthened my teamwork, communication and project management skills. I enjoy working in collaborative environments and continuously learning new tools and technologies to enhance my engineering capabilities.",
    "I aspire to build a successful career in engineering while contributing to innovative solutions through analytical thinking, technical expertise and continuous learning. I am equally motivated to pursue opportunities in industry and research, where I can apply engineering principles to solve practical problems and create meaningful impact.",
  ],
  education: {
    degree: "Bachelor of Science in Mechanical Engineering",
    institution: "Chittagong University of Engineering and Technology (CUET)",
    graduationYear: "2026",
  },
  interests: [
    "Computational Fluid Dynamics (CFD)",
    "Engineering Design & Simulation",
    "Manufacturing Engineering",
  ],
  careerObjective:
    "To build a successful career by applying engineering knowledge, computational modeling and analytical problem-solving to develop practical and innovative solutions. I am committed to continuously enhancing my technical expertise while contributing to both industrial applications and research-driven advancements in mechanical engineering.",
  languages: [
    { name: "Bangla", level: "Native" },
    { name: "English", level: "Working Proficiency" },
  ],
  portrait: {
    src: "/images/about-portrait.jpg",
    alt: "Abul Hasan",
    width: 329,
    height: 494,
  } as Photo,
  photo: {
    src: "/images/about.jpeg",
    alt: "Abul Hasan at CUET",
    width: 823,
    height: 682,
  } as Photo,
};

export const research = {
  thesis: {
    badge: "Undergraduate Research",
    title:
      "CFD Analysis of the Effect of Impeller Rotational Speed on the Hydrodynamic Performance of a Pitched Blade Turbine in a Stirred Tank",
    points: [
      "Conducted Computational Fluid Dynamics (CFD) simulations using ANSYS Fluent to investigate flow characteristics, mixing performance, and hydrodynamic behavior.",
    ],
    photos: [
      {
        src: "/images/research-thesis-1.jpg",
        alt: "CFD simulation results — stirred tank flow field",
        width: 960,
        height: 1280,
      },
      {
        src: "/images/research-thesis-2.jpg",
        alt: "CFD simulation results — pitched blade turbine analysis",
        width: 1071,
        height: 1280,
      },
    ] as Photo[],
  },
  conference: {
    badge: "Conference Presentation",
    title:
      "CFD Analysis of Shell-and-Tube Heat Exchanger with Geometric Modifications and Hybrid Nanofluid Potential",
    venue:
      "8th International Conference on Mechanical Engineering and Renewable Energy (ICMERE)",
    paperId: "231",
    photos: [
      {
        src: "/images/conference-1.jpg",
        alt: "Presenting at ICMERE",
        width: 595,
        height: 447,
      },
      {
        src: "/images/conference-2.jpg",
        alt: "ICMERE conference presentation",
        width: 678,
        height: 509,
      },
    ] as Photo[],
  },
};

export const industrial = {
  internship: {
    role: "Intern",
    company: "4H Dyeing & Printing Ltd., Chattogram",
    points: [
      "Gained practical exposure to textile manufacturing operations, production workflow, quality control and industrial process management.",
      "Observed the application of mechanical systems and maintenance practices in a large-scale manufacturing environment.",
    ],
  },
  visits: [
    {
      name: "Walton Hi-Tech Industries PLC",
      description:
        "Observed advanced manufacturing processes, refrigeration system production, automated assembly lines, quality assurance practices and modern industrial operations.",
    },
    {
      name: "Shikalbaha 225 MW (BPDB) Dual Fuel Power Plant",
      description:
        "Gained practical insights into thermal power generation, boiler systems, gas turbine operation and plant maintenance.",
    },
    {
      name: "Aftab Automobiles Ltd.",
      description:
        "Learned about automotive manufacturing, vehicle assembly processes, chassis integration, and quality control standards.",
    },
  ],
  workshops: [
    {
      name: "HVAC Design Training",
      organizer: "Organized by ASHRAE CUET Student Branch",
    },
    {
      name: "TechDay 2024 (Robotics Workshop)",
      organizer: "Organized by Robo Mechatronics Association Bangladesh",
    },
  ],
  photos: [
    {
      src: "/images/workshop-1.jpg",
      alt: "Workshop and technical training",
      width: 311,
      height: 557,
    },
    {
      src: "/images/workshop-2.jpg",
      alt: "Industrial visit",
      width: 421,
      height: 562,
    },
    {
      src: "/images/workshop-3.jpg",
      alt: "Technical training session",
      width: 406,
      height: 543,
    },
  ] as Photo[],
};

export const skills = [
  {
    category: "Engineering Software",
    icon: "MonitorCog",
    items: ["ANSYS Fluent", "SolidWorks", "Arduino IDE"],
  },
  {
    category: "Programming",
    icon: "Code2",
    items: ["C", "Fortran", "Arduino Programming"],
  },
  {
    category: "Microsoft Office",
    icon: "FileSpreadsheet",
    items: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint"],
  },
  {
    category: "Engineering Skills",
    icon: "Cog",
    items: [
      "Computational Fluid Dynamics (CFD)",
      "Engineering Design",
      "Numerical Simulation",
      "Technical Documentation",
      "Engineering Analysis",
    ],
  },
];

export const leadership = [
  {
    role: "Assistant Joint Secretary",
    organization: "CUET Automotive and Mobility Society (CAMS)",
    status: "Present",
  },
  {
    role: "Admin",
    organization: "Rangpur Division Association (RDA), CUET",
    status: "Present",
  },
  {
    role: "Office Secretary",
    organization: "House of Language & Literature (HLL), CUET",
    status: "Present",
  },
  {
    role: "Dining Manager",
    organization: "Kabi Kazi Nazrul Islam Hall, CUET",
    status: "June–July 2025",
    description:
      "Managed dining operations for approximately 500 residential students, coordinating daily meal services, resolving operational issues and ensuring smooth communication between students, dining staff and the management committee. This role strengthened my leadership, organizational and team coordination skills.",
  },
  {
    role: "Head of Event & IT Management",
    organization: "Hult Prize at CUET",
    status: "Former",
  },
  {
    role: "Co-founder",
    organization: "Science Club, Jaldhaka",
    status: "",
  },
];

export const outreach = {
  points: [
    "Conducted robotics training for rural students, contributing as an instructor.",
    "Organized STEM workshops and awareness programs.",
  ],
  photos: [
    {
      src: "/images/outreach-1.jpg",
      alt: "Robotics training for rural students",
      width: 549,
      height: 411,
    },
    {
      src: "/images/outreach-2.jpg",
      alt: "STEM workshop session",
      width: 538,
      height: 394,
    },
    {
      src: "/images/outreach-3.jpg",
      alt: "STEM awareness program",
      width: 1280,
      height: 576,
    },
    {
      src: "/images/outreach-4.jpg",
      alt: "Community outreach activity",
      width: 558,
      height: 418,
    },
  ] as Photo[],
};

export const hobbies = [
  {
    name: "Football",
    icon: "Trophy",
    description:
      "Football has been one of my passions. I have participated in numerous tournaments and won multiple championships, experiences that have strengthened my teamwork, leadership and competitive mindset.",
    photos: [
      {
        src: "/images/football-1.jpg",
        alt: "Football championship",
        width: 519,
        height: 527,
      },
      {
        src: "/images/football-2.jpg",
        alt: "Football tournament",
        width: 637,
        height: 433,
      },
      {
        src: "/images/football-3.jpg",
        alt: "Playing football",
        width: 275,
        height: 489,
      },
    ] as Photo[],
  },
  {
    name: "Traveling",
    icon: "Plane",
    description:
      "Passionate about exploring new places, experiencing different cultures and learning from diverse environments, which broadens my perspective and adaptability.",
    photos: [
      {
        src: "/images/travel-1.jpg",
        alt: "Traveling",
        width: 775,
        height: 775,
      },
      {
        src: "/images/travel-2.jpg",
        alt: "Exploring new places",
        width: 1200,
        height: 1200,
      },
    ] as Photo[],
  },
  {
    name: "Reading",
    icon: "BookOpen",
    description:
      "I enjoy reading novels, science fiction, detective fiction and history books, which enrich my knowledge.",
    photos: [] as Photo[],
  },
];

export const certificates = {
  intro:
    "A collection of professional certifications, technical training, workshops, conference and achievements that reflect my commitment to continuous learning and professional development.",
  items: [
    { src: "/images/certificate-1.jpg", alt: "Certificate", width: 993, height: 688 },
    { src: "/images/certificate-2.jpg", alt: "Certificate", width: 955, height: 701 },
    { src: "/images/certificate-3.jpg", alt: "Certificate", width: 973, height: 676 },
    { src: "/images/certificate-4.jpg", alt: "Certificate", width: 927, height: 689 },
    { src: "/images/certificate-5.jpg", alt: "Certificate", width: 941, height: 702 },
    { src: "/images/certificate-6.jpg", alt: "Certificate", width: 1069, height: 735 },
    { src: "/images/certificate-7.jpg", alt: "Certificate", width: 485, height: 442 },
    { src: "/images/certificate-8.jpg", alt: "Certificate", width: 484, height: 631 },
    { src: "/images/certificate-9.jpg", alt: "Certificate", width: 488, height: 643 },
  ] as Photo[],
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Research", href: "#research" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Leadership", href: "#leadership" },
  { label: "Outreach", href: "#outreach" },
  { label: "Hobbies", href: "#hobbies" },
  { label: "Certificates and Achievements", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];
