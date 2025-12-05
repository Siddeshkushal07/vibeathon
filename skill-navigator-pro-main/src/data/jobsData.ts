export interface JobData {
  title: string;
  category: string;
  skills: string[];
}

export interface SkillResource {
  name: string;
  url: string;
  platform: string;
}

export const jobCategories = [
  "IT",
  "Non-IT",
  "Mechanical Engineering",
  "Civil Engineering",
  "Electrical Engineering (EEE)",
  "Electronics & Communication (ECE)"
];

export const jobs: JobData[] = [
  // IT Jobs
  { title: "Frontend Developer", category: "IT", skills: ["HTML", "CSS", "JavaScript", "React", "Git", "Responsive Design", "REST APIs"] },
  { title: "Backend Developer", category: "IT", skills: ["Node.js", "Python", "Flask", "SQL", "API Development", "Authentication", "Database Design"] },
  { title: "Full Stack Developer", category: "IT", skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "SQL", "Git", "REST APIs"] },
  { title: "Cloud Engineer", category: "IT", skills: ["AWS", "Docker", "Linux", "Kubernetes", "CI/CD", "Terraform"] },
  { title: "DevOps Engineer", category: "IT", skills: ["CI/CD", "Jenkins", "Git", "Docker", "Kubernetes", "Terraform", "Monitoring", "Linux"] },
  { title: "AI/ML Engineer", category: "IT", skills: ["Python", "NumPy", "Pandas", "Machine Learning", "Deep Learning", "TensorFlow", "Statistics"] },
  { title: "Data Scientist", category: "IT", skills: ["Python", "R", "Machine Learning", "Statistics", "Data Visualization", "SQL", "Deep Learning"] },
  { title: "Data Engineer", category: "IT", skills: ["Python", "SQL", "ETL", "Apache Spark", "Data Warehousing", "Cloud Platforms", "Big Data"] },
  { title: "Cybersecurity Expert", category: "IT", skills: ["Networking", "Linux", "Cryptography", "Penetration Testing", "Security Protocols", "Ethical Hacking"] },
  { title: "Network Engineer", category: "IT", skills: ["CCNA", "Routing", "Switching", "Firewalls", "TCP/IP", "Network Security"] },
  { title: "Data Analyst", category: "IT", skills: ["SQL", "Excel", "Python", "Tableau", "Statistics", "Data Visualization"] },
  { title: "UI/UX Designer", category: "IT", skills: ["Figma", "Adobe XD", "User Research", "Wireframing", "Prototyping", "Design Systems"] },
  { title: "Mobile App Developer", category: "IT", skills: ["React Native", "Flutter", "JavaScript", "REST APIs", "Git", "Mobile UI Design"] },
  { title: "Database Administrator", category: "IT", skills: ["SQL", "MySQL", "PostgreSQL", "Database Design", "Performance Tuning", "Backup & Recovery"] },
  { title: "Software Tester/QA Engineer", category: "IT", skills: ["Manual Testing", "Automation Testing", "Selenium", "Test Cases", "Bug Tracking", "API Testing"] },
  { title: "System Administrator", category: "IT", skills: ["Linux", "Windows Server", "Networking", "Scripting", "Active Directory", "Virtualization"] },
  { title: "Blockchain Developer", category: "IT", skills: ["Solidity", "Smart Contracts", "Web3.js", "Ethereum", "Cryptography", "JavaScript"] },
  
  // Non-IT Jobs
  { title: "Digital Marketing", category: "Non-IT", skills: ["SEO", "Google Ads", "Social Media Marketing", "Content Marketing", "Analytics", "Email Marketing"] },
  { title: "Business Analyst", category: "Non-IT", skills: ["Requirements Gathering", "Process Mapping", "SQL", "Excel", "Communication", "Documentation"] },
  { title: "Graphic Designer", category: "Non-IT", skills: ["Adobe Photoshop", "Illustrator", "InDesign", "Typography", "Color Theory", "Branding"] },
  { title: "HR Executive", category: "Non-IT", skills: ["Recruitment", "Employee Relations", "HRIS", "Labor Laws", "Performance Management", "Communication"] },
  { title: "Accountant", category: "Non-IT", skills: ["Tally", "Excel", "Financial Statements", "Taxation", "GST", "Auditing"] },
  { title: "Sales Manager", category: "Non-IT", skills: ["CRM", "Negotiation", "Lead Generation", "Sales Strategy", "Communication", "Market Analysis"] },
  
  // Mechanical Engineering
  { title: "Mechanical Design Engineer", category: "Mechanical Engineering", skills: ["AutoCAD", "SolidWorks", "Machine Design", "GD&T", "Material Selection"] },
  { title: "Maintenance Engineer", category: "Mechanical Engineering", skills: ["Preventive Maintenance", "Troubleshooting", "HVAC", "PLC Basics"] },
  { title: "Powertrain Engineer", category: "Mechanical Engineering", skills: ["Internal Combustion Engine", "Transmission Systems", "Thermodynamics", "CAD"] },
  
  // Civil Engineering
  { title: "Structural Engineer", category: "Civil Engineering", skills: ["Structural Analysis", "RCC Design", "STAAD Pro", "Material Science"] },
  { title: "Construction Manager", category: "Civil Engineering", skills: ["Project Planning", "Scheduling", "Cost Estimation", "Construction Management"] },
  { title: "Site Engineer", category: "Civil Engineering", skills: ["Surveying", "AutoCAD", "Quality Control", "Safety Management"] },
  { title: "Geotechnical Engineer", category: "Civil Engineering", skills: ["Soil Mechanics", "Foundation Design", "Geotechnical Investigations"] },
  
  // EEE
  { title: "Power Engineer", category: "Electrical Engineering (EEE)", skills: ["Power Systems", "Electrical Machines", "Transmission & Distribution", "Protection Systems"] },
  { title: "Control & Instrumentation Engineer", category: "Electrical Engineering (EEE)", skills: ["Control Systems", "PLC", "SCADA", "Sensors"] },
  { title: "Field Engineer (EEE)", category: "Electrical Engineering (EEE)", skills: ["Circuit Analysis", "Electrical Measurements", "Safety Protocols"] },
  { title: "Automation Engineer", category: "Electrical Engineering (EEE)", skills: ["PLC Programming", "Industrial Automation", "Electrical Drives"] },
  
  // ECE
  { title: "Design Engineer (ECE)", category: "Electronics & Communication (ECE)", skills: ["Digital & Analog Circuit Design", "PCB Design", "Microcontrollers"] },
  { title: "Embedded Systems Engineer", category: "Electronics & Communication (ECE)", skills: ["Microcontrollers", "C/C++", "RTOS", "Sensors & Actuators"] },
  { title: "Communication Engineer", category: "Electronics & Communication (ECE)", skills: ["Signals & Systems", "Wireless Communication", "Networking Protocols"] },
  { title: "Test & Validation Engineer", category: "Electronics & Communication (ECE)", skills: ["Signal Testing", "Oscilloscope Usage", "Debugging", "LabVIEW"] },
];

