// Replace the sample copy and stock photographs here when the studio work is ready.
const name = "Sara Sousa";

export const studio = {
  name,
  designer: "Sara",
  email: "sarafiliparodrigues.s@gmail.com",
  intro:
    "Communication Designer focused on visual storytelling, digital experiences and visual identities.",
  about: [
    "Hi! I'm Sara, a Communication Designer based in Lisbon, passionate about creating, experimenting and bringing ideas to life through design.",
    "Beyond graphic design, I enjoy all things arts and crafts, DIY projects and discovering new creative techniques.",
    "I'm always eager to learn, explore new ideas and develop my skills, approaching every project with curiosity, creativity and a personal touch.",
  ],
  practice: [
    "graphic design",
    "social media",
    "branding",
    "art direction",
    "mixed media",
    "illustration",
    "editorial",
  ],
};

export const photographs = {
  flower: {
    file: "anthurium",
    title: "Anthurium",
    alt: "A coral anthurium on a slender stem against a pink background.",
    width: 1080,
    height: 1620,
  },
  walls: {
    file: "red-walls",
    title: "Colour blocks",
    alt: "Sunlit terracotta walls rise in steps against a deep blue sky.",
    width: 1450,
    height: 965,
  },
  print: {
    file: "print-spread",
    title: "Printed matter",
    alt: "An open fashion magazine beside dried grasses on a pale tabletop.",
    width: 1080,
    height: 1620,
  },
  record: {
    file: "red-vinyl",
    title: "Red rotation",
    alt: "A scarlet vinyl record catches the light on a dark turntable.",
    width: 1080,
    height: 1620,
  },
  pears: {
    file: "pear-study",
    title: "Pear study",
    alt: "Four pear halves cast long shadows across a sage-green ceramic plate.",
    width: 1120,
    height: 1493,
  },
  mirror: {
    file: "mirror-study",
    title: "Reflected forms",
    alt: "White vessels and a slender flower stem reflect in two circular mirrors.",
    width: 1080,
    height: 1620,
  },
};

export type Photograph = (typeof photographs)[keyof typeof photographs];
export const imagePath = (photo: Photograph) =>
  `${import.meta.env.BASE_URL}/images/stock/${photo.file}.webp`;

export const pinboard = [
  photographs.flower,
  photographs.walls,
  photographs.mirror,
  photographs.print,
  photographs.pears,
  photographs.record,
];

export const projects = [
  {
    slug: "fleur-forme",
    title: "Fleur Forme",
    discipline: "Visual identity",
    description:
      "A botanical identity built around the sculptural shape of a single flower.",
    note: "The palette starts with the blush of an anthurium and the green of cut fruit. An expressive wordmark and generous margins carry those colours from a small florist’s card to a full-size poster.",
    cover: photographs.flower,
    companion: photographs.pears,
  },
  {
    slug: "offprint",
    title: "Offprint",
    discipline: "Editorial design",
    description:
      "An independent print journal about images, objects and the space between them.",
    note: "A spare typographic grid gives the photography room to breathe. Close crops, small captions and changes in scale set the pace from one spread to the next.",
    cover: photographs.print,
    companion: photographs.mirror,
  },
  {
    slug: "side-a",
    title: "Side A",
    discipline: "Art direction",
    description:
      "A sleeve and poster design that takes its colour and rhythm from a spinning record.",
    note: "A saturated red runs through the sleeve, poster and label. Cropped circles and a closely set title echo the movement of vinyl on a turntable.",
    cover: photographs.record,
    companion: photographs.walls,
  },
];

export type Project = (typeof projects)[number];
