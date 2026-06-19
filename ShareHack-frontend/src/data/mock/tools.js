export const toolsData = [
  {
    id: "nmap",
    name: "Nmap",
    category: "Information Gathering",
    difficulty: "Beginner",
    shortDescription: "Network discovery and port scanning tool.",
    officialWebsite: "https://nmap.org/",
    installation: {
      linux: "sudo apt install nmap",
      windows: "Download installer from https://nmap.org/download.html",
      mac: "brew install nmap"
    },
    prerequisites: ["Linux Basics", "Networking Basics"],
    commands: [
      {
        cmd: "nmap target.com",
        description: "Scan common ports."
      },
      {
        cmd: "nmap -sV target.com",
        description: "Detect service versions."
      },
      {
        cmd: "nmap -p- -T4 target.com",
        description: "Aggressive scan across all 65535 ports."
      }
    ],
    expectedOutputs: ["Open Ports", "Running Services", "Service Versions"],
    commonErrors: [
      { error: "Permission Denied", solution: "Use sudo before the nmap command to allow raw packet crafting." },
      { error: "Host Seems Down", solution: "The host might be blocking ping requests. Try adding the -Pn flag." }
    ],
    workflowPosition: ["Reconnaissance", "Scanning"],
    usedInPlaybooks: ["Web Pentesting", "Bug Bounty", "Network Pentesting"],
    relatedTools: ["Masscan", "Rustscan"],
    commonTasks: ["Find Open Ports", "Identify Services"],
    isOfficial: true
  },
  {
    id: "amass",
    name: "Amass",
    category: "Information Gathering",
    difficulty: "Intermediate",
    shortDescription: "Subdomain enumeration and attack surface mapping.",
    officialWebsite: "https://github.com/owasp-amass/amass",
    installation: {
      linux: "sudo snap install amass",
      windows: "Download binary from GitHub releases.",
      mac: "brew tap owasp-amass/amass && brew install amass"
    },
    prerequisites: ["Command Line Basics", "DNS Knowledge"],
    commands: [
      {
        cmd: "amass enum -d target.com",
        description: "Basic subdomain enumeration."
      },
      {
        cmd: "amass enum -active -d target.com",
        description: "Active enumeration attempting zone transfers."
      }
    ],
    expectedOutputs: ["Subdomain List", "Attack Surface Mapping"],
    commonErrors: [
      { error: "No config file found", solution: "Create a config.ini file to add API keys for better results." },
      { error: "Rate Limited", solution: "Increase delay or add more API keys to the config file." }
    ],
    workflowPosition: ["Reconnaissance"],
    usedInPlaybooks: ["Bug Bounty", "Web Application Testing"],
    relatedTools: ["Subfinder", "Assetfinder"],
    commonTasks: ["Subdomain Discovery", "Asset Mapping"]
  },
  {
    id: "ffuf",
    name: "ffuf",
    category: "Enumeration",
    difficulty: "Intermediate",
    shortDescription: "Fast web fuzzing tool written in Go.",
    officialWebsite: "https://github.com/ffuf/ffuf",
    installation: {
      linux: "go install github.com/ffuf/ffuf/v2@latest",
      windows: "Download binary from GitHub releases.",
      mac: "brew install ffuf"
    },
    prerequisites: ["Understanding of HTTP", "Wordlists (e.g., SecLists)"],
    commands: [
      {
        cmd: "ffuf -w wordlist.txt -u http://target.com/FUZZ",
        description: "Basic directory fuzzing."
      },
      {
        cmd: "ffuf -w wordlist.txt -u http://target.com/ -H 'Host: FUZZ.target.com'",
        description: "Virtual host fuzzing."
      }
    ],
    expectedOutputs: ["Hidden Endpoints", "Virtual Hosts", "Interesting Parameters"],
    commonErrors: [
      { error: "Too many 403s", solution: "Filter out status codes using -fc 403." },
      { error: "Missing wordlist", solution: "Ensure the path to your wordlist is correct." }
    ],
    workflowPosition: ["Content Discovery", "Fuzzing"],
    usedInPlaybooks: ["Web Application Testing", "Bug Bounty"],
    relatedTools: ["Gobuster", "Dirsearch"],
    commonTasks: ["Directory Discovery", "Virtual Host Discovery"]
  },
  {
    id: "burp-suite",
    name: "Burp Suite",
    category: "Web Testing",
    difficulty: "Beginner",
    shortDescription: "Web application security testing platform.",
    officialWebsite: "https://portswigger.net/burp",
    installation: {
      linux: "Download script from PortSwigger and run.",
      windows: "Download installer from PortSwigger.",
      mac: "Download DMG from PortSwigger."
    },
    prerequisites: ["HTTP/HTTPS Basics", "Browser Proxy Configuration"],
    commands: [
      {
        cmd: "Start Proxy",
        description: "Configure browser to use 127.0.0.1:8080"
      },
      {
        cmd: "Send to Repeater",
        description: "Ctrl+R (or Cmd+R) to send a request for manual manipulation."
      }
    ],
    expectedOutputs: ["Captured Traffic", "Security Findings", "Modified Requests"],
    commonErrors: [
      { error: "HTTPS sites not loading", solution: "Install PortSwigger CA certificate in your browser." },
      { error: "Port 8080 in use", solution: "Change proxy listener to another port like 8081." }
    ],
    workflowPosition: ["Manual Testing", "Intercepting"],
    usedInPlaybooks: ["Web Application Testing", "API Testing", "Bug Bounty"],
    relatedTools: ["OWASP ZAP", "Postman"],
    commonTasks: ["Intercept Traffic", "Manual Manipulation"]
  },
];

