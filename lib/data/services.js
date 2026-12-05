import { images } from "./images";

export const services = [
  {
    id: "commercial",
    icon: "apartment",
    label: "Commercial",
    title: "Commercial Construction",
    summary:
      "High-rise office towers, corporate campuses, and retail complexes engineered for long-term operational efficiency.",
    features: [
      "Structural steel & curtain wall systems",
      "LEED Gold & Platinum certification",
      "Guaranteed maximum price contracts",
    ],
    cta: "Request Commercial Quote",
    image: images.commercial,
  },
  {
    id: "residential",
    icon: "home_work",
    label: "Residential",
    title: "Residential Architecture",
    summary:
      "Custom architectural estates and multi-family communities pairing architectural concrete with warm natural timber.",
    features: [
      "Custom architectural & structural design",
      "Smart HVAC, solar & envelope sealing",
      "Dedicated residential site superintendent",
    ],
    cta: "Request Residential Quote",
    image: images.residential,
  },
  {
    id: "infrastructure",
    icon: "foundation",
    label: "Infrastructure",
    title: "Civil & Infrastructure",
    summary:
      "Bridges, transit viaducts, stormwater corridors, and municipal roadway expansions built for century-scale loads.",
    features: [
      "Precast concrete girders & deep foundations",
      "Seismic retrofitting & load testing",
      "Zero-disruption phased traffic control",
    ],
    cta: "Request Civil Bid",
    image: images.infrastructure,
  },
  {
    id: "industrial",
    icon: "factory",
    label: "Industrial",
    title: "Industrial & Logistics",
    summary:
      "High-bay distribution centers, cleanroom manufacturing plants, and cold-storage facilities with heavy floor slabs.",
    features: [
      "Tilt-up concrete & long-span steel trusses",
      "Laser-screeded super-flat warehouse slabs",
      "Heavy power & automated dock integration",
    ],
    cta: "Request Industrial Quote",
    image: images.industrial,
  },
  {
    id: "design-build",
    icon: "architecture",
    label: "Design-Build",
    title: "Design-Build",
    summary:
      "Single-source architectural design and construction with full 3D Revit and MEP clash coordination.",
    features: [
      "Full 3D Revit & MEP clash coordination",
      "22% faster permit-to-groundbreaking",
      "Unified design and field accountability",
    ],
    cta: "Book Design Consultation",
    image: images.designBuild,
  },
  {
    id: "renovation",
    icon: "home_repair_service",
    label: "Renovation",
    title: "Renovation & Retrofitting",
    summary:
      "Adaptive reuse, structural core upgrades, and Class-A tenant build-outs executed inside occupied buildings.",
    features: [
      "Structural reinforcement & seismic bracing",
      "Off-hours phased tenant improvements",
      "Energy & fire-life-safety modernization",
    ],
    cta: "Request Renovation Quote",
    image: images.renovation,
  },
];

export const deliveryPhases = [
  {
    step: "01",
    title: "Site & Feasibility",
    body: "Geotechnical review, zoning checks, and preliminary budget modeling.",
  },
  {
    step: "02",
    title: "Fixed-Price Proposal",
    body: "Itemized bill of quantities, 3D BIM clash audit, and locked schedule.",
  },
  {
    step: "03",
    title: "Construction Control",
    body: "Daily safety inspections, weekly progress reports, and quality sign-offs.",
  },
  {
    step: "04",
    title: "Handover & Warranty",
    body: "MEP commissioning, as-built documentation, and 10-year structural warranty.",
  },
];

export const featuredServices = services.slice(0, 3);
