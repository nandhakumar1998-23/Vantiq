export type ServiceCategory = 'all' | 'enterprise' | 'commerce-apps' | 'growth-cloud';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  deliverables: string[];
  outcomeMetric: string;
  featured?: boolean;
}

export interface WebsiteTypeSpec {
  id: string;
  label: string;
  architecture: string;
  turnaround: string;
  headline: string;
  description: string;
  capabilities: string[];
  idealFor: string;
}

export type ProjectVisualKind =
  | 'dynamic-web'
  | 'saas-billing'
  | 'fintech-growth'
  | 'coldchain-erp'
  | 'fitness-crm';

export interface CaseStudyItem {
  id: string;
  projectNumber: string;
  client: string;
  location: string;
  industry: string;
  category: Exclude<ServiceCategory, 'all'>;
  year: string;
  title: string;
  headlineMetric: string;
  summary: string;
  challenge: string;
  solution: string;
  stack: string[];
  imageUrl?: string;
  visualKind?: ProjectVisualKind;
  results: { label: string; value: string }[];
}

export interface ContactPerson {
  name: string;
  role: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  specialty: string;
}

export const COIMBATORE_OFFICE = {
  city: 'Coimbatore',
  region: 'Coimbatore, Tamil Nadu, India',
  hubName: 'VANTIQ Engineering & Consulting Hub — Coimbatore',
  addressLine: 'Avinashi Road Tech Corridor, Peelamedu, Coimbatore 641004, Tamil Nadu',
  hours: 'Mon – Sat · 9:30 AM – 7:30 PM IST',
  coverage: 'Serving Coimbatore, Chennai, Bengaluru & Global Enterprise Clients',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Peelamedu+Coimbatore+Tamil+Nadu+India',
};

