// Insights — technical articles that answer the "how / what / why" searches buyers make before they hire.
// Rules: general industry practice only; anything said about HEES must match the capability profile
// (see lib/pages.ts). No numbers that a project specification should set (velocities, hold times).
// Inline links use [text](/path) and are rendered as internal <Link>s.

export type Section = { h: string; p: string[]; list?: string[]; after?: string[] };

export type Article = {
  slug: string;
  title: string; // H1
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  published: string; // ISO date
  updated?: string;
  image: string;
  imageAlt: string;
  sections: Section[];
  faqs: { q: string; a: string }[];
  services: { label: string; href: string }[]; // related service pages (internal links)
};

export const articles: Article[] = [
  {
    slug: "chilled-water-flushing-procedure",
    title: "Chilled water flushing procedure: a step-by-step guide.",
    metaTitle: "Chilled Water Flushing Procedure — Step-by-Step Guide",
    metaDescription:
      "How chilled water (CHW) systems are flushed before commissioning in the UAE: planning, static and dynamic flushing, chemical cleaning, filtration, sampling and handover.",
    excerpt:
      "From the flushing plan to the final water sample — the stages that take a new chilled water network from construction debris to commissioning-ready.",
    category: "District cooling",
    published: "2026-11-23",
    image: "/images/sectors/district-cooling.webp",
    imageAlt: "Chilled water pumps and insulated CHW pipework in a district cooling plant room",
    sections: [
      {
        h: "Why chilled water systems must be flushed",
        p: [
          "A newly installed chilled water (CHW) network is never clean. Pipes arrive with mill scale and protective oils, and installation leaves behind welding slag, cutting debris, sand and sediment. If that contamination is circulated through the live system it blocks strainers, fouls plate heat exchangers, sticks control valves, damages pumps and accelerates corrosion.",
          "In district cooling the cost shows up as poor delta-T and delayed connection to the network. That is why consultants and district cooling operators in the UAE require documented flushing and cleaning before a building or energy transfer station (ETS) is accepted. Many specifications reference BSRIA BG29 (pre-commission cleaning of pipework systems) — the project specification always sets the acceptance criteria.",
        ],
      },
      {
        h: "Step 1 — Survey the system and write the flushing plan",
        p: ["Flushing is engineered before it is executed. The plan is built from the drawings and a site walk-down:"],
        list: [
          "Pipe sizes, routing and total system volume",
          "Fill points, high-point vents, low-point drains and flushing connections",
          "Equipment that must be isolated or bypassed — plate heat exchangers, control valves, energy meters, coils",
          "Temporary bypass loops, spools and circulation arrangements",
          "Water source, discharge route and disposal approvals",
          "Temporary pump and filtration sizing for the required flow",
        ],
        after: ["Sensitive components are kept out of the flushing circuit — flushing debris through a plate heat exchanger is the most common and most expensive mistake."],
      },
      {
        h: "Step 2 — Fill, vent and pre-flush",
        p: [
          "The system is filled with clean water and vented at high points. A static or low-velocity pre-flush removes the loose, heavy debris through drains and strainers before any high-velocity circulation starts, so that large debris is not driven into branches and equipment.",
        ],
      },
      {
        h: "Step 3 — Dynamic flushing",
        p: [
          "Dynamic flushing circulates water at a velocity high enough to pick up and carry debris — typically above the system's normal operating velocity, at the value set by the specification. Temporary flushing pumps provide the flow, and the network is flushed section by section, mains first and then branches, so every pipe sees the required velocity.",
          "Strainers and temporary filters are inspected and cleaned throughout, and velocities, flow rates and observations are recorded in the flushing log.",
        ],
      },
      {
        h: "Step 4 — Chemical cleaning",
        p: [
          "Water alone does not remove oils, grease and mill scale. A chemical cleaning stage circulates a cleaning solution selected for the pipe materials and the type of contamination, followed by draining, rinsing and neutralization. Chemistry and compatibility with gaskets, seals and other materials are checked before anything is dosed — see our guide to [chemical cleaning and passivation](/insights/chemical-cleaning-and-passivation).",
        ],
      },
      {
        h: "Step 5 — Filtration to the required cleanliness",
        p: [
          "Fine suspended solids remain after flushing. [Side-stream filtration](/insights/side-stream-filtration-chilled-water) passes part of the circulating water through filters continuously, stepping down to finer filter elements as cleanliness improves, until water quality meets the specification.",
        ],
      },
      {
        h: "Step 6 — Treatment and protection",
        p: [
          "A clean system is also a vulnerable one. Corrosion inhibitor and biocide are dosed so the network is protected from the moment flushing ends. The gap between cleaning and treatment should be as short as possible — systems left drained or untreated corrode and foul again.",
        ],
      },
      {
        h: "Step 7 — Sampling, records and handover",
        p: ["Acceptance is based on evidence. Water samples are taken and analysed for the parameters in the specification, and the handover file typically includes:"],
        list: [
          "The approved flushing method statement and plan",
          "Flushing logs with flows, velocities and strainer inspections",
          "Chemical cleaning and dosing records",
          "Water quality and laboratory reports",
          "Sign-off by the contractor, consultant and operator",
        ],
      },
      {
        h: "Common mistakes that delay commissioning",
        p: [],
        list: [
          "Flushing through plate heat exchangers, control valves or meters instead of bypassing them",
          "Circulating at too low a velocity to move debris",
          "No plan for water supply and discharge",
          "Leaving the system drained or untreated after cleaning",
          "Missing records — work that is not documented will be questioned at handover",
        ],
      },
    ],
    faqs: [
      { q: "How long does chilled water flushing take?", a: "It depends on system volume, pipe sizes, the level of contamination, access for temporary equipment and the acceptance criteria. A realistic programme is set in the flushing plan after the system survey." },
      { q: "Who carries out chilled water flushing in the UAE?", a: "Flushing is usually carried out by a specialist contractor working for the MEP contractor or the district cooling operator. HEES plans and executes CHW flushing for district cooling networks, ETS, DCP internal piping and building systems across the UAE." },
      { q: "What is the difference between flushing and chemical cleaning?", a: "Flushing uses water velocity to physically remove loose debris. Chemical cleaning uses a selected chemistry to remove oils, grease and scale that water alone cannot. Most new CHW systems need both." },
    ],
    services: [
      { label: "District cooling & CHW flushing", href: "/solutions/district-cooling" },
      { label: "Flushing pump & skid rental", href: "/products/equipment" },
      { label: "Chemical cleaning & treatment", href: "/solutions/chemical-treatment" },
    ],
  },
  {
    slug: "hydrostatic-testing-procedure",
    title: "Hydrostatic testing of pipelines: procedure and records.",
    metaTitle: "Hydrostatic Testing Procedure for Pipelines — Hydrotest Guide",
    metaDescription:
      "What a pipeline hydrotest is, how test pressure is set, how the test is prepared, run and recorded, and the safety controls that apply — a practical hydrotesting guide.",
    excerpt:
      "How a hydrotest proves a pipeline's strength and tightness — from test packs and calibrated gauges to the chart that gets signed off.",
    category: "Pre-commissioning",
    published: "2026-11-23",
    image: "/images/stages/06-monitoring-validation.webp",
    imageAlt: "Pressure gauges and a regulator on a test manifold with a green hose connected",
    sections: [
      {
        h: "What is a hydrotest?",
        p: [
          "A hydrostatic test (hydrotest) fills a pipeline or piping system with water and raises the pressure above the design pressure for a set period. It proves two things before the system goes into service: that it is strong enough, and that it does not leak.",
          "Water is used because it is almost incompressible — if a joint fails, very little stored energy is released compared with a gas test at the same pressure.",
        ],
      },
      {
        h: "How test pressure is set",
        p: [
          "Test pressure comes from the design code and the project specification, not from rule of thumb. For example, process piping designed to ASME B31.3 is normally hydrotested at 1.5 times the design pressure, with a correction for temperature. Building services and utility systems follow the consultant's specification.",
          "The test pressure must never exceed the rating of any component in the test section. Valves, instruments, expansion joints and equipment that cannot take the pressure are isolated or removed and replaced with spools or blinds.",
        ],
      },
      {
        h: "Preparation",
        p: ["A good test is prepared on paper first. Typical preparation includes:"],
        list: [
          "A test pack with marked-up drawings showing the test limits, test pressure and hold period",
          "Test blinds and isolation at every boundary",
          "Vents at high points and drains at low points",
          "Calibrated pressure gauges with valid certificates, and a chart recorder",
          "A relief valve to protect the system against over-pressure",
          "Clean test water of the quality the specification requires (low-chloride water for stainless steel)",
        ],
      },
      {
        h: "Running the test",
        p: [
          "The system is filled from the low point and vented until all air is removed — trapped air makes the test unsafe and the readings unreliable. After temperature has stabilized, pressure is raised in stages with a hydrotest pump, holding at each stage to check for leaks.",
          "At test pressure the system is isolated from the pump and held for the specified period while joints are inspected and the chart records pressure and time. The system is then depressurized slowly and drained.",
        ],
      },
      {
        h: "Safety controls",
        p: [],
        list: [
          "Barricade and sign the test area; only authorized people inside",
          "Restrain hoses and temporary connections",
          "Never tighten or repair a joint while it is under pressure",
          "Pressurize and depressurize in a controlled way",
          "Use calibrated gauges and a set relief valve",
        ],
      },
      {
        h: "After the test",
        p: [
          "Water left in a pipeline causes corrosion. After draining, the system is dried or preserved where required, temporary blinds are removed, and components are reinstated. If the system will stand idle, preservation is planned with the cleaning and flushing stages — see [what pipeline pre-commissioning covers](/insights/what-is-pipeline-pre-commissioning).",
        ],
      },
      {
        h: "Records the client will expect",
        p: [],
        list: [
          "Approved test pack and procedure",
          "Gauge and recorder calibration certificates",
          "Signed pressure chart",
          "Test certificate signed by the contractor, consultant and, where required, third-party inspector",
        ],
      },
    ],
    faqs: [
      { q: "What pressure is used for a hydrotest?", a: "The design code and project specification set it. For ASME B31.3 process piping it is normally 1.5 times the design pressure with a temperature correction; other systems follow their own code or the consultant's specification." },
      { q: "Why use water instead of air for pressure testing?", a: "Water is almost incompressible, so far less energy is stored in the system. If a joint fails during a hydrotest the release is much less dangerous than with a gas test." },
      { q: "Can I rent a hydrotest pump in the UAE?", a: "Yes. HEES rents hydrotesting pumps with pressure gauges, chart recorders, manifolds, hoses and test accessories, and can supply a technician to run the test." },
    ],
    services: [
      { label: "Pipeline pre-commissioning & hydrotesting", href: "/solutions/process-pipeline-engineering" },
      { label: "Hydrotest pump rental", href: "/products/equipment" },
    ],
  },
  {
    slug: "what-is-pipeline-pre-commissioning",
    title: "What is pipeline pre-commissioning?",
    metaTitle: "What Is Pipeline Pre-Commissioning? Scope, Steps & Handover",
    metaDescription:
      "Pipeline pre-commissioning explained: where it sits between construction and commissioning, the activities it covers, how it is planned and what is handed over.",
    excerpt:
      "The work between mechanical completion and start-up — what pre-commissioning covers, who is involved and why it decides whether commissioning runs on time.",
    category: "Pre-commissioning",
    published: "2026-11-23",
    image: "/images/stages/05-controlled-execution.webp",
    imageAlt: "Worker in gloves handling a pipeline section in an excavated trench",
    sections: [
      {
        h: "Where pre-commissioning fits",
        p: [
          "A piping system passes through four stages before it is in service: construction to mechanical completion, pre-commissioning, commissioning and start-up. Pre-commissioning is everything done to a mechanically complete system to make it clean, tested and ready — before process fluid is introduced.",
          "Commissioning then brings the system into operation with its real fluid, controls and equipment. If pre-commissioning is incomplete, commissioning stalls.",
        ],
      },
      {
        h: "What pre-commissioning covers",
        p: ["The scope depends on the system type and the specification. It typically includes:"],
        list: [
          "Cleaning and flushing to remove construction debris",
          "Filling and venting",
          "[Hydrostatic testing](/insights/hydrostatic-testing-procedure) to prove strength and tightness",
          "Dewatering support after testing",
          "Filtration to the required water quality",
          "Disinfection of potable and utility water systems",
          "[Chemical cleaning](/insights/chemical-cleaning-and-passivation) to remove oils and scale",
          "Commissioning assistance and handover documentation",
        ],
      },
      {
        h: "Who is involved",
        p: [
          "Pre-commissioning sits between several parties: the main or MEP contractor who built the system, the consultant who approves the method and witnesses tests, the commissioning manager who needs the system ready, and the operator who will run it. A specialist pre-commissioning contractor plans and executes the work and produces the records each party needs.",
        ],
      },
      {
        h: "How it is planned",
        p: ["Pre-commissioning is planned early, alongside construction. The method statement defines:"],
        list: [
          "System boundaries and the sequence of test and flush sections",
          "Water source, quality, discharge route and disposal approvals",
          "Temporary pumps, filtration, hoses, tanks and power",
          "Isolation of equipment that must not be flushed or pressurized",
          "Acceptance criteria and the records required for each activity",
        ],
      },
      {
        h: "Why pre-commissioning fails",
        p: [],
        list: [
          "Planning starts too late, after the system is complete",
          "No agreed water supply or discharge route",
          "Temporary equipment undersized for the required flow or pressure",
          "Systems re-contaminated or left untreated between activities",
          "Records incomplete, so tests have to be repeated",
        ],
      },
      {
        h: "What is handed over",
        p: [
          "The output of pre-commissioning is a system the client can accept — and the evidence for it: flushing logs, pressure test charts and certificates, chemical cleaning and dosing records, water quality reports and signed checklists.",
        ],
      },
    ],
    faqs: [
      { q: "What is the difference between pre-commissioning and commissioning?", a: "Pre-commissioning makes a mechanically complete system clean, tested and ready without its process fluid. Commissioning then brings it into operation with its real fluid, equipment and controls." },
      { q: "Is hydrotesting part of pre-commissioning?", a: "Yes. Hydrostatic testing is one of the core pre-commissioning activities, alongside cleaning, flushing, filling, dewatering, filtration, disinfection and chemical cleaning." },
      { q: "Do you carry out pipeline pre-commissioning in the UAE?", a: "Yes. HEES plans and executes pre-commissioning — flushing, hydrotesting, chemical cleaning, filtration and disinfection — for projects across Dubai, Abu Dhabi, Sharjah and the Northern Emirates." },
    ],
    services: [
      { label: "Process & pipeline pre-commissioning", href: "/solutions/process-pipeline-engineering" },
      { label: "District cooling flushing", href: "/solutions/district-cooling" },
      { label: "Equipment rental", href: "/products/equipment" },
    ],
  },
  {
    slug: "side-stream-filtration-chilled-water",
    title: "Side-stream filtration for chilled water systems.",
    metaTitle: "Side-Stream Filtration for Chilled Water Systems Explained",
    metaDescription:
      "What side-stream filtration is, why chilled water and district cooling systems need it, the filter types used, and how staged filtration reaches the required cleanliness.",
    excerpt:
      "Why a fraction of the flow, filtered continuously, keeps a chilled water network clean — and protects the heat exchangers that matter most.",
    category: "District cooling",
    published: "2026-11-23",
    image: "/images/stages/04-site-mobilization.webp",
    imageAlt: "Blue filter vessels and temporary pipework of a filtration package on site",
    sections: [
      {
        h: "What side-stream filtration is",
        p: [
          "Side-stream filtration takes a portion of the water circulating in a system, passes it through a filter and returns it — continuously, while the system keeps running. Over time the whole system volume passes through the filter many times, and suspended solids are progressively removed.",
          "Because only a fraction of the flow is filtered, the main system flow and pressure are not restricted the way a full-flow filter would restrict them.",
        ],
      },
      {
        h: "Why chilled water systems need it",
        p: ["Even after flushing, fine particles, corrosion products and biological matter stay in suspension. Left in the system they:"],
        list: [
          "Foul plate heat exchangers and reduce heat transfer",
          "Stick control valves and affect energy meters",
          "Settle in low-velocity areas and promote under-deposit corrosion",
          "Reduce the effectiveness of water treatment chemicals",
        ],
        after: ["In district cooling, where a single plate heat exchanger at an ETS serves an entire building, protecting heat transfer surfaces is what keeps delta-T on target."],
      },
      {
        h: "Types of filters used",
        p: [],
        list: [
          "Bag and cartridge filters — simple, with elements rated by micron size",
          "Media filters — sand or multimedia beds for larger volumes",
          "Separators — cyclonic separators for heavier particles",
        ],
        after: ["Filter housings are fitted with differential pressure monitoring, so elements are changed when they load up rather than on a fixed schedule."],
      },
      {
        h: "Staged filtration during commissioning",
        p: [
          "During pre-commissioning a temporary filtration skid is connected to the system. Filtration starts with coarser elements to remove the bulk of the debris, then steps down to finer elements as cleanliness improves — loading fine elements too early only means changing them constantly.",
          "Water samples are taken at each stage and filtration continues until the specified water quality is reached. It follows [dynamic flushing](/insights/chilled-water-flushing-procedure), it does not replace it.",
        ],
      },
      {
        h: "Temporary and permanent filtration",
        p: [
          "Temporary skids are used during flushing and commissioning. Many systems also have a permanent side-stream filter for operation — the commissioning phase is the time to make sure it is clean, working and correctly sized.",
        ],
      },
    ],
    faqs: [
      { q: "Does side-stream filtration replace flushing?", a: "No. Flushing removes the bulk of construction debris with velocity. Side-stream filtration then removes the fine suspended solids that remain and keeps the system clean." },
      { q: "How fine should the filtration be?", a: "It depends on the system and the acceptance criteria in the specification. Filtration usually starts coarse and steps down to finer elements as the water gets cleaner." },
      { q: "Can I rent a filtration skid in the UAE?", a: "Yes. HEES supplies flushing and filtration skids, filter vessels and temporary bypass filtration for sale or rental, with operators if needed." },
    ],
    services: [
      { label: "District cooling & side-stream filtration", href: "/solutions/district-cooling" },
      { label: "Filtration skid rental", href: "/products/equipment" },
      { label: "Flushing & filtration skids", href: "/solutions/equipment-engineering" },
    ],
  },
  {
    slug: "chemical-cleaning-and-passivation",
    title: "Chemical cleaning and passivation of pipework.",
    metaTitle: "Chemical Cleaning & Passivation of Pipework — When & Why",
    metaDescription:
      "When pipework needs chemical cleaning, how degreasing, descaling, neutralization and passivation work, and the material, safety and disposal controls that apply.",
    excerpt:
      "Water removes debris; chemistry removes oil, grease and scale. How chemical cleaning and passivation are sequenced — and kept safe.",
    category: "Chemical treatment",
    published: "2026-11-23",
    image: "/images/products/chemicals-supply.webp",
    imageAlt: "Rows of sealed blue and white chemical drums with orange lids",
    sections: [
      {
        h: "When chemical cleaning is needed",
        p: [
          "Flushing removes loose debris, but it cannot remove contamination that is stuck to the pipe wall. Chemical cleaning is used when a system contains:",
        ],
        list: [
          "Oils, grease and protective coatings from manufacturing and fabrication",
          "Mill scale and rust on new carbon steel pipework",
          "Scale and deposits in existing systems",
          "Process contaminants that affect water quality or the process",
        ],
      },
      {
        h: "The typical sequence",
        p: ["The exact steps depend on the material and contamination, but a full chemical clean usually follows this order:"],
        list: [
          "Degreasing — an alkaline cleaner removes oils and grease",
          "Rinse",
          "Descaling — an inhibited acid removes mill scale, rust and deposits, where required",
          "Rinse",
          "Neutralization — pH is corrected before draining",
          "Passivation — the cleaned surface is protected",
          "Final rinse, then inhibitor dosing or preservation",
        ],
      },
      {
        h: "What passivation does",
        p: [
          "After acid cleaning, bare steel is highly reactive and will flash-rust quickly. Passivation forms a protective film on the cleaned surface so the system does not start corroding the moment it is drained.",
          "For stainless steel, passivation removes free iron from the surface and restores the chromium oxide layer that makes it corrosion-resistant; ASTM A380 and A967 are the standards commonly referenced.",
        ],
      },
      {
        h: "Choosing the chemistry",
        p: [
          "There is no universal cleaning chemical. Chemistry is selected on the system material, the contamination type, process risk, client specification and disposal constraints — and compatibility with gaskets, seals, coatings and any copper, aluminium or galvanized components is checked before anything is dosed. Concentration, temperature and contact time are controlled and monitored during circulation.",
        ],
      },
      {
        h: "Safety and disposal",
        p: [
          "Cleaning chemicals are handled with PPE and safety data sheet (SDS) controls, with spill prevention in place. Spent solutions are neutralized and disposed of in line with statutory and project requirements — disposal is planned before cleaning starts, not after.",
        ],
      },
      {
        h: "Where it fits in pre-commissioning",
        p: [
          "In a new chilled water or process system, chemical cleaning normally follows the initial flush and comes before final filtration and treatment — see the full [chilled water flushing procedure](/insights/chilled-water-flushing-procedure).",
        ],
      },
    ],
    faqs: [
      { q: "Is passivation always needed after chemical cleaning?", a: "When acid descaling has exposed bare metal, passivation (or immediate inhibitor treatment) is needed to stop flash rusting. The specification and the system material decide the exact requirement." },
      { q: "Will chemical cleaning damage gaskets or seals?", a: "Not if the chemistry is selected correctly. Compatibility with gaskets, seals, coatings and every metal in the system is checked before dosing." },
      { q: "Do you provide chemical cleaning in the UAE?", a: "Yes. HEES provides chemical cleaning of pipelines and systems, passivation support after cleaning, chilled water chemical treatment, biocide and corrosion control, and neutralization of cleaning fluids." },
    ],
    services: [
      { label: "Chemical cleaning & passivation", href: "/solutions/chemical-treatment" },
      { label: "Cleaning & treatment chemicals", href: "/products/chemicals" },
    ],
  },
  {
    slug: "bsria-bg29-pre-commission-cleaning",
    title: "BSRIA BG29 explained: pre-commission cleaning of pipework.",
    metaTitle: "BSRIA BG29 Flushing: Pre-Commission Cleaning Guide",
    metaDescription:
      "BSRIA BG29 flushing explained for UAE projects: what the guide covers, how cleaning is sequenced, what records to keep and what to ask your contractor.",
    excerpt:
      "BG29 is the guidance most UAE specifications cite for pre-commission cleaning of pipework. Here is what it means in practice, and how to plan, check and document the work.",
    category: "Pre-commissioning",
    published: "2026-12-01",
    image: "/images/stages/07-documentation-handover.webp",
    imageAlt: "Two site engineers in hard hats and hi-vis vests reviewing work on a tablet at a construction site, representing cleaning records and handover documentation",
    sections: [
      {
        h: "What is BSRIA BG29 and what does it cover?",
        p: [
          "BSRIA BG29 is the BSRIA application guide for the pre-commission cleaning of pipework systems. It describes how new closed-circuit building services pipework — chilled water, heating and similar systems — should be flushed, cleaned and verified before it is commissioned, so that debris and construction residue do not damage equipment or upset system performance.",
          "It is guidance, not legislation. It becomes binding on a project only when the specification, contract or consultant calls it up, and the project specification always sets the acceptance criteria. Always read the clause in your own specification rather than relying on a summary — including this one.",
        ],
      },
      {
        h: "Why UAE specifications ask for it",
        p: [
          "New pipework is dirty. Mill scale, protective oil, welding slag, cutting swarf, sand and dust are left inside during fabrication and installation, and the UAE climate adds fine dust and heavy heat that accelerates corrosion in systems left open or wet-stored.",
          "That contamination blocks strainers, fouls plate heat exchangers and control valves, scores pump seals and shows up later as poor delta-T. For district cooling and large building systems, consultants and operators want documented proof that the network is clean before it is connected or handed over, and BG29 is the common reference for how that proof is produced.",
        ],
      },
      {
        h: "The cleaning sequence BG29 is built around",
        p: [
          "The guide treats cleaning as a planned sequence rather than a single flush. The exact stages and values come from the specification, but the logic is consistent across projects:",
        ],
        list: [
          "Plan: survey the system, agree isolation of sensitive equipment, circulation routes, water source, discharge and disposal.",
          "Fill and vent: fill with clean water, vent high points, and check for leaks and open valves before any pumping.",
          "Pre-flush: remove loose, heavy debris through drains and strainers at low velocity.",
          "Dynamic flushing: circulate at the velocity the specification requires, section by section, until the water leaving the system is visibly clean.",
          "Chemical cleaning: where the specification or condition of the system calls for it, remove oils, grease and mill scale with a selected cleaning chemical, then drain and rinse.",
          "Final rinse and filtration: bring the water to the required cleanliness, often with temporary or side-stream filtration.",
          "Treatment and verification: dose inhibitor and biocide as specified, sample, and record the results.",
        ],
        after: [
          "The sequence is the same as in our [chilled water flushing procedure](/insights/chilled-water-flushing-procedure); BG29 is the framework, and the method statement turns it into a site plan.",
        ],
      },
      {
        h: "Flushing velocity and how to prove it was achieved",
        p: [
          "Flushing works because moving water carries debris to a point where it can be captured. For that to happen the flow must be high enough in every pipe, not just in the main header. The guide ties flushing to a velocity target; take the number from the guide and your specification, not from a rule of thumb.",
          "Because velocity depends on flow and pipe bore, branches of different sizes cannot all be flushed at once on a single pump. Sections are sized and sequenced so each one sees the required velocity, which is why [flushing pump selection](/products/equipment) is part of the plan, not an afterthought. Record the measured flow, the calculated velocity and the section flushed, with the date and who witnessed it.",
        ],
      },
      {
        h: "When flushing alone is not enough",
        p: [
          "Water velocity moves loose debris but does not dissolve oils, grease or tightly bonded scale. Where the system contains those, a chemical cleaning stage is added, using chemistry compatible with every metal, gasket and seal in the circuit. The decision depends on the system and the specification — see [flushing versus chemical cleaning](/insights/chemical-cleaning-and-passivation) for how the two fit together.",
          "Cleaning chemicals must be neutralized and disposed of in line with statutory and project requirements, so disposal is planned before the work starts.",
        ],
      },
      {
        h: "What a BG29-style method statement should contain",
        p: [
          "The method statement is the document the consultant approves before any water moves, so it is worth getting right. A clear one lets the reviewer check the logic without a site visit:",
        ],
        list: [
          "System description: pipe materials, sizes, total volume and the sections the system is divided into for flushing",
          "Marked-up schematics showing fill points, drains, strainers, temporary pumps, filters and every bypass spool",
          "A list of equipment excluded from the circuit — heat exchangers, control valves, meters, coils — and how each is isolated and later reinstated",
          "Flushing sequence and the target velocity for each section, with the calculation behind the pump selection",
          "Chemical cleaning scope, product data and safety data sheets, material compatibility check, and the neutralization and disposal route",
          "Sampling points, parameters, acceptance values taken from the specification, and who witnesses them",
          "Safety arrangements: temporary pipework supports, pressure limits on temporary hoses, hot-weather working and spill control",
        ],
        after: [
          "Reinstatement is the step most often forgotten. Spools, blanks and temporary strainers must be removed and recorded as removed, or the clean system is handed over with a blank still inside it.",
        ],
      },
      {
        h: "Who does what: contractor, consultant and operator",
        p: [
          "Responsibilities vary by contract, but the pattern is usually the same. The MEP contractor owns the cleaning work and the method statement, often through a specialist subcontractor. The consultant approves the method and the acceptance criteria, and witnesses key steps such as sampling. The operator — in district cooling, the utility that will connect the building — reviews the records before it accepts the connection.",
          "Agree early who witnesses what and with how much notice. A flush that is finished on a Thursday but cannot be witnessed until the following week costs more in programme time than the flush itself, especially when temporary equipment is on hire.",
        ],
      },
      {
        h: "Records to keep for handover",
        p: ["Work that is not documented will be questioned at handover. A typical BG29-style cleaning file includes:"],
        list: [
          "The approved cleaning method statement and flushing plan with drawings marked up for isolation and bypasses",
          "Flushing logs: section, flow, velocity, duration, strainer and filter inspections",
          "Chemical cleaning records: product, concentration, temperature, contact time, neutralization and disposal",
          "Water sampling and laboratory results against the acceptance values in the specification",
          "Dosing records for inhibitor and biocide after cleaning",
          "Witness and sign-off sheets from the contractor, consultant and operator",
        ],
      },
      {
        h: "Common mistakes and what to ask your contractor",
        p: ["The same problems recur on site:"],
        list: [
          "Flushing through plate heat exchangers, control valves or energy meters instead of bypassing them",
          "Using one pump for branches that need very different flows",
          "No agreed discharge route or water source, so work stops on the day",
          "Leaving the system drained or untreated after cleaning",
          "Accepting a clean look instead of a sampled result",
        ],
        after: [
          "Before awarding the work, ask the contractor: How will you prove velocity in each section? Which equipment is isolated and how? What are the acceptance criteria and who signs them off? What happens to the cleaning fluid? What is delivered in the handover file?",
        ],
      },
      {
        h: "Where HEES fits",
        p: [
          "HEES plans and carries out flushing, chemical cleaning support, filtration and sampling coordination for chilled water and district cooling systems across the UAE, including temporary flushing pumps and filtration. Our [district cooling and CHW flushing](/solutions/district-cooling) team works to the cleaning criteria in your specification and provides the records for handover.",
        ],
      },
    ],
    faqs: [
      { q: "Is BSRIA BG29 mandatory in the UAE?", a: "BG29 is guidance, not UAE law. It applies to a project when the specification, consultant or operator requires it, so check the cleaning clause in your project documents." },
      { q: "What does BSRIA BG29 cover?", a: "It covers the pre-commission cleaning of closed pipework systems such as chilled water and heating: planning, flushing, chemical cleaning where needed, and verifying cleanliness before commissioning." },
      { q: "What velocity should a system be flushed at?", a: "The flushing velocity is set by the specification and the guidance it cites, not by a general rule. It is normally higher than the normal operating velocity so that debris is carried out of every section." },
      { q: "What records does a flushing job need for handover?", a: "Typically the approved method statement, flushing logs, chemical cleaning and disposal records, laboratory sample results, dosing records and signed witness sheets. The specification lists exactly what is required." },
    ],
    services: [
      { label: "District cooling & CHW flushing", href: "/solutions/district-cooling" },
      { label: "Chemical cleaning & treatment", href: "/solutions/chemical-treatment" },
      { label: "Flushing pump & skid rental", href: "/products/equipment" },
    ],
  },
  {
    slug: "pre-commissioning-services-uae",
    title: "Pre-commissioning services in the UAE: scope, pricing and choosing a contractor.",
    metaTitle: "Pre-Commissioning Services UAE: Scope & Hiring Guide",
    metaDescription:
      "Pre-commissioning services in the UAE explained: what is included, how to scope the RFQ, who supplies what, and what to ask before hiring a contractor.",
    excerpt:
      "A buyer's guide to pre-commissioning services in the UAE: what a contractor should include, how to write a scope that gets comparable quotes, and how to tell a capable contractor from a pump-hire company.",
    category: "Pre-commissioning",
    published: "2026-12-08",
    image: "/images/stages/02-method-engineering.webp",
    imageAlt: "Engineer reviewing a 3D model of plant-room pipework, pumps and vessels on a monitor, representing pre-commissioning scope planning",
    sections: [
      {
        h: "What are pre-commissioning services?",
        p: [
          "Pre-commissioning services in the UAE are the specialist activities that take a mechanically complete piping system to a clean, tested and documented state before it is commissioned: flushing and cleaning, filling and venting, hydrostatic testing, dewatering, chemical cleaning, filtration, disinfection and the records that prove each step. A pre-commissioning contractor plans, equips and executes that work to the project specification and hands over the evidence the consultant and operator need to accept the system.",
          "If you need the background first, start with [what pipeline pre-commissioning is](/insights/what-is-pipeline-pre-commissioning). This guide is for the person who has to buy the service: how to define the scope, compare quotes and pick a contractor who will not hold up commissioning.",
        ],
      },
      {
        h: "What is included in a pre-commissioning scope?",
        p: ["The core activities are similar on most building services, district cooling and process piping jobs. A complete scope usually covers:"],
        list: [
          "Survey of the system and a written method statement for consultant approval",
          "Isolation and bypassing of sensitive equipment: plate heat exchangers, control valves, meters, coils and instruments",
          "Filling, venting and pre-flushing to remove heavy loose debris",
          "Dynamic flushing at the velocity the specification requires — see the [chilled water flushing procedure](/insights/chilled-water-flushing-procedure)",
          "[Hydrostatic testing](/insights/hydrostatic-testing-procedure) with calibrated gauges and chart recorders",
          "[Chemical cleaning](/insights/chemical-cleaning-and-passivation), neutralization and disposal where the specification calls for it",
          "Temporary or [side-stream filtration](/insights/side-stream-filtration-chilled-water) to reach the required water quality",
          "Disinfection of potable and utility water systems",
          "Dewatering, sampling coordination, dosing records and the handover file",
        ],
        after: [
          "On oil and gas pipelines the scope can extend to gauging and pigging, drying, nitrogen purging and leak testing. Those are separate specialist services with their own equipment, so check whether your project needs them and whether the contractor actually provides them, rather than assuming one company covers everything.",
        ],
      },
      {
        h: "How to scope pre-commissioning before you ask for prices",
        p: [
          "Most pricing disputes start with a vague enquiry. If each bidder has to guess the system volume or how many sections there are, you will get quotes that cannot be compared. Send every bidder the same package:",
        ],
        list: [
          "System list: which services (CHW, condenser water, potable, fire, process) and their boundaries",
          "Pipe materials, sizes, approximate lengths and total water volume, or the drawings to calculate them",
          "The specification clauses for cleaning, flushing, testing and water quality, including any reference to [BSRIA BG29](/insights/bsria-bg29-pre-commission-cleaning) or ASME B31.3",
          "Test pressures and hold times as stated in the specification or by the designer — not left for the bidder to propose",
          "Equipment to be excluded from flushing, and who removes and reinstates it",
          "Programme: access dates, sequence of handover zones and any shutdown or tie-in windows",
          "Site constraints: working hours, access for pumps and tanks, laydown area and permit system",
        ],
        after: [
          "A pre-bid site walk-down is worth the time. Bidders who have seen the fill points, drains and plant rooms price the real job; bidders who have not price risk.",
        ],
      },
      {
        h: "Who supplies what: the split that causes most disputes",
        p: [
          "The technical work is rarely what goes wrong. The arguments are over interfaces that nobody wrote down. Put a responsibility matrix in the enquiry and agree each line before award:",
        ],
        list: [
          "Water source for filling and flushing, and who pays for it",
          "Discharge route, disposal of flushing water and spent cleaning chemicals, and the approvals needed for each",
          "Temporary power for pumps and filtration, or diesel units supplied by the contractor",
          "Flushing connections, spools, blanks, temporary strainers and bypass loops: who fabricates, installs and removes them",
          "Scaffolding, access equipment and lifting",
          "Laboratory sampling and testing: who takes samples, which laboratory, and who pays",
          "Treatment chemicals after cleaning: inhibitor and biocide supply and dosing",
          "Witnessing: notice period for the consultant and operator, and who arranges it",
          "Standby: what happens if the system is not ready on the agreed date",
        ],
        after: [
          "In UAE summers, also agree how hot-weather working and midday work restrictions affect shift patterns. A flush that has to stop at noon takes longer than one planned around it.",
        ],
      },
      {
        h: "How pre-commissioning services are priced",
        p: [
          "There is no standard rate, because the work depends on volume, number of sections, chemistry and programme. Contractors typically quote in one of three ways: a lump sum per system or zone, a schedule of rates for labour and equipment per day or week, or a mix where the method and setup are lump sum and equipment hire runs on time.",
          "Lump sums suit a well-defined scope. Rates suit work where readiness dates are uncertain, but then you carry the cost of standby. Either way, ask each bidder to state the number of flush sections, pump sizes, filtration stages and chemical quantities they have assumed. Those assumptions show whether two prices cover the same job.",
          "A simple way to compare bids is to put them side by side in one table: number of flush sections, pump duty (flow and head) per section, filtration stages, chemical type and quantity, days on site, equipment hire period, standby rate, and a list of exclusions. Gaps in that table are the items one bidder has priced and another has left for you to discover on site. Ask the low bidder to confirm each blank in writing before award.",
        ],
      },
      {
        h: "How to choose a pre-commissioning contractor in the UAE",
        p: ["Price matters, but the expensive failure is a contractor who cannot prove the system is clean. Ask these questions before award:"],
        list: [
          "Will you produce a method statement with flushing sections, velocity calculations and pump selection for each section?",
          "How will you prove the required velocity was achieved in every section, not just the main header?",
          "Is the equipment yours or hired in? Can it be mobilized on our dates, and is there a backup pump on site?",
          "Are your pressure gauges and chart recorders calibrated, and will you submit the certificates?",
          "Who supervises on site, and what similar systems have they handled?",
          "How do you select cleaning chemicals and check compatibility with our pipe, gasket and seal materials?",
          "How will flushing water and chemical waste be disposed of, and with which approvals?",
          "What exactly is in the handover file, and can we see an example?",
        ],
        after: [
          "A capable contractor answers these with documents, not assurances. If a bidder offers pumps and labour but no method, calculations or records, you are buying equipment hire, and the engineering risk stays with you.",
        ],
      },
      {
        h: "Red flags in a pre-commissioning quotation",
        p: [],
        list: [
          "No mention of isolating heat exchangers, control valves or meters",
          "One pump size quoted for a system with very different branch sizes",
          "Test pressures or acceptance criteria proposed by the bidder instead of taken from the specification",
          "Disposal of flushing water or chemicals excluded without saying who handles it",
          "No sampling, laboratory testing or water quality report in the deliverables",
          "Nothing said about leaving the system treated or filled after cleaning, which invites corrosion before start-up",
          "Handover documents described only as \"as required\"",
        ],
      },
      {
        h: "Where HEES fits",
        p: [
          "HEES, based in Al Sajaa Industrial Area, Sharjah, plans and carries out pre-commissioning for pipelines, chilled water and district cooling systems across the UAE: cleaning and flushing, hydrotesting, chemical cleaning, filtration, disinfection, dewatering support and handover records. We also supply the temporary pumps, flushing and filtration skids, hydrotest equipment and tanks for sale or rental. See [pipeline pre-commissioning services](/solutions/process-pipeline-engineering) for the full scope.",
        ],
      },
    ],
    faqs: [
      { q: "What do pre-commissioning services include?", a: "Typically flushing and cleaning, filling and venting, hydrostatic testing, dewatering, chemical cleaning where specified, filtration, disinfection of water systems and the handover records. The project specification sets the exact scope and acceptance criteria." },
      { q: "Who is responsible for pre-commissioning on a UAE project?", a: "Usually the MEP or main contractor owns it, often through a specialist pre-commissioning subcontractor. The consultant approves the method and witnesses key tests, and the operator reviews the records before accepting the system." },
      { q: "How much do pre-commissioning services cost?", a: "There is no standard price. Cost depends on system volume, the number of flush sections, chemical cleaning, equipment hire duration and standby, so ask every bidder to state the assumptions behind their price." },
      { q: "Does HEES provide pre-commissioning services in Dubai and Abu Dhabi?", a: "Yes. HEES carries out flushing, hydrotesting, chemical cleaning, filtration and disinfection across Dubai, Abu Dhabi, Sharjah and the Northern Emirates, and supplies temporary pumps and filtration for sale or rental." },
    ],
    services: [
      { label: "Pipeline pre-commissioning & hydrotesting", href: "/solutions/process-pipeline-engineering" },
      { label: "District cooling & CHW flushing", href: "/solutions/district-cooling" },
      { label: "Flushing & hydrotest equipment rental", href: "/products/equipment" },
    ],
  },
  {
    slug: "pre-commissioning-vs-commissioning",
    title: "Pre-commissioning vs commissioning: the difference, who does what and where mechanical completion fits.",
    metaTitle: "Pre-Commissioning vs Commissioning: Key Differences",
    metaDescription:
      "Pre-commissioning vs commissioning explained: where mechanical completion fits, who does what, and the gate checks to pass before a system is started up.",
    excerpt:
      "Pre-commissioning proves a system is built, clean and tight. Commissioning proves it works. Here is the sequence, the split of responsibilities and the gate checks between each stage.",
    category: "Pre-commissioning",
    published: "2026-12-11",
    image: "/images/stages/01-technical-assessment.webp",
    imageAlt: "Two engineers reviewing printed drawings on a site table, representing the handover sequence from construction through pre-commissioning to commissioning",
    sections: [
      {
        h: "What is the difference between pre-commissioning and commissioning?",
        p: [
          "Pre-commissioning vs commissioning comes down to one question: is the system being prepared, or is it being operated? Pre-commissioning is the non-operating work that proves a mechanically complete system is clean, tight and safe to start — flushing, cleaning, hydrotesting, dewatering, inspection and records. Commissioning is the first controlled operation of that system with its real equipment, energy and controls, to prove it performs as designed.",
          "Put simply, pre-commissioning answers \"is it built right and ready to run?\" and commissioning answers \"does it work?\". A system should not enter commissioning until pre-commissioning is complete and signed off, because every defect left behind — debris, a leaking joint, a missing support — turns into a commissioning failure, and usually a more expensive one.",
        ],
      },
      {
        h: "Where does mechanical completion fit?",
        p: [
          "Mechanical completion (MC) is the point at which construction is finished and the installation matches the approved drawings. It comes before pre-commissioning on most building services projects, though on large oil and gas and process jobs some pre-commissioning activities — hydrotesting in particular — are often counted as part of reaching MC. Your contract and specification define the boundary, so read them before arguing about it. The usual sequence is:",
        ],
        list: [
          "Construction and installation inspection, with punch lists raised",
          "Mechanical completion: system installed to drawings, punch items categorised, MC certificate signed",
          "Pre-commissioning: cleaning, flushing, pressure testing, dewatering, preservation, records",
          "Ready for commissioning (RFC): pre-commissioning dossier accepted, system released",
          "Commissioning: energising, first fill with service fluid, start-up of pumps and equipment, controls checks, balancing",
          "Performance testing and acceptance, then handover to the operator",
        ],
        after: [
          "Each step in that sequence ends at a gate, and each gate should have a signed document behind it. Most programme slippage at the end of a project comes from moving a system to the next stage before the previous gate was really passed.",
        ],
      },
      {
        h: "What activities are part of pre-commissioning?",
        p: [
          "Pre-commissioning activities are mostly static or use temporary equipment, not the system's own pumps and controls. For piping systems they typically include:",
        ],
        list: [
          "Walk-down against drawings: supports, valves, orientation, vents, drains, test points",
          "Isolation or bypassing of sensitive equipment such as plate heat exchangers, control valves and meters",
          "Filling, venting and flushing with temporary pumps — see the [chilled water flushing procedure](/insights/chilled-water-flushing-procedure)",
          "[Hydrostatic testing](/insights/hydrostatic-testing-procedure) to the pressure and hold time the specification sets",
          "[Chemical cleaning](/insights/chemical-cleaning-and-passivation) and neutralisation where specified",
          "Filtration, sampling and water quality checks to the acceptance criteria",
          "Dewatering, disinfection of water systems, and preservation until start-up",
          "Reinstatement of removed equipment, strainers and spools, and the handover records",
        ],
        after: [
          "On building services and district cooling work the cleaning part is often specified by reference to [BSRIA BG29](/insights/bsria-bg29-pre-commission-cleaning). For a fuller definition of the pipeline side, see [what pipeline pre-commissioning is](/insights/what-is-pipeline-pre-commissioning).",
        ],
      },
      {
        h: "What activities are part of commissioning?",
        p: [
          "Commissioning uses the permanent plant. It starts when the system is energised or filled with its service fluid and run under control. Typical activities are:",
        ],
        list: [
          "Energising motor control centres and checking rotation, interlocks and trips",
          "Initial start-up of pumps, chillers, fans and other rotating equipment",
          "Loop checks and functional testing of instruments, valves and the BMS or control system",
          "Water balancing and flow verification against design flows",
          "Setting and proving controls sequences, alarms and safety devices",
          "Performance and integrated systems testing, then witnessed acceptance",
        ],
        after: [
          "In MEP projects this is usually called testing and commissioning (T&C), and many UAE specifications call up the CIBSE commissioning codes alongside the project's own T&C procedures. The specification and the consultant decide which tests are witnessed.",
        ],
      },
      {
        h: "Pre-commissioning vs commissioning at a glance",
        p: ["Use this comparison when writing a method statement, a responsibility matrix or a programme:"],
        list: [
          "Purpose — pre-commissioning: prove the installation is clean, tight and ready; commissioning: prove the system performs",
          "System state — pre-commissioning: not in operation, often with temporary pumps and connections; commissioning: running on permanent equipment and controls",
          "Typical tests — pre-commissioning: flushing, hydrotest, cleaning, inspection; commissioning: start-up, functional tests, balancing, performance tests",
          "Fluid — pre-commissioning: test and flushing water, cleaning chemicals; commissioning: the service fluid",
          "Main risk if done badly — pre-commissioning: debris and leaks carried forward; commissioning: equipment damage, failed acceptance",
          "Output — pre-commissioning: test packs, flushing logs, water quality reports, RFC certificate; commissioning: commissioning records, performance results, handover certificate",
        ],
      },
      {
        h: "Who does pre-commissioning and who does commissioning?",
        p: [
          "On a typical UAE building or district cooling project, the MEP or main contractor is responsible for both stages, but different specialists carry them out. Pre-commissioning is often subcontracted to a flushing, cleaning and testing specialist with the pumps, filtration and test equipment. Commissioning involves the equipment manufacturers' engineers for start-up, a controls specialist and a T&C or balancing team, often coordinated by a commissioning manager.",
          "The consultant approves the method statements and witnesses key tests. A commissioning authority, where the project has one, reviews the evidence independently. For district cooling connections the operator usually reviews flushing and water quality records before allowing a building or ETS to connect to the network. On process and oil and gas projects the split is similar, with the owner's commissioning team often taking over at RFC.",
          "Whatever the structure, write it down. Our guide to [pre-commissioning services in the UAE](/insights/pre-commissioning-services-uae) includes a responsibility list you can adapt.",
        ],
      },
      {
        h: "Gate checklist: is the system really ready for commissioning?",
        p: [
          "Before you sign a system across from pre-commissioning to commissioning, confirm each item with a document, not a verbal assurance:",
        ],
        list: [
          "MC certificate signed, with no open punch items that affect safety, cleanliness or operation",
          "Approved test packs closed out: hydrotest charts and certificates for every section, with calibrated gauge records",
          "Flushing logs showing the required velocity or method was achieved in every section, not just the main header",
          "Water sample results meeting the specified acceptance criteria, with the laboratory report attached",
          "Temporary strainers, blanks, spools and bypasses removed and recorded on a register",
          "Isolated equipment reinstated, permanent strainers cleaned, and valves in their start-up positions",
          "System left in a known state: filled and treated, or drained and preserved, as the specification requires",
          "Marked-up drawings showing test boundaries and any open items agreed to carry forward",
        ],
        after: [
          "If any item is missing, the honest answer is that the system is not ready. Pushing it into commissioning to hold a programme date usually costs more time than it saves.",
        ],
      },
      {
        h: "Common mistakes when the boundary is blurred",
        p: ["Most problems at this interface are organisational rather than technical:"],
        list: [
          "Using the permanent pumps to flush a dirty system, damaging seals and impellers before commissioning even starts",
          "Opening isolation to plate heat exchangers or control valves before flushing is accepted",
          "Leaving a hydrotested system full of untreated water for weeks before start-up, inviting corrosion and biological growth",
          "Treating the commissioning team as responsible for cleanliness, so nobody owns the water quality result",
          "Starting commissioning on part of a system while flushing continues on connected branches",
          "Losing the temporary works register, so blanks or strainers are found during start-up",
        ],
      },
      {
        h: "Where HEES fits",
        p: [
          "HEES, based in Al Sajaa Industrial Area, Sharjah, works on the pre-commissioning side of this boundary: planning and carrying out cleaning, flushing, filling, hydrotesting, chemical cleaning, filtration, disinfection and dewatering support, and producing the records that take a system to ready for commissioning. We also supply temporary pumps, flushing and filtration skids and hydrotest equipment for sale or rental. See [pipeline pre-commissioning services](/solutions/process-pipeline-engineering) and [district cooling flushing](/solutions/district-cooling).",
        ],
      },
    ],
    faqs: [
      { q: "Is hydrotesting part of pre-commissioning or commissioning?", a: "Hydrotesting is a pre-commissioning activity, because it proves integrity before the system is operated. On some oil and gas projects it is counted as part of reaching mechanical completion, so check how your contract defines the boundary." },
      { q: "Is flushing part of commissioning?", a: "No. Flushing and cleaning are pre-commissioning activities and should be complete and accepted before commissioning starts, so that debris never reaches the permanent pumps, heat exchangers or control valves." },
      { q: "What comes first, mechanical completion or pre-commissioning?", a: "Mechanical completion normally comes first: the system is installed to drawings, then pre-commissioning cleans and tests it, and the system is then declared ready for commissioning." },
      { q: "Does HEES carry out commissioning?", a: "HEES carries out pre-commissioning work such as flushing, hydrotesting, chemical cleaning, filtration and disinfection, and supplies the temporary equipment for it. Equipment start-up and controls commissioning are carried out by the MEP contractor, manufacturers and T&C specialists." },
    ],
    services: [
      { label: "Pipeline pre-commissioning & hydrotesting", href: "/solutions/process-pipeline-engineering" },
      { label: "District cooling & CHW flushing", href: "/solutions/district-cooling" },
      { label: "Flushing & hydrotest equipment rental", href: "/products/equipment" },
    ],
  },
  {
    slug: "pre-commissioning-checklist-piping",
    title: "Pre-commissioning checklist for piping systems: a step-by-step procedure.",
    metaTitle: "Pre-Commissioning Checklist for Piping: Step by Step",
    metaDescription:
      "A pre-commissioning checklist for piping, stage by stage: walk-down, isolation, flushing, hydrotest, reinstatement and the records each step must produce.",
    excerpt:
      "A practical pre-commissioning checklist for piping systems, organised by stage, with the hold points and the signed record each stage should leave behind.",
    category: "Pre-commissioning",
    published: "2026-12-15",
    image: "/images/stages/03-equipment-sizing.webp",
    imageAlt: "Two green-painted pump sets with flanged suction and discharge piping on a steel skid at an industrial plant, the kind of system checked before pre-commissioning",
    sections: [
      {
        h: "What is a pre-commissioning checklist for piping?",
        p: [
          "A pre-commissioning checklist for piping is the ordered list of checks a mechanically complete piping system must pass before it is handed over for commissioning: walk-down against drawings, isolation of sensitive equipment, flushing or cleaning, pressure testing, dewatering or preservation, reinstatement and records. Each item should end in a signed document, not a verbal \"done\".",
          "Most free checklists online are a single page of tick boxes. That is fine for a final inspection, but it does not tell you in what order to work, where to stop for a witness, or what evidence closes each step. The procedure below is organised by stage so you can lift it into a method statement or an inspection and test plan (ITP). Your project specification and the consultant's approved method statement always govern the pressures, hold times, velocities and acceptance criteria.",
        ],
      },
      {
        h: "Before you start: documents and approvals",
        p: ["Pre-commissioning fails most often before anyone opens a valve. Confirm these are in place first:"],
        list: [
          "Approved method statement and risk assessment for each activity (flushing, hydrotest, chemical cleaning, disinfection)",
          "System and sub-system boundaries marked up on P&IDs or isometrics, with a test pack number for each section",
          "Inspection and test plan showing hold and witness points for the consultant, client or operator",
          "Water source agreed, with its quality checked, and a discharge route with written approval for disposal",
          "Temporary equipment list: pumps, filtration, hoses, tanks, power, with calibration certificates for gauges and recorders",
          "Permits to work, barricading plan and emergency arrangements for pressurised work",
        ],
        after: [
          "If you are still choosing who will do the work, our guide to [pre-commissioning services in the UAE](/insights/pre-commissioning-services-uae) covers scoping and contractor checks.",
        ],
      },
      {
        h: "Step 1: Piping walk-down and mechanical completion check",
        p: [
          "The walk-down (often called a line check) confirms the system was built as drawn before anything is filled. Walk every line in the test pack with the isometric in hand and check:",
        ],
        list: [
          "Line routing, sizes, materials and flange ratings match the drawings",
          "Supports, guides and anchors installed and complete; spring supports still locked if the specification requires it during testing",
          "Valves installed with correct flow direction, accessible and operable",
          "High-point vents and low-point drains present where needed for filling and draining",
          "Welding, NDE and any required post-weld heat treatment complete and recorded",
          "Gaskets and bolting fitted and tightened; no temporary bolting left in place",
          "Instruments and in-line items identified for removal or isolation",
          "Punch list raised and categorised, with items that block testing cleared",
        ],
        after: [
          "Sign the mechanical completion record for the section only when the blocking punch items are closed. Where mechanical completion sits relative to testing depends on your contract; see [pre-commissioning vs commissioning](/insights/pre-commissioning-vs-commissioning).",
        ],
      },
      {
        h: "Step 2: Isolation, bypasses and temporary works",
        p: [
          "Debris and test pressure must not reach equipment that cannot take them. Before filling, isolate or remove anything the method statement says to protect:",
        ],
        list: [
          "Plate heat exchangers, chillers, coils and fan coil units bypassed or isolated",
          "Control valves, flow meters, orifice plates and in-line instruments removed and replaced with spool pieces",
          "Relief valves and rupture discs removed or blinded for the pressure test",
          "Pumps isolated so the permanent pumps are not used to flush a dirty system",
          "Temporary strainers, blanks and spools installed and numbered",
          "A temporary works register opened, listing every blank, spool, hose and bypass with its location",
        ],
        after: [
          "The register is the single most useful document in pre-commissioning. Every item on it must be signed off as removed in Step 5.",
        ],
      },
      {
        h: "Step 3: Flushing and cleaning checklist",
        p: [
          "Flushing removes construction debris; chemical cleaning removes oil, mill scale and oxides where the specification calls for it. The order of flushing and hydrotesting varies by specification, and many projects flush, test, then flush again. Check:",
        ],
        list: [
          "System filled from the low point and vented at the high points",
          "Flushing pumps and hoses sized for the flow the specification requires in the largest section",
          "Flushing carried out section by section, including branches and terminal units, not just the main headers",
          "Velocity or flow recorded for each section against the specified value",
          "Strainers inspected and cleaned during flushing, with findings recorded",
          "Chemical cleaning, neutralisation and final flushing carried out where specified, with dosing and test results logged",
          "Water samples taken at the agreed points and sent to a laboratory where the specification requires",
        ],
        after: [
          "For closed chilled water systems, the [chilled water flushing procedure](/insights/chilled-water-flushing-procedure) and [BSRIA BG29](/insights/bsria-bg29-pre-commission-cleaning) cover the detail. For oil and scale removal, see [chemical cleaning and passivation](/insights/chemical-cleaning-and-passivation).",
        ],
      },
      {
        h: "Step 4: Hydrotest checklist",
        p: [
          "The hydrotest proves strength and tightness. Before pressurising, confirm the section is ready and the people around it are safe:",
        ],
        list: [
          "Test pressure, hold time and acceptance criteria taken from the specification or design code, and written on the test pack",
          "Calibrated gauges and a chart recorder fitted, with calibration certificates in date",
          "Air fully vented, so the test is not distorted by trapped air",
          "Test limits protected: equipment and components with a lower rating isolated",
          "Exclusion zone barricaded, hoses restrained, and pressurisation done in stages",
          "Joints inspected during the hold for leaks or sweating",
          "Consultant or client witness present where the ITP sets a witness point",
          "Pressure released under control and the chart signed and dated",
        ],
        after: [
          "The full sequence and test records are in our [hydrostatic testing procedure](/insights/hydrostatic-testing-procedure).",
        ],
      },
      {
        h: "Step 5: Dewatering, preservation and reinstatement",
        p: [
          "A clean, tested system can be ruined in the weeks before start-up. Decide in advance whether the system stays full and treated or is drained and preserved, then check:",
        ],
        list: [
          "Test water drained to the approved route, with the discharge recorded",
          "If left full, water treated with inhibitor or biocide as specified, and circulated or sampled at the agreed interval",
          "If drained, the system dried or preserved by the method the specification sets, and openings capped",
          "Every item on the temporary works register removed, and the register signed",
          "Instruments, control valves, relief valves and spools reinstated, with new gaskets where required",
          "Permanent strainers cleaned and valves set to their start-up positions",
          "Spring supports unlocked and any temporary supports removed",
        ],
        after: [
          "Systems that sit full of untreated water in UAE summer temperatures are especially prone to corrosion and microbial growth, so agree who owns the water quality between handover and start-up.",
        ],
      },
      {
        h: "Records to keep: the pre-commissioning dossier",
        p: [
          "The system is ready for commissioning when the paperwork proves it, not when the work looks finished. For each test pack, the dossier should contain:",
        ],
        list: [
          "Signed walk-down and mechanical completion records, with the punch list status",
          "Flushing logs showing flow or velocity per section, strainer findings and dates",
          "Chemical cleaning and dosing records, where applicable",
          "Hydrotest charts, test certificates and gauge calibration certificates",
          "Laboratory water quality reports against the acceptance criteria",
          "Signed temporary works register and reinstatement checklist",
          "Marked-up drawings showing test boundaries and any open items carried forward",
          "Ready-for-commissioning certificate signed by the contractor and accepted by the consultant or client",
        ],
        after: [
          "Common mistakes that force retesting: a chart without a gauge calibration certificate, flushing logs for the headers but not the branches, and a missing register entry that turns up as a blank flange during start-up.",
        ],
      },
      {
        h: "Where HEES fits",
        p: [
          "HEES, based in Al Sajaa Industrial Area, Sharjah, plans and carries out pipeline pre-commissioning: cleaning, flushing, filling, hydrotesting, chemical cleaning, filtration, disinfection and dewatering support, with the reports, checklists and pressure records needed for handover. We also supply flushing pumps, filtration and hydrotest equipment for sale or rental. See [pipeline pre-commissioning services](/solutions/process-pipeline-engineering) and [equipment rental](/products/equipment), or read [what pipeline pre-commissioning is](/insights/what-is-pipeline-pre-commissioning) for the wider context.",
        ],
      },
    ],
    faqs: [
      { q: "What is included in a piping pre-commissioning checklist?", a: "A walk-down against drawings, isolation of sensitive equipment, flushing or cleaning, hydrotesting, dewatering or preservation, reinstatement of removed items, and the records for each step. The project specification sets the test values and acceptance criteria." },
      { q: "Does flushing come before or after the hydrotest?", a: "It depends on the specification. Many projects flush first to remove debris, hydrotest, and then carry out a final flush or chemical clean before handover." },
      { q: "What is a test pack in piping?", a: "A test pack is the document set for one test section: marked-up isometrics, the test boundaries, test pressure and medium, the punch list, and the signed test records. It is closed only when the section has passed and been reinstated." },
      { q: "Can HEES carry out piping pre-commissioning in the UAE?", a: "Yes. HEES carries out flushing, hydrotesting, chemical cleaning, filtration and disinfection for piping systems across the UAE, and supplies the temporary pumps and test equipment for this work." },
    ],
    services: [
      { label: "Pipeline pre-commissioning & hydrotesting", href: "/solutions/process-pipeline-engineering" },
      { label: "Flushing & hydrotest equipment rental", href: "/products/equipment" },
    ],
  },
  {
    slug: "pre-commissioning-of-storage-tanks",
    title: "Pre-commissioning of storage tanks: cleaning, hydrotest, inspection and handover.",
    metaTitle: "Pre-Commissioning of Tanks: Cleaning to Handover",
    metaDescription:
      "Pre-commissioning of tanks step by step: internal cleaning, hydrotest filling and settlement checks, safe draining, disinfection, box-up and handover records.",
    excerpt:
      "How to take a storage tank from mechanical completion to ready for service: the right sequence, the hold points, and the mistakes that damage tanks or force a second clean.",
    category: "Pre-commissioning",
    published: "2026-12-18",
    image: "/images/sectors/water-wastewater.webp",
    imageAlt: "Two circular concrete tanks with access bridges at a water treatment plant, an example of tanks that are cleaned, water-tested and inspected before service",
    sections: [
      {
        h: "What is pre-commissioning of tanks?",
        p: [
          "Pre-commissioning of tanks is the work that takes a storage tank from mechanically complete to ready for its first fill with product: internal inspection and cleaning, a hydrotest (water fill test), controlled draining, final cleaning or disinfection, reinstatement and handover records. It proves that the tank is sound, clean and correctly vented before anything valuable or hazardous goes into it.",
          "The principles below apply to most atmospheric tanks: welded steel, stainless, bolted panel, GRP and concrete. The details differ, so the construction code, the manufacturer's instructions and your project specification always govern fill rates, hold times and acceptance criteria. API 650 is the usual reference for welded steel storage tanks, and AWWA C652 for disinfecting potable water storage.",
        ],
      },
      {
        h: "How testing a tank differs from testing a pipeline",
        p: [
          "An atmospheric tank is tested by the weight of the water in it, not by pumping it up to a test pressure. Treating a tank like a section of pipe can destroy it. Three differences matter:",
        ],
        list: [
          "Pressure: a pipe is pressurised above its design pressure. An atmospheric tank is filled to its test level with the roof vents open, and must never be pressurised by the fill pump.",
          "Foundation: a full tank is a very large load. The first fill also tests the ground, so settlement is measured as the level rises.",
          "Vacuum: a tank shell is strong when full and weak when it is sucked inwards. Draining with a blocked or undersized vent can buckle the roof or shell.",
        ],
        after: [
          "The connected pipework is a separate test pack. Blind or disconnect it at the tank nozzles and test it by the [pipeline hydrostatic testing procedure](/insights/hydrostatic-testing-procedure), so that pipe test pressure can never reach the tank.",
        ],
      },
      {
        h: "Step 1: Check the tank is ready to fill",
        p: [
          "Do not fill a tank until the construction work that the water will hide, or load, is finished and signed off. Before booking the water, confirm:",
        ],
        list: [
          "Welding, NDE and repairs on the shell, floor and nozzles are complete, or panel joints and bolting are checked to the manufacturer's instructions",
          "Foundation accepted, and settlement reference points marked around the base with a first reading taken while empty",
          "Vents and overflow installed, sized for the planned fill and drain rates, and clear of tape, plastic and bird nests",
          "The lining or coating plan agreed: whether the tank is tested before or after lining, as the specification requires",
          "Nozzles blinded with rated blanks and listed on a temporary works register",
          "Level instruments that could be damaged removed, with a simple temporary level indicator fitted",
          "Water source, water quality, fill time and an approved discharge route all confirmed in writing",
        ],
        after: [
          "Work out the water volume early. A 10 m diameter tank filled to 8 m holds about 630 m³, which is a lot of road tankers if there is no site supply. Where several tanks are being tested, plan to transfer the same water from one to the next if its quality still meets the specification.",
        ],
      },
      {
        h: "Step 2: Clean the tank before the hydrotest",
        p: [
          "Clean the tank before filling, not only afterwards. Weld slag, grinding dust, sand and packaging left inside will block drains, stain steel and contaminate the test water you later have to dispose of.",
          "Remove loose debris by hand and vacuum first, then wash from the top down: roof underside, columns, walls, then floor, finishing at the sump. Remove oil and grease with a detergent that suits the surface. On stainless steel, use no carbon steel brushes or tools, and on lined tanks use only cleaning methods that the lining supplier accepts.",
          "Every entry is a confined space entry, even in a brand-new empty tank. Solvent, coating fumes and exhaust from a nearby engine can all collect inside. As a minimum, plan for:",
        ],
        list: [
          "An entry permit, with all connected lines positively isolated",
          "Gas testing before entry and monitoring during it",
          "Forced ventilation and suitable low-voltage lighting",
          "A trained attendant outside at all times, and a rescue plan that does not rely on anyone climbing in",
          "Heat stress controls: in a UAE summer a closed steel tank can be far hotter than the site around it",
        ],
      },
      {
        h: "Step 3: Storage tank hydrotest procedure",
        p: [
          "A tank hydrotest fills the tank in stages with clean water, holding at each stage to look for leaks and measure settlement, then holds at the full test level for the specified period. A typical sequence is:",
        ],
        list: [
          "Open the roof vents and manway as the procedure states, and have the vent condition witnessed and recorded",
          "Check the water quality. Chloride content matters most for stainless steel, and untreated or brackish water should not be used without approval",
          "Fill at the approved rate to the first hold level, with someone watching the tank throughout",
          "Stop, inspect every joint, nozzle and the base perimeter, and take settlement readings at all points",
          "Continue to the next hold level only when the readings are within the limits set by the engineer",
          "Hold at the full test level for the specified time, then inspect again and record the level and settlement",
          "Check that the overflow works before lowering the level, if the specification includes it",
        ],
        after: [
          "Stop the fill if settlement is uneven around the base. A tank that sinks evenly is often acceptable, while one side sinking faster than the other can distort the shell. That is a decision for the tank and foundation engineers, not the test crew.",
          "On open-topped or concrete tanks, a falling level is not always a leak. Evaporation can be significant in UAE conditions, so place a floating container of water in the tank and compare the two level drops. New concrete also absorbs water, so it is normally allowed a soaking period first.",
        ],
      },
      {
        h: "Step 4: Drain without damaging the tank or the site",
        p: [
          "Draining is when the collapse risk is highest. Keep the vents open and confirmed clear, drain no faster than the venting allows, and never pump out of a closed tank. A plastic sheet drawn over a vent is enough to do harm.",
          "Discharge only to the approved route. Test water may carry rust, oil or treatment chemicals, so have it sampled and settled or filtered if the approval requires it. Take final settlement readings once the tank is empty. Then remove the last of the water from the sump and floor quickly, because shallow standing water is where pitting and flash rust begin.",
        ],
      },
      {
        h: "Step 5: Final clean, disinfection and box-up",
        p: ["What happens after draining depends on what the tank will hold. Use this as a starting point and confirm it against the specification:"],
        list: [
          "Potable water: wash, disinfect with an approved chlorine product, rinse, refill and sample. Keep the tank isolated until the laboratory results pass.",
          "Fire water and raw water: remove debris and sediment, then inspect the suction sump, strainers and anti-vortex plate.",
          "Chilled water thermal storage or make-up: clean to the same standard as the pipework and treat the water from first fill, since a dirty tank will recontaminate a flushed system.",
          "Chemicals: dry the tank fully if the product reacts with water, and confirm that the lining, gaskets and seals are compatible.",
          "Fuel and oils: remove all free water and dry the floor and sump before product is received.",
          "Demineralised or process water: rinse until the outlet water meets the quality limit in the specification.",
        ],
        after: [
          "Then carry out the last internal inspection with the client or consultant present, count tools and people out, and close the manway with a new gasket. This is box-up, and it should be a formal hold point with a signature. Anyone who opens the tank after that restarts the inspection.",
          "Flush the connected pipework before opening it to the clean tank. Our [pre-commissioning checklist for piping](/insights/pre-commissioning-checklist-piping) covers that work, and [chemical cleaning and passivation](/insights/chemical-cleaning-and-passivation) explains when a water wash is not enough.",
        ],
      },
      {
        h: "Tank pre-commissioning checklist and handover records",
        p: ["A tank is ready for commissioning when each of these records is signed and in the dossier:"],
        list: [
          "Mechanical completion certificate with the punch list status",
          "Weld, NDE and material records, or the panel supplier's installation sign-off",
          "Hydrotest report: water analysis, fill log, hold levels and times, leak inspection and photos",
          "Settlement readings for every point, from empty to full and back to empty",
          "Discharge approval and water disposal record",
          "Internal cleaning and lining inspection reports, with confined space permits closed",
          "Disinfection log and laboratory results, where applicable",
          "Level instrument calibration, with high and low alarms and pump trips tested",
          "Temporary works register showing every blank removed and every vent clear",
          "Signed box-up certificate and a note of who is responsible for the tank until first fill",
        ],
        after: [
          "The last item is often missed. A tank that stands empty or half full for months after testing can need cleaning and inspecting again, so agree the preservation method and an inspection interval at handover. For where this sits in the wider programme, see [pre-commissioning vs commissioning](/insights/pre-commissioning-vs-commissioning).",
        ],
      },
      {
        h: "Where HEES fits",
        p: [
          "HEES, based in Al Sajaa Industrial Area, Sharjah, designs and installs storage and process tanks, and cleans, tests and disinfects tanks and their connected pipework, with records for handover. See [pipeline pre-commissioning services](/solutions/process-pipeline-engineering) and [process plant and storage tanks](/solutions/process-plant-infrastructure).",
        ],
      },
    ],
    faqs: [
      { q: "Is a storage tank hydrotest done under pressure?", a: "Not for an atmospheric tank. It is filled with water to the test level with its vents open, and the weight of the water provides the load. Pressure vessels are different and are pressure-tested to their own design code." },
      { q: "How long should water be held in a tank during a hydrotest?", a: "The construction code, tank manufacturer and project specification set the hold time, and it varies with tank type and size. Write the required time and acceptance criteria into the test procedure before filling starts." },
      { q: "Should a tank be cleaned before or after the hydrotest?", a: "Both. Clean it before filling so debris does not contaminate the test water or block drains, then clean it again after draining to remove sediment and prepare it for its final contents." },
      { q: "Does a new water tank need disinfection before use?", a: "Yes, if it will hold potable water. It is cleaned, disinfected, rinsed and sampled, and stays out of service until the laboratory results meet the authority and project requirements." },
    ],
    services: [
      { label: "Pipeline pre-commissioning & hydrotesting", href: "/solutions/process-pipeline-engineering" },
      { label: "Process plant & storage tanks", href: "/solutions/process-plant-infrastructure" },
      { label: "Chemical cleaning & disinfection", href: "/solutions/chemical-treatment" },
    ],
  },
  {
    slug: "dynamic-flushing-vs-static-flushing",
    title: "Dynamic flushing vs static flushing: when each is used and what velocity means.",
    metaTitle: "Dynamic Flushing vs Static Flushing: Velocity Guide",
    metaDescription:
      "Dynamic flushing vs static flushing explained: when each is used, why velocity matters more than flow, how to prove it on site and which records to keep.",
    excerpt:
      "Static flushing removes the loose debris; dynamic flushing proves the pipework is clean. Here is how the two fit together, what flushing velocity really means and how to check a contractor achieved it.",
    category: "Pre-commissioning",
    published: "2026-12-22",
    image: "/images/divisions/equipment-rental.webp",
    imageAlt: "Portable diesel pump set with suction hose and coiled lay-flat discharge hose, the kind of temporary pump used to reach dynamic flushing velocity",
    sections: [
      {
        h: "What is dynamic flushing?",
        p: [
          "Dynamic flushing is pumping water through a pipework system fast enough to pick up debris and carry it to a strainer, filter or drain, at a velocity set by the project specification in every section of pipe. Static flushing is the simpler stage before it: the system is filled and drained, or water is run through at supply pressure, without controlled velocity.",
          "Static flushing removes loose, heavy debris near drain points. Dynamic flushing is what actually cleans long runs, branches and risers, and it is the stage a consultant or district cooling operator expects to see proved with flow and velocity records. Most closed systems, such as chilled water, heating and condenser water, need both, in that order.",
        ],
      },
      {
        h: "Static flushing: what it does and where it stops",
        p: [
          "In a static flush the system is filled with clean water, left to stand or gently circulated, then drained from its low points. It is often repeated until the drained water runs clear. Some contractors call it a fill-and-drain or drain-down flush.",
          "It is useful for removing sand, swarf, rags and weld spatter that would otherwise be pushed into branches and equipment once the pumps start. It is also a cheap first check that drains, vents and valves work and that nothing has been left open.",
          "Its limit is physics. When water is only draining under gravity, it moves fast only close to the drain. Debris a few metres away, in a horizontal main or at the bottom of a riser, barely moves. A clear sample from a static flush therefore shows that the drain point is clean, not that the system is. That is why [BSRIA BG29](/insights/bsria-bg29-pre-commission-cleaning) and most UAE specifications treat it as a preliminary stage, not as the clean itself.",
        ],
      },
      {
        h: "Dynamic flushing vs static flushing: which do you need?",
        p: ["Use this as a quick decision guide, then confirm it against your specification:"],
        list: [
          "New closed-circuit chilled water, LTHW or condenser water: static flush first, then dynamic flush, with chemical cleaning where the specification requires it",
          "District cooling networks and ETS connections: dynamic flushing to the operator's criteria, section by section, with velocity records. A static flush alone will not be accepted",
          "Short, small-bore runs that can be drained at both ends: a static flush may be enough if the specification allows it",
          "Sections the system pumps cannot reach at velocity: dynamic flushing with temporary pumps, or split the section into smaller loops",
          "Terminal units, coils and small branches: often back-flushed or flushed through bypass loops, with the equipment isolated",
          "An existing system being reconnected or modified: usually a dynamic flush of the new pipework before it is opened to the old system, so new debris does not enter clean pipework",
        ],
        after: [
          "Water alone does not remove oil, grease or mill scale at any velocity. If those are present, a cleaning chemical stage follows the dynamic flush — see [chemical cleaning and passivation](/insights/chemical-cleaning-and-passivation).",
        ],
      },
      {
        h: "What flushing velocity means, and why flow is not enough",
        p: [
          "Flushing velocity is the average speed of water through the bore of a pipe. It, rather than the pump's flow rate, determines whether debris is lifted and carried. The relationship is simple: velocity equals flow divided by the internal area of the pipe.",
          "Because area grows with the square of the diameter, the flow needed rises very quickly with pipe size. For the same velocity, a DN200 pipe needs roughly four times the flow of a DN100 pipe, and a DN400 needs roughly sixteen times as much. A pump that flushes a DN100 branch well will barely move debris in a DN400 header.",
          "This has three practical consequences:",
        ],
        list: [
          "A system cannot normally be dynamically flushed in one pass. It is divided into sections, each sized so the available pump can reach the target velocity",
          "Design operating flow is rarely enough. Specifications usually ask for a velocity above normal operation, either as a minimum velocity for each pipe size or as a margin above design flow, so the system pumps may not be suitable",
          "Velocity must be checked in the smallest-velocity part of each section, usually the largest bore, not just at the pump",
        ],
        after: [
          "Take the target value from your specification and the guidance it cites, not from a rule of thumb. Use the actual internal bore for the pipe schedule or material, not the nominal size, when you calculate the required flow.",
        ],
      },
      {
        h: "How to prove velocity was achieved on site",
        p: [
          "A velocity that was planned but not measured will be questioned at handover. Common ways to prove it are:",
        ],
        list: [
          "A clamp-on ultrasonic flowmeter on a straight run of each section, with the reading converted to velocity using the actual bore",
          "Permanent flow measuring devices or commissioning sets already in the system, where they are installed and in range",
          "A temporary flowmeter in the flushing pump discharge, valid only if no flow is bypassing the section being flushed",
          "Pump differential pressure read against the pump curve, which is the least reliable method and is best used as a cross-check",
        ],
        after: [
          "Record the section, the measured flow, the bore used, the calculated velocity, the duration and the witness. The flushing pump selection should be based on the worst section, which is why [flushing pump and skid rental](/products/equipment) is planned with the flushing sections, not ordered at the last minute.",
        ],
      },
      {
        h: "Dynamic flushing procedure, step by step",
        p: ["The sequence below is typical for a closed chilled water or heating system. Your approved method statement governs:"],
        list: [
          "Divide the system into flushing sections from the drawings, and calculate the flow each needs for the specified velocity",
          "Isolate or bypass plate heat exchangers, control valves, energy meters, coils and anything with fine passages. Fit temporary spools and record each one",
          "Fill, vent and static flush to remove gross debris through the low-point drains",
          "Connect the temporary pump, strainers or filters and the flushing manifold. Confirm hoses and temporary pipework are rated and restrained",
          "Flush mains first, then risers, then branches, opening one section at a time so that the flow is not shared between them",
          "Measure and record velocity in each section. Clean strainers and filters at intervals, recording what was found",
          "Continue until the water and strainers meet the visual and sampling criteria in the specification, then move on to chemical cleaning, final flush and filtration",
          "Remove temporary spools and blanks, reinstate equipment and record each item as removed",
        ],
        after: [
          "The same stages appear in our [chilled water flushing procedure](/insights/chilled-water-flushing-procedure) and [pre-commissioning checklist for piping](/insights/pre-commissioning-checklist-piping). Use those for the wider sequence around hydrotesting and handover.",
        ],
      },
      {
        h: "Common mistakes and what to ask your contractor",
        p: ["The same faults cause failed samples and repeat flushing on UAE projects:"],
        list: [
          "Opening several branches at once, so each gets only a fraction of the flow",
          "Relying on the permanent system pumps without checking they can reach flushing velocity",
          "Flushing through heat exchangers, control valves or meters instead of bypassing them",
          "Taking the only sample at the plant room, which shows the water there, not at the far end of the network",
          "No water source or discharge approval, so the flush stops halfway",
          "Leaving the system drained or untreated after flushing, so it corrodes before commissioning",
        ],
        after: [
          "Before awarding the work, ask: How many flushing sections are there, and what flow does each need? Which pump reaches the worst section? How will velocity be measured and who witnesses it? Where is debris captured? Where does the water go, and does recirculating it through [side-stream filtration](/insights/side-stream-filtration-chilled-water) reduce the volume you need?",
        ],
      },
      {
        h: "Flushing records to keep for handover",
        p: ["A dynamic flushing file normally contains:"],
        list: [
          "The approved method statement with marked-up drawings showing sections, bypasses, drains and sampling points",
          "Velocity calculations and the pump selection for each section",
          "Flushing logs: date, section, measured flow, calculated velocity, duration and witness signature",
          "Strainer and filter inspection records, with photographs where useful",
          "Water sample results against the acceptance values in the specification",
          "The temporary works register, showing every spool and blank installed and removed",
        ],
      },
      {
        h: "Where HEES fits",
        p: [
          "HEES, based in Al Sajaa Industrial Area, Sharjah, plans flushing velocity and circulation, supplies temporary pumps, flushing and filtration skids, and carries out static and dynamic flushing for chilled water, district cooling and process pipework, with logs for handover. See [pipeline pre-commissioning services](/solutions/process-pipeline-engineering) and [district cooling and CHW flushing](/solutions/district-cooling).",
        ],
      },
    ],
    faqs: [
      { q: "What is the difference between static and dynamic flushing?", a: "Static flushing fills and drains the system, or runs water through at supply pressure, to remove loose heavy debris. Dynamic flushing pumps water through each section at the velocity set by the specification so debris is carried out of the whole system." },
      { q: "What velocity is needed for dynamic flushing?", a: "The project specification and the guidance it cites, such as BSRIA BG29, set the velocity. It is normally higher than the system's operating velocity and must be achieved in every section, not just at the pump." },
      { q: "Can the system's own pumps be used for dynamic flushing?", a: "Sometimes, but only if calculations show they can reach the flushing velocity in each section with sensitive equipment bypassed. Often temporary flushing pumps are needed for the larger sections." },
      { q: "Does HEES provide flushing pumps in the UAE?", a: "Yes. HEES supplies flushing pumps and flushing and filtration skids for sale or rental, with operators if needed, and plans and carries out flushing work." },
    ],
    services: [
      { label: "Pipeline pre-commissioning & flushing", href: "/solutions/process-pipeline-engineering" },
      { label: "District cooling & CHW flushing", href: "/solutions/district-cooling" },
      { label: "Flushing pump & skid rental", href: "/products/equipment" },
    ],
  },
  {
    slug: "pipeline-preservation-pre-commissioning",
    title: "Pipeline preservation in pre-commissioning: protecting piping between hydrotest and start-up.",
    metaTitle: "Pipeline Preservation in Pre-Commissioning: Wet vs Dry",
    metaDescription:
      "Pipeline preservation in pre-commissioning: wet vs dry lay-up after hydrotest, how to choose, what to monitor and the records consultants ask for at handover.",
    excerpt:
      "Piping can corrode more in the weeks between hydrotest and start-up than in its first year of service. Here is how to choose wet or dry preservation, what to monitor and what to record.",
    category: "Pre-commissioning",
    published: "2026-12-25",
    image: "/images/divisions/chemicals-supply.webp",
    imageAlt: "Technician in protective coveralls, respirator and gloves handling containers of treatment chemicals, as used for wet preservation of piping after hydrotest",
    sections: [
      {
        h: "What is pipeline preservation in pre-commissioning?",
        p: [
          "Pipeline preservation in pre-commissioning is the set of measures that protect pipework from internal corrosion, fouling and bacterial growth in the gap between hydrotest or cleaning and the day the system is put into service. It is done either wet, by keeping the system full of treated water, or dry, by removing the water and keeping the inside dry.",
          "The gap is often longer than planned. On UAE projects, piping can sit for weeks or months while equipment, power or the district cooling connection catches up. Untreated test water left standing in that time, or a system left half-drained, is one of the most common reasons a clean, tested system fails its samples at handover.",
        ],
      },
      {
        h: "Why piping corrodes between hydrotest and start-up",
        p: [
          "Hydrotest water is usually untreated. It contains dissolved oxygen and, depending on the source, bacteria, chlorides and suspended solids. Once the pressure test is over, that water stands still in carbon steel pipe, which is close to the worst condition for corrosion. The main mechanisms are:",
        ],
        list: [
          "Oxygen corrosion, which produces rust and loose iron oxide that later blocks strainers and fouls heat exchangers",
          "Microbiologically influenced corrosion (MIC), where bacteria in stagnant water form deposits and cause localised pitting, sometimes through the wall",
          "Under-deposit corrosion, where sand, scale or debris left after hydrotest shields the metal beneath it",
          "Wet-dry corrosion in partly drained systems, where pockets of water and fresh oxygen at low points and dead legs speed up attack",
        ],
        after: [
          "Heat makes all of this faster. Pipework in exposed racks, roof plant and service corridors in the UAE can run far above the temperature of the test water. That is why preservation is planned as part of the [hydrostatic testing procedure](/insights/hydrostatic-testing-procedure), not left until after the test.",
        ],
      },
      {
        h: "Wet preservation vs dry preservation: which should you use?",
        p: [
          "Wet preservation keeps the system full of water treated with a corrosion inhibitor, usually with a biocide, and sometimes an oxygen scavenger. Dry preservation removes the water, dries the inside and keeps it dry. Industry practice generally favours wet lay-up for closed systems that will be filled with water in service, and dry methods for systems that must not contain water when they start. Use this as a starting point, then confirm it with your specification:",
        ],
        list: [
          "Chilled water, LTHW and condenser water that will stay full: wet preservation with the inhibitor and biocide programme the water treatment specialist and the specification call for",
          "District cooling networks waiting for connection: usually wet, to the operator's water quality criteria, with circulation and sampling until handover",
          "Fuel, gas, instrument air, refrigerant and other lines that must be dry in service: dry preservation, typically by drying and then sealing, or by blanketing with dry gas",
          "Stainless steel process lines: often dry, or wet with water of controlled chloride content, because chlorides cause pitting in stainless steel",
          "Short gaps where start-up is days away: leave the system full of the test water only if the specification allows it and a treatment check is made",
          "Long or uncertain delays: plan for preservation from the start, because changing method midway means draining, cleaning and starting again",
        ],
        after: [
          "Avoid the middle ground. A system drained by gravity but not dried is neither wet nor dry preserved, and it corrodes fastest of all.",
        ],
      },
      {
        h: "How wet preservation works",
        p: [
          "Wet preservation, often called wet lay-up, replaces or treats the test water so the system can stand full without corroding. A typical sequence is:",
        ],
        list: [
          "Flush and clean the system first. Preserving dirty water just locks the debris in. See [chemical cleaning and passivation](/insights/chemical-cleaning-and-passivation) for the stages before preservation",
          "Fill with water of known quality, and dose a corrosion inhibitor compatible with every metal in the system and with the treatment that will be used in service",
          "Add a biocide where the specification or the water treatment specialist calls for one, and an oxygen scavenger if the chemistry needs it",
          "Circulate to mix the chemicals into every branch, dead leg and riser, then vent fully, because air pockets are not protected",
          "Sample and test at agreed intervals for inhibitor level, pH, bacteria and iron. Top up the dose or circulate again when results drift",
          "Keep the system full and protected. Do not let it be partly drained for modifications without recording it and re-treating afterwards",
        ],
        after: [
          "Chemical choice, dose and test limits belong in the specification and the treatment supplier's data, not in a rule of thumb. Ask the supplier to confirm that the preservation chemicals will not need to be drained before the operating programme starts.",
        ],
      },
      {
        h: "How dry preservation works",
        p: [
          "Dry preservation, or dry lay-up, protects pipework by removing enough moisture that corrosion cannot start. It is common in oil and gas and process plant, and less common in building services. The usual methods are:",
        ],
        list: [
          "Dewatering after hydrotest, often by pushing the water out with pigs or compressed air",
          "Drying to a specified dew point, for example with dry air or by vacuum drying",
          "Sealing the line and keeping a slight positive pressure of dry air or nitrogen, which is checked and topped up while the line is idle",
          "Vapour corrosion inhibitors (VCI) placed in or fogged into the pipe, where the specification allows them",
          "Sealing every open end with blind flanges or caps, and labelling the line as preserved",
        ],
        after: [
          "Drying is only worth doing if the line is then kept sealed. One open valve or vent during construction lets humid air in and undoes the work. Inert gas blankets also bring confined-space and asphyxiation risks, so lines under nitrogen must be labelled and controlled.",
        ],
      },
      {
        h: "Pipeline preservation checklist",
        p: ["Before a system goes into preservation, check that you can answer yes to each item:"],
        list: [
          "The preservation method and its duration are written into the approved method statement",
          "The system was flushed and, where required, cleaned before preservation started",
          "Equipment that should not see preservation chemicals or test water is isolated or removed",
          "Chemicals are compatible with all metals, seals and gaskets in the system, and safety data sheets are on site",
          "Dead legs, low points and branches are included in the circulation or drying plan",
          "Sampling points, test parameters and intervals are agreed with the consultant or operator",
          "Preserved systems are tagged at valves and drains so no one drains or opens them by mistake",
          "Someone named is responsible for monitoring until handover",
          "There is a plan to restore normal operation: drain or not, flush or not, and when the operating treatment starts",
        ],
        after: [
          "Preservation sits between the test and handover stages of the wider [pre-commissioning checklist for piping](/insights/pre-commissioning-checklist-piping).",
        ],
      },
      {
        h: "Common mistakes",
        p: ["These faults cause most preservation failures on site:"],
        list: [
          "Leaving untreated hydrotest water in the system 'for a week' that turns into months",
          "Draining a system to protect it, then leaving water in low points and dead legs",
          "Dosing inhibitor without circulating, so only the plant room is protected",
          "No sampling until the week before handover, when a problem can no longer be fixed cheaply",
          "Breaking into a preserved system for late changes without re-treating it",
          "Using a preservation chemical that conflicts with the operating treatment programme",
        ],
      },
      {
        h: "Preservation records to keep for handover",
        p: [
          "Consultants and operators increasingly ask to see how a system was protected, not just that it passed its last test. A preservation file normally contains the method statement, a register of preserved systems with the start date and method, chemical dosing records with batch numbers, sampling and test results with dates, monitoring logs for dry-gas pressure or dew point where relevant, and records of any break-ins and re-treatment.",
          "The register matters most. It tells the commissioning team which systems are under preservation and how to bring each one back into service. For the documentation around it, see what [pipeline pre-commissioning](/insights/what-is-pipeline-pre-commissioning) covers and how [BSRIA BG29](/insights/bsria-bg29-pre-commission-cleaning) frames cleaning and water treatment for building services. The project specification always governs.",
        ],
      },
      {
        h: "Where HEES fits",
        p: [
          "HEES, based in Al Sajaa Industrial Area, Sharjah, provides passivation support after cleaning and preservation of idle systems as part of its pre-commissioning work, together with flushing, hydrotesting, chemical cleaning, biocide treatment, corrosion control and chemical dosing. See [pipeline pre-commissioning services](/solutions/process-pipeline-engineering) and [chemical treatment and passivation](/solutions/chemical-treatment).",
        ],
      },
    ],
    faqs: [
      { q: "How do you preserve piping after a hydrotest?", a: "Either keep it full of water treated with a corrosion inhibitor and usually a biocide (wet preservation), or remove the water, dry the pipe and keep it sealed (dry preservation). The choice depends on the service and on how long the system will stand." },
      { q: "Can hydrotest water be left in the pipeline?", a: "Only for a short period and only if the specification allows it. Untreated test water left standing causes oxygen corrosion and bacterial growth, so longer gaps need treated water or draining and drying." },
      { q: "What is the difference between wet and dry lay-up?", a: "Wet lay-up keeps the system full of treated water so corrosion is controlled chemically. Dry lay-up removes the water and keeps the inside dry, often under dry air or nitrogen, so corrosion cannot start." },
      { q: "Does HEES provide preservation of piping systems in the UAE?", a: "Yes. HEES provides passivation support after cleaning and preservation of idle systems, with biocide treatment, corrosion control and chemical dosing, as part of its pre-commissioning services." },
    ],
    services: [
      { label: "Pipeline pre-commissioning & flushing", href: "/solutions/process-pipeline-engineering" },
      { label: "Chemical treatment & passivation", href: "/solutions/chemical-treatment" },
      { label: "Water treatment chemicals", href: "/products/chemicals" },
    ],
  },
  {
    slug: "flushing-vs-chemical-cleaning",
    title: "Flushing vs chemical cleaning: which does your piping system need?",
    metaTitle: "Flushing vs Chemical Cleaning: Which Do You Need?",
    metaDescription:
      "Flushing vs chemical cleaning: what each removes, when a system needs both, a decision guide by system type, and the evidence to ask for at handover.",
    excerpt:
      "Flushing moves loose dirt out of a pipe; chemical cleaning removes what is stuck to the wall. Here is how to decide which a system needs, and how to prove it worked.",
    category: "Pre-commissioning",
    published: "2026-12-29",
    image: "/images/sectors/commercial-buildings.webp",
    imageAlt: "Yellow painted pipework with flanged gate valves running alongside plant equipment, the kind of system that is flushed and chemically cleaned before commissioning",
    sections: [
      {
        h: "Flushing vs chemical cleaning: what is the difference?",
        p: [
          "Flushing vs chemical cleaning comes down to what each one can remove. Flushing uses water moving through the pipe to carry out loose material such as sand, weld spatter, swarf and sediment. Chemical cleaning uses selected chemistry to dissolve or lift contamination that is bonded to the pipe wall, such as oil, grease, mill scale and rust, which water alone will not shift.",
          "Most new closed systems in building services need both, in sequence: a flush to remove the loose debris, a chemical clean to treat the metal surface, and a final flush to remove the chemistry and what it released. Older systems and simple, clean installations sometimes need only one. The project specification decides, and this guide shows how to read the system so the choice is not a guess.",
        ],
      },
      {
        h: "What flushing can and cannot remove",
        p: [
          "Flushing works by drag. If the water moves fast enough through every section, it picks up particles and carries them to a drain or a filter. That is why velocity matters and why [dynamic flushing](/insights/dynamic-flushing-vs-static-flushing) at a planned flow rate is more effective than simply filling and draining. Flushing reliably removes:",
        ],
        list: [
          "Construction debris: sand, grit, rags, gasket offcuts and packaging",
          "Weld spatter, slag and cutting swarf that is not fused to the wall",
          "Loose rust and scale flakes that have already broken away",
          "Suspended solids and silt carried in with the fill water",
        ],
        after: [
          "Flushing does not remove oil films from manufacture, cutting fluids, thread compound, mill scale still attached to new carbon steel, or hard scale and biofilm on old pipe walls. It also leaves the bare steel surface untreated, so corrosion can start as soon as the water stands. If the problem is on the wall rather than in the water, more flushing will not fix it.",
        ],
      },
      {
        h: "When does a system need chemical cleaning?",
        p: [
          "A system needs chemical cleaning when contamination is attached to the internal surfaces, or when the specification requires a clean, treated surface before the operating water treatment starts. Typical triggers are:",
        ],
        list: [
          "New carbon steel pipework with oil, grease, protective coatings or mill scale from the mill and the fabrication shop",
          "Systems feeding plate heat exchangers, chillers or control valves with small passages that oil films and fine oxides will foul",
          "Existing systems with scale, corrosion deposits or biofilm, shown by poor flow, rising pressure drop, discoloured water or high bacteria counts",
          "A new section connected to an old system, where the new pipe would otherwise be filled with dirty, untreated water",
          "Process and utility lines where the product or equipment cannot tolerate oil or iron oxide",
          "A consultant or district cooling operator specification that calls for chemical cleaning as part of pre-commission cleaning",
        ],
        after: [
          "Plastic pipework, copper systems already installed to a clean standard and small, simple circuits may need flushing only, but confirm that with the specification and the water treatment specialist rather than assuming it.",
        ],
      },
      {
        h: "Decision guide: flushing, chemical cleaning or both?",
        p: [
          "Use this as a starting point when scoping a job or reviewing a method statement. The specification and the system materials always override it:",
        ],
        list: [
          "New chilled water, LTHW or condenser water system in carbon steel: flush, chemical clean, flush, then treat. This is the normal sequence in the [chilled water flushing procedure](/insights/chilled-water-flushing-procedure)",
          "District cooling network or ETS connection: dynamic flushing with filtration, chemical cleaning where the operator's criteria call for it, and sampling to their water quality limits",
          "Existing system with poor flow or dirty water: investigate first with samples and pressure readings, then chemical clean to remove deposits and flush out what is released",
          "Extension to an existing system: clean the new section on its own, isolated, before it is connected",
          "Plastic or pre-cleaned pipework: flushing and filtration are often enough if the specification agrees",
          "Stainless steel lines: cleaning and passivation chemistry selected for stainless steel, with chloride content of rinse water controlled",
          "Potable water lines: flushing followed by disinfection, not industrial cleaning chemicals",
        ],
      },
      {
        h: "How flushing and chemical cleaning fit together in pre-commission cleaning",
        p: [
          "Pre-commission cleaning is the combined process, and the order matters. Chemical cleaning a system full of sand wastes chemistry and drives debris into dead legs, while flushing alone leaves the wall untreated. A typical sequence is:",
        ],
        list: [
          "Isolate or bypass equipment that must not see debris or cleaning chemicals, such as heat exchangers, chillers, coils and control valves",
          "Fill and initial flush to remove loose debris, with strainers checked and cleaned",
          "Dynamic flush section by section at the planned flow, through temporary bypasses where needed",
          "Chemical cleaning: degreasing and, where specified, descaling, circulated for the time and conditions the chemistry requires",
          "Drain or dilute, neutralise and flush out the spent chemistry and the material it released",
          "Passivation or immediate dosing of inhibitor so the clean surface does not flash-rust",
          "Side-stream or staged filtration, sampling, and handover to the operating water treatment programme",
        ],
        after: [
          "The detail of each chemical stage is in our guide to [chemical cleaning and passivation](/insights/chemical-cleaning-and-passivation). For building services, [BSRIA BG29](/insights/bsria-bg29-pre-commission-cleaning) is the guide most UAE consultants reference for how flushing and chemical cleaning are combined; check which edition your specification calls up.",
        ],
      },
      {
        h: "How do you know the cleaning worked?",
        p: [
          "Cleaning is accepted on evidence, not on the contractor's word or on clear-looking water. Agree the acceptance criteria and sampling points before work starts, because arguing about them at the end delays handover. The evidence normally includes:",
        ],
        list: [
          "Flushing records per section: date, flow achieved, duration, and strainer or filter condition",
          "Water sample results at agreed points and stages, against the parameters in the specification, such as suspended solids, iron, pH and bacteria",
          "Chemical cleaning records: products used, batch numbers, dose, circulation time, and test readings during the clean",
          "Neutralisation and disposal records for spent cleaning fluids",
          "Records of inhibitor or passivation dosing after cleaning",
          "Marked-up drawings showing flush loops, bypasses and sample points",
        ],
        after: [
          "Numbers such as flushing velocity, sample limits and contact times belong in the project specification and the chemical supplier's data. If the method statement does not state them, ask before you approve it.",
        ],
      },
      {
        h: "Common mistakes and what to ask your contractor",
        p: ["Most failed samples at handover trace back to one of these decisions:"],
        list: [
          "Choosing flushing only to save time on new carbon steel, then finding oil and iron fouling the plate heat exchangers at start-up",
          "Chemical cleaning before the initial flush, so the chemistry is spent on sand and debris",
          "Leaving heat exchangers, coils or control valves in circuit during the clean",
          "Draining after cleaning and leaving the bare steel untreated, so it rusts before commissioning; see [pipeline preservation](/insights/pipeline-preservation-pre-commissioning)",
          "No plan for neutralising and disposing of cleaning fluids until the day they need to be drained",
          "Not asking the contractor: which sections, what flow per section, which chemicals and why, what the acceptance tests are, and what records you will receive",
        ],
        after: [
          "If a bid prices flushing but not chemical cleaning, or the reverse, ask the bidder to explain the choice against the specification. The full list of steps is in the [pre-commissioning checklist for piping](/insights/pre-commissioning-checklist-piping).",
        ],
      },
      {
        h: "Where HEES fits",
        p: [
          "HEES, based in Al Sajaa Industrial Area, Sharjah, plans and carries out both: system flushing and chilled water pipeline flushing with temporary pumps, bypasses and staged filtration, and chemical cleaning of pipelines and systems followed by neutralisation, with passivation support and preservation of idle systems. See [pipeline pre-commissioning services](/solutions/process-pipeline-engineering) and [chemical cleaning and passivation](/solutions/chemical-treatment).",
        ],
      },
    ],
    faqs: [
      { q: "Is flushing enough for a new chilled water system?", a: "Usually not for carbon steel. Flushing removes loose debris but not the oil, grease and mill scale on new steel, so most specifications call for flushing, chemical cleaning and a final flush before treatment." },
      { q: "What is the difference between a power flush and a chemical clean?", a: "A power flush moves water fast through the system to carry out loose sludge and debris. A chemical clean uses selected chemistry to dissolve or lift deposits bonded to the pipe wall. Many cleaning jobs use both." },
      { q: "Does chemical cleaning come before or after flushing?", a: "Both. An initial flush removes loose debris first, chemical cleaning treats the wall, and a final flush removes the spent chemistry and released material before the system is treated or passivated." },
      { q: "Does HEES provide flushing and chemical cleaning in the UAE?", a: "Yes. HEES provides system and chilled water pipeline flushing, chemical cleaning of pipelines and systems with neutralisation, and passivation support after cleaning, as part of its pre-commissioning services." },
    ],
    services: [
      { label: "Pipeline pre-commissioning & flushing", href: "/solutions/process-pipeline-engineering" },
      { label: "Chemical cleaning & passivation", href: "/solutions/chemical-treatment" },
      { label: "Cleaning & treatment chemicals", href: "/products/chemicals" },
    ],
  },
  {
    slug: "pipeline-dewatering-after-hydrotest",
    title: "Pipeline dewatering after hydrotest: methods, discharge and records.",
    metaTitle: "Pipeline Dewatering After Hydrotest: Steps & Records",
    metaDescription:
      "Pipeline dewatering after hydrotest: drain, pump or pig methods, a step-by-step sequence, safe discharge of test water and the records to keep at handover.",
    excerpt:
      "Passing the hydrotest is half the job. How the test water comes out, where it goes and what is left behind decide whether the pipe stays clean until start-up.",
    category: "Pre-commissioning",
    published: "2027-01-01",
    image: "/images/sectors/infrastructure.webp",
    imageAlt: "Large-diameter flanged steel pipe being moved by a wheel loader on a coastal site, the kind of pipeline that is dewatered after its hydrotest",
    sections: [
      {
        h: "What is pipeline dewatering after hydrotest?",
        p: [
          "Pipeline dewatering after hydrotest is the controlled removal of the test water once the pressure test has been accepted and the line has been depressurised. The water is drained, pumped or pushed out, tested and disposed of or reused, and the pipe is left in the condition the specification requires for the next stage: drained, dried, preserved or filled with treated water.",
          "It is a planned activity, not an afterthought. Poor dewatering leaves pockets of water at low points, pulls a vacuum on thin-walled pipe and tanks, sends untested water to a drain it was never approved for, and starts corrosion in a line that has just been cleaned. The [hydrostatic testing procedure](/insights/hydrostatic-testing-procedure) ends with draining; this guide covers that step in the detail a method statement needs.",
        ],
      },
      {
        h: "Why does test water need to come out quickly?",
        p: [
          "Water left standing in carbon steel pipe corrodes it, and in UAE ambient conditions stagnant water also warms up and supports bacterial growth. Unless the test water was treated for a planned wet lay-up, the longer it stays in, the more iron, sludge and biofilm the next flush has to remove.",
          "There are practical reasons too. A full line adds load to temporary and permanent supports, holds up the reinstatement of valves and instruments, and blocks the next activity in the [pre-commissioning checklist](/insights/pre-commissioning-checklist-piping). If the line will not be put into service soon after the test, decide before the test whether it will be dewatered and dried or kept full of treated water, and dose the fill water accordingly.",
        ],
      },
      {
        h: "Pipeline dewatering methods: which one fits?",
        p: [
          "The method depends on the line's size, length, profile and what must happen next. Most plant and building piping is dewatered by gravity and pumping; long cross-country pipelines are usually dewatered by pigging. Common options are:",
        ],
        list: [
          "Gravity draining: open low-point drains with high-point vents open. Simple and suited to plant, utility and building services piping with a good drain layout",
          "Pumped dewatering: a submersible or self-priming dewatering pump takes water from a low point or a sump where gravity alone cannot reach the discharge point",
          "Compressed air push: air introduced at a high point drives water towards the drains. It needs controlled pressure and a secured discharge, and it is not a substitute for drying",
          "Pigging: a pig or pig train driven by compressed air or nitrogen sweeps water out of long pipelines with pig launchers and receivers. Common in oil and gas transmission lines",
          "Displacement into the next test section: water is transferred to the following section rather than discharged, where the specification and water quality allow reuse",
          "Wet lay-up instead of dewatering: the line stays full of treated water until start-up, covered in our guide to [pipeline preservation](/insights/pipeline-preservation-pre-commissioning)",
        ],
        after: [
          "Whichever method is chosen, the method statement should state it per test section, along with drain and vent points, the expected volume and where the water goes.",
        ],
      },
      {
        h: "How to drain a pipeline after hydrotest: step by step",
        p: ["A typical sequence for plant and building piping, to be adapted to the approved method statement:"],
        list: [
          "Confirm the test is accepted and signed, and the chart record and witness sheet are complete",
          "Depressurise slowly through the test manifold to atmospheric pressure, and confirm zero pressure on the gauge before any flange or plug is touched",
          "Isolate and disconnect the test pump; keep it isolated so it cannot be restarted against the line",
          "Open high-point vents first, so air can enter as water leaves and no vacuum forms",
          "Take a sample of the test water before discharge if the disposal route requires testing",
          "Open low-point drains and route hoses to the approved discharge point, tank or treatment unit, with hose ends secured",
          "Use dewatering pumps for sections below the discharge level, and control flow so the receiving drain, tank or filter is not overloaded",
          "Check every low point, dead leg, valve body and strainer for trapped water, including vertical loops and U-bends",
          "Remove temporary blinds and test spools, and reinstate isolated equipment only after the section is drained",
          "Record the method, volume discharged, time, and any water still known to be in the system",
        ],
      },
      {
        h: "Where does hydrotest water go? Discharge, testing and approvals",
        p: [
          "Hydrotest water is not automatically clean. It can carry suspended solids, iron and debris picked up from the pipe, plus any corrosion inhibitor, biocide, oxygen scavenger or dye added to the fill. Before it is discharged, find out what is in it and what the receiving route accepts.",
        ],
        list: [
          "Identify the disposal route in the plan: site drainage, sewer connection, tanker removal, or reuse for the next test or a flushing stage",
          "Get the approvals the site and the relevant local authority or drainage operator require before the test, not on the day of draining",
          "Test the water against the parameters the approval sets, typically appearance, pH, suspended solids and any added chemicals",
          "Where it does not meet the limits, treat it on site: settlement in temporary tanks, filtration for suspended solids and neutralisation where needed",
          "Control the discharge rate so it does not flood the receiving system or scour the ground",
          "Keep a record of volume, route, test results and the approval reference",
        ],
        after: [
          "Large volumes from district cooling and utility networks are where planning matters most. Temporary storage tanks and filtration sized for the drain-down rate avoid a stalled job when the discharge point turns out to be too small.",
        ],
      },
      {
        h: "Is dewatering the same as drying?",
        p: [
          "No. Dewatering removes the bulk water; drying removes what remains as films and droplets on the pipe wall. A gravity-drained line is never dry inside. Whether drying is needed depends on the service: chilled water and most water systems are refilled for flushing and do not need it, while gas, instrument air and some process lines do.",
          "Where drying is specified, the specification sets the method and the acceptance criterion, often a dew point measured at the outlet. Do not accept \"drained\" as \"dry\" on a line that has a dryness requirement, and do not leave a drained carbon steel line open and wet for weeks. If the start-up date is uncertain, plan [preservation](/insights/pipeline-preservation-pre-commissioning) as part of the dewatering scope.",
        ],
      },
      {
        h: "Safety hazards during dewatering",
        p: ["Dewatering looks routine, but it releases water and energy from a system that has just been under test. Cover these in the risk assessment:"],
        list: [
          "Vacuum collapse: draining without venting can pull a vacuum strong enough to collapse thin-walled pipe, ducts or tanks",
          "Residual pressure: trapped pressure behind closed valves or in sections isolated during the test",
          "Hose whip and unsecured discharge ends, especially with pumped or air-assisted dewatering",
          "Stored energy in air- or gas-driven pigging, where the pig and the receiver need controlled pressure and an exclusion zone",
          "Slips, flooding of trenches and basements, and water reaching electrical equipment",
          "Confined spaces such as valve chambers and pits where drains are opened",
        ],
      },
      {
        h: "Records to keep and common mistakes",
        p: ["The dewatering record closes out the test package. Ask your contractor to include:"],
        list: [
          "Test section reference, linked to the hydrotest certificate and chart",
          "Dewatering method, start and finish times, and drain and vent points used",
          "Volume discharged, discharge route, approval reference and water test results",
          "Treatment carried out before discharge, if any",
          "Confirmation that low points and dead legs were checked, and any water known to remain",
          "Condition the line was left in: drained, dried to a stated criterion, preserved or filled with treated water",
        ],
        after: [
          "The common mistakes are draining with vents closed, discharging untested chemically dosed water, forgetting low points that later release rusty water into a clean system, and leaving a drained line wet and open for weeks. The same discipline applies to tank tests; see [pre-commissioning of storage tanks](/insights/pre-commissioning-of-storage-tanks). For the wider sequence, see [what pipeline pre-commissioning covers](/insights/what-is-pipeline-pre-commissioning).",
        ],
      },
      {
        h: "Where HEES fits",
        p: [
          "HEES, based in Al Sajaa Industrial Area, Sharjah, provides hydrotesting and dewatering support as part of its [pipeline pre-commissioning services](/solutions/process-pipeline-engineering), with dewatering and submersible pumps, temporary tanks, staged filtration and temporary treatment packages for test water, and preservation of idle systems. Pumps and tanks are also available through [equipment rental](/products/equipment).",
        ],
      },
    ],
    faqs: [
      { q: "How do you drain a pipeline after a hydrotest?", a: "Depressurise slowly, isolate the test pump, open high-point vents first and then low-point drains, and route the water to an approved discharge point. Use dewatering pumps where gravity is not enough, and check every low point and dead leg for trapped water." },
      { q: "Can hydrotest water be discharged to the drain?", a: "Only if the site and the relevant authority have approved that route and the water meets the limits they set. Test water can carry debris, iron and added chemicals, so it is tested and treated where needed before discharge." },
      { q: "Does a pipeline need to be dried after hydrotest?", a: "It depends on the service. Water systems that will be refilled and flushed usually do not, while gas, instrument air and some process lines do. The specification sets the drying method and acceptance criterion." },
      { q: "Does HEES provide dewatering after hydrotest in the UAE?", a: "Yes. HEES provides hydrotesting and dewatering support with dewatering pumps, temporary tanks and filtration for test water, as part of its pipeline pre-commissioning services." },
    ],
    services: [
      { label: "Pipeline pre-commissioning & hydrotesting", href: "/solutions/process-pipeline-engineering" },
      { label: "Pump, tank & filtration rental", href: "/products/equipment" },
      { label: "Water & wastewater systems", href: "/solutions/water-wastewater" },
    ],
  },
];

/** Rough reading time at ~220 words per minute. */
export function readingMinutes(a: Article) {
  const words = a.sections.flatMap((s) => [s.h, ...s.p, ...(s.list ?? []), ...(s.after ?? [])]).join(" ").split(/\s+/).length;
  return Math.max(3, Math.round(words / 220));
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
