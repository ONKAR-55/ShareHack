export const playbooksData = [
  {
    id: 1,
    title: "Web Application Testing",
    description: "A comprehensive guide to testing web applications for common vulnerabilities like XSS, SQLi, and CSRF.",
    difficulty: "Beginner",
    category: "Web Application",
    steps: 12,
    isOfficial: true
  },
  {
    id: 2,
    title: "API Testing",
    description: "Step-by-step methodologies for hunting bugs in REST and GraphQL APIs.",
    difficulty: "Intermediate",
    category: "API Testing",
    steps: 8,
    isOfficial: true
  },
  {
    id: 3,
    title: "Bug Bounty",
    description: "A specialized approach and reconnaissance flow for bug bounty hunters to maximize their findings.",
    difficulty: "Intermediate",
    category: "Bug Bounty",
    steps: 15,
    isOfficial: true
  },
  {
    id: 4,
    title: "Network Pentesting",
    description: "Procedures and common attacks for internal and external network penetration testing.",
    difficulty: "Advanced",
    category: "Network Pentesting",
    steps: 10,
    isOfficial: true
  },
  {
    id: 5,
    title: "Active Directory",
    description: "Playbook for enumerating and exploiting Active Directory environments including Kerberoasting and AS-REP Roasting.",
    difficulty: "Advanced",
    category: "Active Directory",
    steps: 18,
    isOfficial: true
  },
  {
    id: 6,
    title: "Advanced JWT Testing",
    description: "Deep dive into forging and bypassing JSON Web Tokens.",
    difficulty: "Advanced",
    category: "API Testing",
    steps: 5,
    isOfficial: false
  }
];

export const stepsData = [
    { 
      id: 1, 
      title: "Information Gathering", 
      goal: "Discover assets, endpoints and parameters.",
      tools: [
        { name: "Amass", id: "amass" },
        { name: "ffuf", id: "ffuf" },
        { name: "Burp Suite", id: "burp-suite" }
      ],
      expectedOutput: ["Subdomains", "Endpoints", "Parameters"]
    },
    { 
      id: 2, 
      title: "Vulnerability Scanning", 
      goal: "Identify potential misconfigurations and outdated software versions.",
      tools: [
        { name: "Nmap", id: "nmap" },
        { name: "Nuclei", id: "nuclei" }
      ],
      expectedOutput: ["Open Ports", "CVEs", "Misconfigurations"]
    },
    { 
      id: 3, 
      title: "Exploitation", 
      goal: "Attempt to exploit discovered vulnerabilities safely to verify impact.",
      tools: [
        { name: "Metasploit", id: "metasploit" },
        { name: "SQLmap", id: "sqlmap" }
      ],
      expectedOutput: ["Proof of Concept", "Confirmed Vulnerability"]
    },
    { 
      id: 4, 
      title: "Post Exploitation", 
      goal: "Determine the extent of the breach and potential pivot points.",
      tools: [
        { name: "BloodHound", id: "bloodhound" }
      ],
      expectedOutput: ["Attack Paths", "Privilege Escalation Vectors"]
    },
    { 
      id: 5, 
      title: "Reporting", 
      goal: "Document findings, steps to reproduce, and mitigation strategies.",
      tools: [
        { name: "ShareHack Builder", id: "builder" }
      ],
      expectedOutput: ["Executive Summary", "Technical Details", "Remediation"]
    },
  ];

export const userCreatedPlaybooks = [
  {
    id: 101,
    title: "My Custom Recon Workflow",
    description: "A fast and noisy reconnaissance playbook for initial target discovery.",
    difficulty: "Intermediate",
    category: "Information Gathering",
    steps: 5,
    isOfficial: false,
    rating: 4.8,
    saves: 124
  },
  {
    id: 102,
    title: "Quick XSS Check",
    description: "Steps to quickly identify reflected XSS on a single endpoint.",
    difficulty: "Beginner",
    category: "Web Application",
    steps: 3,
    isOfficial: false,
    rating: 4.2,
    saves: 45
  }
];