export const skillResources: Record<string, SkillResource[]> = {
  // IT Skills
  "HTML": [
    { name: "HTML & CSS Course", url: "https://www.freecodecamp.org/learn/2022/responsive-web-design/", platform: "freeCodeCamp" },
    { name: "Web Development Bootcamp", url: "https://www.udemy.com/course/the-web-developer-bootcamp/", platform: "Udemy" }
  ],
  "CSS": [
    { name: "Advanced CSS and Sass", url: "https://www.udemy.com/course/advanced-css-and-sass/", platform: "Udemy" },
    { name: "CSS for JavaScript Developers", url: "https://css-for-js.dev/", platform: "Josh Comeau" }
  ],
  "JavaScript": [
    { name: "JavaScript Algorithms", url: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/", platform: "freeCodeCamp" },
    { name: "The Complete JavaScript Course", url: "https://www.udemy.com/course/the-complete-javascript-course/", platform: "Udemy" }
  ],
  "React": [
    { name: "React Official Tutorial", url: "https://react.dev/learn", platform: "React Docs" },
    { name: "React - The Complete Guide", url: "https://www.udemy.com/course/react-the-complete-guide-incl-redux/", platform: "Udemy" }
  ],
  "Git": [
    { name: "Git Handbook", url: "https://guides.github.com/introduction/git-handbook/", platform: "GitHub" },
    { name: "Git Complete", url: "https://www.udemy.com/course/git-complete/", platform: "Udemy" }
  ],
  "Node.js": [
    { name: "Node.js Tutorial", url: "https://www.freecodecamp.org/news/free-8-hour-node-express-course/", platform: "freeCodeCamp" },
    { name: "Node.js Developer Course", url: "https://www.udemy.com/course/the-complete-nodejs-developer-course-2/", platform: "Udemy" }
  ],
  "Python": [
    { name: "Python Certification", url: "https://www.freecodecamp.org/learn/scientific-computing-with-python/", platform: "freeCodeCamp" },
    { name: "Python for Everybody", url: "https://www.coursera.org/specializations/python", platform: "Coursera" }
  ],
  "SQL": [
    { name: "SQL Tutorial", url: "https://www.w3schools.com/sql/", platform: "W3Schools" },
    { name: "SQL for Data Science", url: "https://www.coursera.org/learn/sql-for-data-science", platform: "Coursera" }
  ],
  "AWS": [
    { name: "AWS Training", url: "https://aws.amazon.com/training/", platform: "AWS" },
    { name: "AWS Certified Solutions Architect", url: "https://www.udemy.com/course/aws-certified-solutions-architect-associate-saa-c03/", platform: "Udemy" }
  ],
  "Docker": [
    { name: "Docker Docs", url: "https://docs.docker.com/get-started/", platform: "Docker" },
    { name: "Docker Mastery", url: "https://www.udemy.com/course/docker-mastery/", platform: "Udemy" }
  ],
  "Machine Learning": [
    { name: "ML Course by Andrew Ng", url: "https://www.coursera.org/learn/machine-learning", platform: "Coursera" },
    { name: "ML Crash Course", url: "https://developers.google.com/machine-learning/crash-course", platform: "Google" }
  ],
  "TensorFlow": [
    { name: "TensorFlow Tutorial", url: "https://www.tensorflow.org/tutorials", platform: "TensorFlow" },
    { name: "Deep Learning Specialization", url: "https://www.coursera.org/specializations/deep-learning", platform: "Coursera" }
  ],
  
  // Mechanical Skills
  "AutoCAD": [
    { name: "AutoCAD Certification", url: "https://www.autodesk.com/certification/overview", platform: "Autodesk" },
    { name: "AutoCAD Complete Course", url: "https://www.udemy.com/course/autocad-2d-and-3d/", platform: "Udemy" }
  ],
  "SolidWorks": [
    { name: "MySolidWorks Training", url: "https://my.solidworks.com/training", platform: "SolidWorks" },
    { name: "SolidWorks Essentials", url: "https://www.udemy.com/course/solidworks-essentials/", platform: "Udemy" }
  ],
  "Machine Design": [
    { name: "NPTEL Machine Design", url: "https://nptel.ac.in/courses/112104121", platform: "NPTEL" },
    { name: "Machine Design Course", url: "https://www.coursera.org/learn/machine-design", platform: "Coursera" }
  ],
  
  // Civil Skills
  "STAAD Pro": [
    { name: "Bentley Learning", url: "https://www.bentley.com/software/staad-pro/", platform: "Bentley" },
    { name: "STAAD Pro Course", url: "https://www.udemy.com/course/staad-pro/", platform: "Udemy" }
  ],
  "Structural Analysis": [
    { name: "NPTEL Structural Analysis", url: "https://nptel.ac.in/courses/105106050", platform: "NPTEL" },
    { name: "Structural Engineering", url: "https://www.coursera.org/learn/structural-engineering", platform: "Coursera" }
  ],
  
  // EEE Skills
  "Power Systems": [
    { name: "NPTEL Power Systems", url: "https://nptel.ac.in/courses/108104048", platform: "NPTEL" },
    { name: "Power Systems Analysis", url: "https://www.coursera.org/learn/power-systems", platform: "Coursera" }
  ],
  "PLC": [
    { name: "PLC Academy", url: "https://www.theautomationschool.com/", platform: "Automation School" },
    { name: "PLC Programming", url: "https://www.udemy.com/course/plc-programming-from-scratch/", platform: "Udemy" }
  ],
  "SCADA": [
    { name: "SCADA Basics", url: "https://realpars.com/scada/", platform: "RealPars" },
    { name: "SCADA Systems", url: "https://www.udemy.com/course/scada-systems/", platform: "Udemy" }
  ],
  
  // ECE Skills
  "Microcontrollers": [
    { name: "Arduino Getting Started", url: "https://www.arduino.cc/en/Guide", platform: "Arduino" },
    { name: "Embedded Systems Course", url: "https://www.coursera.org/learn/introduction-embedded-systems", platform: "Coursera" }
  ],
  "PCB Design": [
    { name: "KiCad Tutorial", url: "https://www.kicad.org/", platform: "KiCad" },
    { name: "PCB Design Course", url: "https://www.udemy.com/course/pcb-design/", platform: "Udemy" }
  ],
  "RTOS": [
    { name: "FreeRTOS Tutorial", url: "https://www.freertos.org/tutorial/", platform: "FreeRTOS" },
    { name: "Real-Time Systems", url: "https://www.coursera.org/learn/real-time-systems", platform: "Coursera" }
  ],
  "LabVIEW": [
    { name: "NI Learning", url: "https://www.ni.com/en/support/learn/labview-training.html", platform: "National Instruments" },
    { name: "LabVIEW Course", url: "https://www.udemy.com/course/labview-core-1/", platform: "Udemy" }
  ],
  
  // Generic resources for unmapped skills
  "default": [
    { name: "Search on Coursera", url: "https://www.coursera.org/search?query=", platform: "Coursera" },
    { name: "Search on Udemy", url: "https://www.udemy.com/courses/search/?q=", platform: "Udemy" }
  ]
};

export const getResourcesForSkill = (skill: string): SkillResource[] => {
  if (skillResources[skill]) {
    return skillResources[skill];
  }
  return [
    { name: `${skill} Courses`, url: `https://www.coursera.org/search?query=${encodeURIComponent(skill)}`, platform: "Coursera" },
    { name: `${skill} on Udemy`, url: `https://www.udemy.com/courses/search/?q=${encodeURIComponent(skill)}`, platform: "Udemy" },
    { name: `${skill} on freeCodeCamp`, url: `https://www.freecodecamp.org/news/search/?query=${encodeURIComponent(skill)}`, platform: "freeCodeCamp" }
  ];
};

export const generateRoadmap = (missingSkills: string[]) => {
  const weeks: { week: number; skills: { skill: string; tasks: string[] }[] }[] = [];
  const skillsPerWeek = Math.ceil(missingSkills.length / 4);
  
  for (let i = 0; i < Math.min(4, Math.ceil(missingSkills.length / skillsPerWeek)); i++) {
    const weekSkills = missingSkills.slice(i * skillsPerWeek, (i + 1) * skillsPerWeek);
    weeks.push({
      week: i + 1,
      skills: weekSkills.map(skill => ({
        skill,
        tasks: [
          `Watch introductory videos on ${skill}`,
          `Complete beginner exercises for ${skill}`,
          `Build a mini project using ${skill}`,
          `Take assessment quiz for ${skill}`
        ]
      }))
    });
  }
  
  return weeks;
};