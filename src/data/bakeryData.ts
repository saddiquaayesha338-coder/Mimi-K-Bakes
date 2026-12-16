export interface CupcakeFlavour {
  id: string;
  name: string;
  description: string;
  category: "Signature" | "Chocolate" | "Fruit & Spice";
  photoUrl?: string;
  photoPosition?: string;
  accentTone: string;
  frostingTone: string;
  spongeTone: string;
  garnish: "chips" | "duo" | "berry" | "caramel" | "cocoa";
}

export interface BoxPricingTier {
  id: string;
  title: string;
  price: number;
  summary: string;
  maxFlavours: number;
  badgeText?: string;
  isCustom?: boolean;
  isCakePops?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  objectPosition: string;
}

export interface TestimonialPlaceholder {
  id: string;
  quote: string;
  author: string;
  occasion: string;
  placeholderNote: string;
}

export const BRAND_ASSETS = {
  heroCupcakes: "/src/assets/images/hero_gourmet_cupcakes_1797438848395.jpg",
  editorialStory: "/src/assets/images/editorial_bakery_story_1797438846184.jpg",
  giftBoxes: "/src/assets/images/cupcake_gift_boxes_1797438850150.jpg",
  roasteryHero: "/src/assets/images/coffee_roastery_hero_1797438847347.jpg",
  instagramLogo:
    "/assets/aistudio/Screenshot_2026-12-14-01-04-07-764_com.instagram.android_a11bed3c.jpg",
  cakePops:
    "/assets/aistudio/Screenshot_2026-12-14-01-09-17-776_com.instagram.android_77a02ba9.jpg",
  customCongratsBox:
    "/assets/aistudio/Screenshot_2026-12-14-01-08-38-006_com.instagram.android_fc0d2f86.jpg",
  customFloralBox:
    "/assets/aistudio/Screenshot_2026-12-14-01-09-27-310_com.instagram.android_176220fe.jpg",
  menuCardReference:
    "/assets/aistudio/Screenshot_2026-12-14-01-03-05-593_com.instagram.android_32a0ccbf.jpg",
  pricingCardReference:
    "/assets/aistudio/Screenshot_2026-12-14-01-03-10-974_com.instagram.android_b395dbe0.jpg",
};

export const INSTAGRAM_URL = "https://www.instagram.com/mimi.k.bakes/";
export const WHATSAPP_BASE_URL = "https://wa.me/61400000000";

