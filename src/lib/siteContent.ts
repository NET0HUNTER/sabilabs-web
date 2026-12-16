export type Capability = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  businessProblems: string[];
  services: string[];
  outcomes: string[];
};

export const capabilities: Capability[] = [
  {
    id: 'business-technology-advisory',
    number: '01',
    title: 'Business and Technology Advisory',
    shortTitle: 'Advisory & Analysis',
    summary: 'Turn operational complexity into a clear, practical technology direction.',
    businessProblems: [
      'Unclear or undocumented processes',
      'Disconnected systems and information',
      'Poorly defined technology investments',
      'Inefficient operations and duplicated work',
    ],
    services: [
      'Business analysis',
      'Process mapping',
      'Digital transformation advisory',
      'Technology strategy',
      'Requirements engineering',
    ],
    outcomes: [
      'Clearer operational models',
      'Stronger system requirements',
      'Reduced implementation risk',
      'Technology aligned to business goals',
    ],
  },
  {
    id: 'enterprise-systems',
    number: '02',
    title: 'Custom Software and Enterprise Systems',
    shortTitle: 'Enterprise Systems',
    summary: 'Design secure systems around the way your teams, customers, and operations work.',
    businessProblems: [
      'Generic tools that do not fit the operation',
      'Manual records and fragmented workflows',
      'Limited visibility across departments',
      'Legacy systems that restrict growth',
    ],
    services: [
      'Custom business applications',
      'Enterprise resource planning systems',
      'Operational platforms',
      'Web and mobile interfaces',
      'System modernization',
    ],
    outcomes: [
      'Systems matched to real workflows',
      'Reliable shared operational data',
      'Improved coordination and control',
      'A stronger foundation for growth',
    ],
  },
  {
    id: 'automation-ai',
    number: '03',
    title: 'Business Process Automation and AI',
    shortTitle: 'Automation & AI',
    summary: 'Remove repetitive work and make high-volume processes faster, clearer, and easier to govern.',
    businessProblems: [
      'Slow manual approvals',
      'Repetitive administrative work',
      'Inconsistent process execution',
      'Delayed decisions and avoidable errors',
    ],
    services: [
      'Workflow automation',
      'Approval and rules engines',
      'AI-assisted operations',
      'Document and task automation',
      'Process optimization',
    ],
    outcomes: [
      'Shorter process cycles',
      'More consistent execution',
      'Clearer accountability and audit trails',
      'More time for higher-value work',
    ],
  },
  {
    id: 'data-intelligence',
    number: '04',
    title: 'Data Engineering, Analytics and Intelligence',
    shortTitle: 'Data & Intelligence',
    summary: 'Make operational data trustworthy, accessible, and useful for decisions.',
    businessProblems: [
      'Reports assembled manually',
      'Data spread across incompatible sources',
      'Limited performance visibility',
      'Inconsistent definitions and data quality',
    ],
    services: [
      'Data architecture and pipelines',
      'Data cleaning and transformation',
      'Management dashboards',
      'Operational analytics',
      'Reporting automation',
    ],
    outcomes: [
      'A more reliable view of performance',
      'Faster reporting cycles',
      'Better-informed decisions',
      'Reusable data foundations',
    ],
  },
  {
    id: 'integration-cloud',
    number: '05',
    title: 'Systems Integration and Cloud Solutions',
    shortTitle: 'Integration & Cloud',
    summary: 'Connect critical tools and build infrastructure that is secure, resilient, and manageable.',
    businessProblems: [
      'Systems that cannot exchange information',
      'Repeated data entry',
      'Fragile infrastructure',
      'Security and access-control gaps',
    ],
    services: [
      'Systems and API integration',
      'Cloud architecture and migration',
      'Microsoft 365 and Google Workspace',
      'Zoho and Xero integration',
      'Infrastructure security and support',
    ],
    outcomes: [
      'Connected business information',
      'Less duplication and rework',
      'More resilient infrastructure',
      'Secure access as the organization grows',
    ],
  },
  {
    id: 'geospatial-intelligence',
    number: '06',
    title: 'Geospatial Technology and Spatial Intelligence',
    shortTitle: 'Geospatial & GIS',
    summary: 'Use location and spatial data to understand assets, activity, coverage, and opportunity.',
    businessProblems: [
      'Location data separated from operations',
      'Limited visibility across regions or assets',
      'Difficult field coordination',
      'Decisions made without spatial context',
    ],
    services: [
      'Geospatial requirements analysis',
      'GIS platforms and mapping tools',
      'Spatial data integration',
      'Field-data workflows',
      'Location intelligence dashboards',
    ],
    outcomes: [
      'Clearer geographic visibility',
      'Better field and asset coordination',
      'Evidence-based planning',
      'Operational insight grounded in location',
    ],
  },
];

