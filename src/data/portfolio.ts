export const personalInfo = {
  name: "Mayank Pandey",
  role: "Full Stack & MERN Stack Developer",
  tagline: "Designed with Passion. Developed with Precision.",
  availability: "Available for Freelance & Full-Time Opportunities",
  email: "mp04042007@gmail.com",
  phone: "+91 9341283363",
  whatsapp: "https://wa.me/919341283363",
  githubUsername: "ErMayankPandey2007",
  githubUrl: "https://github.com/ErMayankPandey2007",
  linkedinUrl: "https://www.linkedin.com/in/mayank-pandey-2007-june/",
  instagramUrl: "https://www.instagram.com/mayankpandey5930/",
  location: "Lucknow, Uttar Pradesh, India",
  heroDescription:
    "I build scalable, secure, and high-performance digital solutions with modern technologies, transforming ideas into exceptional web and mobile experiences.",
  animatedTitles: [
    "Full Stack Developer",
    "MERN Stack Developer",
    "React.js Developer",
    "Backend Developer",
    "Web Application Developer",
    "Mobile App Developer",
  ],
  about: {
    heading: "Building tools for everyday work",
    paragraphs: [
      "At DigiCoders Technologies, I build CRM and ERP software with the MERN stack. My work spans the screens teams use every day and the APIs behind them.",
      "I also build cross-platform mobile apps with Flutter. I focus on responsive layouts, real-time notifications and making sure each user has access to the right features.",
    ],
    stats: [
      { label: "Years of Experience", value: 1, suffix: "+" },
      { label: "Projects Completed", value: 15, suffix: "+" },
      { label: "Technologies Used", value: 20, suffix: "+" },
      { label: "Clients Served", value: 12, suffix: "+" },
    ],
  },
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Process", href: "#process" },
  { label: "GitHub", href: "#github" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export type SkillCategory =
  | "All"
  | "Frontend"
  | "Backend"
  | "Database"
  | "Mobile"
  | "Tools & Deployment";

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, "All">;
  level: string;
}

export const skillCategories: SkillCategory[] = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Mobile",
  "Tools & Deployment",
];

export const skills: SkillItem[] = [
  // Frontend
  { name: "HTML5", category: "Frontend", level: "Advanced" },
  { name: "CSS3", category: "Frontend", level: "Advanced" },
  { name: "JavaScript", category: "Frontend", level: "Advanced" },
  { name: "React.js", category: "Frontend", level: "Advanced" },
  { name: "Tailwind CSS", category: "Frontend", level: "Advanced" },
  { name: "Bootstrap", category: "Frontend", level: "Advanced" },
  { name: "Next.js", category: "Frontend", level: "Intermediate" },
  // Backend
  { name: "Node.js", category: "Backend", level: "Advanced" },
  { name: "Express.js", category: "Backend", level: "Advanced" },
  { name: "REST APIs", category: "Backend", level: "Advanced" },
  { name: "JWT Authentication", category: "Backend", level: "Advanced" },
  { name: "Python", category: "Backend", level: "Intermediate" },
  { name: "Django", category: "Backend", level: "Intermediate" },
  // Database
  { name: "MongoDB", category: "Database", level: "Advanced" },
  { name: "Mongoose", category: "Database", level: "Advanced" },
  { name: "MongoDB Atlas", category: "Database", level: "Advanced" },
  // Mobile
  { name: "Flutter", category: "Mobile", level: "Intermediate" },
  { name: "Dart", category: "Mobile", level: "Intermediate" },
  { name: "Firebase", category: "Mobile", level: "Intermediate" },
  { name: "Firebase Cloud Messaging", category: "Mobile", level: "Intermediate" },
  // Tools & Deployment
  { name: "Git", category: "Tools & Deployment", level: "Advanced" },
  { name: "GitHub", category: "Tools & Deployment", level: "Advanced" },
  { name: "VS Code", category: "Tools & Deployment", level: "Advanced" },
  { name: "Postman", category: "Tools & Deployment", level: "Advanced" },
  { name: "Vercel", category: "Tools & Deployment", level: "Advanced" },
  { name: "Render", category: "Tools & Deployment", level: "Advanced" },
  { name: "Netlify", category: "Tools & Deployment", level: "Advanced" },
  { name: "Cloudinary", category: "Tools & Deployment", level: "Advanced" },
];

