import { images } from "./images";

export const projects = [
  {
    id: "meridian-civic-tower",
    slug: "meridian-civic-tower",
    code: "PRJ-2025-018",
    title: "Meridian Civic Tower",
    location: "Austin, TX",
    locationDetail: "Austin, Texas · Commercial Headquarters",
    client: "Meridian Properties",
    status: "completed",
    category: "commercial",
    summary:
      "18-story LEED Gold structural steel commercial headquarters with landscaped public plaza.",
    overview:
      "Meridian Civic Tower is an 18-story structural steel headquarters delivered under a guaranteed maximum price contract. The project pairs unitized curtain wall performance with a landscaped public plaza and subterranean parking.",
    metrics: [
      { label: "Gross Area", value: "412,000 sq ft" },
      { label: "Contract Value", value: "$84.5M GMP" },
      { label: "Sustainability", value: "LEED Gold" },
    ],
    scope: [
      "4-level subterranean post-tensioned parking structure",
      "Low-emissivity double-glazed unitized curtain wall",
      "Double-height architectural concrete & oak lobby",
      "Zero lost-time safety incidents across 680,000 work hours",
    ],
    image: images.projects.meridian,
    gallery: [
      {
        src: images.projects.meridian,
        alt: "Meridian Civic Tower exterior facade",
        title: "Meridian Civic Tower",
      },
      {
        src: images.projects.meridianLobby,
        alt: "Meridian Lobby Interior",
        title: "Meridian Lobby Interior",
      },
      {
        src: images.projects.curtainWall,
        alt: "Commercial curtain wall detail",
        title: "Curtain Wall Systems",
      },
      {
        src: images.projects.plaza,
        alt: "Plaza hardscape",
        title: "Plaza Hardscape",
      },
    ],
  },
  {
    id: "harborview-transit-viaduct",
    slug: "harborview-transit-viaduct",
    code: "PRJ-2024-112",
    title: "Harborview Transit Viaduct",
    location: "Seattle, WA",
    locationDetail: "Seattle, Washington · Civil Infrastructure",
    client: "Pacific Transit Authority",
    status: "completed",
    category: "infrastructure",
    summary:
      "1.4-mile precast concrete girder span and seismic retrofitting for regional rail.",
    overview:
      "A 1.4-mile precast concrete girder viaduct with phased overnight closures and full seismic retrofitting for regional light rail service.",
    metrics: [
      { label: "Span Length", value: "1.4 miles" },
      { label: "Contract Value", value: "$126M" },
      { label: "Delivery", value: "Zero rail disruption" },
    ],
    scope: [
      "Precast concrete girder fabrication and erection",
      "Seismic damper and bearing retrofits",
      "Nightly phased traffic and rail coordination",
      "Instrumented load testing before revenue service",
    ],
    image: images.projects.harborview,
    gallery: [],
  },
  {
    id: "oakridge-commons",
    slug: "oakridge-commons",
    code: "PRJ-2025-044",
    title: "Oakridge Commons",
    location: "Denver, CO",
    locationDetail: "Denver, Colorado · Mixed-Use Residential",
    client: "Oakridge Group",
    status: "completed",
    category: "residential",
    summary:
      "140-unit sustainable residential and ground-floor retail block with mass timber framing.",
    overview:
      "A 140-unit mixed-use residential block with mass timber framing, ground-floor retail, and BIM-coordinated MEP to eliminate field clashes.",
    metrics: [
      { label: "Units", value: "140 residences" },
      { label: "Structure", value: "Mass timber" },
      { label: "Retail", value: "18,000 sq ft" },
    ],
    scope: [
      "Mass timber structural frame and acoustic floors",
      "3D BIM clash detection before groundbreaking",
      "Ground-floor retail shell and core",
      "First-pass city occupancy inspection",
    ],
    image: images.projects.oakridge,
    gallery: [],
  },
  {
    id: "lone-star-logistics-hub",
    slug: "lone-star-logistics-hub",
    code: "PRJ-2026-009",
    title: "Lone Star Logistics Hub",
    location: "Dallas, TX",
    locationDetail: "Dallas, Texas · Industrial Logistics",
    client: "Lone Star Distribution",
    status: "ongoing",
    category: "industrial",
    summary:
      "320,000 sq ft tilt-up concrete distribution center with super-flat laser-screeded slabs.",
    overview:
      "A high-bay tilt-up distribution center featuring laser-screeded super-flat slabs, automated docks, and heavy power integration on a 7-month critical path.",
    metrics: [
      { label: "Floor Area", value: "320,000 sq ft" },
      { label: "Schedule", value: "7-month build" },
      { label: "Slab Spec", value: "Super-flat FF/FL" },
    ],
    scope: [
      "Tilt-up concrete panel erection",
      "Laser-screeded warehouse slabs",
      "Heavy power and dock automation",
      "Drainage grading remediation within 48 hours",
    ],
    image: images.projects.lonestar,
    gallery: [],
  },
  {
    id: "westgate-medical-pavilion",
    slug: "westgate-medical-pavilion",
    code: "PRJ-2026-021",
    title: "Westgate Medical Pavilion",
    location: "Austin, TX",
    locationDetail: "Austin, Texas · Healthcare",
    client: "Westgate Health Partners",
    status: "ongoing",
    category: "commercial",
    summary:
      "6-story outpatient surgical center with redundant MEP power and vibration-isolated slabs.",
    overview:
      "A six-story outpatient surgical pavilion with vibration-isolated operating floors and redundant MEP systems for continuous clinical uptime.",
    metrics: [
      { label: "Floors", value: "6 stories" },
      { label: "Use", value: "Outpatient surgery" },
      { label: "MEP", value: "N+1 redundancy" },
    ],
    scope: [
      "Vibration-isolated surgical floor slabs",
      "Redundant emergency power systems",
      "Medical gas and cleanroom coordination",
      "Phased clinical commissioning",
    ],
    image: images.projects.westgate,
    gallery: [],
  },
  {
    id: "cedar-creek-crossing",
    slug: "cedar-creek-crossing",
    code: "PRJ-2026-033",
    title: "Cedar Creek Crossing",
    location: "Portland, OR",
    locationDetail: "Portland, Oregon · Civil Infrastructure",
    client: "City of Portland",
    status: "ongoing",
    category: "infrastructure",
    summary:
      "Cable-stayed river crossing and multi-modal transit deck scheduled for Q4 completion.",
    overview:
      "A cable-stayed river crossing with multi-modal transit deck engineered for century-scale loads and phased river navigation clearances.",
    metrics: [
      { label: "Type", value: "Cable-stayed" },
      { label: "Target", value: "Q4 handover" },
      { label: "Modes", value: "Transit + pedestrian" },
    ],
    scope: [
      "Cable-stayed main span erection",
      "Deep foundation and pier construction",
      "Multi-modal deck and railing systems",
      "River navigation coordination",
    ],
    image: images.projects.cedar,
    gallery: [],
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) || null;
}

export function getGalleryItems() {
  return projects.flatMap((project) => {
    if (project.gallery?.length) {
      return project.gallery.map((item, index) => ({
        ...item,
        id: `${project.slug}-${index}`,
        projectSlug: project.slug,
        category: project.category,
      }));
    }
    return [
      {
        id: project.slug,
        src: project.image,
        alt: project.title,
        title: project.title,
        projectSlug: project.slug,
        category: project.category,
      },
    ];
  });
}
