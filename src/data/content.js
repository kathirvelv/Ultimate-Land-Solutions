export const COMPANY_INFO = {
  name: "Ultimate Land Solutions",
  tagline: "Smithfield Excavation & Demolition",
  phone: "(910) 631-8460",
  phoneRaw: "9106318460",
  email: "bids@ultimatelandsolutions.com",
  dispatchPhone: "(910) 631-8460",
  office: "Smithfield, North Carolina",
  servingArea: "Smithfield, Clayton, Selma, Benson & all Johnston County, NC",
  hours: "Monday – Saturday: 7:00 AM – 6:00 PM",
  licensing: "Licensed & Insured NC Earthmoving Professional",
  insuranceNote: "General Liability, Commercial Equipment & Workers' Comp Insured",
  credentials: [
    {
      title: "Fully Licensed NC Contractor",
      desc: "Compliant with North Carolina construction licensing requirements.",
      icon: "ShieldCheck"
    },
    {
      title: "General Liability & Equipment Insured",
      desc: "Comprehensive liability and heavy fleet machinery insurance coverage.",
      icon: "FileCheck"
    },
    {
      title: "Heavy Commercial & Residential Capability",
      desc: "Turnkey equipment scale suited for 50-acre parcels down to single building pads.",
      icon: "Truck"
    },
    {
      title: "Rapid GC Procurement Turnaround",
      desc: "Fast COI delivery, vendor onboarding documentation, and transparent itemized estimates.",
      icon: "Zap"
    }
  ]
};

export const SERVICES = [
  {
    id: "lot-clearing",
    title: "Lot Clearing & Grubbing",
    shortDesc: "Professional lot clearing, root raking, and underbrush removal for acreage.",
    fullDesc: "Complete site transformation from raw forestry to build-ready condition. Our track excavators with hydraulic thumbs and heavy forestry mulchers eliminate stubborn pine root systems, hardwood stumps, and dense undergrowth while preserving desired trees and soil stability.",
    bullets: [
      "Heavy timber & pine forestry removal",
      "Subsurface root raking & grubbing",
      "Onsite organic mulching or debris haul-off",
      "Acreage clearing for residential subdivisions & commercial plots"
    ],
    image: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1200&q=80",
    badge: "Acreage & Raw Land"
  },
  {
    id: "pad-grading",
    title: "Commercial & Residential Pad Grading",
    shortDesc: "Precision grading for building pads, foundations, driveways, and drainage infrastructure.",
    fullDesc: "Engineered grading executed with laser-guided dozers and high-tonnage soil compactors. We achieve exact engineered sub-base elevations, establish positive surface water drainage away from footings, and ensure first-run compaction test clearance for civil engineers and city inspectors.",
    bullets: [
      "Engineered building pad elevation to ±0.1 ft tolerances",
      "Laser-guided finish grading & crown leveling",
      "Sub-base proof rolling & high-compaction density testing",
      "Slab preparation, driveway grading & drainage swales"
    ],
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1200&q=80",
    badge: "Structural Earthwork"
  },
  {
    id: "pond-excavation",
    title: "Pond Excavation & Cleanouts",
    shortDesc: "Custom pond digging, cleaning, expanding, and bank stabilization.",
    fullDesc: "Whether designing an engineered stormwater retention pond for a commercial development or digging a recreational farm pond in Johnston County, we excavate to proper hydrologic depth, compact clay cores, shape spillways, and reinforce shoreline banks against erosion.",
    bullets: [
      "Retention & detention basin excavation for commercial plans",
      "Farm pond creation, deepening & muck removal",
      "Clay core lining & leak prevention compaction",
      "Bank slope stabilization, rip-rap placement & spillways"
    ],
    image: "https://images.unsplash.com/photo-1541888946425-d0fbb186156a?auto=format&fit=crop&w=1200&q=80",
    badge: "Water & Retention"
  },
  {
    id: "demolition",
    title: "Demolition & Site Prep",
    shortDesc: "Safe and compliant removal of existing concrete, residential homes, or commercial outbuildings.",
    fullDesc: "Controlled structural demolition with safety-first methodology. We dismantle deteriorated outbuildings, agricultural barns, old residential foundations, and thick reinforced concrete slabs, managing all permit compliance and debris recycling/export efficiently.",
    bullets: [
      "Concrete slab, footing & asphalt pavement removal",
      "Residential home tear-down & commercial outbuilding razing",
      "Environmentally compliant sorting & offsite haul-away",
      "Post-demolition rough grading for immediate new construction"
    ],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    badge: "Safe Tear-Down"
  }
];