export const TEAM_CONTACTS: ContactPerson[] = [
  {
    name: 'Gokul',
    role: 'Co-Founder & Solutions Architect',
    phoneDisplay: '+91 7397 557 727',
    phoneHref: 'tel:+917397557727',
    whatsappNumber: '917397557727',
    specialty: 'Enterprise ERP, Billing & Custom Architecture',
  },
  {
    name: 'Lokesh',
    role: 'Head of Engineering & Delivery',
    phoneDisplay: '+91 63741 90961',
    phoneHref: 'tel:+916374190961',
    whatsappNumber: '916374190961',
    specialty: 'Dynamic Websites, E-Commerce & Mobile Apps',
  },
  {
    name: 'Nandhakumar',
    role: 'Director of CRM & Digital Growth',
    phoneDisplay: '+91 7448516897',
    phoneHref: 'tel:+917448516897',
    whatsappNumber: '917448516897',
    specialty: 'CRM Automation, Analytics & Digital Marketing',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ecommerce',
    number: '01',
    title: 'E-Commerce Platforms',
    category: 'commerce-apps',
    categoryLabel: 'Apps & Commerce',
    summary:
      'High-conversion B2B and D2C storefronts built with headless Next.js architectures, multi-vendor portals, Razorpay/Stripe checkout, and live warehouse inventory synchronization.',
    deliverables: [
      'Custom D2C & B2B Storefronts',
      'Multi-Vendor Marketplace Portals',
      'Real-Time Cart, Tax & Shipping Sync',
    ],
    outcomeMetric: '+165% average checkout conversion uplift',
    featured: true,
  },
  {
    id: 'dynamic-websites',
    number: '02',
    title: 'Dynamic Websites & CMS Portals',
    category: 'commerce-apps',
    categoryLabel: 'Apps & Commerce',
    summary:
      'Database-driven dynamic websites with live admin panels, instant catalog updates, multilingual pages, structured SEO schemas, and real-time inquiry routing.',
    deliverables: [
      'Next.js SSR / ISR Dynamic Rendering',
      'Custom Admin CMS & Media Manager',
      'Dynamic Service, Catalog & Blog Engines',
    ],
    outcomeMetric: 'Sub-1.0s page loads & live content control',
    featured: true,
  },
  {
    id: 'erp',
    number: '03',
    title: 'Enterprise ERP Systems',
    category: 'enterprise',
    categoryLabel: 'Enterprise Systems',
    summary:
      'Unified resource planning software connecting procurement, warehouse stock, manufacturing BOM, HR/payroll, and multi-branch accounting into one ledger.',
    deliverables: [
      'Procurement & Inventory Control',
      'Finance, Ledger & GST Compliance',
      'HR, Attendance & Payroll Modules',
    ],
    outcomeMetric: '38% faster cross-branch order dispatch',
    featured: true,
  },
  {
    id: 'crm',
    number: '04',
    title: 'CRM & Sales Pipelines',
    category: 'enterprise',
    categoryLabel: 'Enterprise Systems',
    summary:
      'Tailored customer relationship platforms featuring automated lead routing, WhatsApp and email follow-ups, support ticketing, and revenue forecasting.',
    deliverables: [
      'Omnichannel Lead Capture & Scoring',
      'WhatsApp & Email Drip Workflows',
      'Sales Team Quota & Funnel Dashboards',
    ],
    outcomeMetric: '2.4x faster lead response turnaround',
  },
  {
    id: 'software-dev',
    number: '05',
    title: 'Custom Software Development',
    category: 'enterprise',
    categoryLabel: 'Enterprise Systems',
    summary:
      'End-to-end web applications, SaaS products, microservices APIs, and legacy system modernization engineered for security and high concurrency.',
    deliverables: [
      'Full-Stack Next.js & Node.js Platforms',
      'REST / GraphQL & Third-Party APIs',
      'Legacy System Migration & Audits',
    ],
    outcomeMetric: '99.95% production uptime architecture',
  },
  {
    id: 'billing',
    number: '06',
    title: 'Billing & POS Software',
    category: 'commerce-apps',
    categoryLabel: 'Apps & Commerce',
    summary:
      'Fast GST/VAT-ready invoicing, barcode retail POS, recurring subscription billing, automated payment reminders, and one-click GSTR/accounting exports.',
    deliverables: [
      'Retail POS & Thermal Receipt Printing',
      'Recurring Subscription & Split Billing',
      'Automated Tax Reports & Tally Export',
    ],
    outcomeMetric: '12+ hours saved weekly per finance desk',
  },
  {
    id: 'mobile-apps',
    number: '07',
    title: 'Mobile App Development',
    category: 'commerce-apps',
    categoryLabel: 'Apps & Commerce',
    summary:
      'Native and cross-platform iOS and Android applications built for customer commerce, field-force tracking, fleet delivery, and offline-first enterprise operations.',
    deliverables: [
      'iOS & Android Cross-Platform Apps',
      'Offline Sync & Push Notifications',
      'Live GPS Tracking & Biometric Auth',
    ],
    outcomeMetric: '4.8+ average app store user rating',
  },
  {
    id: 'digital-marketing',
    number: '08',
    title: 'Digital Marketing & SEO',
    category: 'growth-cloud',
    categoryLabel: 'Growth & Cloud',
    summary:
      'Data-backed acquisition engines combining technical SEO, Google & Meta performance campaigns, landing page optimization, and clear ROI attribution.',
    deliverables: [
      'Technical SEO & Search Content Architecture',
      'Performance Paid Search & Social Ads',
      'Conversion Rate Optimization & Analytics',
    ],
    outcomeMetric: '+140% qualified inbound leads in 6 months',
  },
  {
    id: 'cloud-consulting',
    number: '09',
    title: 'Cloud, Data & Consulting',
    category: 'growth-cloud',
    categoryLabel: 'Growth & Cloud',
    summary:
      'Cloud infrastructure migration, CI/CD pipeline automation, executive BI dashboards, and UI/UX design systems aligned to measurable business goals.',
    deliverables: [
      'AWS / GCP Cloud & Automated CI/CD',
      'Executive BI & Telemetry Dashboards',
      'UI/UX Product Design Systems',
    ],
    outcomeMetric: '32% average cloud infrastructure cost reduction',
  },
];