export type Industry = {
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  summary: string;
  operationalContext: string;
  challenges: string[];
  studies: string[];
  systems: string[];
  outcomes: string[];
};

export const industries: Industry[] = [
  {
    slug: 'enterprise-distribution',
    title: 'Enterprises and Distributors',
    shortTitle: 'Enterprise & Distribution',
    badge: 'TAILORED DELIVERY',
    summary: 'Connected operations across inventory, sales, finance, delivery, and multi-branch management.',
    operationalContext:
      'Growing enterprises coordinate high-volume transactions, people, stock, customers, branches, and financial controls across a changing operation.',
    challenges: [
      'Disconnected branch information',
      'Inventory and revenue leakage',
      'Manual reconciliation',
      'Limited management visibility',
      'Systems that do not scale together',
    ],
    studies: [
      'Order-to-cash workflows',
      'Inventory movement',
      'Financial controls',
      'Branch and role structures',
      'Management reporting needs',
    ],
    systems: [
      'Distribution & ERP systems',
      'Inventory & order platforms',
      'Finance & Xero integrations',
      'Operational dashboards',
      'Mobile field & delivery tools',
    ],
    outcomes: [
      'Shared operational visibility',
      'More reliable controls',
      'Faster coordination',
      'Systems that support growth',
    ],
  },
  {
    slug: 'government-public-institutions',
    title: 'Government and Public Institutions',
    shortTitle: 'Government & Public Sector',
    badge: 'GOVERNANCE READY',
    summary: 'Accountable, secure systems for complex public-service workflows, records, and oversight.',
    operationalContext:
      'Public institutions coordinate services, approvals, records, reporting, and oversight across multiple departments and stakeholder groups.',
    challenges: [
      'Manual approvals',
      'Fragmented records',
      'Poor reporting visibility',
      'Compliance and security requirements',
      'Disconnected departments',
    ],
    studies: [
      'Service and approval processes',
      'Stakeholder responsibilities',
      'Records and reporting requirements',
      'Security and compliance obligations',
      'Departmental data flows',
    ],
    systems: [
      'Workflow & case management',
      'Digital records platforms',
      'Interdepartmental integrations',
      'Executive reporting platforms',
      'Security & audit controls',
    ],
    outcomes: [
      'Clearer service delivery',
      'Stronger accountability',
      'More accessible reporting',
      'Secure and traceable information flows',
    ],
  },
  {
    slug: 'ngos-development',
    title: 'NGOs and Development Organizations',
    shortTitle: 'NGOs & Development',
    badge: 'AUDIT TRACEABLE',
    summary: 'Traceable systems for programs, multi-level approvals, field evidence, and donor accountability.',
    operationalContext:
      'Development organizations balance program delivery, distributed teams, partner coordination, financial stewardship, and detailed reporting obligations.',
    challenges: [
      'Complex approval chains',
      'Disconnected field and finance data',
      'Audit gaps',
      'Manual donor reporting',
      'Inconsistent program records',
    ],
    studies: [
      'Program and finance workflows',
      'Approval authorities',
      'Field-data collection',
      'Donor and audit requirements',
      'Reporting cycles',
    ],
    systems: [
      'Approval & grant workflows',
      'Program information systems',
      'Xero & accounting sync',
      'Field-data capture tools',
      'Donor reporting dashboards',
    ],
    outcomes: [
      'Stronger traceability',
      'Faster approvals',
      'More reliable program evidence',
      'Clearer financial and donor reporting',
    ],
  },
  {
    slug: 'education',
    title: 'Education',
    shortTitle: 'Education Institutions',
    badge: 'OFFLINE CAPABLE',
    summary: 'Connected information for learners, educators, administrators, fees, and families.',
    operationalContext:
      'Education institutions manage a continuous lifecycle of admissions, learning, attendance, fees, assessment, communication, and statutory reporting.',
    challenges: [
      'Paper-based student records',
      'Disconnected academic and fee information',
      'Slow parent communication',
      'Manual reporting',
      'Intermittent connectivity',
    ],
    studies: [
      'Student and academic lifecycles',
      'Fee and finance processes',
      'Staff responsibilities',
      'Communication needs',
      'Connectivity and access constraints',
    ],
    systems: [
      'School information systems',
      'Mobile fee & payment integrations',
      'Attendance & grading tools',
      'Parent communication portals',
      'Offline-capable workflows',
    ],
    outcomes: [
      'A consistent student record',
      'Faster administration',
      'Improved communication',
      'More dependable reporting',
    ],
  },
  {
    slug: 'smes',
    title: 'Small and Medium Enterprises',
    shortTitle: 'SMEs & Commercial Ops',
    badge: 'RIGHT-SIZED',
    summary: 'Practical digital foundations that improve control and scale without unnecessary complexity.',
    operationalContext:
      'SMEs often grow faster than their internal processes, relying on spreadsheets, messaging, and individual knowledge to run critical work.',
    challenges: [
      'Founder-dependent processes',
      'Scattered customer and financial records',
      'Repetitive administration',
      'Limited technology capacity',
      'Unclear priorities for investment',
    ],
    studies: [
      'Core revenue and service workflows',
      'Team responsibilities',
      'Financial and reporting processes',
      'Current tools and constraints',
      'Near-term growth priorities',
    ],
    systems: [
      'Right-sized operational systems',
      'Workflow & task automation',
      'CRM & finance integrations',
      'Cloud collaboration tools',
      'Management reporting',
    ],
    outcomes: [
      'More consistent operations',
      'Better management visibility',
      'Reduced administrative burden',
      'A practical path to scale',
    ],
  },
  {
    slug: 'data-intensive-organizations',
    title: 'Data-Intensive Organizations',
    shortTitle: 'Data & Geospatial',
    badge: 'SPATIAL & BI',
    summary: 'Reliable data pipelines and location intelligence for organizations driven by complex datasets.',
    operationalContext:
      'Research, monitoring, logistics, financial, and field-based organizations often depend on large or varied datasets collected across multiple systems and locations.',
    challenges: [
      'Inconsistent data sources',
      'Slow manual consolidation',
      'Weak data lineage',
      'Limited analytical access',
      'Location data isolated from reporting',
    ],
    studies: [
      'Data sources and ownership',
      'Quality and validation rules',
      'Reporting and analytical questions',
      'Security and access requirements',
      'Spatial and temporal relationships',
    ],
    systems: [
      'Data pipelines & warehouses',
      'Analytics & BI platforms',
      'Geospatial GIS platforms',
      'Data-quality workflows',
      'Decision-support dashboards',
    ],
    outcomes: [
      'More trustworthy data',
      'Faster analysis',
      'Clearer evidence for decisions',
      'Secure access to shared intelligence',
    ],
  },
];

