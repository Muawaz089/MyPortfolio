// Central data store. Edit this file to change content; no markup changes needed.
window.SITE = {
  bio: "I'm a Computer Science student. I build landing pages and fix broken websites. Low rates, clean work, professional results.",
  facts: [
    ["Studying", "Computer Science"],
    ["Focus", "Web Development"],
    ["Email", "mavizm233@gmail.com"]
  ],

  services: [
    {
      id: "landing",
      type: "Web",
      icon: "WEB",
      title: "Landing Page Design",
      summary: "Fast, good-looking landing pages that convert visitors into customers.",
      bullets: ["Fully responsive design", "Hero, features and contact sections", "Free revisions included"]
    },
    {
      id: "debug",
      type: "Web",
      icon: "FIX",
      title: "Website Debugging",
      summary: "Find and fix layout breaks, mobile issues and JavaScript bugs quickly.",
      bullets: ["CSS and layout bug fixes", "Mobile and cross-browser repairs", "Clear explanation of every fix"]
    },
    {
      id: "fullsite",
      type: "Web",
      icon: "CODE",
      title: "Full Website Design",
      summary: "Complete websites from design to launch, not just landing pages.",
      bullets: ["Full website design and build", "Responsive across all screen sizes", "Deployment ready"]
    }
  ],

  skills: [
    { name: "JavaScript", category: "Programming Languages" },
    { name: "Python", category: "Programming Languages" },
    { name: "HTML5 and CSS3", category: "Frontend Development" },
    { name: "Tailwind CSS", category: "Frontend Development" },
    { name: "Node.js and Express", category: "Backend Development" },
    { name: "REST APIs", category: "Backend Development" },
    { name: "SQL", category: "Databases and Tools" },
    { name: "Git and GitHub", category: "Databases and Tools" }
  ],

  projects: [
    {
      id: "saffron", title: "Saffron Stone Restaurant", status: "Live",
      type: "Landing Page",
      technologies: ["HTML", "CSS", "JavaScript"],
      description: "A warm, elegant restaurant landing page with menu highlights and reservation flow.",
      longDescription: "A fully responsive restaurant website featuring an inviting hero section, menu highlights, and a smooth contact and reservation section. Built with clean HTML, CSS and JavaScript.",
      keyFeatures: ["Responsive mobile-first design", "Menu showcase section", "Reservation and contact flow"],
      modelUrl: "", githubUrl: "", liveUrl: "https://muawaz089.github.io/Saffron-Stone-Restaurant-Website/"
    },
    {
      id: "northstar", title: "Northstar Digital Agency", status: "Live",
      type: "Landing Page",
      technologies: ["HTML", "CSS", "JavaScript"],
      description: "A sleek digital agency landing page built to attract and convert clients.",
      longDescription: "A modern digital agency landing page with bold typography, service highlights, team section and a call-to-action focused layout. Fully responsive across all screen sizes.",
      keyFeatures: ["Bold agency-style layout", "Services and team sections", "Conversion-focused CTA design"],
      modelUrl: "", githubUrl: "", liveUrl: "https://muawaz089.github.io/Northstar-Digital-Digital-Agency-Landing-Page/"
    },
    {
      id: "tindog", title: "TinDog", status: "Live",
      type: "Landing Page",
      technologies: ["HTML", "CSS", "Bootstrap"],
      description: "A fun Tinder-style landing page for dogs, built with Bootstrap.",
      longDescription: "TinDog is a playful Bootstrap landing page inspired by Tinder but for dogs. Features a bold hero, pricing cards, testimonials and a responsive layout.",
      keyFeatures: ["Bootstrap responsive layout", "Pricing and testimonials sections", "Fun, eye-catching design"],
      modelUrl: "", githubUrl: "", liveUrl: "https://muawaz089.github.io/TinDog/"
    },
    {
      id: "furnora",
      title: "Furnora",
      status: "Live",
      type: "E-Commerce",
      technologies: ["Node.js", "Express", "Tailwind CSS", "model-viewer"],
      description: "An e-commerce store where you can browse products, add them to a cart, and place items in your room with AR.",
      longDescription: "Furnora is a full-stack e-commerce store with a product showcase, cart and checkout. Each product opens in an interactive 3D viewer, and on phones the AR button places the item in your space.",
      keyFeatures: ["Interactive 3D product viewer", "AR placement on supported phones", "Product catalog, cart and checkout"],
      modelUrl: "",
      githubUrl: "", liveUrl: "https://muawaz089.github.io/Furnora/"
    },
    {
      id: "mafia-night",
      title: "Mafia Night",
      status: "Live",
      type: "Web Game",
      technologies: ["HTML", "CSS", "JavaScript", "PWA"],
      description: "A mobile-friendly multiplayer web version of the Mafia social deduction party game for 6–30 players, with a built-in moderator and a public display mode.",
      longDescription: "Mafia Night is a mobile-first, server-authoritative multiplayer Mafia game. Up to 30 players join one shared room on their own devices, with no separate human host required. Editions: Simple (Mafia, Doctor, Civilians) and Grandma (adds Grandma). The built-in moderator handles automatic role dealing, server-side timers and hold-to-reveal cards, shared-device narration cues with a browser text-to-speech fallback, QR code join, the ready check and automatic win checks. Living players can chat during discussion and voting, eliminated players have their own chat, and a silent public display mode is available via /?display=CODE. The PWA can be installed in supported browsers and active rooms can be restored from a JSON snapshot.",
      keyFeatures: ["6–30 players in one shared room, no separate host", "Simple (Mafia, Doctor, Civilians) and Grandma editions", "Server-authoritative roles, night actions and individual votes", "Built-in moderator: role dealing, timers, hold-to-reveal, narration cues, QR join", "Ready check, chat, public display mode, PWA and snapshot restore"],
      modelUrl: "",
      githubUrl: "https://github.com/Muawaz089/mafia-night", liveUrl: "https://mafia-night-mn.up.railway.app/"
    },
    {
      id: "customer-data", title: "Customer Data Cleanup", status: "Completed",
      type: "Excel",
      technologies: ["Microsoft Excel", "Data Cleaning"],
      description: "A messy customer list turned into a clean, consistent spreadsheet ready to use.",
      longDescription: "This workbook takes raw customer records and standardizes them across three sheets: Raw Data, Cleaned Data and Cleaning Notes. Duplicates were removed, emails were trimmed and lowercased, names and cities were consistently capitalized, and phone numbers were given one display format. A short summary sheet records every cleaning decision so the work is easy to review.",
      keyFeatures: ["Duplicate removal and normalized emails", "Consistent names, cities and phone formats", "Cleaning notes and summary sheet"],
      modelUrl: "", githubUrl: "", liveUrl: ""
    }
  ]
};
