/** Local dummy images under /public/images */
const img = (name) => `/images/${name}.svg`;

export const images = {
  hero: img("hero"),
  about: img("about"),
  commercial: img("commercial"),
  residential: img("residential"),
  infrastructure: img("infrastructure"),
  industrial: img("industrial"),
  designBuild: img("design-build"),
  renovation: img("renovation"),
  projects: {
    meridian: img("project-meridian"),
    meridianLobby: img("project-meridian-lobby"),
    curtainWall: img("project-curtain-wall"),
    plaza: img("project-plaza"),
    harborview: img("project-harborview"),
    oakridge: img("project-oakridge"),
    lonestar: img("project-lonestar"),
    westgate: img("project-westgate"),
    cedar: img("project-cedar"),
  },
  team: {
    marcus: img("team-marcus"),
    elena: img("team-elena"),
    raj: img("team-raj"),
    claire: img("team-claire"),
    tomas: img("team-tomas"),
    nadia: img("team-nadia"),
  },
  testimonials: {
    elena: img("client-elena"),
    david: img("client-david"),
    sarah: img("client-sarah"),
    robert: img("client-robert"),
  },
};