export type CaseStudy = {
  slug: string;
  title: string;
  industry: string;
  monogram: string;
  impactMetric: string;
  impactCaption: string;
  clientContext: string;
  challenge: string;
  requirements: string[];
  approach: string;
  solution: string;
  implementation: string;
  results: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'distribution-management-system',
    title: 'Distribution Management System',
    industry: 'Enterprise & Distribution',
    monogram: 'DMS PLATFORM',
    impactMetric: '100%',
    impactCaption: 'unified stock, order-to-delivery & multi-branch invoicing',
    clientContext:
      'A growing distributor coordinated inventory and fulfilment across multiple branches using spreadsheets and manual reconciliation.',
    challenge:
      'Disconnected records made it difficult to see stock accurately, coordinate orders and deliveries, or identify revenue leakage.',
    requirements: [
      'Shared inventory visibility',
      'Connected order and delivery workflows',
      'Consistent invoicing',
      'Management reporting across branches',
    ],
    approach:
      'Sabi Labs mapped the order-to-delivery process, the movement of stock, branch responsibilities, and the reporting information management needed.',
    solution:
      'A unified distribution platform connecting inventory, orders, deliveries, invoicing, and management reporting.',
    implementation:
      'The operational modules were brought together around one shared workflow so each transaction could move consistently from order to fulfilment and reporting.',
    results: [
      'Unified inventory visibility across all branches',
      'Connected end-to-end order-to-delivery workflow',
      'Reduced dependence on manual stock reconciliation',
    ],
  },
  {
    slug: 'school-information-management-system',
    title: 'School Information Management System',
    industry: 'Education',
    monogram: 'SIMS SUITE',
    impactMetric: 'Offline-First',
    impactCaption: 'admissions, mobile fees & grading in rural connectivity',
    clientContext:
      'A secondary school managed admissions, fees, attendance, and grades through a mix of paper records and disconnected spreadsheets.',
    challenge:
      'Student information was difficult to maintain consistently, reporting took unnecessary effort, and rural connectivity affected access.',
    requirements: [
      'One student lifecycle record',
      'Fee and payment management',
      'Attendance and academic reporting',
      'Support for intermittent connectivity',
    ],
    approach:
      'Sabi Labs examined the student lifecycle, administrative roles, fee processes, reporting needs, and the realities of day-to-day connectivity.',
    solution:
      'A connected school information platform covering admissions, fees, attendance, grades, mobile payments, and offline-capable workflows.',
    implementation:
      'The system was structured around the school calendar and the responsibilities of administrative and academic users.',
    results: [
      'Digitized end-to-end student information lifecycle',
      'Integrated mobile fee-payment support',
      'Uninterrupted access in low-connectivity conditions',
    ],
  },
  {
    slug: 'ngo-approval-workflow',
    title: 'NGO Financial Approval Workflow',
    industry: 'NGO & Development',
    monogram: 'FINFLOW + XERO',
    impactMetric: 'Zero-Leak',
    impactCaption: 'multi-level digital approvals with automated Xero sync',
    clientContext:
      'An NGO managed financial approvals through manual email chains involving multiple decision-makers.',
    challenge:
      'The process delayed disbursements and made it difficult to maintain a complete, reviewable audit trail.',
    requirements: [
      'Role-based approval levels',
      'Decision history and audit trails',
      'Accounting synchronization',
      'Clear request status',
    ],
    approach:
      'Sabi Labs examined approval authority, supporting information, accounting touchpoints, and the evidence required for review.',
    solution:
      'A multi-level digital approval workflow with role-based decisions, audit trails, and Xero synchronization.',
    implementation:
      'Approval stages and permissions were translated into a traceable workflow connected to the accounting process.',
    results: [
      'Traceable multi-level financial approvals',
      'Complete immutable decision histories for donors',
      'Automated synchronization with Xero accounting',
    ],
  },
  {
    slug: 'restaurant-operations-system',
    title: 'Restaurant Operations System',
    industry: 'Hospitality',
    monogram: 'HOSPITALITY POS',
    impactMetric: 'Multi-Site',
    impactCaption: 'POS, kitchen routing & centralized branch reporting',
    clientContext:
      'A restaurant group in Nigeria needed consistent operations and reporting across multiple locations.',
    challenge:
      'Front-of-house ordering, kitchen work, payments, and location reporting were not operating as one connected process.',
    requirements: [
      'Multi-location point of sale',
      'Kitchen workflow visibility',
      'Payment handling',
      'Central management reporting',
    ],
    approach:
      'The engagement traced an order from customer request through kitchen preparation, payment, and location-level reporting.',
    solution:
      'A multi-location operations platform connecting point of sale, kitchen workflow, payments, and centralized reporting.',
    implementation:
      'Each operational stage was represented in one workflow while preserving the needs of individual locations and central management.',
    results: [
      'Consistent order-to-kitchen execution flow',
      'Centralized multi-location executive reporting',
      'Significant reduction in avoidable order errors',
    ],
  },
  {
    slug: 'commercial-laundry-operations',
    title: 'Commercial Laundry Operations System',
    industry: 'SME Operations',
    monogram: 'GARMENT OPS',
    impactMetric: 'Item-Level',
    impactCaption: 'end-to-end garment tracking & automated delivery alerts',
    clientContext:
      'A commercial laundry operation handled customer orders and garments through several processing and delivery stages.',
    challenge:
      'Limited item-level visibility led to lost garments, unclear processing status, and customer disputes.',
    requirements: [
      'Garment-level tracking',
      'Order and customer records',
      'Processing status visibility',
      'Delivery notifications',
    ],
    approach:
      'Sabi Labs mapped how garments moved from intake through processing, quality checks, packaging, and delivery.',
    solution:
      'A purpose-built workflow for garments, customer orders, processing status, and delivery communication.',
    implementation:
      'Tracking points were aligned to the existing physical workflow so digital records followed each garment through the operation.',
    results: [
      'End-to-end garment visibility from intake to handover',
      'Automated customer SMS/status notifications',
      'Substantial reduction in item disputes',
    ],
  },
  {
    slug: 'sacco-security-assessment',
    title: 'SACCO Security Assessment',
    industry: 'Financial Services',
    monogram: 'CYBER AUDIT',
    impactMetric: 'Audit-Ready',
    impactCaption: 'independent security review & prioritized remediation plan',
    clientContext:
      'A SACCO needed an independent view of its cybersecurity posture against operational and regulatory expectations.',
    challenge:
      'The organization lacked the internal specialist capacity to identify vulnerabilities, prioritize risks, and structure remediation.',
    requirements: [
      'A structured security assessment',
      'Risk and compliance gap identification',
      'Prioritized recommendations',
      'A practical remediation path',
    ],
    approach:
      'Sabi Labs assessed technical vulnerabilities alongside operational controls, regulatory expectations, and the organization’s capacity to respond.',
    solution:
      'A structured security audit and risk review mapped to a prioritized remediation plan.',
    implementation:
      'Findings were organized by risk and urgency so the organization could move from assessment to practical corrective action.',
    results: [
      'Critical vulnerabilities identified and documented',
      'Clear risk-prioritized remediation roadmap',
      'Stronger readiness for regulatory compliance review',
    ],
  },
];

