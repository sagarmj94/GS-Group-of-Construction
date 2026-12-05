export const company = {
  name: "GS Group of Construction",
  shortName: "GS Group",
  legalName: "GS Group of Construction",
  tagline: "",
  description:
    "Licensed general contracting, architecture, and civil infrastructure firm delivering commercial towers, custom residences, and municipal works across North America.",
  founded: 2002,
  license: "LIC #TX-GC-88412",
  address: {
    street: "420 Congress Ave, Suite 900",
    city: "Austin",
    state: "TX",
    zip: "78701",
    full: "420 Congress Ave, Suite 900, Austin, TX 78701",
  },
  phone: "+1 (512) 555-0194",
  phoneHref: "tel:+15125550194",
  email: "estimates@gsgroupconstruction.com",
  emailHref: "mailto:estimates@gsgroupconstruction.com",
  whatsapp: "https://wa.me/15125550194",
  hours: "Mon–Fri, 8:00 AM – 6:00 PM CT",
  stats: [
    { value: "24+", label: "Years of Experience" },
    { value: "340+", label: "Projects Completed" },
    { value: "280+", label: "Happy Clients" },
    { value: "99.4%", label: "On-Time Delivery Rate", accent: true },
  ],
  achievements: [
    { value: "340+", label: "Projects Delivered", detail: "Across commercial, residential, and municipal civil sectors." },
    { value: "0.62", label: "EMR Safety Rating", detail: "38% safer than the national general contracting benchmark." },
    { value: "48", label: "LEED Certified Builds", detail: "Gold and Platinum sustainable commercial developments." },
    { value: "99.4%", label: "On-Time Handover", detail: "Backed by ISO 9001 quality management audits." },
  ],
  timeline: [
    {
      year: "2002 — FOUNDING",
      title: "Austin Structural Practice",
      body: "Marcus Vance established GS Group as a specialized commercial framing and concrete contractor with a 12-person field crew.",
    },
    {
      year: "2009 — EXPANSION",
      title: "Design-Build Division",
      body: "Integrated in-house architectural design and MEP engineering, cutting client pre-construction timelines by 22%.",
    },
    {
      year: "2016 — INFRASTRUCTURE",
      title: "Civil & Transit Projects",
      body: "Awarded first municipal bridge and seismic retrofitting contracts across Seattle and Denver corridors.",
    },
    {
      year: "2026 — TODAY",
      title: "340+ Completed Builds",
      body: "Over 180 full-time engineers, superintendents, and LEED-accredited specialists delivering $420M+ in active builds.",
    },
  ],
  vision:
    "To set the regional benchmark for predictable, low-carbon construction—where every civic landmark, commercial tower, and private residence is engineered to outlast its century.",
  mission:
    "To protect our clients' capital and timelines through open-book cost engineering, zero-incident job sites, and senior-led field supervision from excavation to handover.",
  whyUs: [
    {
      icon: "request_quote",
      title: "Fixed-Price Clarity",
      body: "Guaranteed maximum price contracts with open-book subcontractor bidding.",
    },
    {
      icon: "health_and_safety",
      title: "Zero-Incident Safety",
      body: "Full-time OSHA-30 site safety officers assigned to every active build.",
    },
    {
      icon: "schedule",
      title: "Milestone Discipline",
      body: "Weekly critical-path reporting and proactive long-lead procurement.",
    },
    {
      icon: "verified_user",
      title: "10-Year Warranty",
      body: "Comprehensive post-handover commissioning and structural coverage.",
    },
  ],
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/projects", label: "Projects" },
    { href: "/team", label: "Team" },
    { href: "/testimonials", label: "Testimonials" },
    { href: "/contact", label: "Contact" },
  ],
  footerLinks: {
    company: [
      { href: "/about", label: "About Us" },
      { href: "/services", label: "Our Services" },
      { href: "/gallery", label: "Projects & Gallery" },
      { href: "/testimonials", label: "Client Testimonials" },
    ],
    services: [
      { href: "/services#commercial", label: "Commercial Towers" },
      { href: "/services#residential", label: "Residential Estates" },
      { href: "/services#infrastructure", label: "Bridges & Infrastructure" },
      { href: "/quote", label: "Request a Quote" },
    ],
  },
};

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://gsgroupconstruction.com";
