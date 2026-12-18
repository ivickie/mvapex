export const PROJECTS = [
  {
    slug: 'susse-wellness-spa',
    name: 'Susse Wellness Spa',
    shortTag: 'Commercial Web · Booking & Payments',
    categories: ['web-development', 'digital-solutions'],
    categoryLabels: ['Web Development', 'Digital Solutions'],
    industry: 'Hospitality & Wellness',
    location: 'Kuje, Abuja, Nigeria',
    productType: 'Web Booking & E-Commerce Platform',
    liveUrl: 'https://www.sussespa.com/',
    image: '/assets/sussespa-live.png',
    imageAlt: 'Live homepage screenshot of the Susse Wellness Spa booking platform',
    isActualScreenshot: true,
    summary:
      '4-step online spa booking platform, skincare boutique, and OTP guest portal powered by Moniepoint/Monnify payments.',
    overview:
      'Susse Wellness Spa needed a commercial web platform matching its Abuja sanctuary while automating bookings, deposit payments, and skincare sales.',
    problem:
      'Manual chat and phone bookings caused scheduling conflicts, unconfirmed no-shows, and slow inquiries across 48 spa offerings.',
    solution:
      'We engineered a complete web platform with 9 treatment categories, a 4-step online reservation flow, an online boutique, and an OTP-secured guest booking portal.',
    features: [
      '9 wellness disciplines and 48 treatments with live ₦ pricing',
      '4-step online appointment booking with date, time, and guest notes',
      'Moniepoint / Monnify checkout (cards, USSD, bank transfer)',
      '50% deposit or 100% full online payment enforcement',
      'OTP-verified Guest Portal (/find-my-booking) to check status or pay balances',
      'Skincare boutique (/shop), cart, light/dark mode, and WhatsApp support'
    ],
    techStack: [
      'Responsive Web Architecture',
      'Moniepoint / Monnify Payment Gateway',
      'OTP Guest Lookup Flow',
      'Light & Dark Theme System'
    ],
    contributions: [
      'Luxury hospitality UX/UI design',
      'Booking engine & deposit state logic',
      'Boutique catalog & shopping bag',
      'Mobile optimization & production launch'
    ],
    results: [
      'Live platform operating at sussespa.com',
      'Enforced 50% deposit or full online checkout—eliminating pay-on-arrival friction',
      'Enabled 24/7 self-service booking lookup and balance payments'
    ],
    schemaType: 'WebApplication',
    operatingSystem: 'Web Browser'
  },
  {
    slug: 'glorybeam',
    name: 'GloryBeam',
    shortTag: 'AI Desktop Software',
    categories: ['ai-applications', 'desktop-software', 'digital-solutions'],
    categoryLabels: ['AI Applications', 'Desktop Software'],
    industry: 'Church Media Technology',
    location: 'Local & International',
    productType: 'Desktop Software Application',
    liveUrl: '',
    image: '',
    imageAlt: 'GloryBeam AI-powered church presentation desktop software preview',
    isActualScreenshot: false,
    previewTheme: 'theme-indigo',
    previewHeader: 'GloryBeam · Desktop Presentation App',
    previewModules: [
      { title: 'AI Lyric & Scripture Cueing', desc: 'Fast context-aware slide retrieval' },
      { title: 'Dual-Display Output', desc: 'Operator deck + clean live stage feed' },
      { title: 'Offline-First Speed', desc: 'Native execution without internet' },
      { title: 'Service Playlists', desc: 'Worship, scriptures & announcements' }
    ],
    summary:
      'AI-powered church presentation desktop software engineered for fast lyric cueing, scripture projection, and offline-first live stability.',
    overview:
      'GloryBeam is native desktop software built by MV-Apex for church media teams—running directly on desktop hardware rather than inside a browser.',
    problem:
      'Media volunteers struggle with slow manual slide searches, fragmented scripture tools, and unreliable live projection when internet drops.',
    solution:
      'We built a dedicated desktop application pairing AI-assisted content retrieval with a dual-display live control deck for rapid, dependable projection.',
    features: [
      'Native desktop engine built for live church media booths',
      'AI-assisted lyric, scripture, and slide lookup',
      'Dual-screen separation for operator control and live projection',
      'Structured playlists for worship sets and sermons',
      'Offline-resilient local storage for uninterrupted services'
    ],
    techStack: [
      'Native Desktop Architecture',
      'AI / NLP Retrieval Layer',
      'Multi-Monitor Rendering Pipeline',
      'Local-First Media Storage'
    ],
    contributions: [
      'Desktop architecture & live-operator UX design',
      'AI scripture & lyric search workflow',
      'Multi-display projection output engineering',
      'Offline performance optimization'
    ],
    results: [
      'Proves MV-Apex engineering beyond websites into native AI desktop software',
      'Built for speed, reliability, and low operator friction during live services'
    ],
    schemaType: 'SoftwareApplication',
    operatingSystem: 'Desktop (Windows / macOS)'
  },
  {
    slug: 'fpm-global',
    name: 'FPM Global',
    shortTag: 'Enterprise Church Management',
    categories: ['enterprise-software', 'digital-solutions'],
    categoryLabels: ['Enterprise Software', 'Digital Solutions'],
    industry: 'Religious Institutions',
    location: 'Multi-Branch Operations',
    productType: 'Enterprise Management Software',
    liveUrl: '',
    image: '',
    imageAlt: 'FPM Global enterprise church management software preview',
    isActualScreenshot: false,
    previewTheme: 'theme-emerald',
    previewHeader: 'FPM Global · Enterprise Church Platform',
    previewModules: [
      { title: 'Member Directory', desc: 'Central records across ministries' },
      { title: 'Role Governance', desc: 'Granular access by leadership tier' },
      { title: 'Workflow Approvals', desc: 'Structured branch & dept processes' },
      { title: 'Executive Reports', desc: 'Live attendance & activity visibility' }
    ],
    summary:
      'Enterprise church management software unifying member registries, departmental workflows, role governance, and multi-branch reporting.',
    overview:
      'FPM Global is an enterprise church management system replacing scattered spreadsheets with a unified administrative backbone.',
    problem:
      'Large ministries managing multiple departments and branches face fragmented records, slow reporting, and limited operational visibility.',
    solution:
      'MV-Apex engineered structured institutional data models, role-based access control, and workflow modules keeping leadership and staff aligned.',
    features: [
      'Centralized member and departmental registry',
      'Hierarchical role-based access control (RBAC)',
      'Multi-department and branch workflow coordination',
      'Executive oversight and operational reporting dashboards',
      'Scalable data model for multi-branch growth'
    ],
    techStack: [
      'Enterprise Web & API Architecture',
      'Hierarchical Relational Database',
      'RBAC & Audit Trails',
      'Modular Reporting Engine'
    ],
    contributions: [
      'Institutional workflow & hierarchy modeling',
      'Enterprise database & security design',
      'Full-stack administrative module engineering',
      'Deployment & governance setup'
    ],
    results: [
      'Unified fragmented church records into one structured enterprise system',
      'Demonstrates capability in complex institutional software workflows'
    ],
    schemaType: 'SoftwareApplication',
    operatingSystem: 'Web / Cloud Enterprise'
  },
  {
    slug: 'schoolmanagr',
    name: 'SchoolManagr Portal',
    shortTag: 'EdTech SaaS Platform',
    categories: ['saas-platforms', 'enterprise-software', 'web-development'],
    categoryLabels: ['SaaS Platforms', 'Enterprise Software'],
    industry: 'Education Technology',
    location: 'Nigeria',
    productType: 'Multi-Tenant SaaS Platform',
    liveUrl: '',
    image: '/assets/schoolmanagr.png',
    imageAlt: 'SchoolManagr EdTech SaaS portal dashboard',
    isActualScreenshot: true,
    summary:
      'Multi-tenant school management SaaS streamlining academic records, staff workflows, and parent-school communications.',
    overview:
      'SchoolManagr is a cloud SaaS platform helping schools digitize daily academic and administrative operations in one portal.',
    problem:
      'Schools relying on paper registers and disconnected tools face bottlenecks in grading, attendance, and parent communication.',
    solution:
      'We engineered a multi-tenant portal with isolated school workspaces and role-specific dashboards for admins and teachers.',
    features: [
      'Multi-tenant school workspace isolation',
      'Enrollment, attendance, and academic records',
      'Role-based admin and educator dashboards',
      'Parent-school communication workflows'
    ],
    techStack: [
      'Multi-Tenant SaaS Architecture',
      'Role-Based Auth',
      'Cloud Relational Database',
      'Responsive Portal UI'
    ],
    contributions: [
      'Multi-tenant schema & isolation design',
      'Admin & teacher dashboard UX',
      'Core academic module engineering'
    ],
    results: [
      'Scalable SaaS foundation ready for independent school onboarding',
      'Simplified coordination across school departments'
    ],
    schemaType: 'SoftwareApplication',
    operatingSystem: 'Web / Cloud SaaS'
  },
  {
    slug: 'realtorcrest',
    name: 'Realtorcrest Platform',
    shortTag: 'PropTech Web Platform',
    categories: ['web-development', 'saas-platforms'],
    categoryLabels: ['Web Development', 'SaaS Platforms'],
    industry: 'Real Estate (PropTech)',
    location: 'Nigeria',
    productType: 'Real Estate Portal',
    liveUrl: '',
    image: '/assets/realtorcrest.png',
    imageAlt: 'Realtorcrest real estate portal interface',
    isActualScreenshot: true,
    summary:
      'Interactive real estate portal for property agencies and developers to manage listings, showcase projects, and capture buyer leads.',
    overview:
      'Realtorcrest gives property agencies and developers in Nigeria a credible digital platform for verified listings and buyer inquiries.',
    problem:
      'Cluttered directories and slow mobile pages erode buyer trust and reduce qualified inspection bookings.',
    solution:
      'We built a clean, mobile-first PropTech portal with structured property filtering and direct lead-capture funnels.',
    features: [
      'Filterable property listing catalog',
      'Agency and broker network presentation',
      'Inspection inquiry & lead-capture flows',
      'Mobile-first responsive layout'
    ],
    techStack: [
      'Responsive Web Engineering',
      'Structured Property Search',
      'Technical SEO Architecture'
    ],
    contributions: [
      'PropTech UX & information architecture',
      'Listing portal development',
      'SEO & conversion alignment'
    ],
    results: [
      'Credible online presence tailored to Nigerian property buyers',
      'Streamlined listing discovery and buyer inquiries'
    ],
    schemaType: 'WebApplication',
    operatingSystem: 'Web Browser'
  },
  {
    slug: 'career-impact-lab',
    name: 'Career Impact Lab',
    shortTag: 'Digital Learning Platform',
    categories: ['web-development', 'digital-solutions'],
    categoryLabels: ['Web Development', 'Digital Solutions'],
    industry: 'Professional Training',
    location: 'Abuja, Nigeria & Global',
    productType: 'Digital Platform & Strategy',
    liveUrl: '',
    image: '/assets/career_impact.png',
    imageAlt: 'Career Impact Lab digital platform interface',
    isActualScreenshot: true,
    summary:
      'Career development platform built to structure training programs, guide participant onboarding, and support global outreach.',
    overview:
      'Career Impact Lab partnered with MV-Apex to create an authoritative web platform presenting its career acceleration programs.',
    problem:
      'Training brands need clear program architecture and smooth onboarding flows to convert visitors into enrolled participants.',
    solution:
      'We delivered product positioning, user journey mapping, and a fast, search-ready responsive web platform.',
    features: [
      'Structured career program pathways',
      'Conversion-focused participant onboarding',
      'Accessible mobile-first typography',
      'Search-optimized page structure'
    ],
    techStack: [
      'Product Strategy & UX',
      'Responsive Web Development',
      'On-Page SEO Optimization'
    ],
    contributions: [
      'Product positioning & user journeys',
      'Web design & frontend engineering',
      'SEO & conversion setup'
    ],
    results: [
      'Clear, credible digital home for programs and global outreach'
    ],
    schemaType: 'WebSite',
    operatingSystem: 'Web Browser'
  },
  {
    slug: 'lumina-crm',
    name: 'Lumina CRM & Growth Platform',
    shortTag: 'Digital Marketing & CRO',
    categories: ['digital-solutions', 'web-development'],
    categoryLabels: ['Digital Solutions', 'Web Development'],
    industry: 'B2B CRM & Growth',
    location: 'Nigeria',
    productType: 'Growth & Conversion Architecture',
    liveUrl: '',
    image: '/assets/lumina.png',
    imageAlt: 'Lumina CRM landing interface',
    isActualScreenshot: true,
    summary:
      'Conversion-focused B2B landing system and technical SEO strategy built to turn search traffic into qualified CRM leads.',
    overview:
      'Lumina needed a cohesive landing architecture capable of explaining its CRM clearly and capturing qualified B2B inquiries.',
    problem:
      'Generic landing pages and disjointed messaging created friction between initial search clicks and product demos.',
    solution:
      'We restructured the page hierarchy, applied technical SEO, and aligned conversion forms with analytics tracking.',
    features: [
      'B2B conversion landing architecture',
      'Technical SEO & search-intent alignment',
      'Structured lead forms & event tracking',
      'Fast mobile-first performance'
    ],
    techStack: [
      'Conversion Rate Optimization',
      'Technical SEO Strategy',
      'Responsive Web Engineering',
      'Analytics Instrumentation'
    ],
    contributions: [
      'Search-intent & growth strategy',
      'Landing UI design & build',
      'Funnel tracking setup'
    ],
    results: [
      'Aligned messaging, organic structure, and lead capture into one B2B funnel'
    ],
    schemaType: 'WebSite',
    operatingSystem: 'Web Browser'
  }
];
