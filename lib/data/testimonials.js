import { images } from "./images";

export const testimonials = [
  {
    id: "elena-rostova",
    quote:
      "GS Group delivered our 18-story headquarters three weeks ahead of lease-up and 1.8% under the guaranteed maximum price. Their weekly open-book cost reports gave our board complete confidence.",
    name: "Elena Rostova",
    role: "VP Development, Meridian Properties · Austin, TX",
    project: "Meridian Civic Tower",
    rating: 5,
    image: images.testimonials.elena,
  },
  {
    id: "david-chen",
    quote:
      "Their civil engineering crew coordinated nightly bridge closures and precast girder placement with zero disruption to morning commuter rail. Safety compliance on site was exemplary.",
    name: "David Chen",
    role: "Director, Pacific Transit Authority · Seattle, WA",
    project: "Harborview Viaduct",
    rating: 5,
    image: images.testimonials.david,
  },
  {
    id: "sarah-jenkins",
    quote:
      "Using 3D BIM clash detection before breaking ground eliminated every MEP conflict on our 140-unit mixed-use block. We passed city occupancy inspection on the first walkthrough.",
    name: "Sarah Jenkins",
    role: "Managing Partner, Oakridge Group · Denver, CO",
    project: "Oakridge Commons",
    rating: 5,
    image: images.testimonials.sarah,
  },
  {
    id: "robert-hale",
    quote:
      "GS Group poured 320,000 square feet of laser-screeded super-flat warehouse slab on a tight 7-month schedule. Their field superintendent solved drainage grading issues in 48 hours.",
    name: "Robert Hale",
    role: "COO, Lone Star Distribution · Dallas, TX",
    project: "Lone Star Logistics Hub",
    rating: 5,
    image: images.testimonials.robert,
  },
];

export const homeTestimonials = testimonials.slice(0, 2);
