export const profile = {
  name: "Santhosh Reddy",
  fullName: "Santhosh Reddy Manda",
  role: "Senior Software Engineer",
  company: "Tata Elxsi",
  email: "santhoshreddy7082@gmail.com",
  phone: "+91-7981195912",
  linkedin: "https://www.linkedin.com/in/santhoshreddy-27a7b7312/",
  github: "https://github.com/SanthoshSanthu17",
  resume: "/santhosh-reddy-resume.pdf",
};

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const experiences = [
  {
    company: "Tata Elxsi",
    role: "Senior Software Engineer",
    duration: "Current",
    type: "Automotive · MBRDI PWT",
    summary:
      "I develop Python software for the Mercedes-Benz Research and Development India (MBRDI) Powertrain (PWT) project.",
    highlights: [
      "Migrated existing MATLAB-based PWT functionality into Python, helping reduce reliance on MATLAB licences.",
      "Built and maintained Python modules for automotive measurement data processing and validation.",
      "Worked on MATLAB-to-Python integration, JSON configurations, debugging, and integration issues.",
    ],
  },
  {
    company: "Cognis Solutions",
    role: "Software Developer",
    duration: "6 months",
    type: "Automotive · Client assignment",
    summary:
      "I was deployed to Tata Elxsi and assigned to the MBRDI PWT project.",
    highlights: [
      "Continued working on the same PWT project after joining Tata Elxsi.",
    ],
  },
  {
    company: "Tech Mahindra",
    role: "Associate Software Engineer",
    duration: "2 years, 10 months",
    type: "Financial technology · Railway signalling",
    summary:
      "I worked on C++ financial technology projects and analysed requirements for railway signalling proposals.",
    highlights: [
      "Completed six months of technical training before project assignments.",
      "Worked with C++ and Linux on projects associated with London Stock Exchange Group, including Tradeweb and Tullett Prebon.",
      "Supported Alstom railway signalling bids by analysing customer requirements, solution fit, and technical gaps using IBM DOORS.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Programming",
    detail: "Languages and technologies used in my work",
    skills: ["Python", "C++", "MATLAB", "Linux", "JSON"],
  },
  {
    title: "Automotive engineering",
    detail: "PWT data processing and MATLAB migration",
    skills: [
      "Measurement data processing",
      "Data validation",
      "MATLAB-to-Python migration",
      "MATLAB integration",
    ],
  },
  {
    title: "Requirements engineering",
    detail: "Requirements and feasibility work for railway signalling",
    skills: [
      "IBM DOORS",
      "Requirements analysis",
      "Solution feasibility",
      "Technical gap analysis",
    ],
  },
  {
    title: "Tools & collaboration",
    detail: "Development tools and version control",
    skills: ["Git", "GitHub", "Visual Studio Code", "PyCharm"],
  },
];

export const additionalResumeSkills = [
  "Django",
  "Django REST Framework",
  "Flask",
  "FastAPI",
  "Pandas",
  "NumPy",
  "MySQL",
  "PostgreSQL",
  "Jenkins",
  "Docker",
  "Kubernetes",
];

export const projects = [
  {
    number: "01",
    label: "Automotive software",
    title: "PWT · MATLAB to Python",
    description:
      "I migrated PWT functionality from MATLAB to Python for the MBRDI project, helping reduce reliance on MATLAB licences.",
    details: [
      "Developed Python modules to process and validate automotive measurement data.",
      "Worked on MATLAB integration and JSON-based configuration.",
      "Built a Python Dash dashboard to interpret MATLAB-generated .mat files and evaluate energy consumption forecasts.",
    ],
    tags: ["Python", "MATLAB", "JSON", "Automotive"],
  },
  {
    number: "02",
    label: "Financial technology",
    title: "LSEG · Tradeweb & Tullett Prebon",
    description:
      "I worked as a C++ developer on financial technology projects associated with London Stock Exchange Group.",
    details: [
      "Used C++ and Linux.",
      "Gained exposure to market data and feed handlers.",
    ],
    tags: ["C++", "Linux", "Financial technology"],
  },
  {
    number: "03",
    label: "Railway signalling",
    title: "Alstom · Requirements analysis",
    description:
      "I supported railway signalling bids and proposals by reviewing customer requirements and assessing existing solutions.",
    details: [
      "Identified whether existing solutions fully or partially met requirements, or where gaps remained.",
      "Used IBM DOORS for requirements-related work.",
    ],
    tags: ["IBM DOORS", "Requirements", "Feasibility"],
  },
];
