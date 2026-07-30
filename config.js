/* =========================================================================
   LEVELUP 24/7 SMART GYM — CONCEPT SITE CONFIG
   -------------------------------------------------------------------------
   Design concept prepared by The Switchboard Company.
   Every editable value lives here. The booking buttons currently open an
   in-page preview scheduler; going live means dropping in the real booking
   URL and nothing else on the site has to change.
   ========================================================================= */

window.SITE_CONFIG = {

  brand: {
    name: "LevelUP 24/7 Smart Gym",
    shortName: "LSG",
    tagline: "A 24/7 Smart Gym in Avon",
  },

  contact: {
    venueName: "LevelUP 24/7 Smart Gym",
    address: "60 Market St #140, Avon, CT 06001",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=LevelUP+24/7+Smart+Gym+Avon+CT",
    phone: "",
    phoneHref: "tel:",
    email: "rob@levelupgym.fitness",
  },

  booking: {
    court: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.levelup-smart-gym.example/schedule",
      title: "Ask About Membership",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free day pass", "meta": "Come try it"}, {"name": "Tour the gym", "meta": "15 min \u00b7 walkthrough"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "rob@levelupgym.fitness",
        subject: "Ask About Membership",
        body: "Hi LevelUP 24/7 Smart Gym,\n\nI'd like to book. Here are my details:\n\n- Name:\n- Adult or junior:\n- Level:\n- Preferred days & times:\n\nThank you!",
      },
    },

    ai: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.levelup-smart-gym.example/schedule",
      title: "The Equipment",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free day pass", "meta": "Come try it"}, {"name": "Tour the gym", "meta": "15 min \u00b7 walkthrough"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "rob@levelupgym.fitness",
        subject: "The Equipment",
        body: "Hi,\n\nI'd like to register for The Equipment.\n\nThank you!",
      },
    },

    scan: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.levelup-smart-gym.example/schedule",
      title: "Book a Scan",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free day pass", "meta": "Come try it"}, {"name": "Tour the gym", "meta": "15 min \u00b7 walkthrough"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "rob@levelupgym.fitness",
        subject: "Book a Scan",
        body: "Hi,\n\nI'd like to register for Book a Scan.\n\nThank you!",
      },
    },

    pt: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.levelup-smart-gym.example/schedule",
      title: "Add Training",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free day pass", "meta": "Come try it"}, {"name": "Tour the gym", "meta": "15 min \u00b7 walkthrough"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "rob@levelupgym.fitness",
        subject: "Add Training",
        body: "Hi,\n\nI'd like to register for Add Training.\n\nThank you!",
      },
    },

    secondary: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.levelup-smart-gym.example/schedule",
      title: "Veteran Owned",
      subtitle: "Opened July 2024, with a thirty day money back guarantee and discounts for military, teachers and students.",
      services: [{"name": "Free day pass", "meta": "Come try it"}, {"name": "Tour the gym", "meta": "15 min \u00b7 walkthrough"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "rob@levelupgym.fitness",
        subject: "Veteran Owned",
        body: "Hi LevelUP 24/7 Smart Gym,\n\nI'm interested in Veteran Owned.\n\nThank you!",
      },
    },
  },
};
