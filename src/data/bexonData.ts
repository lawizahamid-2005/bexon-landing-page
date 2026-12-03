export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  outcomeMetric: string;
  outcomeLabel: string;
  deliverables: string[];
  methodology: {
    phase: string;
    title: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  client: string;
  industry: 'Financial Services' | 'Sustainability' | 'Enterprise Tech' | 'Supply Chain';
  year: string;
  duration: string;
  headlineMetric: string;
  metricContext: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string[];
  image?: string;
  imageAlt: string;
  metrics: { label: string; before: string; after: string }[];
}

export interface InsightItem {
  slug: string;
  title: string;
  category: 'Strategy' | 'Operations' | 'Sustainability' | 'Leadership';
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  excerpt: string;
  image?: string;
  imageAlt: string;
  body: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  outcome: string;
  author: string;
  role: string;
  company: string;
}

export interface LeaderItem {
  name: string;
  role: string;
  office: string;
  focus: string;
  experience: string;
}

export interface PricingTier {
  name: string;
  subtitle: string;
  monthlyPrice: string;
  annualPrice: string;
  features: string[];
  recommended?: boolean;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_bexon_corporate_1796307810598.jpg',
  about: '/src/assets/images/about_bexon_consulting_1796307811730.jpg',
  projectFintech: '/src/assets/images/project_fintech_transformation_1796307811542.jpg',
  projectEsg: '/src/assets/images/project_esg_logistics_1796307811604.jpg',
  blogBrief: '/src/assets/images/blog_leadership_brief_1796307814488.jpg',
};

export const HERO_COUNTERS = [
  { count: 30, suffix: 'K+', label: 'Happy customers worldwide' },
  { count: 99, suffix: '%', label: 'Client satisfaction rate' },
  { count: 15, suffix: '+', label: 'Years of corporate advisory' },
  { count: 180, suffix: '+', label: 'Global transformations led' },
];

export const HERO_METRICS = [
  { value: '30K+', label: 'Happy Customers Worldwide' },
  { value: '99%', label: 'Client Satisfaction Rate' },
  { value: '$4.8B', label: 'Enterprise Value Unlocked' },
  { value: '14', label: 'Regional Advisory Offices' },
];

export const WHY_CHOOSE_FEATURES = [
  {
    index: '01',
    title: 'Innovative Solutions',
    description:
      'We stay ahead of shifting capital markets, automating complex workflows and delivering tailored strategic roadmaps that unlock measurable margin.',
  },
  {
    index: '02',
    title: 'Award-Winning Expertise',
    description:
      'Recognized across Europe and North America for disciplined execution across corporate restructuring, M&A integration, and ESG governance.',
  },
  {
    index: '03',
    title: 'Dedicated Support',
    description:
      'Every mandate pairs you directly with senior partners and embedded specialists—never handed off to junior analysts after kickoff.',
  },
];

export const CLIENT_PARTNERS = [
  'Northbridge Capital',
  'Halcyon Logistics',
  'Vanguard Energy',
  'Kestrel Manufacturing',
  'Meridian Health',
  'Alder & Co.',
  'Caspian Freight',
  'Veridian Financial',
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Diagnostic & Alignment',
    duration: 'Weeks 1–3',
    description:
      'We audit unit economics, operational bottlenecks, and market positioning alongside executive stakeholders to establish a single baseline of truth.',
  },
  {
    number: '02',
    title: 'Architecture & Execution',
    duration: 'Weeks 4–14',
    description:
      'Cross-functional teams deploy alongside internal leads to restructure workflows, modernize core systems, and launch commercial initiatives.',
  },
  {
    number: '03',
    title: 'Governance & Scale',
    duration: 'Weeks 15+',
    description:
      'We embed KPI telemetry, leadership playbooks, and capability transfer so margin gains compound long after our direct engagement concludes.',
  },
];

