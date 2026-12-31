const courses = [
  [
    "Full Stack Web Development",
    "Computer Science",
    "Build complete web applications using front-end, back-end, databases, and APIs for seamless digital experiences.",
    [
      "HTML and CSS",
      "JavaScript and APIs",
      "Back-end databases"
    ]
  ],
  [
    "AI & ML",
    "Computer Science",
    "Develop smart systems that learn, adapt, and make decisions using algorithms and data patterns.",
    [
      "Training data",
      "Supervised learning",
      "Model evaluation"
    ]
  ],
  [
    "Cloud Computing",
    "Computer Science",
    "Store, manage, and access data remotely via scalable servers, platforms, and cloud-based services.",
    [
      "Cloud infrastructure",
      "Storage and networking",
      "Service deployment"
    ]
  ],
  [
    "Cyber Security",
    "Computer Science",
    "Protect systems, networks, and data from cyber threats using ethical hacking, encryption, and firewalls.",
    [
      "Network security",
      "Encryption basics",
      "Threat prevention"
    ]
  ],
  [
    "Data Science",
    "Computer Science",
    "Extract insights from complex data using statistical analysis, machine learning, and data visualization techniques.",
    [
      "Python and statistics",
      "Data visualization",
      "Predictive modelling"
    ]
  ],
  [
    "Data Analysis",
    "Computer Science",
    "Analyze raw data to find trends, make decisions, and improve business outcomes effectively.",
    [
      "Data cleaning",
      "Trend analysis",
      "Reporting and dashboards"
    ]
  ],
  [
    "Data Engineering",
    "Computer Science",
    "Design robust data pipelines and architectures for efficient data flow and processing.",
    [
      "Data pipelines",
      "Data warehouses",
      "Processing workflows"
    ]
  ],
  [
    "DSA (Data Structures & Algorithms)",
    "Computer Science",
    "Strengthen coding skills by mastering data structures, algorithms, and problem-solving techniques.",
    [
      "Arrays and trees",
      "Sorting and searching",
      "Time complexity"
    ]
  ],
  [
    "UI/UX Design",
    "Computer Science",
    "Design user-centric digital experiences with wireframes, prototypes, and usability testing principles.",
    [
      "User research",
      "Wireframes and prototypes",
      "Usability testing"
    ]
  ],
  [
    "Software Testing",
    "Computer Science",
    "Learn manual and automation testing to ensure bug-free and high-quality software products.",
    [
      "Test cases",
      "Manual testing",
      "Test automation"
    ]
  ],
  [
    "VLSI",
    "Electronics & Electrical",
    "Design and develop integrated circuits for electronics using advanced semiconductor technology and digital logic.",
    [
      "Digital logic",
      "Circuit design",
      "Design verification"
    ]
  ],
  [
    "Embedded System",
    "Electronics & Electrical",
    "Create intelligent systems by integrating software and hardware for real-time control in smart devices.",
    [
      "Microcontrollers",
      "Sensors",
      "Real-time control"
    ]
  ],
  [
    "IoT (Internet of Things)",
    "Electronics & Electrical",
    "Connect and control smart devices through the internet to build automated and intelligent environments.",
    [
      "Connected devices",
      "Sensor networks",
      "Automation"
    ]
  ],
  [
    "HEV (Hybrid Electric Vehicles)",
    "Electronics & Electrical",
    "Learn hybrid vehicle design, battery systems, and motor control for future-focused automotive engineering.",
    [
      "Battery systems",
      "Electric motors",
      "Hybrid powertrains"
    ]
  ],
  [
    "AutoCAD",
    "Civil & Mechanical",
    "Master computer-aided design tools to create precise 2D and 3D architectural and mechanical drawings.",
    [
      "2D drafting",
      "3D models",
      "Technical drawings"
    ]
  ],
  [
    "Structural Analysis",
    "Civil & Mechanical",
    "Analyze and design structures like bridges and buildings for strength, stability, and safety.",
    [
      "Loads and forces",
      "Beam analysis",
      "Structural stability"
    ]
  ],
  [
    "Construction Planning",
    "Civil & Mechanical",
    "Plan, schedule, and manage construction projects using modern tools and project management strategies.",
    [
      "Project schedules",
      "Resource planning",
      "Cost estimates"
    ]
  ],
  [
    "Human Resource",
    "Non-Tech",
    "Develop skills in hiring, managing talent, and maintaining a healthy and productive workplace culture.",
    [
      "Recruitment",
      "Employee relations",
      "Performance management"
    ]
  ],
  [
    "Digital Marketing",
    "Non-Tech",
    "Use SEO, social media, and advertising tools to grow businesses online and build strong brands.",
    [
      "Search optimization",
      "Social media",
      "Campaign planning"
    ]
  ],
  [
    "Finance",
    "Non-Tech",
    "Understand financial planning, budgeting, investments, and economic principles for smart money management.",
    [
      "Budgeting",
      "Financial statements",
      "Investment basics"
    ]
  ],
  [
    "Stock Market",
    "Non-Tech",
    "Learn trading, stock analysis, and risk management to build wealth through the equity market.",
    [
      "Equity markets",
      "Company analysis",
      "Risk management"
    ]
  ],
  [
    "Game Development",
    "Game Development",
    "Design and develop interactive games using coding, graphics, sound, and immersive storytelling techniques.",
    [
      "Game mechanics",
      "Level design",
      "Interactive storytelling"
    ]
  ],
  [
    "Nano Tech",
    "Bio-Tech & Medical",
    "Explore nanoscale science and technology for breakthroughs in medicine, electronics, and environmental solutions.",
    [
      "Nanomaterials",
      "Electronics applications",
      "Medical applications"
    ]
  ],
  [
    "Medical Coding",
    "Bio-Tech & Medical",
    "Translate healthcare services into standardized codes for billing and health record management.",
    [
      "Medical terminology",
      "Diagnostic codes",
      "Billing records"
    ]
  ],
  [
    "Generative AI & Machine Learning",
    "Professional",
    "AI models learn from data to generate new content and make predictions with intelligent insight.",
    [
      "Machine learning",
      "Generative models",
      "Content generation"
    ]
  ],
  [
    "Cloud Computing & DevOps",
    "Professional",
    "Scalable infrastructure and collaborative pipelines automate software delivery and operational efficiency across environments.",
    [
      "Cloud services",
      "Delivery pipelines",
      "Deployment automation"
    ]
  ],
  [
    "Cyber Security",
    "Professional",
    "Protecting systems, networks, and data from threats, attacks and unauthorized access through proactive defence.",
    [
      "Security assessment",
      "Threat monitoring",
      "Incident response"
    ]
  ],
  [
    "Data Science & Data Analysis",
    "Professional",
    "Extracting insights from data using analysis, visualization and modelling to inform business decisions and predictions.",
    [
      "Statistical analysis",
      "Data visualization",
      "Predictive models"
    ]
  ],
  [
    "Data Science with Python Certification Program",
    "IBM",
    "Use Python to analyze data, apply statistics and train machine learning models.",
    [
      "Python programming",
      "Mathematics and statistics",
      "Machine learning"
    ]
  ],
  [
    "Full Stack Web Development Certification Program",
    "IBM",
    "Build a complete application with front-end interfaces, back-end services and databases.",
    [
      "Front-end development",
      "Back-end development",
      "Data management"
    ]
  ],
  [
    "DevOps Certification Program",
    "IBM",
    "Learn Linux, Git, Docker and cloud deployment through a software delivery workflow.",
    [
      "Linux and scripting",
      "Git workflows",
      "Docker containers"
    ]
  ],
  [
    "Cyber Security Certification Program",
    "IBM",
    "Study network security, data protection and defensive security practices.",
    [
      "Network security",
      "Data security",
      "Defensive practices"
    ]
  ],
  [
    "CET, JEE, IIT",
    "Competitive Exams",
    "Prepare for engineering entrance exams with concept reviews, practice questions and mock tests.",
    [
      "KCET and JEE preparation",
      "NEET guidance",
      "Timed mock tests"
    ]
  ],
  [
    "Study Abroad",
    "Higher Education",
    "Compare countries and universities, plan applications and get guidance on scholarships and visas.",
    [
      "Country and university selection",
      "Admission and scholarship applications",
      "Visa preparation"
    ]
  ],
  [
    "Online MBA",
    "Higher Education",
    "Explore flexible online management programs in business analytics, finance, marketing, human resources and operations.",
    [
      "Business analytics",
      "Marketing and sales",
      "Finance and operations"
    ]
  ]
];