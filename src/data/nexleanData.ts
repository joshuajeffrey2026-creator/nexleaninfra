export interface VerticalItem {
  id: string;
  number: string;
  icon: string;
  accentGreen?: boolean;
  title: string;
  description: string;
  tags: string;
  deliverables: string[];
  standards: string;
  targetPage?: 'sustainability';
}

export interface ProjectApplicationItem {
  id: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  specs: {
    label: string;
    value: string;
  }[];
  engineeringNote: string;
}

export interface WorkflowStage {
  step: string;
  title: string;
  description: string;
  inputs: string;
  gate: string;
  output: string;
  accent?: 'primary' | 'secondary';
}

export interface PerformanceIndicator {
  id: string;
  code: string;
  icon: string;
  accentGreen?: boolean;
  title: string;
  unit: string;
  formula: string;
  benchmark: string;
  description: string;
}

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  photo?: string;
  photoClass?: string;
}

export interface MaterialLever {
  id: string;
  number: string;
  icon: string;
  title: string;
  description: string;
  tags: string;
  impactRange: string;
  mechanism: string;
}

export interface LcaStage {
  id: string;
  modules: string;
  title: string;
  description: string;
  boundaryLabel: string;
  measuredParameters: string[];
  verificationMethod: string;
}

export interface CarbonTrackingTile {
  id: string;
  icon: string;
  unit: string;
  title: string;
  description: string;
  telemetrySource: string;
}