export const CUPCAKE_FLAVOURS: CupcakeFlavour[] = [
  {
    id: "biscoff",
    name: "Biscoff",
    description:
      "Vanilla cupcake topped with creamy Biscoff buttercream and Biscoff crumble.",
    category: "Signature",
    photoUrl:
      "/assets/aistudio/Screenshot_2026-12-14-01-09-46-140_com.instagram.android_f2d45f3a.jpg",
    photoPosition: "50% 49%",
    accentTone: "#B99A7B",
    frostingTone: "#E5D5C1",
    spongeTone: "#D8BA94",
    garnish: "caramel",
  },
  {
    id: "chocolate-chip-cookie-dough",
    name: "Chocolate Chip Cookie Dough",
    description:
      "Vanilla cupcake with edible cookie dough, chocolate chips and cookie dough.",
    category: "Signature",
    accentTone: "#76513B",
    frostingTone: "#F2E6D5",
    spongeTone: "#E0C49E",
    garnish: "chips",
  },
  {
    id: "kinder",
    name: "Kinder",
    description:
      "Rich chocolate cupcake with smooth Kinder buttercream and Kinder pieces.",
    category: "Chocolate",
    photoUrl:
      "/assets/aistudio/Screenshot_2026-12-14-01-09-33-429_com.instagram.android_6f44d067.jpg",
    photoPosition: "50% 45%",
    accentTone: "#76513B",
    frostingTone: "#EADBC6",
    spongeTone: "#4D3122",
    garnish: "chips",
  },
  {
    id: "red-velvet",
    name: "Red Velvet",
    description:
      "Classic red velvet cupcake with smooth cream cheese frosting.",
    category: "Signature",
    photoUrl:
      "/assets/aistudio/Screenshot_2026-12-14-01-08-46-871_com.instagram.android_988a6294.jpg",
    photoPosition: "50% 44%",
    accentTone: "#76513B",
    frostingTone: "#F5EFE5",
    spongeTone: "#7A2D2A",
    garnish: "cocoa",
  },
  {
    id: "strawberry-and-cream",
    name: "Strawberry and Cream",
    description:
      "Strawberry cupcake with fresh strawberry compote, topped with vanilla cream.",
    category: "Fruit & Spice",
    photoUrl:
      "/assets/aistudio/Screenshot_2026-12-14-01-09-23-067_com.instagram.android_bea521b6.jpg",
    photoPosition: "50% 46%",
    accentTone: "#B99A7B",
    frostingTone: "#F5EFE5",
    spongeTone: "#E7C5BC",
    garnish: "berry",
  },
  {
    id: "salted-caramel",
    name: "Salted Caramel",
    description:
      "Vanilla cupcake with rich salted caramel buttercream and a caramel drizzle.",
    category: "Signature",
    photoUrl:
      "/assets/aistudio/Screenshot_2026-12-14-01-09-02-490_com.instagram.android_48f06ac5.jpg",
    photoPosition: "50% 46%",
    accentTone: "#B99A7B",
    frostingTone: "#EFE0C8",
    spongeTone: "#DFC39B",
    garnish: "caramel",
  },
  {
    id: "dubai-chocolate",
    name: "Dubai Chocolate",
    description:
      "Chocolate cupcake with a luxurious pistachio filling and silky chocolate buttercream.",
    category: "Chocolate",
    photoUrl:
      "/assets/aistudio/Screenshot_2026-12-14-01-08-28-667_com.instagram.android_242c81b5.jpg",
    photoPosition: "50% 44%",
    accentTone: "#76513B",
    frostingTone: "#8D674C",
    spongeTone: "#382419",
    garnish: "cocoa",
  },
  {
    id: "chocolate-vanilla",
    name: "Chocolate Vanilla",
    description:
      "A classic duo of moist chocolate cupcake and vanilla buttercream (or vice versa).",
    category: "Chocolate",
    accentTone: "#76513B",
    frostingTone: "#EFE2CE",
    spongeTone: "#4B2F20",
    garnish: "duo",
  },
  {
    id: "raspberry",
    name: "Raspberry",
    description:
      "Zesty cupcake with raspberry compote, topped with raspberry buttercream.",
    category: "Fruit & Spice",
    accentTone: "#B99A7B",
    frostingTone: "#E4C5BF",
    spongeTone: "#E8D5BC",
    garnish: "berry",
  },
  {
    id: "sticky-date",
    name: "Sticky Date",
    description:
      "Moist date cupcake with a rich butterscotch sauce and creamy vanilla buttercream.",
    category: "Fruit & Spice",
    accentTone: "#76513B",
    frostingTone: "#EFE3CF",
    spongeTone: "#6F462E",
    garnish: "caramel",
  },
  {
    id: "choc-brownie",
    name: "Choc Brownie",
    description:
      "Chocolate cupcake with fudgy brownie pieces and rich chocolate buttercream.",
    category: "Chocolate",
    photoUrl:
      "/assets/aistudio/Screenshot_2026-12-14-01-08-58-154_com.instagram.android_7fc99cd1.jpg",
    photoPosition: "50% 42%",
    accentTone: "#382419",
    frostingTone: "#76513B",
    spongeTone: "#382419",
    garnish: "chips",
  },
  {
    id: "apple-pie",
    name: "Apple Pie",
    description:
      "Spiced vanilla cupcake with cinnamon apple compote and crumble topping.",
    category: "Fruit & Spice",
    photoUrl:
      "/assets/aistudio/Screenshot_2026-12-14-01-09-13-748_com.instagram.android_42388640.jpg",
    photoPosition: "50% 50%",
    accentTone: "#B99A7B",
    frostingTone: "#F1E3CD",
    spongeTone: "#D7B489",
    garnish: "caramel",
  },
  {
    id: "cookies-and-cream",
    name: "Cookies and Cream",
    description:
      "Vanilla cupcake with cookies and cream buttercream and crushed cookies.",
    category: "Signature",
    photoUrl:
      "/assets/aistudio/Screenshot_2026-12-14-01-08-42-479_com.instagram.android_3fc129c2.jpg",
    photoPosition: "50% 41%",
    accentTone: "#382419",
    frostingTone: "#EAE0D0",
    spongeTone: "#DFC9A8",
    garnish: "chips",
  },
  {
    id: "tiramisu",
    name: "Tiramisu",
    description:
      "Coffee-infused cupcake with mascarpone cream and a dusting of cocoa.",
    category: "Signature",
    accentTone: "#76513B",
    frostingTone: "#F4EBDD",
    spongeTone: "#9A7454",
    garnish: "cocoa",
  },
];