export const userSubmittedTools = [
  {
    id: "katana",
    name: "Katana",
    category: "Crawling",
    difficulty: "Intermediate",
    shortDescription: "A next-generation crawling and spidering framework.",
    status: "Pending",
    submittedAt: "3 days ago",
    installation: {
      linux: "go install github.com/owasp-amass/amass/v2@latest",
      windows: "Download binary from GitHub releases.",
      mac: "brew tap owasp-amass/amass && brew install amass"
      },
    prerequisites: ["Basic understanding of Go", "Command line usage"],
    commands: [
      {
        cmd: "katana -d example.com",
        description: "Start crawling example.com"
      },
      {
        cmd: "katana -u https://example.com -c config.yaml",
        description: "Run crawling with custom configuration"
      }
    ],
    expectedOutputs: ["Found URLs", "Sitemap", "HTML Reports"],
    commonErrors: [
      { error: "Command not found", solution: "Ensure Go is installed and added to PATH" },
      { error: "Rate limit exceeded", solution: "Adjust delay settings in the configuration file" }
    ],
    workflowPosition: ["Discovery", "Crawling"],
    usedInPlaybooks: ["Web Pentesting", "Reconnaissance"],
    relatedTools: ["Gospider", "Hakrawler"],
    commonTasks: ["URL Discovery", "Sitemap Generation"]
  },
  {
    id: "sqlmap",
    name: "SQLMap",
    category: "Web Testing",
    difficulty: "Advanced",
    shortDescription: "Automatic SQL injection and database takeover tool.",
    status: "Approved", 
    submittedAt: "2 weeks ago",
    installation: {
      linux: "pip install sqlmap",
      windows: "pip install sqlmap",
      mac: "pip install sqlmap"
    },
    prerequisites: ["Understanding of SQL", "OWASP Top 10"],
    commands: [
      {
        cmd: "sqlmap -u 'http://target.com/page.php?id=1' --dbs",
        description: "List all databases."
      },
      {
        cmd: "sqlmap -u 'http://target.com/page.php?id=1' -D dbname --tables",
        description: "List all tables in 'dbname'."
      }
    ],
    expectedOutputs: ["Database Names", "Table Names", "Vulnerable Parameters"],
    commonErrors: [
      { error: "Injection flagged as False Positive", solution: "Use --level=5 and --risk=3 for aggressive testing." },
      { error: "Cannot connect to DB", solution: "Try adding --tamper=space2comment to bypass basic WAFs." }
    ],
    workflowPosition: ["Manual Testing", "Vulnerability Analysis"],
    usedInPlaybooks: ["Web Application Testing", "Database Security"],
    relatedTools: ["NoSQLMap", "BlindSQLi"],
    commonTasks: ["SQL Injection", "Database Enumeration"]
  },
  {
    id: "custom-fuzzer",
    name: "MyCustomFuzzer",
    category: "Fuzzing",
    difficulty: "Beginner",
    shortDescription: "A simple fuzzer for testing basic inputs.",
    status: "Rejected",
    submittedAt: "1 month ago",
    installation: {
      linux: "sudo apt install nmap",
      windows: "Download installer from https://nmap.org/download.html",
      mac: "brew install nmap"
    },
    prerequisites: ["Basic understanding of HTTP", "Wordlists (e.g., SecLists)"],
    commands: [
      {
        cmd: "ffuf -w wordlist.txt -u http://target.com/FUZZ",
        description: "Basic directory fuzzing."
      },
      {
        cmd: "ffuf -w wordlist.txt -u http://target.com/ -H 'Host: FUZZ.target.com'",
        description: "Virtual host fuzzing."
      }
    ],
    expectedOutputs: ["Hidden Endpoints", "Virtual Hosts", "Interesting Parameters"],
    commonErrors: [
      { error: "Too many 403s", solution: "Filter out status codes using -fc 403." },
      { error: "Missing wordlist", solution: "Ensure the path to your wordlist is correct." }
    ],
    workflowPosition: ["Content Discovery", "Fuzzing"],
    usedInPlaybooks: ["Web Application Testing", "Bug Bounty"],
    relatedTools: ["Gobuster", "Dirsearch"],
    commonTasks: ["Directory Discovery", "Virtual Host Discovery"]
  }
];