export const WEBSITE_TYPES: WebsiteTypeSpec[] = [
  {
    id: 'dynamic-cms',
    label: 'Dynamic CMS Website',
    architecture: 'Next.js SSR/ISR · Headless CMS · Role-Based Admin',
    turnaround: '2 – 4 Weeks Delivery',
    headline: 'Live-Editable Business Websites That Scale With Your Team',
    description:
      'Update products, case studies, pricing, branches, and blogs in real time without touching code—backed by server-rendered SEO performance and instant CRM lead capture.',
    capabilities: [
      'Custom Admin Dashboard for instant page, banner & catalog edits',
      'Dynamic service pages, city SEO landing pages & inquiry routing',
      'Integrated WhatsApp, email notifications & Google Analytics 4 events',
      'Responsive Material UI & Tailwind layout verified across all devices',
    ],
    idealFor: 'Growing companies, exporters, clinics, agencies & multi-branch brands',
  },
  {
    id: 'ecommerce-web',
    label: 'Dynamic E-Commerce Store',
    architecture: 'Headless Storefront · Live Inventory DB · Razorpay / Stripe',
    turnaround: '4 – 6 Weeks Delivery',
    headline: 'High-Speed Online Stores Synced Directly to Billing & Stock',
    description:
      'Launch B2B wholesale or D2C retail storefronts with variant pricing, coupon engines, automated GST invoice PDFs, and real-time courier tracking.',
    capabilities: [
      'Faceted catalog filtering, wishlist & one-page checkout flows',
      'Real-time warehouse stock sync & automated low-stock alerts',
      'UPI, card, netbanking & wallet checkout with instant GST receipts',
      'Customer order portal with live shipment status & return workflows',
    ],
    idealFor: 'Retail chains, D2C brands, textile & industrial distributors',
  },
  {
    id: 'enterprise-portal',
    label: 'Enterprise Web Portal & SaaS',
    architecture: 'React / Next.js · PostgreSQL · Multi-Tenant RBAC',
    turnaround: '6 – 10 Weeks Delivery',
    headline: 'Custom Web Applications Unifying ERP, CRM & Billing',
    description:
      'Browser-based operational portals tailored to your exact approval chains, branch accounting rules, dealer ordering, and executive reporting.',
    capabilities: [
      'Multi-role access for admins, branch managers, dealers & finance',
      'Real-time inventory, procurement, billing & ledger synchronization',
      'Automated PDF/Excel exports, Tally connectors & audit history',
      'Cloud-hosted high-availability architecture with automated backups',
    ],
    idealFor: 'Manufacturers, logistics fleets, healthcare networks & SaaS startups',
  },
  {
    id: 'corporate-static',
    label: 'High-Speed Corporate Launch Site',
    architecture: 'Edge Static + Interactive Lead Engine',
    turnaround: '7 – 12 Days Delivery',
    headline: 'Authoritative Brand Presence Built for Maximum Speed & Trust',
    description:
      'Crisp, animation-enhanced company websites engineered for instant first paint, clear service positioning, and high-converting consultation bookings.',
    capabilities: [
      'Custom UI/UX design aligned with your corporate brand guidelines',
      'GSAP scroll choreography & responsive mobile drawer navigation',
      'Validated lead capture forms connected to email & WhatsApp alerts',
      'Core Web Vitals optimization & technical schema markup',
    ],
    idealFor: 'New ventures, B2B consultancies, industrial suppliers & founders',
  },
];