const assetUrl = (relativePath: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${relativePath.replace(/^\//, '')}`;

export const HERO_IMAGES = {
  homepage: assetUrl('src/assets/images/hero_robotic_3dcp_1796576159206.jpg'),
  sustainability: assetUrl('src/assets/images/sustainability_concrete_mix_1796576160161.jpg'),
};

export const CORE_VERTICALS: VerticalItem[] = [
  {
    id: 'additive-construction',
    number: '01',
    icon: 'precision_manufacturing',
    title: 'Additive Construction Technology',
    description:
      '3D concrete printing, robotic fabrication, print-ready design, and parametric modelling for complex structural geometries.',
    tags: '3DCP · ROBOTICS · PARAMETRIC BIM',
    deliverables: [
      'Parametric toolpath generation and layer-stability simulation',
      '6-axis and gantry robotic concrete extrusion',
      'Integrated MEP sleeves, reinforcement pockets, and lifting anchors',
    ],
    standards: 'ISO/ASTM 52939 Additive Manufacturing in Construction',
  },
  {
    id: 'lean-construction',
    number: '02',
    icon: 'hub',
    title: 'Lean Construction & Delivery',
    description:
      'Production planning, workflow optimisation, Last Planner System, and structured continuous improvement across site and factory.',
    tags: 'LAST PLANNER · WORKFLOW · PPC',
    deliverables: [
      'Weekly Work Plans and Percent Plan Complete (PPC) tracking',
      'Pull-planning across batching, printing, curing, and site rigging',
      'Constraint removal and zero-rework pre-print sign-off gates',
    ],
    standards: 'Last Planner System (LPS) & Takt Time Production Control',
  },
  {
    id: 'low-carbon-materials',
    number: '03',
    icon: 'eco',
    accentGreen: true,
    title: 'Low-Carbon Materials & Performance',
    description:
      'Low-carbon concrete formulations, alternative binders, life-cycle assessment, and rigorous embodied-carbon measurement.',
    tags: 'ALTERNATIVE BINDERS · LCA · kgCO2e',
    deliverables: [
      'Low-clinker SCM & geopolymer print-grade binder formulations',
      'Full-boundary EN 15978 life-cycle assessment (Modules A1–C4)',
      'Batch-level kgCO2e accounting tied to BIM geometry volume',
    ],
    standards: 'EN 15978 / ISO 14040 Life-Cycle Assessment',
    targetPage: 'sustainability',
  },
];

export const PROJECT_APPLICATIONS: ProjectApplicationItem[] = [
  {
    id: 'urban-infrastructure',
    kicker: 'Civic & Public Realm',
    title: 'Urban Infrastructure',
    description:
      'Street furniture, bus shelters, and custom pedestrian amenities printed with parametric precision.',
    image: assetUrl('src/assets/images/app_urban_infrastructure_1796576159469.jpg'),
    imageAlt: '3D-printed concrete urban street furniture and modern bus shelter',
    specs: [
      { label: 'Layer Resolution', value: '12 mm × 35 mm bead' },
      { label: 'Material Reduction', value: '38% vs. solid cast' },
      { label: 'Formwork Waste', value: '0 kg single-use timber' },
    ],
    engineeringNote:
      'Curved benches, transit canopies, and acoustic planters fabricated off-site with integrated timber seat inserts and concealed drainage channels.',
  },
  {
    id: 'water-drainage',
    kicker: 'Civil Hydraulics',
    title: 'Water & Drainage Infrastructure',
    description:
      'Channels, drainage elements, and precast-style hydraulic components tailored to site geometry.',
    image: assetUrl('src/assets/images/app_water_drainage_1796576159620.jpg'),
    imageAlt: 'Precision 3D-printed concrete water drainage channels and precast-style components',
    specs: [
      { label: 'Profile Geometry', value: 'Variable hydraulic radius' },
      { label: 'Binder Class', value: 'Sulfate-resistant SCM blend' },
      { label: 'Print Cycle Time', value: '4.5 hrs / 3 m section' },
    ],
    engineeringNote:
      'Custom transition chambers, baffled stormwater channels, and culvert headwalls printed directly from civil BIM alignment coordinates.',
  },
  {
    id: 'modular-infrastructure',
    kicker: 'Off-Site Manufacturing',
    title: 'Modular Infrastructure',
    description:
      'Repeatable printed components engineered for controlled off-site production and rapid on-site assembly.',
    image: assetUrl('src/assets/images/app_modular_infrastructure_1796576159760.jpg'),
    imageAlt: 'Repeatable 3D-printed modular concrete components for off-site production',
    specs: [
      { label: 'Dimensional Tolerance', value: '±2.0 mm dry-fit' },
      { label: 'Hollow-Core Void', value: '42% internal void ratio' },
      { label: 'Assembly Rate', value: '18 units / crane shift' },
    ],
    engineeringNote:
      'Ribbed hollow-core retaining units, utility enclosures, and modular perimeter walls engineered for controlled curing and dry-joint site erection.',
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: '01',
    title: 'Concept & Parametric Design',
    description: 'Algorithmic geometry optimised for structural load paths and material reduction.',
    inputs: 'Architectural intent, site boundary, design loads',
    gate: 'Topology & void-ratio optimisation review',
    output: 'Parametric NURBS / mesh structural envelope',
    accent: 'primary',
  },
  {
    step: '02',
    title: 'BIM Coordination',
    description: 'Clash-free digital twins integrating MEP, reinforcement, and interface tolerances.',
    inputs: 'Parametric geometry, MEP & rebar schedules',
    gate: 'Zero-clash LOD 400 coordination check',
    output: 'Fabrication-ready digital twin model',
  },
  {
    step: '03',
    title: 'Engineering & Printability Review',
    description: 'Toolpath simulation, layer-stability validation, and structural code checks.',
    inputs: 'Digital twin, rheology & green-strength curves',
    gate: 'Overhang, buckling, and nozzle-clearance validation',
    output: 'Signed-off G-code / robotic toolpath',
  },
  {
    step: '04',
    title: 'Lean Planning & Sequencing',
    description: 'Last Planner System pull-planning to align fabrication, curing, and logistics.',
    inputs: 'Print cycle times, curing duration, crane schedule',
    gate: 'Constraint-free weekly production lookahead',
    output: 'Synchronised batch, print, and dispatch plan',
  },
  {
    step: '05',
    title: 'Digital Fabrication',
    description: 'Automated robotic concrete extrusion with low-carbon binder formulations.',
    inputs: 'G-code toolpaths, metered SCM concrete batch',
    gate: 'Inline bead-width, flowrate, and slump telemetry',
    output: 'Cured 3D-printed structural elements',
  },
  {
    step: '06',
    title: 'Monitoring & Feedback',
    description: 'Post-build QA inspection, carbon accounting, and closed-loop process refinement.',
    inputs: '3D laser scan, batch tickets, PPC logs',
    gate: 'As-built tolerance & kgCO2e verification sign-off',
    output: 'Verified carbon ledger and handover dossier',
    accent: 'secondary',
  },
];

export const PERFORMANCE_INDICATORS: PerformanceIndicator[] = [
  {
    id: 'material-efficiency',
    code: 'KPI 01',
    icon: 'layers',
    title: 'Material Efficiency',
    unit: 'Net volume ratio',
    formula: 'Placed Structural Volume / Batched Wet Volume',
    benchmark: '≥ 96.5% placement efficiency',
    description:
      'Tracks exact material placed inside the designed load path versus total batched mortar, eliminating over-ordering and shuttering overpour.',
  },
  {
    id: 'carbon-performance',
    code: 'KPI 02',
    icon: 'co2',
    accentGreen: true,
    title: 'Carbon Performance',
    unit: 'kgCO2e',
    formula: 'Σ (Mass_binder × EF_binder) + Fabrication Energy',
    benchmark: '35–52% lower than CEM I cast baseline',
    description:
      'Measures net embodied emissions per cubic metre and per finished component using verified binder emission factors and geometry reduction.',
  },
  {
    id: 'production-efficiency',
    code: 'KPI 03',
    icon: 'speed',
    title: 'Production Efficiency',
    unit: 'Cycle throughput',
    formula: 'Extruded Mass (kg) / Active Robotic Print Hour',
    benchmark: 'Consistent takt-aligned cell utilisation',
    description:
      'Evaluates robotic cell uptime, pump continuity, and curing bay turnaround across repeatable off-site manufacturing runs.',
  },
  {
    id: 'plan-reliability',
    code: 'KPI 04',
    icon: 'event_available',
    title: 'Plan Reliability',
    unit: 'PPC',
    formula: 'Completed Weekly Commitments / Planned Commitments',
    benchmark: '≥ 88% Percent Plan Complete (LPS)',
    description:
      'Last Planner System metric ensuring material batching, robotic printing, curing, and site installation arrive without schedule buffers.',
  },
  {
    id: 'quality',
    code: 'KPI 05',
    icon: 'verified',
    title: 'Quality',
    unit: 'Rework rate',
    formula: 'Non-Conforming Print Mass / Total Output Mass',
    benchmark: '< 1.2% scrap & rework incidence',
    description:
      'Monitors dimensional deviation via laser scanning, interlayer bond strength, and zero-defect handover before site dispatch.',
  },
  {
    id: 'financial-performance',
    code: 'KPI 06',
    icon: 'account_balance',
    title: 'Financial Performance',
    unit: 'Cost adherence',
    formula: 'Actual Installed Cost / Target Baseline Budget',
    benchmark: 'Within ±2.5% of baseline estimate',
    description:
      'Links digital bill-of-quantities accuracy and formwork elimination directly to predictable project capital expenditure.',
  },
];

export const EXECUTIVE_TEAM: TeamMember[] = [
  {
    id: 'joshua-jeffrey',
    initials: 'JJ',
    name: 'Joshua Jeffrey',
    role: 'Chief Executive Officer',
    focus: 'Vision and strategic direction',
    bio: 'Leads corporate strategy, institutional partnerships, and long-term infrastructure commercialisation across civic and industrial sectors.',
    photo: assetUrl('src/assets/images/joshua_jeffrey.jpeg'),
    photoClass: 'object-cover object-[50%_30%]',
  },
  {
    id: 'shravan-tp',
    initials: 'ST',
    name: 'Shravan T.P',
    role: 'Chief Technology Officer',
    focus: '3D printing, robotics, BIM, digital twins',
    bio: 'Directs robotic gantry integration, parametric slicing architecture, and real-time digital twin verification workflows.',
  },
  {
    id: 'amithaa-b',
    initials: 'AB',
    name: 'Amithaa B',
    role: 'Chief Operating Officer',
    focus: 'Lean construction and project delivery',
    bio: 'Oversees Last Planner System governance, off-site print cell throughput, logistics sequencing, and field assembly operations.',
    photo: assetUrl('src/assets/images/amithaa_b.jpeg'),
    photoClass: 'object-cover object-[44%_36%] scale-125 origin-[44%_38%]',
  },
  {
    id: 'a-sahitya',
    initials: 'AS',
    name: 'A Sahitya',
    role: 'Chief Sustainability Officer',
    focus: 'Low-carbon materials and LCA',
    bio: 'Spearheads alternative binder formulation, full-boundary life-cycle assessments, and batch-level embodied-carbon accounting.',
  },
  {
    id: 'ph-sivanand',
    initials: 'PS',
    name: 'PH Sivanand',
    role: 'Chief Financial Officer',
    focus: 'Finance and commercial strategy',
    bio: 'Manages capital allocation, project cost adherence frameworks, and commercial structuring for public-private infrastructure delivery.',
    photo: assetUrl('src/assets/images/ph_sivanand.jpeg'),
    photoClass: 'object-cover object-[49%_54%] scale-[1.85] origin-[49%_53%]',
  },
];

export const MATERIAL_LEVERS: MaterialLever[] = [
  {
    id: 'alternative-binders',
    number: '01',
    icon: 'science',
    title: 'Alternative Binder Systems',
    description:
      'Reduced-clinker formulations incorporating supplementary cementitious materials calibrated for robotic pumpability and early-age buildability.',
    tags: 'LOW-CLINKER · SCM BLENDS',
    impactRange: '30–45% binder carbon reduction',
    mechanism:
      'Replaces high-clinker Ordinary Portland Cement with GGBS, calcined clay, and fly-ash mineral blends tuned for thixotropic yield stress.',
  },
  {
    id: 'parametric-reduction',
    number: '02',
    icon: 'deployed_code',
    title: 'Parametric Material Reduction',
    description:
      'Structural topology and ribbed hollow-core print paths place concrete only where load paths require it, reducing total material volume.',
    tags: 'TOPOLOGY · HOLLOW-CORE',
    impactRange: '25–42% structural mass reduction',
    mechanism:
      'Finite-element stress trajectories guide internal stiffening ribs and hollow voids, cutting total concrete mass per functional unit.',
  },
  {
    id: 'zero-formwork',
    number: '03',
    icon: 'recycling',
    title: 'Zero-Formwork Fabrication',
    description:
      'Direct additive extrusion eliminates single-use timber and steel shuttering waste across custom urban and drainage profiles.',
    tags: 'NO SHUTTERING · MINIMAL WASTE',
    impactRange: '100% shuttering timber waste avoided',
    mechanism:
      'Self-supporting extruded layers eliminate sacrificial plywood moulds, release oils, and post-strip disposal transport.',
  },
];

export const LCA_STAGES: LcaStage[] = [
  {
    id: 'a1-a3',
    modules: 'Modules A1–A3',
    title: 'Product Stage',
    description:
      'Raw material extraction, alternative binder sourcing, batching energy, and mix-level carbon intensity.',
    boundaryLabel: 'CRADLE TO GATE',
    measuredParameters: [
      'A1: Clinker factor, SCM & recycled aggregate extraction',
      'A2: Quarry-to-plant inbound haulage tonne-kilometres',
      'A3: Automated dosing, mixing, and print-cell electricity',
    ],
    verificationMethod: 'Batch ticket mass balance + supplier Environmental Product Declarations (EPDs)',
  },
  {
    id: 'a4-a5',
    modules: 'Modules A4–A5',
    title: 'Construction Process',
    description:
      'Robotic printing energy, off-site transport logistics, Lean sequencing, and on-site installation waste.',
    boundaryLabel: 'GATE TO SITE',
    measuredParameters: [
      'A4: Flatbed payload efficiency for nested modular units',
      'A5: On-site crane rigging energy and jointing mortar',
      'Waste: Rework and wet-mix purge tracking via PPC logs',
    ],
    verificationMethod: 'Telematics fleet logs + Last Planner System weekly site audit',
  },
  {
    id: 'b1-b7',
    modules: 'Modules B1–B7',
    title: 'Use & Durability',
    description:
      'Service-life performance, maintenance intervals, and environmental exposure resilience of printed elements.',
    boundaryLabel: 'DESIGN SERVICE LIFE',
    measuredParameters: [
      'B1–B2: Carbonation resistance and surface seal maintenance',
      'B3–B4: Modular unit replacement without full-structure demolition',
      'Exposure: Freeze-thaw and sulfate durability validation',
    ],
    verificationMethod: 'Accelerated durability lab testing over 50-year design life',
  },
  {
    id: 'c1-c4',
    modules: 'Modules C1–C4',
    title: 'End-of-Life & Recovery',
    description:
      'Modular disassembly, crushed aggregate recovery, and circular reuse pathways for precast-style units.',
    boundaryLabel: 'CIRCULARITY',
    measuredParameters: [
      'C1: Reversible mechanical / dry-joint deconstruction',
      'C2–C3: Crushing unreinforced concrete into secondary aggregate',
      'C4: Diversion of >95% mineral mass away from landfill',
    ],
    verificationMethod: 'Material passport tagging embedded in BIM component record',
  },
];

export const CARBON_TRACKING_TILES: CarbonTrackingTile[] = [
  {
    id: 'mix-intensity',
    icon: 'co2',
    unit: 'kgCO2e / m³',
    title: 'Mix Carbon Intensity',
    description: 'Tracked per binder formulation and aggregate blend.',
    telemetrySource: 'Automated silo batching & EPD registry',
  },
  {
    id: 'component-footprint',
    icon: 'view_in_ar',
    unit: 'kgCO2e / unit',
    title: 'Component Footprint',
    description: 'Linked to BIM geometry and printed layer mass.',
    telemetrySource: 'Robotic extruder mass-flow & G-code log',
  },
  {
    id: 'material-efficiency',
    icon: 'scale',
    unit: 'NET RATIO',
    title: 'Material Efficiency',
    description: 'Comparison of batched volume versus placed structural mass.',
    telemetrySource: 'Hopper load cells vs. 3D scan volume',
  },
  {
    id: 'rework-control',
    icon: 'fact_check',
    unit: 'PPC & QA',
    title: 'Rework Carbon Control',
    description: 'Pre-print digital twins prevent on-site demolition waste.',
    telemetrySource: 'Last Planner PPC & pre-print sign-off gate',
  },
];