export const HOME_FAQS = [
  {
    question: 'What types of organizations does Bexon partner with?',
    answer:
      'Bexon advises mid-market growth companies, private equity portfolio groups, and Fortune 1000 enterprises across financial services, industrial manufacturing, logistics, and enterprise technology.',
  },
  {
    question: 'How quickly can an advisory engagement begin after scoping?',
    answer:
      'Following an initial partner discovery call and mutual NDA, our diagnostic team typically mobilizes within 10 business days across London, New York, Frankfurt, or Singapore.',
  },
  {
    question: 'Do you assist with implementation or only strategic recommendations?',
    answer:
      'Unlike traditional strategy houses, Bexon stays embedded through execution—co-leading systems consolidation, pricing rollouts, and frontline enablement until target KPIs are verified.',
  },
  {
    question: 'How are consulting retainers and project fees structured?',
    answer:
      'We offer fixed-scope diagnostic sprints, phased transformation retainers, and select performance-linked advisory structures aligned directly with EBITDA or working-capital milestones.',
  },
  {
    question: 'Can we start with a focused diagnostic before committing to a full program?',
    answer:
      'Yes. Most clients begin with a 3-week Diagnostic & Alignment sprint that quantifies exact margin upside and delivery risk before approving multi-quarter execution.',
  },
];

