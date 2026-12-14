const license = {
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  modifications:
    "Resized to 640 and 1,440 pixels wide, compressed as WebP and stripped of embedded metadata. Full frame retained.",
  verified: true,
};
const inle = {
  photographer: "Philip Nalangan",
  date: "2012-09-18",
  location: "Inle Lake, Myanmar",
  textileType:
    "Categorized on Commons as lotus weaving. Exact fibre composition unconfirmed.",
};
export const mediaCredits = [
  {
    ...license,
    id: "hand-weaving-in-myanmar",
    title: "Hand-weaving in Myanmar",
    photographer: "AVATRAVA",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Hand-weaving_in_Myanmar.jpg",
    date: "2024-03-21",
    location: "Myanmar",
    textileType: "Fibre unspecified",
    alt: "A weaver wearing glasses holds a cord and guides threads at a wooden loom.",
    height: 960,
  },
  {
    ...license,
    ...inle,
    id: "weaving-inle-4",
    title: "Weaving Inle 4",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Weaving_Inle_4.jpg",
    alt: "A weaver working at a wide wooden loom with blue and purple striped cloth.",
    height: 964,
  },
  {
    ...license,
    ...inle,
    id: "weaving-inle-1",
    title: "Weaving Inle 1",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Weaving_Inle_1.jpg",
    alt: "A weaver seen through the wooden bars and suspended cords of a loom.",
    height: 940,
  },
  {
    ...license,
    id: "traditional-textile-work",
    title: "Traditional textile work",
    photographer: "Mg Myo Minn Aung",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Traditional_textile_work.jpg",
    date: "2023-12-27",
    location: "Inle region, Myanmar",
    textileType: "Fibre unspecified",
    alt: "Boats alongside blue, yellow, green and red lengths of cloth reflected in the lake.",
    height: 1080,
  },
].map((item) => ({
  ...item,
  localPath: "images/" + item.id + "-1440.webp",
  smallPath: "images/" + item.id + "-640.webp",
}));
export const videos = ["knhXQdmseXs", "8qSS44OZ2-U", "--toxFDWLsM"];
