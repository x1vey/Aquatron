export type Product = {
  name: string;
  image: string;
  spec: string;
};

const upload = (file: string) =>
  `https://aquatronirrigation.com/wp-content/uploads/${file}`;

export const IRRIGATION_PRODUCTS: Product[] = [
  {
    name: "Hydrawise Controller",
    image: upload("2018/11/hydra.jpg"),
    spec: upload("2018/11/Hunter_Hydrawise_Smart_controller.pdf"),
  },
  {
    name: "ESPME WIFI Controller",
    image: upload("2018/11/epsme.jpg"),
    spec: upload("2018/11/ESPME_Wifi1.pdf"),
  },
  {
    name: "Rain Sensor",
    image: upload("2018/12/rain.png"),
    spec: upload("2018/11/Rain_Sensor.pdf"),
  },
  {
    name: "1800 Sprays",
    image: upload("2018/11/1800.jpg"),
    spec: upload("2018/11/1800_Sprays.pdf"),
  },
  {
    name: "5004 Rotor",
    image: upload("2018/11/5004.jpg"),
    spec: upload("2018/11/5004_Rotor.pdf"),
  },
  {
    name: "PGA Valve",
    image: upload("2018/11/PGA.jpg"),
    spec: upload("2018/11/PGA_Valve.pdf"),
  },
  {
    name: "Drip Valve",
    image: upload("2018/11/drip-valve.jpg"),
    spec: upload("2018/11/Drip_Valve.pdf"),
  },
  {
    name: "Dripline",
    image: upload("2018/11/drip.jpg"),
    spec: upload("2018/11/Dripline.pdf"),
  },
];

export const IRRIGATION_MANUFACTURERS = [
  upload("2018/11/NDS.jpg"),
  ...Array.from({ length: 25 }, (_, i) => upload(`2018/11/logo-${i + 1}.jpg`)),
];

export const LIGHTING_PRODUCTS: Product[] = [
  ["12VMultimatic200LED", "image-1.jpg", "12VMultiMatic200LED.pdf"],
  ["TM Pathlight", "image-2.jpg", "TM_Pathlight.pdf"],
  ["CA Pathlight", "image-3.jpg", "CA_Pathlight.pdf"],
  ["RS Uplight", "image-4.jpg", "RS_uplight.pdf"],
  ["NP Uplight", "image-5.jpg", "NP_Uplight.pdf"],
  ["Lancer6", "image-6.jpg", "Lancer6.pdf"],
  ["Illuminator", "image-7.jpg", "Illuminator6.pdf"],
  ["Chancellor", "image-8.jpg", "Chancellor.pdf"],
  ["Camelot", "image-9.jpg", "Camelot.pdf"],
  ["Valor", "image-10.jpg", "ValorC.pdf"],
  ["Guardian", "image-11.jpg", "Guardian.pdf"],
  ["Probe OSM", "image-14.jpg", "ProbeOSM.pdf"],
  ["GA Bulb", "image-12.jpg", "G4_bulb.pdf"],
  ["xBrilliance MR-16", "image-13.jpg", "Brilliance_MR16_Cut_sheet.jpg"],
].map(([name, image, spec]) => ({
  name,
  image: upload(`2018/11/${image}`),
  spec: upload(`2018/11/${spec}`),
}));

export const ROCK_PRODUCTS: Product[] = [
  {
    name: "Dekorra",
    image: upload("2019/01/Dekorra-2.jpg"),
    spec: upload("2018/11/2018_Dekorra_Brochure.pdf"),
  },
];

export const ROCK_MANUFACTURERS = [upload("2018/11/Derorra.jpg")];

function full(path: string) {
  return upload(path).replace(/-\d+x\d+(?=\.)/, "");
}

export const IRRIGATION_GALLERY = [
  "2018/11/h4709_01-2-512x340.jpg",
  "2018/11/MP_Rotator-1-512x340.jpg",
  "2018/11/mpr-002206rt-1-512x340.jpg",
  "2018/12/Irrigation-1-512x340.jpg",
  "2018/12/Irrigation-2-512x340.jpg",
  "2018/12/Irrigation-3-512x340.jpg",
].map(full);

export const LIGHTING_GALLERY = [
  "2018/11/Image_3-512x340.jpg",
  "2018/11/Image_4-480x340.jpg",
  "2018/11/Image_5-512x340.jpg",
  "2018/11/Image_6-512x340.jpg",
  "2018/11/Image_9-480x340.jpg",
  "2018/11/Image_13-512x340.jpg",
  "2018/11/Image_14-480x340.jpg",
  "2018/11/Image_16-512x340.jpg",
  "2018/11/Image_17-512x340.jpg",
  "2018/11/Image_18-512x340.jpg",
  "2018/11/IMG_1399-512x340.jpg",
  "2018/11/IMG_1401-512x340.jpg",
  "2018/11/IMG_1402-480x340.jpg",
  "2018/11/IMG_1404-480x340.jpg",
  "2018/11/IMG_1650-512x340.jpg",
  "2018/11/IMG_1698-480x340.jpg",
  "2018/11/IMG_1700-512x340.jpg",
  "2018/11/IMG_1704-512x340.jpg",
  "2018/11/IMG_1705-480x340.jpg",
  "2018/11/IMG_1764-512x340.jpg",
  "2018/11/IMG_1845-512x340.jpg",
  "2018/11/IMG_1854-512x340.jpg",
  "2018/12/Red-Maple-1-512x340.jpg",
  "2018/12/Red-Maple-512x340.jpg",
  "2019/01/20190125_054007_HDR-512x340.jpg",
  "2019/01/20190123_055302_HDR-e1548770437213-512x340.jpg",
].map(full);

export const TESTIMONIALS = [
  {
    name: "Rob Flanigan",
    quote:
      "Highly recommended! Professional and knowledgeable. Been in the game for a long time. Check em’ out!",
  },
  {
    name: "Christian Smith",
    quote: "What a good group of people to do business with. Reasonable price and very friendly.",
  },
  {
    name: "Robert Goldstein",
    quote:
      "We have been extremely pleased with their prompt attention to our needs but especially to solving problems.",
  },
  {
    name: "Sanjay Mirchandani",
    quote:
      "I had a terrific end-to-end experience with this business. They came out quickly and their team worked expeditiously to quickly fix my issue at reasonable expense.",
  },
  {
    name: "Mike Hendrickson",
    quote:
      "Excellent. Communicated when they would be there, showed up on time, and fixed all my problem",
  },
];
