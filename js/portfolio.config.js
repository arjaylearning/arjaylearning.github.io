/* Central content configuration. Edit this file to update the portfolio.
   Keep links as full URLs. Use empty strings to hide optional links. */
window.PORTFOLIO_CONFIG = {
  profile: {
    name: "Arjay Blanco Gayo",
    initials: "AG",
    role: "IT Professional · Analyst-minded Problem Solver",
    location: "Philippines",
    availability: "Open to analyst and technology opportunities",
    focus: "Software · Analysis · Data",
    tagline: "A technology professional combining software development experience with analytical thinking, process awareness and a focus on useful outcomes.",
    aboutLead: "I enjoy understanding how products, people and processes fit together and using that understanding to make work clearer and more effective.",
    aboutBody: "My background spans software development, IT support and operations. I bring a developer’s understanding of how applications work, an analytical approach to troubleshooting, and an appreciation for accurate documentation and collaboration.",
    email: "accarjay21@gmail.com",
    links: [
      //{ label: "LinkedIn", url: "https://www.linkedin.com/", external: true },
      { label: "GitHub", url: "https://github.com/", external: true }
    ]
  },
  facts: [
    { value: "3+", label: "Years in software development" },
    { value: "BS IT", label: "Academic foundation" },
    { value: "Agile", label: "Collaborative delivery" }
  ],
  skills: [
    { title: "Analysis & operations", icon: "◎", items: ["Requirements clarification", "Process documentation", "Data validation", "Issue tracking", "Cross-functional coordination"] },
    { title: "Data & reporting", icon: "▥", items: ["Excel", "SQL fundamentals", "Data cleaning", "Reporting concepts", "Power BI fundamentals"] },
    { title: "Software & systems", icon: "⌘", items: ["Swift", "Objective-C", "C#", "Application troubleshooting", "SDLC"] },
    { title: "Tools & collaboration", icon: "↗", items: ["Jira", "Confluence", "Agile / Scrum", "Microsoft Office", "Technical documentation"] }
  ],
  experience: [
    { role: "iOS Developer", company: "Software Development", period: "2022 – 2024", description: "Contributed to native iOS application development using Swift and Objective-C. Worked within software delivery workflows, clarified requirements and investigated application issues.", tags: ["Swift", "Objective-C", "SDLC", "Agile"] },
    { role: "IT / Software Specialist", company: "IT Services", period: "2021", description: "Supported software and IT-related activities, including technical troubleshooting and application-focused work.", tags: ["Troubleshooting", "IT support", "Documentation"] },
    { role: "Associate Software Engineer", company: "Software Development", period: "2018", description: "Worked in a software engineering environment and gained practical experience with application development and delivery.", tags: ["C#", "Software development"] },
    { role: "Order Management Associate", company: "Business Process Operations", period: "2017", description: "Handled order-management workflows in an Australian business process environment, with attention to data accuracy and operational coordination.", tags: ["Order management", "Data accuracy", "Operations"] },
    { role: "Office Staff / CAD", company: "Technical & Administrative Support", period: "2016", description: "Provided office support and CAD-related assistance.", tags: ["CAD", "Administration"] }
  ],
  education: [
    { title: "Bachelor of Science in Information Technology", institution: "University / College", period: "2014", detail: "Undergraduate foundation in information technology." },
    { title: "Data Analytics Level III Training", institution: "Training Provider", period: "Professional development", detail: "Training exposure to Excel, SQL and data preparation concepts. Add provider and completion date when confirmed." }
  ],
  projects: [
    { id: "app-quality", title: "Application Quality Review", category: "Software", type: "Concept case study", description: "A structured example of how to document an application workflow, identify edge cases and organize findings for a development team.", image: "assets/images/project-quality.svg", alt: "Abstract application workflow and checklist preview", technologies: ["SDLC", "Jira", "Documentation"], demo: "", github: "", featured: true },
    { id: "data-cleaning", title: "Data Preparation Workflow", category: "Data", type: "Sample analysis", description: "A sample workflow for profiling a dataset, checking missing values and duplicates, standardizing fields and preparing reliable outputs.", image: "assets/images/project-data.svg", alt: "Data preparation table illustration", technologies: ["Excel", "SQL", "Data quality"], demo: "", github: "", featured: true },
    { id: "process-map", title: "Process Mapping", category: "Analysis", type: "Process documentation", description: "A lightweight process-mapping example showing how to capture a current-state workflow and surface handoff or validation opportunities.", image: "assets/images/project-process.svg", alt: "Process map with connected steps", technologies: ["Requirements", "Process mapping", "Documentation"], demo: "", github: "", featured: false }
  ],
  dashboards: [
    { id: "operations", title: "Operations Performance Overview", description: "A sample dashboard concept for tracking volume, turnaround time and operational trends. Replace this preview with a real screenshot and verified metrics.", image: "assets/images/Dashboard_Excel.png", alt: "Operations dashboard preview with summary cards and bar chart", technologies: ["Power BI", "KPI reporting", "Data visualization"], demo: "", github: "" },
    { id: "data-quality", title: "Data Quality Monitor", description: "A sample view for monitoring completeness, duplicates and validation outcomes across a dataset.", image: "assets/images/dashboard-quality.svg", alt: "Data quality dashboard preview with completeness indicators", technologies: ["Excel", "Data quality", "Reporting"], demo: "", github: "" }
  ]
};