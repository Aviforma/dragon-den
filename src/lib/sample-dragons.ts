import type { DragonWithOwner } from "./types";

/**
 * SAMPLE DATA. Used when Supabase isn't configured, so the site runs out of the box.
 * Names and personalities come from the mockups; everything else is placeholder copy.
 * Etsy links point to Etsy's home page until real listings exist.
 * Keep supabase/seed.sql in sync if you change these.
 */
export const sampleDragons: DragonWithOwner[] = [
  {
    slug: "ember",
    name: "Ember",
    favoriteSnack: "toasted marshmallows",
    personality: "Shy, brave when it counts",
    description:
      "Ember hatched in a cozy pile of laundry and has been collecting warm things ever since. She hides behind your sleeve at parties but will gladly guard your snacks all night. Her favorite spot is the sunniest windowsill.",
    portraitUrl: null,
    secondPhotoUrl: null,
    palette: { primary: "#B4380F", secondary: "#6B3FA0", detail: "#4A3F38" },
    status: "adopted",
    etsyUrl: null,
    owner: {
      displayName: "Sunny K.",
      bio: "Ember rides in my backpack to every class. She has met two golden retrievers and one very confused cat.",
      photos: [
        { id: "ember-1", url: null, caption: "First day home" },
        { id: "ember-2", url: null, caption: "Guarding the popcorn" },
        { id: "ember-3", url: null, caption: "Windowsill nap" },
      ],
    },
  },
  {
    slug: "moss",
    name: "Moss",
    favoriteSnack: "rain-washed clover",
    personality: "Sleepy, loves puddles",
    description:
      "Moss naps through most of the morning and wakes up the moment it starts to rain. He believes every puddle is a tiny lake worth exploring. He is very gentle and will share his blanket with anyone.",
    portraitUrl: null,
    secondPhotoUrl: null,
    palette: { primary: "#2F6B3A", secondary: "#5A4B8A", detail: "#3B4A3E" },
    status: "available",
    etsyUrl: "https://www.etsy.com/",
    owner: null,
  },
  {
    slug: "pip",
    name: "Pip",
    favoriteSnack: "popcorn, one kernel at a time",
    personality: "Chaotic, tiny, loud",
    description:
      "Pip is the smallest dragon in the den and makes sure everyone knows she is there. She has never met a shoelace she didn't want to untie. Underneath the noise is a very loyal friend.",
    portraitUrl: null,
    secondPhotoUrl: null,
    palette: { primary: "#B0234F", secondary: "#1F6680", detail: "#4A3640" },
    status: "adopted",
    etsyUrl: null,
    owner: {
      displayName: "PipsPerson",
      bio: "Pip sits on my desk and supervises my homework. Mostly she supervises snack breaks.",
      photos: [{ id: "pip-1", url: null, caption: "Desk supervisor" }],
    },
  },
  {
    slug: "nimbus",
    name: "Nimbus",
    favoriteSnack: "vanilla cloud cookies",
    personality: "Dreamy cloud-watcher",
    description:
      "Nimbus spends long afternoons naming the shapes in the clouds. He is sure one of them looked exactly like him. He hums quietly when he is happy, which is most of the time.",
    portraitUrl: null,
    secondPhotoUrl: null,
    palette: { primary: "#2E5C8A", secondary: "#6B3FA0", detail: "#3A4250" },
    status: "available",
    etsyUrl: "https://www.etsy.com/",
    owner: null,
  },
  {
    slug: "saffron",
    name: "Saffron",
    favoriteSnack: "honey toast",
    personality: "Bossy but generous",
    description:
      "Saffron runs the den with a firm paw and a soft heart. She decides who sits where and who gets the last cookie. Somehow, everyone always ends up with exactly what they wanted.",
    portraitUrl: null,
    secondPhotoUrl: null,
    palette: { primary: "#8F4A00", secondary: "#A0306B", detail: "#4A3A2A" },
    status: "adopted",
    etsyUrl: null,
    // Adopted, but the owner's bio hasn't been approved yet, so nothing shows publicly.
    owner: null,
  },
  {
    slug: "juniper",
    name: "Juniper",
    favoriteSnack: "blueberries",
    personality: "Curious, collects pebbles",
    description:
      "Juniper never goes on a walk without coming back with a pocketful of pebbles. Each one has a name and a story. She is looking for a human who doesn't mind a few rocks in the laundry.",
    portraitUrl: null,
    secondPhotoUrl: null,
    palette: { primary: "#1E6B6B", secondary: "#7A3E8F", detail: "#36433F" },
    status: "available",
    etsyUrl: "https://www.etsy.com/",
    owner: null,
  },
];
