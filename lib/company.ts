export const PHONE_DISPLAY = "770.664.0763";
export const PHONE_TEL = "+17706640763";
export const EMAIL = "info@lawnsprinklers.net";
export const ADDRESS_LINES = ["155 Anderson Rd", "Alpharetta, GA 30004"];
export const FACEBOOK = "https://www.facebook.com/profile.php?id=61565745890285";
export const INSTAGRAM = "https://instagram.com/aquatronirrigation";

export const SMS_DISCLOSURE =
  "Aquatron Irrigation will only text you if we need to get in touch about an inquiry you made to us, if you ask us to text message you, or if you initiate a text message conversation. We are required to make this disclosure: By opting-in to our text messages, you agree to receive recurring messages from Aquatron Irrigation, Inc. Message and data rates may apply. Message frequency depends on your interactions and preferences. Reply STOP to opt-out of future messages or HELP for more information.";

export const COMPANY_BLURB =
  "Aquatron Irrigation specializes in irrigation installation and service, both commercial and residential. We have been in business in metro Atlanta since 1985. We install irrigation using trenchers, vibratory plowing, and hand digging. We also have a full maintenance team who can service and repair any irrigation system, large or small, old or newer. We will work with you to meet your irrigation needs and preferences.";

export const STATES = [
  "Alabama",
  "Alaska",
  "American Samoa",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "District of Columbia",
  "Florida",
  "Georgia",
  "Guam",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Northern Mariana Islands",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Puerto Rico",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "U.S. Virgin Islands",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
  "Armed Forces Americas",
  "Armed Forces Europe",
  "Armed Forces Pacific",
] as const;

export const CITIES = [
  "Alpharetta",
  "Atlanta",
  "Brookhaven",
  "Buckhead",
  "Buford",
  "Canton",
  "Chastain Park",
  "Cumming",
  "Dacula",
  "Dahlonega",
  "Dawsonville",
  "Duluth",
  "Dunwoody",
  "East Chastain Park",
  "East Cobb",
  "Flowery Branch",
  "Free Home",
  "Gainesville",
  "Holly Springs",
  "Johns Creek",
  "Lawrenceville",
  "Marietta",
  "Milton",
  "Norcross",
  "North Brookhaven",
  "Roswell",
  "Sandy Springs",
  "Suwanee",
  "Vinings",
  "Woodstock",
];

export const ZIPS = [
  "30004",
  "30005",
  "30009",
  "30019",
  "30022",
  "30024",
  "30028",
  "30040",
  "30041",
  "30043",
  "30044",
  "30046",
  "30062",
  "30066",
  "30067",
  "30068",
  "30071",
  "30075",
  "30076",
  "30092",
  "30093",
  "30096",
  "30097",
  "30107",
  "30114",
  "30115",
  "30188",
  "30189",
  "30305",
  "30306",
  "30309",
  "30318",
  "30319",
  "30324",
  "30326",
  "30327",
  "30328",
  "30329",
  "30338",
  "30339",
  "30340",
  "30341",
  "30342",
  "30345",
  "30346",
  "30350",
  "30360",
  "30501",
  "30504",
  "30506",
  "30507",
  "30517",
  "30518",
  "30519",
  "30533",
  "30534",
  "30542",
];

export const PHOTOS = {
  van: "https://lawnsprinklers.net/wp-content/uploads/2024/10/Service-Van-lettering-20210819-3-Copy.jpeg",
  lighting: "https://lawnsprinklers.net/wp-content/uploads/2024/10/Outdoor-Lighting-on-Brick-House.jpg",
  craig: "https://lawnsprinklers.net/wp-content/uploads/2019/01/Craig-1.jpg",
  craigWide: "https://lawnsprinklers.net/wp-content/uploads/2019/01/Craig-2.jpg",
};

export const ASSOCIATIONS = [
  {
    src: "https://aquatronirrigation.com/wp-content/uploads/2019/01/ia-logo-2-150x150.png",
    alt: "Irrigation Association",
  },
  {
    src: "https://aquatronirrigation.com/wp-content/uploads/2019/01/rain-bird-logo-150x150.png",
    alt: "Rain Bird",
  },
  {
    src: "https://aquatronirrigation.com/wp-content/uploads/2019/01/water-sense-150x150.png",
    alt: "WaterSense",
  },
  {
    src: "https://aquatronirrigation.com/wp-content/uploads/2019/01/ggia-logo-150x150.png",
    alt: "GGIA",
  },
  {
    src: "https://aquatronirrigation.com/wp-content/uploads/2019/01/bbb-logo-2-150x150.png",
    alt: "BBB",
  },
  {
    src: "https://lawnsprinklers.net/wp-content/uploads/2018/11/selectcontractor_lg-e1546450542736.png",
    alt: "Rain Bird Select Contractor",
  },
  {
    src: "https://lawnsprinklers.net/wp-content/uploads/2018/11/WS_partnerlogo_big-e1546450562925.jpg",
    alt: "WaterSense partner",
  },
];

export type NavItem = {
  href: string;
  label: string;
  overview?: string;
  children?: { href: string; label: string }[];
};

export const NAV: NavItem[] = [
  {
    href: "/services",
    label: "Services",
    overview: "All services",
    children: [
      { href: "/services/irrigation", label: "Irrigation" },
      { href: "/services/landscape-lighting", label: "Landscape lighting" },
      { href: "/services/drainage", label: "Drainage" },
      { href: "/services/winterization", label: "Winterization" },
      { href: "/services/service-area", label: "Service area" },
    ],
  },
  {
    href: "/irrigation",
    label: "About us",
    overview: "About Aquatron",
    children: [
      { href: "/irrigation/our-story", label: "Our story" },
      { href: "/the-aquatron-difference", label: "The Aquatron difference" },
      { href: "/irrigation/meet-our-team", label: "Meet our team" },
      { href: "/irrigation/testimonials", label: "Testimonials" },
      { href: "/irrigation/trenching-vs-vibratory-plow", label: "Trenching vs vibratory plow" },
    ],
  },
  {
    href: "/photo-gallery",
    label: "Gallery",
    overview: "All photos",
    children: [
      { href: "/photo-gallery/irrigation", label: "Irrigation photos" },
      { href: "/photo-gallery/lighting", label: "Lighting photos" },
    ],
  },
  {
    href: "/products",
    label: "Products",
    overview: "All products",
    children: [
      { href: "/products/irrigation", label: "Irrigation products" },
      { href: "/products/lighting", label: "Lighting products" },
      { href: "/products/rock-enclosures", label: "Rock enclosures" },
    ],
  },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];