export const OFFICIAL_PRICING: BoxPricingTier[] = [
  {
    id: "box-4",
    title: "Box of 4 cupcakes",
    price: 20,
    summary: "Four freshly baked cupcakes in our signature ivory presentation box.",
    maxFlavours: 1,
  },
  {
    id: "box-6",
    title: "Box of 6 cupcakes",
    price: 30,
    summary: "Six handcrafted cupcakes tailored to intimate gatherings and gifting.",
    maxFlavours: 1,
  },
  {
    id: "box-12",
    title: "Box of 12 cupcakes",
    price: 60,
    summary: "Twelve signature cupcakes finished to order in a classic gift box.",
    maxFlavours: 1,
  },
  {
    id: "box-12-custom",
    title: "Box of 12 with decoration or custom design",
    price: 85,
    summary:
      "Bespoke buttercream florals, personalised fondant plaques, colour palettes, or custom celebration themes.",
    maxFlavours: 2,
    badgeText: "Custom Atelier",
    isCustom: true,
  },
  {
    id: "box-12-mixed",
    title: "Mixed flavour box of 12",
    price: 70,
    summary:
      "A box can contain 2 different flavours only (from the available flavour list). Box of 12 only.",
    maxFlavours: 2,
    badgeText: "Max 2 flavours · Box of 12 only",
  },
  {
    id: "box-25-cakepops",
    title: "Box of 25 cake pops",
    price: 25,
    summary:
      "Twenty-five hand-dipped white chocolate cake pops finished with fine drizzle or golden sugar pearls.",
    maxFlavours: 1,
    isCakePops: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-ferrero",
    title: "Ferrero Rocher Feature",
    caption: "Hazelnut chocolate buttercream crowned with whole Ferrero Rocher.",
    imageUrl:
      "/assets/aistudio/Screenshot_2026-12-14-01-08-17-921_com.instagram.android_1c80c687.jpg",
    objectPosition: "50% 45%",
  },
  {
    id: "gal-dubai",
    title: "Dubai Chocolate Crunch",
    caption: "Roasted pistachio kataifi crunch paired with chocolate buttercream.",
    imageUrl:
      "/assets/aistudio/Screenshot_2026-12-14-01-08-24-798_com.instagram.android_4670b75b.jpg",
    objectPosition: "50% 45%",
  },
  {
    id: "gal-banana-pecan",
    title: "Banana Pecan Bliss",
    caption: "Toasted pecan crumble over warm spiced banana sponge.",
    imageUrl:
      "/assets/aistudio/Screenshot_2026-12-14-01-09-49-646_com.instagram.android_77d9a8a9.jpg",
    objectPosition: "50% 52%",
  },
  {
    id: "gal-apple-process",
    title: "Apple Pie Kitchen Prep",
    caption: "Hand-piped buttercream nests filled with house cinnamon apple compote.",
    imageUrl:
      "/assets/aistudio/Screenshot_2026-12-14-01-09-06-592_com.instagram.android_fa4d45e5.jpg",
    objectPosition: "50% 43%",
  },
  {
    id: "gal-pickup-mix",
    title: "Red Velvet & Choc Brownie",
    caption: "Custom pickup box pairing rich red velvet with brownie-topped chocolate.",
    imageUrl:
      "/assets/aistudio/Screenshot_2026-12-14-01-08-52-769_com.instagram.android_b89cbcf8.jpg",
    objectPosition: "50% 35%",
  },
  {
    id: "gal-congrats",
    title: "Congratulations Flower Box",
    caption: "Hand-piped peach buttercream roses with stamped fondant plaque.",
    imageUrl:
      "/assets/aistudio/Screenshot_2026-12-14-01-08-38-006_com.instagram.android_fc0d2f86.jpg",
    objectPosition: "50% 42%",
  },
];

export const TESTIMONIAL_PLACEHOLDERS: TestimonialPlaceholder[] = [
  {
    id: "t-1",
    quote:
      "The custom floral box of twelve was the centrepiece of our afternoon tea. Every sponge was delicate, fragrant, and balanced—not overly sweet.",
    author: "Placeholder Customer Name 01",
    occasion: "Sydney Bridal Shower · Box of 12 Custom Design",
    placeholderNote: "Placeholder testimonial — replace with verified @mimi.k.bakes review",
  },
  {
    id: "t-2",
    quote:
      "Ordered a mixed box of Dubai Chocolate and Biscoff for a family celebration. Guests asked immediately where the cupcakes came from.",
    author: "Placeholder Customer Name 02",
    occasion: "Family Celebration · Mixed Flavour Box of 12",
    placeholderNote: "Placeholder testimonial — replace with verified @mimi.k.bakes review",
  },
  {
    id: "t-3",
    quote:
      "The white chocolate and gold cake pops looked effortless on our dessert table and disappeared within ten minutes.",
    author: "Placeholder Customer Name 03",
    occasion: "Engagement Reception · Box of 25 Cake Pops",
    placeholderNote: "Placeholder testimonial — replace with verified @mimi.k.bakes review",
  },
];