export const FLEET = [
  {
    category: "Track Excavators",
    title: "Heavy Track Excavators (20T - 35T Class)",
    summary: "High-capacity models with specialized grading buckets and thumbs for heavy clearing operations.",
    specs: [
      "Hydraulic progressive thumbs for deep root extraction",
      "36\" to 60\" heavy-duty rock & ditching buckets",
      "Auxiliary piping for breakers and forestry heads",
      "Deep dig reach up to 22+ ft for retention ponds"
    ],
    idealFor: "Deep trenching, massive stump removal, pond digging, and structural demolition.",
    image: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    category: "Bulldozers",
    title: "Precision Crawler Bulldozers",
    summary: "Heavy earthmoving capability, precision finish grading, and site leveling.",
    specs: [
      "6-way power angle tilt (PAT) blades for micro-slope control",
      "Dual-tilt grading blades with laser receiver masts",
      "High-flotation wide tracks for soft Carolina clay terrain",
      "Hydrostatic transmission for continuous ground engagement"
    ],
    idealFor: "Mass soil displacement, commercial building pad cut-and-fill, road grading.",
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1000&q=80"
  },
  {
    category: "Skid Steers & Track Loaders",
    title: "Compact Track Loaders (CTL)",
    summary: "Nimble and high-power maneuverability equipped with root rakes, bush hogs, and grading attachments.",
    specs: [
      "Heavy-duty root rake grapple for efficient pile burn/haul prep",
      "High-flow hydraulic forestry bush hog mulchers",
      "Laser box blades for tight-tolerance residential sub-bases",
      "Rubber track undercarriage protecting adjacent asphalt"
    ],
    idealFor: "Underbrush clearing, residential foundation backfill, site cleanup, utility trench backfills.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80"
  },
  {
    category: "Dump Trucks",
    title: "Tri-Axle & Heavy Haul Dump Trucks",
    summary: "Fast hauling of fill dirt, topsoil, and structural stone, plus immediate debris demolition export.",
    specs: [
      "16 to 18-yard high-capacity steel bodies",
      "Direct quarry sourcing for ABC stone, crusher run, and screened clay",
      "Rapid turnaround cycle on regional Johnston County routes",
      "Fully tarped and compliant highway transport"
    ],
    idealFor: "Mass soil export, structural fill import, concrete demolition disposal, aggregate hauling.",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=80"
  }
];

export const CASE_STUDIES = [
  {
    id: "smithfield-commercial-pad",
    title: "Commercial Building Pad Prep — Smithfield, NC",
    location: "Smithfield, Johnston County, NC",
    clientType: "Commercial General Contractor",
    timeline: "8 Operational Days",
    outline: "Cleared 4 acres of dense timberland, brought the site to structural grade, and excavated a half-acre retention pond.",
    results: "Completed within 8 operational days, passing engineering compaction testing on the first run.",
    highlights: [
      "4 Acres of heavy pine and oak cleared & stumped",
      "8,500 cubic yards of soil cut, balanced, and laser graded",
      "Half-acre retention basin shaped with 3:1 stable bank slope",
      "100% first-run nuclear gauge compaction test pass (98% Standard Proctor)"
    ],
    image: "https://images.unsplash.com/photo-1541888946425-d0fbb186156a?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "clayton-residential-acreage",
    title: "Residential Development Acreage Clearing — Clayton, NC",
    location: "Clayton, Johnston County, NC",
    clientType: "Residential Land Developer",
    timeline: "6 Operational Days (2 Days Ahead of Schedule)",
    outline: "Mass clearing and grading for a new multi-lot residential driveway access and building foundations.",
    results: "Successfully stripped topsoil, processed debris, and prepped the sub-base ahead of schedule.",
    highlights: [
      "Multi-lot residential access roadway cut and stabilized",
      "Over 3,000 cu yds of premium topsoil stripped and stockpiled for landscaping",
      "Sub-base graded and rolled with ABC stone base installed",
      "Zero equipment downtime; zero contractor safety incidents"
    ],
    image: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1200&q=80"
  }
];

export const SERVICE_AREAS = [
  { name: "Smithfield", zip: "27577", type: "Home Base & Primary Yard" },
  { name: "Clayton", zip: "27520 / 27527", type: "Active Residential & Commercial" },
  { name: "Selma", zip: "27576", type: "Rapid Heavy Equipment Dispatch" },
  { name: "Benson", zip: "27504", type: "Acreage & Agricultural Earthwork" },
  { name: "Kenly", zip: "27542", type: "Commercial & Site Prep" },
  { name: "Archer Lodge", zip: "27527", type: "Residential Lot Clearing" },
  { name: "Four Oaks", zip: "27524", type: "Grading & Pond Excavation" },
  { name: "Princeton", zip: "27569", type: "Land Clearing & Demolition" },
  { name: "Cleveland", zip: "27520", type: "Subdivision Pad Infrastructure" }
];

export const GC_BENEFITS = [
  {
    title: "Procurement-Ready Documentation",
    description: "Fast turnaround on COI with General Contractors added as Additional Insured, W-9, and state safety documentation.",
    icon: "FileCheck2"
  },
  {
    title: "Guaranteed Compaction Standards",
    description: "We don't leave until your third-party geotechnical firm signs off on compaction testing. No costly rework delays.",
    icon: "Award"
  },
  {
    title: "Direct Owner & Dispatch Line",
    description: "Speak directly with project superintendents who own the machinery schedule. No bureaucratic call centers.",
    icon: "PhoneCall"
  },
  {
    title: "Modern, Well-Maintained Fleet",
    description: "Our late-model excavators, dozers, and CTLs minimize jobsite oil leaks, emissions, and mechanical breakdowns.",
    icon: "Cpu"
  }
];