export const HERO_NODES = [
  {
    id: 'dynamic-websites',
    label: 'Dynamic Web',
    metric: '0.8s SSR Load Time',
    detail: 'Database-driven Next.js websites with live admin CMS, dynamic catalogs, and SEO.',
  },
  {
    id: 'ecommerce',
    label: 'E-Commerce',
    metric: '99.98% Checkout Uptime',
    detail: 'Headless storefronts, multi-vendor catalogs, and instant payment gateway reconciliation.',
  },
  {
    id: 'erp',
    label: 'ERP Core',
    metric: '42 Branches Unified',
    detail: 'Real-time inventory, procurement, manufacturing, and multi-entity accounting.',
  },
  {
    id: 'crm',
    label: 'CRM Engine',
    metric: '2.4x Lead Velocity',
    detail: 'Automated lead routing, WhatsApp alerts, and full customer lifecycle visibility.',
  },
  {
    id: 'billing',
    label: 'Billing & POS',
    metric: '1.2s Invoice Issue',
    detail: 'GST-ready thermal POS, recurring subscriptions, and instant ledger sync.',
  },
  {
    id: 'mobile',
    label: 'Mobile Apps',
    metric: 'iOS & Android Native',
    detail: 'Field-force, customer commerce, and real-time logistics tracking apps.',
  },
];