export const PRICING_PLANS: PricingTier[] = [
  {
    name: 'Strategic Diagnostic',
    subtitle: 'Focused margin, architecture, and market positioning audit for leadership teams.',
    monthlyPrice: '$8,500',
    annualPrice: '$7,200',
    features: [
      'Unit-economics & profit-pool forensic review',
      'Weekly partner working sessions',
      'Board-ready 12-month execution roadmap',
      'Dedicated London or New York lead analyst',
    ],
  },
  {
    name: 'Enterprise Transformation',
    subtitle: 'Embedded cross-functional advisory across strategy, IT modernization, and CX.',
    monthlyPrice: '$18,500',
    annualPrice: '$15,800',
    recommended: true,
    features: [
      'Full-time senior partner & systems architect',
      'CSRD / ESG or core ERP migration oversight',
      'Executive leadership academy workshops',
      'Real-time KPI governance & FinOps telemetry',
    ],
  },
  {
    name: 'Global Retainer',
    subtitle: 'Multi-region corporate advisory for M&A integration and ongoing board counsel.',
    monthlyPrice: '$32,000',
    annualPrice: '$27,500',
    features: [
      'Multi-office coverage (EMEA, Americas, APAC)',
      'M&A commercial & IT due diligence sprints',
      'Quarterly board review & investor deck support',
      'Priority 24-hour partner response SLA',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'business-strategy-development',
    index: '01',
    title: 'Business Strategy Development',
    shortDesc:
      'Capital allocation, market expansion roadmaps, and competitive moat design built around resilient unit economics.',
    fullDesc:
      'Bexon partners with boards and executive committees to turn ambiguous market shifts into disciplined multi-year growth plans. We combine primary customer diligence with rigorous financial modeling to prioritize where to compete and how to win.',
    outcomeMetric: '+28%',
    outcomeLabel: 'Average 24-month operating margin lift',
    deliverables: [
      'Corporate Portfolio & Capital Allocation Review',
      'Market Entry & Commercial Expansion Playbooks',
      'M&A Commercial Due Diligence & Post-Merger Integration',
      'Board-Ready 3-Year Operating & Financial Model',
    ],
    methodology: [
      {
        phase: 'Phase 01',
        title: 'Market & Profit Pool Mapping',
        description:
          'Granular segmentation across geographies, channels, and customer cohorts to isolate high-margin growth pockets.',
      },
      {
        phase: 'Phase 02',
        title: 'Strategic Options & Stress Testing',
        description:
          'Scenario modeling across macro sensitivity, pricing elasticity, and capital deployment horizons.',
      },
      {
        phase: 'Phase 03',
        title: 'Quarterly Execution Cadence',
        description:
          'Translating strategic pillars into department-level OKRs, accountability charters, and milestone gates.',
      },
    ],
    faqs: [
      {
        question: 'How long does a typical corporate strategy engagement run?',
        answer:
          'Core diagnostic and strategic roadmap engagements span 8 to 12 weeks, with optional quarterly governance check-ins across the first fiscal year.',
      },
      {
        question: 'Do you work alongside internal strategy and finance teams?',
        answer:
          'Yes. Every Bexon engagement embeds directly with your CFO, VP of Strategy, and business unit leads so institutional knowledge remains in-house.',
      },
    ],
  },
  {
    slug: 'customer-experience-solutions',
    index: '02',
    title: 'Customer Experience Solutions',
    shortDesc:
      'End-to-end journey redesign, retention architecture, and enterprise service operations that elevate net revenue retention.',
    fullDesc:
      'Acquisition costs rise when post-sale friction erodes loyalty. We map every touchpoint from onboarding through renewal, aligning frontline incentives, service tooling, and product telemetry around measurable retention.',
    outcomeMetric: '+19 pts',
    outcomeLabel: 'Median Net Promoter improvement in 6 months',
    deliverables: [
      'Enterprise Journey Mapping & Churn Root-Cause Audit',
      'Service Tiering & Account Management Blueprint',
      'Voice-of-Customer Telemetry & Escalation Workflows',
      'Omnichannel Support & Self-Service Modernization',
    ],
    methodology: [
      {
        phase: 'Phase 01',
        title: 'Cohort & Friction Forensics',
        description:
          'Linking support logs, renewal outcomes, and qualitative interviews to pinpoint the top drivers of attrition.',
      },
      {
        phase: 'Phase 02',
        title: 'Service Blueprint Redesign',
        description:
          'Rebuilding handoffs between sales, onboarding, and customer success with clear SLA ownership.',
      },
      {
        phase: 'Phase 03',
        title: 'Frontline Enablement & QA',
        description:
          'Training account teams and deploying closed-loop feedback dashboards for sustained score gains.',
      },
    ],
    faqs: [
      {
        question: 'Can you measure ROI on customer experience changes?',
        answer:
          'We tie every CX initiative directly to hard financial metrics: gross retention, expansion ARR, first-contact resolution, and cost-to-serve.',
      },
      {
        question: 'Which industries benefit most from this practice?',
        answer:
          'B2B software, financial institutions, healthcare networks, and multi-site service enterprises with complex account lifecycles.',
      },
    ],
  },
  {
    slug: 'sustainability-esg-consulting',
    index: '03',
    title: 'Sustainability & ESG Consulting',
    shortDesc:
      'Decarbonization pathways, supply chain transparency, and audit-ready regulatory reporting that reduce operational waste.',
    fullDesc:
      'Sustainability is an operational discipline before it is a compliance report. Bexon helps industrial and commercial enterprises lower energy intensity, meet CSRD and ISSB disclosure standards, and turn circular sourcing into cost savings.',
    outcomeMetric: '-42%',
    outcomeLabel: 'Verified Scope 1 & 2 emissions reduction',
    deliverables: [
      'Double Materiality & Regulatory Readiness Assessment',
      'Facility Energy & Fleet Decarbonization Roadmap',
      'Tier-1 & Tier-2 Supplier ESG Risk Framework',
      'Audit-Ready CSRD, GRI & ISSB Reporting Architecture',
    ],
    methodology: [
      {
        phase: 'Phase 01',
        title: 'Baseline Carbon & Resource Accounting',
        description:
          'Establishing verifiable emissions and resource baselines across plants, fleets, and procurement categories.',
      },
      {
        phase: 'Phase 02',
        title: 'Abatement Cost Curve Modeling',
        description:
          'Ranking efficiency and renewable transitions by payback period, capex requirement, and carbon yield.',
      },
      {
        phase: 'Phase 03',
        title: 'Assurance & Governance Integration',
        description:
          'Building automated ESG data pipelines ready for third-party financial and sustainability audit.',
      },
    ],
    faqs: [
      {
        question: 'Does your ESG work align with European CSRD mandates?',
        answer:
          'Yes. Our reporting frameworks map directly to ESRS standards under CSRD as well as ISSB S1/S2 global baselines.',
      },
      {
        question: 'Can decarbonization lower operating expenses?',
        answer:
          'In 80% of our industrial engagements, energy optimization and packaging reduction deliver net positive cash flow within 18 months.',
      },
    ],
  },
  {
    slug: 'training-development-programs',
    index: '04',
    title: 'Training & Development Programs',
    shortDesc:
      'Executive leadership academies, commercial enablement, and organizational capability building tailored to your operating model.',
    fullDesc:
      'Strategies fail when middle management lacks the tools or clarity to execute them. Bexon designs practical, cohort-based capability academies that build financial acumen, operational discipline, and change leadership.',
    outcomeMetric: '3.2x',
    outcomeLabel: 'Faster adoption of new operating playbooks',
    deliverables: [
      'Executive & General Manager Leadership Curriculum',
      'Consultative B2B Sales & Negotiation Bootcamps',
      'Change Management & Manager Enablement Toolkits',
      'Competency Frameworks & Succession Assessment',
    ],
    methodology: [
      {
        phase: 'Phase 01',
        title: 'Capability Gap Assessment',
        description:
          'Benchmarking leadership and functional skills against your 3-year strategic requirements.',
      },
      {
        phase: 'Phase 02',
        title: 'Applied Workshop Design',
        description:
          'Building case simulations rooted in your real company financials, customer scenarios, and active deals.',
      },
      {
        phase: 'Phase 03',
        title: '90-Day Field Coaching',
        description:
          'Reinforcing classroom concepts through live deal reviews and executive mentoring cohorts.',
      },
    ],
    faqs: [
      {
        question: 'Are workshops delivered on-site or globally across hybrid teams?',
        answer:
          'We deliver both intensive on-site executive cohorts and structured live virtual academies across North America, Europe, and APAC.',
      },
      {
        question: 'Do you customize material to our internal processes?',
        answer:
          'Every syllabus is built from scratch around your terminology, CRM workflows, and margin priorities—never off-the-shelf slides.',
      },
    ],
  },
  {
    slug: 'it-support-modernization',
    index: '05',
    title: 'IT Support & Modernization',
    shortDesc:
      'Resilient enterprise infrastructure, cloud rationalization, and security governance engineered for continuous uptime.',
    fullDesc:
      'Legacy technical debt slows product launches and inflates maintenance budgets. Our technology advisory team streamlines ERP architectures, consolidates redundant SaaS spend, and establishes predictable SRE-grade operations.',
    outcomeMetric: '99.94%',
    outcomeLabel: 'Post-modernization core platform uptime',
    deliverables: [
      'Enterprise Architecture & Cloud Spend Rationalization',
      'Core ERP & Data Warehouse Modernization Roadmap',
      'ISO 27001 & SOC 2 Security Posture Remediation',
      '24/7 Managed Infrastructure & Incident Response Governance',
    ],
    methodology: [
      {
        phase: 'Phase 01',
        title: 'Systems & Spend Inventory',
        description:
          'Auditing cloud workloads, licensing overlap, and single points of failure across critical infrastructure.',
      },
      {
        phase: 'Phase 02',
        title: 'Zero-Downtime Migration Waves',
        description:
          'Sequencing infrastructure upgrades and API integrations without interrupting daily commercial operations.',
      },
      {
        phase: 'Phase 03',
        title: 'Observability & FinOps Handover',
        description:
          'Deploying automated uptime alerting, cost guardrails, and clear SLAs for internal IT leadership.',
      },
    ],
    faqs: [
      {
        question: 'How much cloud waste do typical enterprise audits uncover?',
        answer:
          'Clients routinely realize 22% to 35% reductions in annual cloud and redundant SaaS licensing within the first 120 days.',
      },
      {
        question: 'Do you support hybrid on-premise and cloud environments?',
        answer:
          'Yes, particularly for regulated financial, healthcare, and manufacturing clients operating mixed estates.',
      },
    ],
  },
  {
    slug: 'marketing-strategy-campaigns',
    index: '06',
    title: 'Marketing Strategy & Campaigns',
    shortDesc:
      'Account-based enterprise demand generation, brand positioning, and revenue attribution aligned directly with sales.',
    fullDesc:
      'Enterprise buyers demand substance over noise. Bexon builds research-backed positioning, executive thought leadership, and disciplined ABM pipelines that shorten sales cycles and improve win rates.',
    outcomeMetric: '+140%',
    outcomeLabel: 'Qualified enterprise pipeline in 6 months',
    deliverables: [
      'Category Positioning & Executive Messaging Architecture',
      'Account-Based Marketing (ABM) & Outbound Orchestration',
      'Full-Funnel Revenue Attribution & CRM Alignment',
      'Product Launch & Multi-Market Campaign Execution',
    ],
    methodology: [
      {
        phase: 'Phase 01',
        title: 'Buyer Committee Research',
        description:
          'Structured interviews with recent won and lost accounts to surface exact buying triggers and objections.',
      },
      {
        phase: 'Phase 02',
        title: 'Demand Engine Architecture',
        description:
          'Integrating content assets, targeted outreach, and sales enablement collateral under unified SLAs.',
      },
      {
        phase: 'Phase 03',
        title: 'Pipeline Velocity Optimization',
        description:
          'Weekly attribution reviews shifting budget toward channels generating closed-won enterprise revenue.',
      },
    ],
    faqs: [
      {
        question: 'How does Bexon connect marketing metrics to finance goals?',
        answer:
          'We replace vanity impressions with pipeline velocity, CAC payback period, and stage-to-stage conversion rates.',
      },
      {
        question: 'Do you work with B2B companies undergoing rebrands?',
        answer:
          'Frequently. We guide positioning transitions post-M&A or during upmarket enterprise expansion.',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'nordic-wealth-digital-core',
    title: 'Core Banking & Advisory Platform Consolidation',
    client: 'Northbridge Capital Group',
    industry: 'Financial Services',
    year: '2026',
    duration: '8 Months',
    headlineMetric: '+38% EBITDA Margin',
    metricContext: 'Consolidated 4 legacy wealth platforms across 6 European markets',
    summary:
      'Redesigned operating architecture and client onboarding workflows for a $42B private wealth institution, cutting account provisioning from 14 days to 36 hours.',
    challenge:
      'Following three regional acquisitions, Northbridge operated four disconnected advisory systems with duplicate compliance reviews and manual data reconciliation.',
    solution:
      'Bexon led a cross-functional program unifying client onboarding, automated KYC workflows, and advisor portfolio dashboards onto a single cloud-native core.',
    impact: [
      'Reduced client onboarding cycle time by 89% across 6 jurisdictions',
      'Eliminated $11.4M in annual duplicate software licensing and manual ops overhead',
      'Increased advisor client capacity by 34% without adding back-office headcount',
    ],
    image: IMAGES.projectFintech,
    imageAlt: 'Modern financial headquarters atrium with glass architecture and executives walking',
    metrics: [
      { label: 'Onboarding Cycle', before: '14 Days', after: '36 Hours' },
      { label: 'EBITDA Margin', before: '21.4%', after: '29.6%' },
      { label: 'Annual IT OpEx', before: '$34.2M', after: '$22.8M' },
    ],
  },
  {
    slug: 'halcyon-net-zero-campus',
    title: 'European Clean Logistics & ESG Transition',
    client: 'Halcyon Logistics',
    industry: 'Sustainability',
    year: '2025',
    duration: '11 Months',
    headlineMetric: '-42% Emissions',
    metricContext: 'Verified Scope 1 & 2 reduction across 18 distribution hubs',
    summary:
      'Engineered an economically self-funding decarbonization roadmap integrating microgrid solar, fleet route optimization, and CSRD-compliant supplier reporting.',
    challenge:
      'Rising European carbon tariffs and enterprise customer ESG mandates threatened Halcyon’s competitiveness on long-term freight contracts.',
    solution:
      'We modeled facility-by-facility abatement economics, prioritized high-ROI rooftop solar and heat-pump retrofits, and deployed dynamic load-consolidation software.',
    impact: [
      'Cut Scope 1 & 2 emissions by 42% within 11 months of program launch',
      'Generated $6.8M in net annual fuel and utility savings across 18 hubs',
      'Passed first CSRD external assurance audit with zero material findings',
    ],
    image: IMAGES.projectEsg,
    imageAlt: 'Sustainable corporate campus and clean energy operations facility surrounded by greenery',
    metrics: [
      { label: 'Scope 1 & 2 CO2e', before: '68,400 t', after: '39,670 t' },
      { label: 'Hub Energy Cost', before: '$18.9M/yr', after: '$12.1M/yr' },
      { label: 'CSRD Audit Readiness', before: '38%', after: '100%' },
    ],
  },
  {
    slug: 'kestrel-commercial-engine',
    title: 'Enterprise Commercial & ABM Turnaround',
    client: 'Kestrel Industrial Systems',
    industry: 'Enterprise Tech',
    year: '2026',
    duration: '6 Months',
    headlineMetric: '+140% Pipeline',
    metricContext: 'Qualified enterprise opportunities generated in 2 quarters',
    summary:
      'Repositioned an industrial automation vendor for Fortune 500 procurement teams, uniting product marketing, account-based outreach, and deal desk pricing.',
    challenge:
      'Kestrel had strong engineering retention but stalled enterprise growth due to fragmented messaging and inconsistent regional discounting.',
    solution:
      'Bexon conducted 30 buyer interviews, overhauled value-based pricing tiers, and launched a coordinated account-based demand program targeting 250 Tier-1 manufacturers.',
    impact: [
      'Expanded qualified enterprise pipeline by 140% within 6 months',
      'Lifted average contract value (ACV) from $84K to $142K through value packaging',
      'Shortened average enterprise sales cycle from 7.5 months to 4.8 months',
    ],
    image: IMAGES.about,
    imageAlt: 'Senior strategists reviewing commercial growth projections and blueprints',
    metrics: [
      { label: 'Qualified Pipeline', before: '$19.5M', after: '$46.8M' },
      { label: 'Average Contract Value', before: '$84,000', after: '$142,000' },
      { label: 'Sales Cycle Length', before: '7.5 Mos', after: '4.8 Mos' },
    ],
  },
  {
    slug: 'meridian-supply-resilience',
    title: 'Multi-Region Supply Chain Modernization',
    client: 'Meridian Health Diagnostics',
    industry: 'Supply Chain',
    year: '2025',
    duration: '9 Months',
    headlineMetric: '99.4% On-Time',
    metricContext: 'Cold-chain fulfillment reliability across 320 hospital networks',
    summary:
      'Restructured regional inventory buffers, cold-chain telemetry, and supplier dual-sourcing to eliminate stockouts during peak clinical demand.',
    challenge:
      'Single-source reagent dependencies and opaque warehouse forecasting caused recurring 11% backorder rates for diagnostic laboratories.',
    solution:
      'We instituted probabilistic demand planning, qualified secondary regional suppliers across three continents, and unified warehouse ERP visibility.',
    impact: [
      'Improved hospital on-time-in-full (OTIF) delivery from 88.6% to 99.4%',
      'Reduced working capital tied up in slow-moving safety stock by $14.2M',
      'Cut emergency air-freight expediting expenses by 64% year-over-year',
    ],
    image: IMAGES.hero,
    imageAlt: 'Executive operations team reviewing global logistics performance metrics',
    metrics: [
      { label: 'OTIF Delivery Rate', before: '88.6%', after: '99.4%' },
      { label: 'Expedited Freight', before: '$5.3M/yr', after: '$1.9M/yr' },
      { label: 'Working Capital Freed', before: 'Baseline', after: '$14.2M' },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Working with Bexon never felt like hiring an outside vendor—we truly felt like valued partners. Before the engagement, our four regional platforms could not share compliance records. Within eight months we consolidated our core operations and added over eight points to EBITDA.',
    outcome: '+8.2 pts EBITDA margin within 8 months',
    author: 'Henrik Lindqvist',
    role: 'Chief Operating Officer',
    company: 'Northbridge Capital Group',
  },
  {
    id: 't2',
    quote:
      'Other consultancies handed us a 90-page sustainability deck. Bexon walked our distribution floors, modeled the exact payback on every solar and routing investment, and delivered a 42% emissions drop that paid for itself inside 14 months.',
    outcome: '-42% emissions & $6.8M annual savings',
    author: 'Claire Beaumont',
    role: 'VP of Global Operations',
    company: 'Halcyon Logistics',
  },
  {
    id: 't3',
    quote:
      'Our sales and marketing teams were speaking different languages to industrial buyers. Bexon rebuilt our enterprise pricing architecture and ABM engine from buyer evidence, more than doubling qualified pipeline in two quarters.',
    outcome: '+140% qualified pipeline in 6 months',
    author: 'Marcus Vance',
    role: 'Chief Revenue Officer',
    company: 'Kestrel Industrial Systems',
  },
];

export const INSIGHTS: InsightItem[] = [
  {
    slug: 'capital-allocation-in-high-rate-markets',
    title: 'Disciplined Capital Allocation When Cost of Capital Stays Elevated',
    category: 'Strategy',
    date: 'October 14, 2026',
    readTime: '6 min read',
    author: 'Eleanor Wright',
    authorRole: 'Managing Partner, Corporate Strategy',
    excerpt:
      'Why leading mid-market and enterprise operators are shifting from broad top-line expansion to granular unit-margin portfolio pruning.',
    image: IMAGES.blogBrief,
    imageAlt: 'Minimalist executive desk with leather portfolio and architectural daylight',
    body: [
      'For over a decade, inexpensive debt allowed corporate leadership teams to treat growth and capital efficiency as separate conversations. Underperforming business units were frequently carried by cheap expansion capital in hopes that scale alone would repair unit economics.',
      'In today’s operating environment, boards no longer reward revenue growth that dilutes return on invested capital (ROIC). Across the 40+ corporate portfolio reviews Bexon conducted over the past eighteen months, the highest-performing operators share three deliberate habits.',
      'First, they evaluate profitability at the customer-cohort and SKU level rather than relying on blended division averages. Often, 20% of complex custom contracts consume 60% of engineering and service capacity while contributing less than 5% of net margin.',
      'Second, they stage-gate capital expenditures around operational milestones rather than annual budget entitlements. Capital is released in tranches as pilot metrics—such as automated throughput or customer retention—prove out in production.',
      'Finally, leading executives pair cost discipline with targeted reinvestment in high-retention segments. Cutting blindly starves differentiation; reallocating capital toward your highest-margin profit pools compounds enterprise value across cycles.',
    ],
  },
  {
    slug: 'turning-esg-compliance-into-margin',
    title: 'Beyond Compliance: Turning Industrial Decarbonization Into Operating Margin',
    category: 'Sustainability',
    date: 'September 28, 2026',
    readTime: '5 min read',
    author: 'Dr. Tobias Weber',
    authorRole: 'Partner, Sustainability & Operations',
    excerpt:
      'How European and North American manufacturers are pairing CSRD readiness with plant-floor energy productivity to lower cost per unit.',
    image: IMAGES.projectEsg,
    imageAlt: 'Clean energy campus and sustainable corporate facility',
    body: [
      'Many executives still view sustainability mandates such as the EU Corporate Sustainability Reporting Directive (CSRD) strictly as an audit overhead. Yet treating ESG purely as a legal reporting exercise leaves substantial operating margin on the table.',
      'When energy consumption, scrap rates, and freight utilization are measured with the same granularity as labor hours, decarbonization and cost reduction converge. In our recent industrial logistics engagements, over two-thirds of emission reductions came from measures with an internal rate of return above 18%.',
      'Practical starting points include compressed-air leak remediation, variable-speed industrial HVAC retrofits, and dynamic freight load consolidation—each lowering Scope 1 and 2 emissions while immediately reducing monthly utility bills.',
      'Organizations that integrate finance and sustainability data pipelines early not only satisfy institutional investors and enterprise buyers—they build structurally leaner cost bases than slower competitors.',
    ],
  },
  {
    slug: 'post-merger-it-integration-playbook',
    title: 'The First 100 Days of Post-Merger Systems Integration',
    category: 'Operations',
    date: 'September 09, 2026',
    readTime: '7 min read',
    author: 'Priya Natarajan',
    authorRole: 'Principal, Enterprise Technology',
    excerpt:
      'Avoiding the multi-year ERP quagmire by sequencing customer-facing unification ahead of back-office consolidation.',
    image: IMAGES.projectFintech,
    imageAlt: 'Modern financial corporate atrium',
    body: [
      'Acquisitions are frequently justified on projected technology and back-office synergies, yet poorly sequenced IT integrations routinely erode deal value through customer disruption and key talent attrition.',
      'The common mistake is attempting a big-bang ERP cutover in Month Three before commercial teams have unified customer master data or billing definitions.',
      'Bexon recommends a dual-track 100-day architecture: stabilize identity, cybersecurity controls, and unified financial reporting in the first 45 days via lightweight API integration layers, while deferring deep ledger migrations until commercial workflows are thoroughly tested.',
      'By protecting the customer experience during transition, acquirers preserve retention while capturing cross-sell upside ahead of schedule.',
    ],
  },
  {
    slug: 'designing-accountable-leadership-cadences',
    title: 'Why Most Strategic Plans Stall in Middle Management—And How to Fix It',
    category: 'Leadership',
    date: 'August 22, 2026',
    readTime: '4 min read',
    author: 'David Thorne',
    authorRole: 'Senior Partner, Organizational Effectiveness',
    excerpt:
      'Closing the translation gap between boardroom strategy decks and weekly operational decisions across regional teams.',
    image: IMAGES.about,
    imageAlt: 'Consultants and business leaders collaborating over strategic plans',
    body: [
      'Most corporate transformations do not fail because the board chose the wrong market direction. They stall because directors and frontline managers are never given clear trade-off rules for their daily work.',
      'When an annual strategy lists twelve simultaneous "top priorities," middle management inevitably defaults to protecting familiar routines. Accountability requires narrowing focus to three measurable operational shifts per business unit.',
      'Equally critical is equipping managers with real-time leading indicators rather than lagging quarterly financial statements. When a plant lead or account director can inspect weekly conversion and quality drift, course correction becomes routine rather than an annual crisis.',
    ],
  },
];

export const LEADERSHIP: LeaderItem[] = [
  {
    name: 'Eleanor Wright',
    role: 'Managing Partner, Corporate Strategy',
    office: 'London',
    focus: 'Capital allocation, M&A diligence, and board transformation.',
    experience: '19 years advising FTSE 100 and private equity portfolios',
  },
  {
    name: 'Dr. Tobias Weber',
    role: 'Partner, Sustainability & Operations',
    office: 'Frankfurt',
    focus: 'Industrial decarbonization, supply chain resilience, and CSRD.',
    experience: '15 years across European manufacturing and logistics',
  },
  {
    name: 'Priya Natarajan',
    role: 'Principal, Enterprise Technology',
    office: 'New York',
    focus: 'Cloud rationalization, core ERP unification, and FinOps.',
    experience: '14 years leading Fortune 500 platform modernizations',
  },
  {
    name: 'David Thorne',
    role: 'Senior Partner, Organizational Design',
    office: 'Singapore',
    focus: 'Executive leadership academies and post-merger integration.',
    experience: '17 years scaling multi-region operating models in APAC',
  },
];

export const OFFICES = [
  {
    city: 'London',
    address: '40 Bishopsgate, Level 24, London EC2N 4AH',
    phone: '+44 20 7946 0821',
    email: 'london@bexonadvisory.com',
  },
  {
    city: 'New York',
    address: 'One Vanderbilt Avenue, Suite 3100, New York, NY 10017',
    phone: '+1 (212) 555-0194',
    email: 'newyork@bexonadvisory.com',
  },
  {
    city: 'Singapore',
    address: '8 Marina View, Asia Square Tower 1, Singapore 018960',
    phone: '+65 6789 4120',
    email: 'singapore@bexonadvisory.com',
  },
];