export const methodologyStages = [
  {
    step: '01',
    title: 'Discover',
    tag: 'OPERATIONAL AUDIT',
    summary: 'Shadow teams, map real workflows, and document every bottleneck before proposing technology.',
    deliverables: ['Stakeholder interviews', 'Current-state process map', 'Constraint & risk register'],
  },
  {
    step: '02',
    title: 'Analyze',
    tag: 'REQUIREMENTS ENGINEERING',
    summary: 'Translate operational findings into clear data models, rules, integrations, and measurable success criteria.',
    deliverables: ['Functional specification', 'Data & integration matrix', 'Security & compliance scope'],
  },
  {
    step: '03',
    title: 'Design',
    tag: 'SYSTEM ARCHITECTURE',
    summary: 'Architect resilient schemas, clean role-based interfaces, and fault-tolerant workflow orchestration.',
    deliverables: ['Technical architecture blueprint', 'Interactive UI/UX prototypes', 'Role & approval hierarchy'],
  },
  {
    step: '04',
    title: 'Engineer',
    tag: 'PRECISION BUILD',
    summary: 'Build custom software, automation pipelines, and APIs in disciplined, reviewable iterations.',
    deliverables: ['Production-hardened codebase', 'Automated test & QA checks', 'API & ERP connectors'],
  },
  {
    step: '05',
    title: 'Implement',
    tag: 'CONTROLLED ROLLOUT',
    summary: 'Migrate data cleanly, train operational teams, and cut over with zero disruption to live business.',
    deliverables: ['Verified data migration', 'Role-based staff training', 'Cutover & hypercare'],
  },
  {
    step: '06',
    title: 'Improve',
    tag: 'CONTINUOUS INTELLIGENCE',
    summary: 'Monitor telemetry, refine automations, and evolve capabilities as your organization scales.',
    deliverables: ['Executive BI dashboards', 'Security & SLA monitoring', 'Iterative roadmap support'],
  },
];

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