export const COMPLETED_PROJECTS: CaseStudyItem[] = [
  {
    id: 'apex-retail-omnichannel',
    projectNumber: '01',
    client: 'Apex Retail & Mart Group',
    location: 'Coimbatore & Chennai',
    industry: 'Retail & Wholesale',
    category: 'commerce-apps',
    year: '2026',
    title: 'Omnichannel E-Commerce Storefront & 42-Branch GST Billing POS',
    headlineMetric: '+165% Online Revenue in 8 Months',
    summary:
      'Replaced disconnected store billing tools and manual spreadsheets with a unified headless storefront and real-time cloud POS across 42 retail locations.',
    challenge:
      'Inventory discrepancies between physical stores and online orders led to 14% order cancellations and 3-day month-end GST reconciliation delays.',
    solution:
      'VANTIQ engineered a custom Next.js + Node.js e-commerce platform paired with an offline-capable barcode POS and automated multi-branch billing engine.',
    stack: ['Next.js', 'React', 'Material UI', 'Node.js', 'PostgreSQL', 'Razorpay'],
    imageUrl: '/src/assets/images/project_ecommerce_store_1797165138480.jpg',
    results: [
      { label: 'Online Revenue Growth', value: '+165%' },
      { label: 'Billing Checkout Speed', value: '1.4 sec' },
      { label: 'Inventory Accuracy', value: '99.4%' },
    ],
  },
  {
    id: 'meridian-erp-logistics',
    projectNumber: '02',
    client: 'Meridian Industrial Supply',
    location: 'Coimbatore Tech Park',
    industry: 'Manufacturing & Logistics',
    category: 'enterprise',
    year: '2026',
    title: 'Custom Enterprise ERP, Warehouse Dispatch & Fleet Mobile App',
    headlineMetric: '-38% Order-to-Dispatch Turnaround',
    summary:
      'Built a tailored ERP suite integrating vendor procurement, multi-warehouse stock allocation, finance approvals, and a React Native driver delivery app.',
    challenge:
      'Legacy desktop accounting software lacked live warehouse visibility, causing bottlenecks across procurement, dispatch scheduling, and invoice tracking.',
    solution:
      'Delivered modular ERP dashboards with role-based approvals, barcode put-away workflows, and an Android/iOS driver app with proof-of-delivery capture.',
    stack: ['TypeScript', 'React', 'MUI', 'Express', 'PostgreSQL', 'React Native'],
    imageUrl: '/src/assets/images/project_erp_dashboard_1797165137905.jpg',
    results: [
      { label: 'Dispatch Time Reduction', value: '-38%' },
      { label: 'Manual Entry Saved', value: '28 hrs/wk' },
      { label: 'Warehouses Synced', value: '14 Hubs' },
    ],
  },
  {
    id: 'kaveri-crm-growth',
    projectNumber: '03',
    client: 'Kaveri Diagnostics & Clinics',
    location: 'Coimbatore & Erode',
    industry: 'Healthcare Services',
    category: 'growth-cloud',
    year: '2026',
    title: 'Patient CRM, Automated WhatsApp Booking & Local SEO Growth Engine',
    headlineMetric: '+210% Qualified Patient Bookings',
    summary:
      'Combined a patient CRM and automated appointment reminder workflow with technical local SEO across 18 metropolitan service zones.',
    challenge:
      'High ad spend was generating uncategorized phone inquiries with 40% missed follow-ups and zero attribution between ad channels and completed visits.',
    solution:
      'Deployed a unified CRM pipeline with instant WhatsApp confirmation, automated recall reminders, and search-optimized dynamic service landing pages.',
    stack: ['Next.js', 'React', 'CRM API', 'WhatsApp Cloud API', 'GA4 Attribution'],
    imageUrl: '/src/assets/images/project_digital_marketing_1797165140610.jpg',
    results: [
      { label: 'Qualified Bookings', value: '+210%' },
      { label: 'Lead Response Time', value: '< 90 sec' },
      { label: 'Cost Per Acquisition', value: '-42%' },
    ],
  },
  {
    id: 'kovai-textiles-dynamic',
    projectNumber: '04',
    client: 'Kovai Textiles & Exports',
    location: 'Coimbatore, TN',
    industry: 'Textile Manufacturing',
    category: 'commerce-apps',
    year: '2026',
    title: 'Dynamic B2B Fabric Catalog Website & Export Inquiry Portal',
    headlineMetric: '+180% International Export RFQs',
    summary:
      'Replaced a static brochure site with a dynamic Next.js catalog enabling overseas buyers to filter GSM specs, request swatches, and track sample dispatches.',
    challenge:
      'Sales reps spent 15+ hours weekly emailing updated PDF price lists while international buyers could not browse live yarn and weave availability.',
    solution:
      'Built a dynamic CMS website with real-time fabric specification filters, automated RFQ routing to export managers, and multi-currency quote generation.',
    stack: ['Next.js', 'Tailwind CSS', 'MUI', 'Headless CMS', 'Node.js'],
    visualKind: 'dynamic-web',
    results: [
      { label: 'Export RFQs', value: '+180%' },
      { label: 'Catalog Update Time', value: '2 min' },
      { label: 'Page Speed Score', value: '98/100' },
    ],
  },
  {
    id: 'velan-supermarkets-pos',
    projectNumber: '05',
    client: 'Velan Supermarkets Chain',
    location: 'Coimbatore & Pollachi',
    industry: 'Grocery & FMCG Retail',
    category: 'commerce-apps',
    year: '2025',
    title: 'High-Speed Barcode GST Billing POS & Automated Tally Sync',
    headlineMetric: '1.2 Sec Average Billing Checkout',
    summary:
      'Deployed touchscreen billing terminals with offline queue resilience, weighing-scale integration, UPI QR display, and nightly Tally accounting export.',
    challenge:
      'Weekend billing queues stalled during internet drops, and manual day-end cash/UPI tallying caused frequent cashier reconciliation errors.',
    solution:
      'Engineered an offline-first cloud POS desktop & tablet billing suite with batch expiry alerts and automated GST ledger summaries.',
    stack: ['React', 'Electron', 'PostgreSQL', 'Thermal ESC/POS', 'UPI API'],
    imageUrl: '/src/assets/images/project_billing_pos_1797165140643.jpg',
    results: [
      { label: 'Checkout Speed', value: '1.2 sec' },
      { label: 'Offline Reliability', value: '100%' },
      { label: 'Counters Deployed', value: '64 Lanes' },
    ],
  },
  {
    id: 'astra-fleet-mobile',
    projectNumber: '06',
    client: 'Astra Fleet & Parcel Express',
    location: 'South India Corridor',
    industry: 'Transportation & Logistics',
    category: 'enterprise',
    year: '2025',
    title: 'Real-Time Driver Mobile App & Live Shipment Tracking Portal',
    headlineMetric: '99.2% On-Time Proof of Delivery',
    summary:
      'Built Android & iOS apps for 350+ drivers with route optimization, e-signature proof of delivery, and a live customer tracking link.',
    challenge:
      'Dispatchers relied on manual phone calls to locate vehicles, resulting in delayed customer updates and missing signed delivery challans.',
    solution:
      'Shipped a cross-platform mobile application synced with a live dispatch map, automated SMS/WhatsApp tracking alerts, and instant photo POD uploads.',
    stack: ['React Native', 'TypeScript', 'Node.js', 'WebSockets', 'Google Maps'],
    imageUrl: '/src/assets/images/project_mobile_app_1797165140614.jpg',
    results: [
      { label: 'POD Compliance', value: '99.2%' },
      { label: 'Support Calls Reduced', value: '-54%' },
      { label: 'Active Drivers', value: '350+' },
    ],
  },
  {
    id: 'zestpay-saas-billing',
    projectNumber: '07',
    client: 'ZestPay Cloud FinOps',
    location: 'Bengaluru & Coimbatore',
    industry: 'B2B SaaS & Finance',
    category: 'commerce-apps',
    year: '2025',
    title: 'Automated Recurring Subscription & Multi-Tax Invoicing Platform',
    headlineMetric: '14,000+ Monthly Auto-Invoices',
    summary:
      'Architected a multi-tenant subscription billing portal handling tiered usage metering, automated dunning reminders, and GST e-invoice generation.',
    challenge:
      'Manual spreadsheet invoicing led to delayed renewals, missed usage overages, and high involuntary churn across SMB subscribers.',
    solution:
      'Built an automated billing engine with webhook-driven payment retries, branded PDF invoices, and real-time MRR/ARR executive dashboards.',
    stack: ['Next.js', 'MUI', 'PostgreSQL', 'Stripe', 'Razorpay Subscriptions'],
    visualKind: 'saas-billing',
    results: [
      { label: 'Monthly Invoices', value: '14,000+' },
      { label: 'Involuntary Churn', value: '-41%' },
      { label: 'Reconciliation Time', value: 'Instant' },
    ],
  },
  {
    id: 'noviq-fintech-portal',
    projectNumber: '08',
    client: 'Noviq FinTech Advisory',
    location: 'Chennai & Mumbai',
    industry: 'Financial Services',
    category: 'growth-cloud',
    year: '2025',
    title: 'Dynamic Next.js Web Portal & Performance Marketing Funnel',
    headlineMetric: '+145% Qualified Advisory Leads',
    summary:
      'Rebuilt the corporate web experience with interactive SIP/loan calculators, dynamic blog publishing, and end-to-end Google Ads conversion tracking.',
    challenge:
      'High paid-search click costs produced low form completion rates due to slow mobile load times and generic unsegmented landing pages.',
    solution:
      'Delivered a sub-second Next.js dynamic website paired with calculator lead magnets, CRM lead scoring, and server-side conversion attribution.',
    stack: ['Next.js', 'Motion', 'Tailwind CSS', 'Google Ads', 'CRM Webhooks'],
    visualKind: 'fintech-growth',
    results: [
      { label: 'Qualified Leads', value: '+145%' },
      { label: 'Mobile Conversion', value: '5.8%' },
      { label: 'Core Web Vitals', value: '99/100' },
    ],
  },
  {
    id: 'surya-agro-erp',
    projectNumber: '09',
    client: 'Surya Agro & Cold Chain',
    location: 'Coimbatore & Salem',
    industry: 'Agri-Supply & Cold Storage',
    category: 'enterprise',
    year: '2025',
    title: 'Multi-Warehouse Cold Chain ERP & Vendor Settlement System',
    headlineMetric: '-29% Inventory Spoilage & Stockouts',
    summary:
      'Digitized farmer procurement, batch-wise cold storage tracking, FIFO dispatch rules, and automated weekly vendor payout statements.',
    challenge:
      'Paper-based batch logs caused near-expiry stock to sit idle in cold rooms while finance teams struggled with fragmented grower advances.',
    solution:
      'Implemented batch/expiry ERP workflows with automated FIFO dispatch alerts, mobile weighbridge entry, and instant grower settlement ledgers.',
    stack: ['React', 'MUI', 'Node.js', 'PostgreSQL', 'Cloud Run'],
    visualKind: 'coldchain-erp',
    results: [
      { label: 'Spoilage Reduction', value: '-29%' },
      { label: 'Vendor Payout Speed', value: 'Same Day' },
      { label: 'Batches Tracked', value: '85k/yr' },
    ],
  },
  {
    id: 'pulsefit-crm-mobile',
    projectNumber: '10',
    client: 'PulseFit Studio Network',
    location: 'Coimbatore, TN',
    industry: 'Wellness & Fitness',
    category: 'growth-cloud',
    year: '2024',
    title: 'Member CRM, Mobile Class Booking App & Automated Renewal Billing',
    headlineMetric: '+64% Annual Membership Renewals',
    summary:
      'Launched a branded member booking app, trainer attendance CRM, and automated WhatsApp renewal payment links across 6 fitness studios.',
    challenge:
      'Studios lost track of expiring memberships and class waitlists when relying on manual reception registers and static spreadsheet trackers.',
    solution:
      'Built an integrated CRM + iOS/Android member app with QR check-in, automated renewal reminders, and consolidated multi-studio revenue reports.',
    stack: ['React Native', 'Next.js', 'MUI', 'Node.js', 'Razorpay Auto-Pay'],
    visualKind: 'fitness-crm',
    results: [
      { label: 'Member Retention', value: '+64%' },
      { label: 'Active App Users', value: '9,400+' },
      { label: 'Check-In Time', value: '2 sec' },
    ],
  },
];

