import { images } from "./images";

export const team = [
  {
    id: "marcus-vance",
    name: "Marcus Vance, PE",
    role: "Founder & Managing Director",
    bio: "28 years of structural engineering and executive construction leadership across commercial towers and civic infrastructure.",
    quote:
      "Great buildings aren't won in marketing meetings—they're earned in accurate soil reports, disciplined steel schedules, and crews who go home safely every evening.",
    credentials: "M.S. Structural Engineering, UT Austin · Licensed PE #94218",
    image: images.team.marcus,
  },
  {
    id: "elena-alvarez",
    name: "Elena Alvarez, AIA",
    role: "Chief Architect",
    bio: "Leads our Design-Build studio, specializing in mass-timber commercial spaces and net-zero residential architecture.",
    image: images.team.elena,
  },
  {
    id: "raj-patel",
    name: "Raj Patel, PE",
    role: "Director of Civil Infrastructure",
    bio: "Oversees municipal bridge spans, deep foundation engineering, and seismic retrofitting across the Pacific Northwest.",
    image: images.team.raj,
  },
  {
    id: "claire-bennett",
    name: "Claire Bennett",
    role: "VP of Pre-Construction",
    bio: "Directs cost estimating, value engineering, and open-book subcontractor procurement for fixed-price contracts.",
    image: images.team.claire,
  },
  {
    id: "tomas-lindqvist",
    name: "Tomas Lindqvist",
    role: "Senior Site Superintendent",
    bio: "Coordinates daily field crews, crane logistics, and critical-path scheduling on high-rise and industrial sites.",
    image: images.team.tomas,
  },
  {
    id: "nadia-okafor",
    name: "Nadia Okafor, CSP",
    role: "Safety & LEED Director",
    bio: "Leads OSHA-30 site safety compliance and sustainable LEED Gold/Platinum commissioning across all active builds.",
    image: images.team.nadia,
  },
];

export const founder = team[0];