export const services = [
  {
    title: "Full Stack Web Development",
    description: "End-to-end web applications built with modern architectures, clean code, and seamless performance.",
    icon: "Layers",
  },
  {
    title: "MERN Stack Development",
    description: "Scalable MongoDB, Express.js, React.js, and Node.js applications tailored for business growth.",
    icon: "Code2",
  },
  {
    title: "Mobile Application Development",
    description: "Cross-platform Android & iOS apps using Flutter, Dart, and Firebase with real-time notifications.",
    icon: "Smartphone",
  },
  {
    title: "Custom CRM Development",
    description: "Lead management, follow-up tracking, and sales pipeline automation built for your exact workflow.",
    icon: "Users",
  },
  {
    title: "ERP Software Development",
    description: "Comprehensive enterprise resource planning systems for schools, colleges, and businesses.",
    icon: "Building2",
  },
  {
    title: "Admin Dashboard Development",
    description: "Data-rich, role-based admin panels with analytics, charts, and granular access control.",
    icon: "LayoutDashboard",
  },
  {
    title: "REST API Development & Integration",
    description: "Secure, well-documented RESTful APIs with JWT authentication and third-party service hooks.",
    icon: "Webhook",
  },
  {
    title: "Website Design & Development",
    description: "Responsive, SEO-optimized, and visually striking websites that convert visitors into clients.",
    icon: "Globe",
  },
  {
    title: "Website Deployment & Maintenance",
    description: "Production hosting on Vercel, Render, and Netlify with ongoing monitoring and updates.",
    icon: "Rocket",
  },
  {
    title: "Third-Party API Integration",
    description: "Seamless integration of payment gateways, SMS/WhatsApp APIs, maps, and cloud storage.",
    icon: "Plug",
  },
];

export const experiences = [
  {
    role: "MERN Stack Developer",
    company: "DigiCoders Technologies Pvt. Ltd.",
    duration: "2024 – Present",
    location: "Lucknow, India",
    highlights: [
      "Full Stack Application Development using MongoDB, Express.js, React.js, and Node.js",
      "Client-Based Software Development from requirement gathering to Production Deployment",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
  },
  {
    role: "CRM & ERP Software Architect",
    company: "DigiCoders Technologies Pvt. Ltd.",
    duration: "2024 – Present",
    location: "Lucknow, India",
    highlights: [
      "Architected and delivered custom CRM and ERP Software for multiple enterprise clients",
      "Built School ERP, Solar CRM, Real Estate CRM, AayupOnes HRMS, and UNIXA RO & AMC CRM",
    ],
    technologies: ["MERN Stack", "Chart.js", "REST APIs", "Cloudinary"],
  },
  {
    role: "Backend, RBAC & Real-Time Systems",
    company: "DigiCoders Technologies Pvt. Ltd.",
    duration: "2024 – Present",
    location: "Lucknow, India",
    highlights: [
      "REST API Integration & secure JWT-based Role-Based Access Control (RBAC)",
      "Implemented Real-Time Notifications using Firebase Cloud Messaging (FCM) & Mobile Integration",
    ],
    technologies: ["JWT", "Firebase", "FCM", "Flutter", "Postman"],
  },
];

export type ProjectCategory =
  | "All Projects"
  | "Websites"
  | "MERN Applications"
  | "Mobile Applications"
  | "CRM Software"
  | "ERP Software";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All Projects">;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  status: "Production" | "Completed" | "In Progress";
  liveUrl?: string;
  adminUrl?: string;
  apkUrl?: string;
  githubUrl?: string;
  features: string[];
  contributions: string[];
}

export const projectCategories: ProjectCategory[] = [
  "All Projects",
  "Websites",
  "MERN Applications",
  "Mobile Applications",
  "CRM Software",
  "ERP Software",
];