export const TECH_STACK_TABS = [
  {
    label: 'Web & Dynamic UI',
    description: 'Modern component architectures crafted for instant page loads, dynamic CMS publishing, and accessibility.',
    items: [
      { name: 'Next.js & React 19', detail: 'SSR/ISR dynamic rendering, App Router & modular SPAs' },
      { name: 'Material UI (MUI) & Tailwind', detail: 'Enterprise component systems & responsive grids' },
      { name: 'GSAP ScrollTrigger & Motion', detail: 'Smooth scroll choreography & GPU-accelerated transitions' },
      { name: 'TypeScript', detail: 'Strict type safety across frontend and API contracts' },
    ],
  },
  {
    label: 'ERP, CRM & Billing Core',
    description: 'Transactional reliability for invoicing, ledgers, stock movements, and customer pipelines.',
    items: [
      { name: 'PostgreSQL & Cloud SQL', detail: 'ACID-compliant financial & inventory ledgers' },
      { name: 'Node.js & Express APIs', detail: 'High-throughput REST services & webhooks' },
      { name: 'GST & Payment Gateways', detail: 'Razorpay, Stripe, UPI & e-Invoice integrations' },
      { name: 'Role-Based Access Control', detail: 'Branch-level permissions & audit trails' },
    ],
  },
  {
    label: 'Mobile & Cloud Scale',
    description: 'Cross-platform mobile apps and resilient cloud deployments built for global availability.',
    items: [
      { name: 'iOS & Android Apps', detail: 'React Native & Flutter with offline storage' },
      { name: 'AWS & Google Cloud', detail: 'Auto-scaling containers, CDN & automated backups' },
      { name: 'Automated CI/CD', detail: 'Zero-downtime releases & automated test suites' },
      { name: 'Telemetry & Security', detail: 'SSL, encrypted secrets & continuous monitoring' },
    ],
  },
  {
    label: 'Digital Marketing & BI',
    description: 'Full-funnel growth infrastructure connecting search visibility directly to CRM revenue.',
    items: [
      { name: 'Technical SEO', detail: 'Core Web Vitals, schema markup & local Coimbatore/global SEO' },
      { name: 'Performance Media', detail: 'Google Search, Meta Ads & retargeting funnels' },
      { name: 'Conversion Analytics', detail: 'Server-side tracking & cohort retention reports' },
      { name: 'Creative & Brand Design', detail: 'High-converting landing pages & ad creatives' },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Architecture',
    detail: 'We audit your current workflows, billing rules, and customer bottlenecks to map a clear technical blueprint.',
  },
  {
    step: '02',
    title: 'UI/UX & Rapid Prototyping',
    detail: 'Interactive Material UI wireframes and branded design systems tested with your stakeholders before build.',
  },
  {
    step: '03',
    title: 'Agile Engineering & QA',
    detail: 'Two-week sprint releases covering Dynamic Web, E-Commerce, ERP, CRM, mobile, and automated tax testing.',
  },
  {
    step: '04',
    title: 'Launch, Growth & Local Support',
    detail: 'Zero-downtime deployment, team onboarding in Coimbatore or remotely, SEO/ad activation, and 24/7 support.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Before VANTIQ, our warehouse dispatch and GST billing ran on three disconnected tools. Within ten weeks of launching their custom ERP and POS, month-end reconciliation dropped from three days to twenty minutes.',
    author: 'Karthik Subramanian',
    role: 'Managing Director',
    company: 'Apex Retail & Mart Group',
  },
  {
    quote:
      'Their Coimbatore engineering team did not just build our mobile app and dynamic portal—they wired our CRM and search marketing directly into sales tracking, lifting qualified inbound leads by 140% in two quarters.',
    author: 'Priya Venkatesh',
    role: 'Head of Operations',
    company: 'Kaveri Diagnostics & Clinics',
  },
  {
    quote:
      'Working directly with Gokul, Lokesh, and Nandhakumar meant zero communication lag. Every sprint milestone shipped on schedule with clean documentation and responsive local support.',
    author: 'Arjun Deshmukh',
    role: 'VP Supply Chain',
    company: 'Meridian Industrial Supply',
  },
];

export const ENGAGEMENT_MODELS = [
  {
    id: 'starter',
    name: 'Growth Launch',
    subtitle: 'Ideal for Startups & Growing Brands',
    priceRange: 'Custom Sprint Quote',
    description: 'Dynamic CMS website or e-commerce launch paired with CRM setup and technical SEO.',
    features: [
      'Dynamic Next.js / React + MUI Web App',
      'Payment Gateway & GST Billing Integration',
      'Lead CRM Pipeline & WhatsApp Alerts',
      'Technical SEO & Google Analytics Setup',
    ],
    ctaLabel: 'Request Growth Quote',
  },
  {
    id: 'enterprise',
    name: 'Enterprise Suite',
    subtitle: 'Most Popular for Multi-Branch Businesses',
    priceRange: 'Tailored Milestone Plan',
    description: 'End-to-end ERP, custom CRM, mobile applications, and automated omnichannel billing.',
    features: [
      'Custom ERP, Inventory & Finance Modules',
      'Android & iOS Companion Mobile Apps',
      'Multi-Branch POS & Automated Tax Reports',
      'Dedicated Solutions Architect & SLA Support',
    ],
    ctaLabel: 'Scope Enterprise Suite',
    highlighted: true,
  },
  {
    id: 'retainer',
    name: 'Dedicated Product Squad',
    subtitle: 'Ongoing Engineering & Marketing',
    priceRange: 'Monthly Retainer',
    description: 'Embedded full-stack engineers, UI designers, and growth marketers scaling your roadmap.',
    features: [
      'Weekly Feature Releases & Cloud Ops',
      'Continuous Performance Ads & SEO Growth',
      '24/7 Priority Monitoring & Bug Resolution',
      'Direct Access to Coimbatore Engineering Leads',
    ],
    ctaLabel: 'Book Dedicated Squad',
  },
];
