// Replace the sample copy and stock photographs here when the studio work is ready.
const name = 'Sara Sousa';
const discipline = 'Design de Comunicação';

export const studio = {
  name,
  discipline,
  designer: 'Sara',
  email: '',
  profile: [
    ['Name', name],
    ['Discipline', discipline, 'pt'],
    ['Areas of practice', 'Visual identity, editorial & art direction'],
    ['Favourite medium', 'Paper & ink'],
    ['Inspired by', 'Everyday ephemera'],
    ['Currently collecting', 'Printed matter, petals & postcards'],
  ] as const,
  about: [
    'I’m Sara Sousa. I work in communication design and love expressive type, old printed matter and unexpected colours.',
    'My ideas tend to start on paper. A photograph, a scribbled word, a scrap of colour. From there, I build visual identities and editorial pieces with a character of their own.',
  ],
  practice: ['Visual identities', 'Editorial design', 'Art direction'],
  materials: ['Typography', 'Photography', 'Print & collage'],
};

export const photographs = {
  portrait: {
    file: 'fashion-study', title: 'Portrait study',
    alt: 'Side-lit portrait of a woman wearing a ruffled ivory blouse.',
    width: 820, height: 1230,
  },
  window: {
    file: 'window-study', title: 'Window light',
    alt: 'A woman in a white shirt beside an open window, photographed in black and white.',
    width: 860, height: 1290,
  },
  flower: {
    file: 'anthurium', title: 'Anthurium',
    alt: 'A coral anthurium on a slender stem against a pink background.',
    width: 1080, height: 1620,
  },
  walls: {
    file: 'red-walls', title: 'Colour blocks',
    alt: 'Sunlit terracotta walls rise in steps against a deep blue sky.',
    width: 1450, height: 965,
  },
  print: {
    file: 'print-spread', title: 'Printed matter',
    alt: 'An open fashion magazine beside dried grasses on a pale tabletop.',
    width: 1080, height: 1620,
  },
  record: {
    file: 'red-vinyl', title: 'Red rotation',
    alt: 'A scarlet vinyl record catches the light on a dark turntable.',
    width: 1080, height: 1620,
  },
  pears: {
    file: 'pear-study', title: 'Pear study',
    alt: 'Four pear halves cast long shadows across a sage-green ceramic plate.',
    width: 1120, height: 1493,
  },
  mirror: {
    file: 'mirror-study', title: 'Reflected forms',
    alt: 'White vessels and a slender flower stem reflect in two circular mirrors.',
    width: 1080, height: 1620,
  },
};

export type Photograph = (typeof photographs)[keyof typeof photographs];
export const imagePath = (photo: Photograph) => `/images/stock/${photo.file}.webp`;

export const gallery = [
  photographs.flower, photographs.walls, photographs.mirror,
  photographs.print, photographs.pears, photographs.record,
];

export const projects = [
  {
    slug: 'fleur-forme', title: 'Fleur Forme', discipline: 'Visual identity',
    description: 'A botanical identity built around the sculptural shape of a single flower.',
    note: 'The palette starts with the blush of an anthurium and the green of cut fruit. An expressive wordmark and generous margins carry those colours from a small florist’s card to a full-size poster.',
    cover: photographs.flower, companion: photographs.pears,
  },
  {
    slug: 'offprint', title: 'Offprint', discipline: 'Editorial design',
    description: 'An independent print journal about images, objects and the space between them.',
    note: 'A spare typographic grid gives the photography room to breathe. Close crops, small captions and changes in scale set the pace from one spread to the next.',
    cover: photographs.print, companion: photographs.mirror,
  },
  {
    slug: 'side-a', title: 'Side A', discipline: 'Art direction',
    description: 'A sleeve and poster design that takes its colour and rhythm from a spinning record.',
    note: 'A saturated red runs through the sleeve, poster and label. Cropped circles and a closely set title echo the movement of vinyl on a turntable.',
    cover: photographs.record, companion: photographs.walls,
  },
];

export type Project = (typeof projects)[number];