export const projects: ProjectItem[] = [
  {
    id: "contract-bazaar",
    title: "Contract Bazaar – Construction Material Marketplace",
    category: "MERN Applications",
    shortDescription: "B2B/B2C construction material marketplace connecting contractors, suppliers, and buyers.",
    fullDescription:
      "A full-featured construction material marketplace enabling contractors and builders to source materials, compare vendor quotes, and manage orders seamlessly.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Cloudinary"],
    status: "Production",
    adminUrl: "https://contractbazar-admin.vercel.app/login",
    features: ["Vendor & Contractor Portals", "Product Catalog & Quote Requests", "Order Tracking Dashboard", "Role-Based Access Control"],
    contributions: ["Designed MongoDB schemas", "Built REST APIs & JWT auth", "Developed responsive React storefront & admin panel"],
  },
  {
    id: "school-erp",
    title: "School ERP Management System",
    category: "ERP Software",
    shortDescription: "End-to-end school administration platform covering admissions, fees, attendance, and exams.",
    fullDescription:
      "Comprehensive School ERP streamlining academic and administrative operations across Superadmin, Branch, School, Library, Fee, Teachers, Warden, Staff, Transport, and Parent/Student panels.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://erp-parent-stu-panel.onrender.com",
    adminUrl: "https://erp-superadmin-panel-frontend-0tth.onrender.com",
    features: ["Student & Staff Management", "Automated Fee & Receipt Generation", "Attendance & Timetable Tracking", "10+ Role-Based Panels"],
    contributions: ["Architected multi-role RBAC", "Implemented fee calculation & reporting APIs", "Built interactive admin dashboard"],
  },
  {
    id: "solar-crm",
    title: "Devagya Solar CRM",
    category: "CRM Software",
    shortDescription: "Specialized CRM for solar installation companies to track leads, site surveys, and subsidies.",
    fullDescription:
      "Tailored CRM solution for solar energy businesses managing customer inquiries, site inspections, quotation workflows, and installation milestones.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Chart.js"],
    status: "Production",
    adminUrl: "https://solar-crm-frontend-six.vercel.app/login",
    features: ["Lead & Follow-up Pipeline", "Site Survey & Proposal Tracking", "Installation Milestone Alerts", "Sales Analytics"],
    contributions: ["Built lead lifecycle state machine", "Created sales & conversion analytics", "Integrated automated notification triggers"],
  },
  {
    id: "aayupones-hrms",
    title: "AayupOnes HRMS",
    category: "ERP Software",
    shortDescription: "Human Resource Management System for attendance, payroll, leave, and employee lifecycle.",
    fullDescription:
      "Enterprise HRMS platform automating employee onboarding, daily attendance, leave approvals, and monthly payroll processing.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://www.aayuptechnologies.com",
    adminUrl: "https://hrms.aayuptechnologies.com/login",
    features: ["Employee Directory & Onboarding", "Leave & Attendance Management", "Payroll & Payslip Generation", "Departmental Role Hierarchy"],
    contributions: ["Developed payroll & attendance modules", "Implemented secure role permissions", "Optimized database queries"],
  },
  {
    id: "real-estate-crm",
    title: "Real Estate CRM",
    category: "CRM Software",
    shortDescription: "Property & client management CRM with site visit scheduling and broker commission tracking.",
    fullDescription:
      "Real estate CRM built for property developers and agencies to manage inventory, client inquiries, site visits, and booking payments.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API"],
    status: "Production",
    adminUrl: "https://real-state-panel-dg2u.vercel.app/login",
    features: ["Property Inventory & Unit Status", "Site Visit Scheduling", "Client Follow-up Reminders", "Booking & Payment Ledger"],
    contributions: ["Designed property unit availability engine", "Built RESTful backend & dashboard UI"],
  },
  {
    id: "loan-management",
    title: "Loan Management System",
    category: "MERN Applications",
    shortDescription: "Financial software for loan origination, EMI scheduling, interest calculation, and collections.",
    fullDescription:
      "Secure loan management platform handling customer KYC, loan approval workflows, automated EMI schedules, and repayment tracking.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    status: "Production",
    liveUrl: "https://loan-management-website-five.vercel.app/",
    adminUrl: "https://loan-management-admin-panel.vercel.app/",
    features: ["KYC & Document Verification", "Automated EMI & Interest Calculator", "Repayment & Overdue Tracking", "Audit Logs"],
    contributions: ["Implemented EMI calculation engine", "Built secure financial reporting endpoints"],
  },
  {
    id: "unixa-ro-crm",
    title: "UNIXA RO and AMC CRM",
    category: "CRM Software",
    shortDescription: "Service & AMC management CRM for water purifier sales, technician dispatch, and renewals.",
    fullDescription:
      "Dedicated CRM for RO water purifier businesses managing product installations, Annual Maintenance Contracts (AMC), and technician service tickets.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Firebase"],
    status: "Production",
    liveUrl: "https://www.unixa.co.in/",
    adminUrl: "https://unixa-admin-panel.vercel.app/login",
    features: ["AMC Renewal Reminders", "Technician Ticket Assignment", "Service History & Parts Tracking", "Push Notifications"],
    contributions: ["Integrated Firebase Cloud Messaging", "Built technician & admin workflows"],
  },
  {
    id: "medical-college-fee",
    title: "Fee Management System",
    category: "ERP Software",
    shortDescription: "Academic fee portal for institutions with installment plans and receipt automation.",
    fullDescription:
      "Specialized fee management system supporting course-wise fee structures, installment charges, and instant digital receipts.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    status: "Production",
    adminUrl: "http://feemanagement-frontend.vercel.app/",
    features: ["Course & Batch Fee Structures", "Installment & Fine Management", "Printable Digital Receipts", "Defaulter Reports"],
    contributions: ["Developed fee ledger & receipt generator", "Built role-based accountant dashboard"],
  },
  {
    id: "prime-residency",
    title: "Prime Residency & Prem Kunj Hotel Booking",
    category: "Websites",
    shortDescription: "Modern hotel booking website with room showcase, availability inquiry, and reservation flow.",
    fullDescription:
      "Responsive hospitality website for Prime Residency & Prem Kunj featuring room categories, amenities gallery, and multi-role admin panel.",
    technologies: ["React.js", "Tailwind CSS", "Node.js", "REST API"],
    status: "Production",
    liveUrl: "https://prime-residency-website.vercel.app/",
    adminUrl: "https://prime-residency-admin-panel.vercel.app/login",
    features: ["Room & Suite Showcase", "Instant Booking Inquiry", "Multi-Property Admin Panel", "Mobile-First UI"],
    contributions: ["Designed & developed frontend UI", "Integrated booking inquiry backend"],
  },
  {
    id: "neuravia-therapist",
    title: "Neuravia Therapist Website",
    category: "Websites",
    shortDescription: "Calming, modern web presence for mental health & therapy consultations.",
    fullDescription:
      "Clean, empathetic website and admin portal for Neuravia Therapy featuring service offerings, therapist bio, and confidential session booking.",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
    status: "Production",
    liveUrl: "https://www.theneuravia.com",
    adminUrl: "https://admin.theneuravia.com/",
    features: ["Session Booking Form", "Service & Therapy Guides", "Admin Management Panel", "Responsive Layout"],
    contributions: ["Crafted UI/UX & animations", "Implemented accessible form validation"],
  },
  {
    id: "coders-adda",
    title: "Coders Adda",
    category: "MERN Applications",
    shortDescription: "Developer community & learning hub for sharing coding resources, snippets, and courses.",
    fullDescription:
      "Interactive platform for developers and instructors to explore tutorials, manage courses, and collaborate on tech topics.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://coders-adda-website.vercel.app/",
    adminUrl: "https://codersadda-admin-panel.vercel.app/",
    features: ["User & Instructor Authentication", "Course & Snippet Publishing", "Search & Tag Filtering", "Responsive UI"],
    contributions: ["Built full MERN stack architecture", "Designed clean developer-focused UI"],
  },
  {
    id: "sparrow-cart",
    title: "Sparrow Cart",
    category: "Mobile Applications",
    shortDescription: "Full-stack e-commerce web, admin panel, and Android mobile shopping application.",
    fullDescription:
      "Complete e-commerce ecosystem with customer storefront, dedicated admin panel, and Google Play Store Android application.",
    technologies: ["React.js", "Node.js", "MongoDB", "Flutter", "Firebase"],
    status: "Production",
    liveUrl: "https://www.sparrowcart.in/",
    adminUrl: "https://admin.sparrowcart.in/login-panel",
    apkUrl: "https://play.google.com/store/apps/details?id=digi.coders.sparrowcart&hl=en_IN",
    features: ["Customer Storefront & App", "Order & Inventory Admin Panel", "Push Notifications", "Play Store Published"],
    contributions: ["Built backend APIs & admin panel", "Integrated mobile app workflows"],
  },
  {
    id: "zomo-cook",
    title: "Zomo Cook",
    category: "Mobile Applications",
    shortDescription: "Food & chef service mobile application with dedicated admin management panel.",
    fullDescription:
      "On-demand food and cook booking platform with Google Play Store Android app and web admin dashboard.",
    technologies: ["React.js", "Node.js", "MongoDB", "Flutter", "Firebase"],
    status: "Production",
    adminUrl: "https://zomo-cook-admin-panel.vercel.app/login",
    apkUrl: "https://play.google.com/store/apps/details?id=digi.coders.zomocook&hl=en_IN",
    features: ["Play Store Android App", "Admin Order & Chef Dashboard", "Real-Time Status Updates"],
    contributions: ["Developed admin dashboard", "Integrated REST APIs"],
  },
  {
    id: "triveni-inframech",
    title: "Triveni Inframech",
    category: "Websites",
    shortDescription: "Corporate infrastructure & engineering website with admin management portal.",
    fullDescription:
      "Professional corporate web presence for Triveni Inframech featuring project showcases, services, and an admin login panel.",
    technologies: ["React.js", "Node.js", "MongoDB", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://www.triveniinframech.com/",
    adminUrl: "https://www.triveniinframech.com/admin/login",
    features: ["Corporate Service Showcase", "Admin Content Portal", "Responsive Design"],
    contributions: ["Built responsive website & admin login"],
  },
  {
    id: "gharsekro",
    title: "GharSeKro",
    category: "MERN Applications",
    shortDescription: "Home services & local marketplace platform with dedicated admin panel.",
    fullDescription:
      "Full-stack home services platform connecting customers with verified service providers, complete with an admin dashboard.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    status: "Production",
    liveUrl: "https://gharsekro.com",
    adminUrl: "https://admin.gharsekro.com/auth",
    features: ["Service Booking Flow", "Admin Auth & Management", "Responsive UI"],
    contributions: ["Developed frontend & admin integration"],
  },
  {
    id: "aditya-publication",
    title: "Aditya Publication",
    category: "MERN Applications",
    shortDescription: "Book publishing & catalog website with dedicated admin management panel.",
    fullDescription: "Full-stack publication platform with book catalog, inquiries, and admin dashboard.",
    technologies: ["React.js", "Node.js", "MongoDB", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://aditya-publication-website.vercel.app/",
    adminUrl: "https://aditya-publication-admin-panel.vercel.app/",
    features: ["Book Catalog", "Admin Panel", "Responsive UI"],
    contributions: ["Built frontend & admin portal"],
  },
  {
    id: "vaulix-solar",
    title: "Vaulix Solar",
    category: "Websites",
    shortDescription: "Solar energy company website and admin management portal.",
    fullDescription: "Corporate website and admin dashboard for Vaulix Solar.",
    technologies: ["React.js", "Node.js", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://vaulixsolar.in",
    adminUrl: "https://admin.vaulixsolar.in/login",
    features: ["Solar Solutions Showcase", "Admin Portal", "SEO Optimized"],
    contributions: ["Developed website & admin login"],
  },
  {
    id: "kwik-cabs",
    title: "Kwik Cabs",
    category: "Websites",
    shortDescription: "Cab & car rental booking website.",
    fullDescription: "Fast, responsive cab booking website for local and outstation travel.",
    technologies: ["React.js", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://www.kwikcabs.in/",
    features: ["Ride Booking", "Fleet Showcase", "Mobile-First UI"],
    contributions: ["Designed & developed frontend"],
  },
  {
    id: "solarkara",
    title: "Solarkara",
    category: "Websites",
    shortDescription: "Clean energy & solar solutions corporate website.",
    fullDescription: "Modern solar energy website showcasing residential and commercial solar installations.",
    technologies: ["React.js", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://www.solarkara.in/",
    features: ["Product Showcase", "Inquiry Form", "Responsive Design"],
    contributions: ["Built responsive web UI"],
  },
  {
    id: "gol-gol-gappe",
    title: "Gol Gol Gappe",
    category: "MERN Applications",
    shortDescription: "Food brand website with live admin dashboard.",
    fullDescription: "Interactive food brand website paired with a full-featured admin dashboard.",
    technologies: ["React.js", "Node.js", "MongoDB"],
    status: "Production",
    liveUrl: "https://golgappe-website.onrender.com/",
    adminUrl: "https://gol-gol-gappe-admin-panel.vercel.app/dashboard",
    features: ["Menu Showcase", "Admin Dashboard", "Order Management"],
    contributions: ["Built website & admin dashboard"],
  },
  {
    id: "the-uv-salon",
    title: "The UV Salon",
    category: "Websites",
    shortDescription: "Luxury beauty & salon website.",
    fullDescription: "Stylish, responsive salon website with service menu and appointment inquiries.",
    technologies: ["React.js", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://theuvsalon.com/",
    features: ["Service Menu", "Gallery", "Appointment Inquiry"],
    contributions: ["Designed & built frontend"],
  },
  {
    id: "news-portal",
    title: "News Portal (Editor, Reporter & Admin)",
    category: "MERN Applications",
    shortDescription: "Multi-role news publishing platform with Editor, Reporter, and Main Admin panels.",
    fullDescription: "Complete digital news portal supporting live article publishing and role-based editorial workflows.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    status: "Production",
    liveUrl: "https://news-portal-website-self.vercel.app/",
    adminUrl: "https://news-portal-admin-panel.vercel.app",
    features: ["Multi-Role Editorial Panel", "Live News Feed", "Category Management"],
    contributions: ["Built RBAC & publishing workflows"],
  },
  {
    id: "kritom-hotel",
    title: "KritOm Hotel Website",
    category: "Websites",
    shortDescription: "Hospitality & hotel booking website.",
    fullDescription: "Responsive hotel website for KritOm featuring rooms, amenities, and booking inquiries.",
    technologies: ["React.js", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://omkrit.onrender.com",
    features: ["Room Showcase", "Booking Inquiry", "Responsive UI"],
    contributions: ["Built frontend UI"],
  },
  {
    id: "ojs",
    title: "OJS Platform",
    category: "MERN Applications",
    shortDescription: "Web platform with dedicated Admin and User panels.",
    fullDescription: "Full-stack web application with separate user and admin portals.",
    technologies: ["React.js", "Node.js", "MongoDB"],
    status: "Production",
    liveUrl: "https://ojs-website.vercel.app/",
    adminUrl: "https://ojs-admin-panel.vercel.app/",
    features: ["User Portal", "Admin Dashboard", "JWT Auth"],
    contributions: ["Developed frontend & admin panels"],
  },
  {
    id: "erp-noval-school",
    title: "ERP Noval School",
    category: "ERP Software",
    shortDescription: "School ERP login & management portal.",
    fullDescription: "Dedicated school ERP portal for Noval School.",
    technologies: ["React.js", "Node.js", "MongoDB"],
    status: "Production",
    liveUrl: "https://erp-noval-school.vercel.app/login",
    features: ["School Login Portal", "Academic Management"],
    contributions: ["Built ERP portal"],
  },
  {
    id: "ratan-khatri-sage",
    title: "Ratan Khatri Sage",
    category: "Websites",
    shortDescription: "Modern responsive portfolio & business website.",
    fullDescription: "Clean, fast-loading web application deployed on Vercel.",
    technologies: ["React.js", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://ratan-khatri-sage.vercel.app/",
    features: ["Responsive Layout", "Modern UI"],
    contributions: ["Built frontend"],
  },
  {
    id: "employee-task-admin",
    title: "Employee Task Admin",
    category: "ERP Software",
    shortDescription: "Employee task tracking & profile management admin panel.",
    fullDescription: "Internal admin dashboard for assigning and tracking employee tasks.",
    technologies: ["React.js", "Node.js", "MongoDB"],
    status: "Production",
    adminUrl: "https://employeetask-admin-panel.onrender.com/admin/profile",
    features: ["Task Assignment", "Employee Profiles"],
    contributions: ["Built admin dashboard"],
  },
  {
    id: "sales-management-crm",
    title: "Sales Management CRM",
    category: "CRM Software",
    shortDescription: "Sales pipeline and lead tracking CRM.",
    fullDescription: "CRM platform for managing sales teams, leads, and conversions.",
    technologies: ["React.js", "Node.js", "MongoDB"],
    status: "Production",
    liveUrl: "https://salesmanagementcrm-frontend.onrender.com",
    features: ["Sales Pipeline", "Lead Tracking"],
    contributions: ["Built CRM frontend & APIs"],
  },
  {
    id: "crm-suite",
    title: "Enterprise CRM Suite (Super Admin, Sales, Accountant, Installation)",
    category: "CRM Software",
    shortDescription: "Multi-panel enterprise CRM with Super Admin, Accountant, Installation, and Sales portals.",
    fullDescription: "Modular CRM suite with dedicated role-based panels for Super Admin, Admin, Accountant, Installation, and Sales teams.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    status: "Production",
    adminUrl: "https://crm-super-admin-panel.vercel.app/",
    features: ["5+ Role-Based CRM Panels", "Accounting & Installation Tracking", "Sales Pipeline"],
    contributions: ["Architected multi-panel CRM"],
  },
  {
    id: "pynexa",
    title: "Pynexa",
    category: "Websites",
    shortDescription: "Modern corporate & tech website.",
    fullDescription: "Responsive business website for Pynexa.",
    technologies: ["React.js", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://www.pynexa.in",
    features: ["Modern UI", "Responsive Design"],
    contributions: ["Built website"],
  },
  {
    id: "ghar-ka-sathi",
    title: "Ghar Ka Sathi",
    category: "MERN Applications",
    shortDescription: "Home service management admin panel.",
    fullDescription: "Admin dashboard for managing Ghar Ka Sathi home services.",
    technologies: ["React.js", "Node.js", "MongoDB"],
    status: "Production",
    adminUrl: "https://ghar-ka-sathi-panel.vercel.app/",
    features: ["Service Management", "Admin Panel"],
    contributions: ["Built admin panel"],
  },
  {
    id: "rk-food-vendator",
    title: "RK Food Vendator",
    category: "MERN Applications",
    shortDescription: "Multi-role food vendor & kitchen management system.",
    fullDescription: "Food vendor platform with Super Admin, Main Manager, Manager 2, and Chef login panels.",
    technologies: ["React.js", "Node.js", "MongoDB"],
    status: "Production",
    adminUrl: "https://momo-frontend-mu.vercel.app/login",
    features: ["Multi-Role Kitchen & Manager Panels", "Order Tracking"],
    contributions: ["Built role-based food vendor panel"],
  },
  {
    id: "sls-pharma",
    title: "SLS (Pharma Website)",
    category: "Websites",
    shortDescription: "Pharmaceutical company website.",
    fullDescription: "Clean, professional website for SLS Pharma.",
    technologies: ["React.js", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://sls-website-delta-topaz.vercel.app/",
    features: ["Pharma Product Catalog", "Responsive UI"],
    contributions: ["Built frontend"],
  },
  {
    id: "spartans-qatar",
    title: "Spartans Facility Management (Qatar)",
    category: "MERN Applications",
    shortDescription: "International facility management website & admin panel for Qatar client.",
    fullDescription: "Corporate website and admin portal for Spartans Facility Management in Qatar.",
    technologies: ["React.js", "Node.js", "MongoDB", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://sfm-website-nine.vercel.app",
    adminUrl: "https://sfm-admin-panel.vercel.app/",
    features: ["International Client Portal", "Admin Dashboard"],
    contributions: ["Built website & admin panel"],
  },
  {
    id: "noble-qatar",
    title: "Noble Housekeeping Trading & Contracting (Qatar)",
    category: "MERN Applications",
    shortDescription: "Housekeeping & contracting website with admin panel for Qatar client.",
    fullDescription: "Full-stack corporate website and admin login for Noble Housekeeping in Qatar.",
    technologies: ["React.js", "Node.js", "MongoDB", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://noble-website-ochre.vercel.app",
    adminUrl: "https://noble-admin-panel.vercel.app/login",
    features: ["Service Showcase", "Admin Portal"],
    contributions: ["Built website & admin panel"],
  },
  {
    id: "nuog-housing",
    title: "NUOG Housing Payments Limited",
    category: "MERN Applications",
    shortDescription: "Housing finance & payments website with admin panel.",
    fullDescription: "Financial services website and loan management admin panel for NUOG Housing.",
    technologies: ["React.js", "Node.js", "MongoDB"],
    status: "Production",
    liveUrl: "https://www.hausnuo.com",
    adminUrl: "https://loan-management-admin-panel.vercel.app/",
    features: ["Housing Finance Portal", "Admin Dashboard"],
    contributions: ["Built website & admin integration"],
  },
  {
    id: "ahmed-facility",
    title: "Ahmed Facility Services",
    category: "MERN Applications",
    shortDescription: "Facility services website and admin panel.",
    fullDescription: "Corporate website and admin dashboard for Ahmed Facility Services.",
    technologies: ["React.js", "Node.js", "MongoDB"],
    status: "Production",
    liveUrl: "https://ahmed-website-eta.vercel.app",
    adminUrl: "https://ahmed-admin-panel.vercel.app/",
    features: ["Service Catalog", "Admin Panel"],
    contributions: ["Built website & admin panel"],
  },
  {
    id: "uniquo-media",
    title: "Uniquo Media Website",
    category: "Websites",
    shortDescription: "Digital media & agency website.",
    fullDescription: "Modern agency website for Uniquo Media.",
    technologies: ["React.js", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://www.uniqomedia.com/",
    features: ["Agency Showcase", "Responsive UI"],
    contributions: ["Built frontend"],
  },
  {
    id: "chhaya-international",
    title: "Chhaya International Visa",
    category: "CRM Software",
    shortDescription: "Visa & immigration management admin panel.",
    fullDescription: "Admin portal for managing international visa applications and client approvals.",
    technologies: ["React.js", "Node.js", "MongoDB"],
    status: "Production",
    adminUrl: "https://chaya-admin-panel.vercel.app/login",
    features: ["Visa Application Tracking", "Admin Portal"],
    contributions: ["Built admin panel"],
  },
  {
    id: "qatar-yashin",
    title: "Qatar Yashin",
    category: "Websites",
    shortDescription: "International business website for Qatar client.",
    fullDescription: "Responsive corporate website for Yashin in Qatar.",
    technologies: ["React.js", "Tailwind CSS"],
    status: "Production",
    liveUrl: "https://yashin-website.vercel.app",
    features: ["Corporate Showcase", "Responsive Design"],
    contributions: ["Built website"],
  },
  {
    id: "nirvaan-care-crm",
    title: "Nirvaan Care CRM",
    category: "CRM Software",
    shortDescription: "Healthcare & care management CRM portal.",
    fullDescription: "Dedicated CRM for Nirvaan Care managing patient/client records and follow-ups.",
    technologies: ["React.js", "Node.js", "MongoDB"],
    status: "Production",
    adminUrl: "https://nirvaan-crm-frontend.vercel.app/login",
    features: ["Care Management", "Admin Portal"],
    contributions: ["Built CRM frontend"],
  },
];

export const education = [
  {
    degree: "B.Tech – Computer Science and Engineering",
    institution: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    duration: "Pursuing",
    description: "Advancing expertise in software engineering, distributed systems, algorithms, and full-stack architecture.",
  },
  {
    degree: "Diploma – Computer Science and Engineering",
    institution: "Government Polytechnic Sikandra, Kanpur Dehat",
    duration: "Completed",
    description: "Built a strong foundation in programming, data structures, databases, operating systems, and web technologies.",
  },
  {
    degree: "Python & Django Summer Training",
    institution: "Technical Summer Training Program",
    duration: "Summer Training",
    description: "Intensive hands-on training in Python programming, Django web framework, MVC/MVT architecture, and database integration.",
  },
  {
    degree: "Secondary Education",
    institution: "High School / Secondary Board",
    duration: "Completed",
    description: "Completed secondary education with a strong focus on mathematics and science.",
  },
];

export const achievements = [
  {
    title: "Best Performance Award – Python & Django Training",
    organization: "Summer Training Program",
    date: "2023",
    description: "Awarded for outstanding performance, clean code architecture, and project delivery during Python & Django training.",
  },
  {
    title: "Apprenticeship Certificate",
    organization: "DigiCoders Technologies Pvt. Ltd.",
    date: "2024",
    description: "Recognized for completing intensive full-stack apprenticeship on live industry projects.",
  },
  {
    title: "Professional Experience Certificate",
    organization: "DigiCoders Technologies Pvt. Ltd.",
    date: "2024 – Present",
    description: "Certified professional experience as a MERN Stack Developer delivering production CRM, ERP, and web apps.",
  },
  {
    title: "Industrial Visit Certificate",
    organization: "IT Industry Exposure Program",
    date: "2023",
    description: "Participated in technical industrial visit exploring enterprise software workflows and DevOps practices.",
  },
  {
    title: "Welcome Award – DigiCoders Technologies",
    organization: "DigiCoders Technologies Pvt. Ltd.",
    date: "2024",
    description: "Honored with the Welcome Award upon joining the core MERN Stack engineering team.",
  },
];

export const processSteps = [
  { step: "01", title: "Requirement Analysis", desc: "Understanding business goals, users, and technical scope." },
  { step: "02", title: "Planning", desc: "Architecting database schemas, APIs, and sprint milestones." },
  { step: "03", title: "UI/UX Design", desc: "Crafting intuitive, accessible, and futuristic interfaces." },
  { step: "04", title: "Development", desc: "Writing clean, modular frontend and backend code." },
  { step: "05", title: "API Integration", desc: "Connecting REST APIs, auth, payments, and third-party services." },
  { step: "06", title: "Testing", desc: "Validating edge cases, security, and cross-device responsiveness." },
  { step: "07", title: "Deployment", desc: "Launching to production on Vercel, Render, or cloud servers." },
  { step: "08", title: "Maintenance", desc: "Monitoring performance, updates, and continuous improvements." },
];

export const testimonials: {
  name: string;
  designation: string;
  company: string;
  feedback: string;
  rating: number;
}[] = [];

export const faqs = [
  {
    q: "What technologies do you specialize in?",
    a: "I specialize in the MERN Stack (MongoDB, Express.js, React.js, Node.js), Next.js, Tailwind CSS, Python/Django, and Flutter for cross-platform mobile applications.",
  },
  {
    q: "Are you available for freelance projects?",
    a: "Yes! I am available for freelance web, mobile, CRM, and ERP development projects as well as full-time opportunities.",
  },
  {
    q: "Can you develop custom CRM and ERP software?",
    a: "Absolutely. I have built production-grade CRM and ERP systems including School ERP, Solar CRM, Real Estate CRM, AayupOnes HRMS, and UNIXA RO & AMC CRM.",
  },
  {
    q: "Do you provide mobile application development?",
    a: "Yes, I build cross-platform Android & iOS mobile applications using Flutter, Dart, Firebase, and Firebase Cloud Messaging (FCM).",
  },
  {
    q: "Do you provide deployment and maintenance?",
    a: "Yes, I handle end-to-end deployment on platforms like Vercel, Render, and Netlify, along with ongoing maintenance and feature updates.",
  },
  {
    q: "How can I contact you for a project?",
    a: "You can reach out via the Contact form below, email me directly, or message me on WhatsApp using the floating button.",
  },
];
