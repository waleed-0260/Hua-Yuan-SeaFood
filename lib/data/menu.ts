export type MenuItem = {
  id: string;
  name: string;
  nameCn?: string;
  description: string;
  price: number | null;
  isMarketPrice: boolean;
  isBanquetSet: boolean;
  badges?: string[];
};

export type MenuCategory = {
  id: string;
  label: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "banquet-sets",
    label: "Banquet Sets",
    items: [
      {
        id: "banquet-2023",
        name: "精选2023 Banquet Set",
        nameCn: "精选2023",
        description:
          "For 10–12 pax, includes premium dishes curated by our chef. Perfect for weddings, corporate dinners, and family reunions.",
        price: 1000,
        isMarketPrice: false,
        isBanquetSet: true,
        badges: ["Signature", "Banquet Favourite"],
      },
      {
        id: "banquet-custom",
        name: "Custom Banquet Packages",
        description: "Tailored menus and pricing for your event — contact our team to arrange.",
        price: null,
        isMarketPrice: false,
        isBanquetSet: true,
        badges: ["Banquet Favourite"],
      },
    ],
  },
  {
    id: "live-seafood",
    label: "Live Seafood",
    items: [
      {
        id: "steamed-garoupa",
        name: "Steamed Garoupa (Cantonese)",
        description: "Fresh from our live tank, steamed the classic Cantonese way with soy and ginger.",
        price: null,
        isMarketPrice: true,
        isBanquetSet: false,
        badges: ["Must Try"],
      },
      {
        id: "live-tiger-prawns",
        name: "Live Tiger Prawns",
        description: "Prepared to your preference — steamed, fried, or salted egg yolk style.",
        price: null,
        isMarketPrice: true,
        isBanquetSet: false,
      },
      {
        id: "live-crab",
        name: "Live Crab (Various Styles)",
        description: "Kam heong, salted egg yolk, steamed, or black pepper — your choice.",
        price: null,
        isMarketPrice: true,
        isBanquetSet: false,
      },
      {
        id: "lobster",
        name: "Lobster (Steamed / Fried)",
        description: "Whole live lobster prepared steamed with garlic or wok-fried with superior sauce.",
        price: null,
        isMarketPrice: true,
        isBanquetSet: false,
        badges: ["Premium"],
      },
    ],
  },
  {
    id: "signature-roasts",
    label: "Signature Roasts",
    items: [
      {
        id: "char-siew",
        name: "Char Siew (BBQ Pork)",
        description: "Our legendary house-roasted BBQ pork — caramelised edges, tender centre.",
        price: 48,
        isMarketPrice: false,
        isBanquetSet: false,
        badges: ["Signature", "Chef's Pick"],
      },
      {
        id: "roast-chicken",
        name: "Roast Chicken (Half)",
        description: "Well-executed Cantonese roast chicken with crisp skin and juicy meat.",
        price: 42,
        isMarketPrice: false,
        isBanquetSet: false,
      },
      {
        id: "long-fu-ban",
        name: "Long Fu Ban (Dragon Tiger Roast)",
        description: "A celebrated combination roast platter — a Hua Yuan signature.",
        price: 68,
        isMarketPrice: false,
        isBanquetSet: false,
        badges: ["Signature"],
      },
    ],
  },
  {
    id: "seafood-mains",
    label: "Seafood Mains",
    items: [
      {
        id: "lobster-fried-rice",
        name: "Signature Lobster Fried Rice",
        description: "Our most recommended dish — fragrant fried rice generously topped with lobster.",
        price: 58,
        isMarketPrice: false,
        isBanquetSet: false,
        badges: ["Signature", "Must Try"],
      },
      {
        id: "sang-har-mee",
        name: "Sang Har Mee (Freshwater Prawn Noodle)",
        description: "Large river prawns atop crisp fried noodles in a rich prawn-roe gravy.",
        price: 55,
        isMarketPrice: false,
        isBanquetSet: false,
        badges: ["Popular"],
      },
      {
        id: "steamed-fish",
        name: "Steamed Fish (Superior Soy)",
        description: "Fresh from the tank, steamed with a superior soy sauce guests rave about.",
        price: null,
        isMarketPrice: true,
        isBanquetSet: false,
      },
      {
        id: "salted-egg-crab",
        name: "Salted Egg Yolk Crab",
        description: "Whole crab wok-tossed in a rich, creamy salted egg yolk sauce.",
        price: 68,
        isMarketPrice: false,
        isBanquetSet: false,
      },
      {
        id: "kam-heong-crab",
        name: "Kam Heong Crab",
        description: "Fragrant, spicy dry-fried curry-leaf crab.",
        price: 65,
        isMarketPrice: false,
        isBanquetSet: false,
      },
      {
        id: "butter-milk-prawns",
        name: "Butter Milk Prawns",
        description: "Crisp prawns tossed in a fragrant buttermilk-curry sauce.",
        price: 42,
        isMarketPrice: false,
        isBanquetSet: false,
      },
    ],
  },
  {
    id: "soups",
    label: "Soups",
    items: [
      {
        id: "pork-stomach-soup",
        name: "Pork Stomach Soup",
        description: "An outstanding, perfectly balanced traditional Cantonese comfort soup.",
        price: 45,
        isMarketPrice: false,
        isBanquetSet: false,
        badges: ["Signature", "Must Try"],
      },
      {
        id: "seafood-porridge",
        name: "Seafood Porridge",
        description: "Silky rice porridge simmered with fresh seafood.",
        price: 35,
        isMarketPrice: false,
        isBanquetSet: false,
      },
      {
        id: "fish-maw-soup",
        name: "Fish Maw Soup",
        description: "A nourishing double-boiled soup with premium fish maw.",
        price: 42,
        isMarketPrice: false,
        isBanquetSet: false,
      },
      {
        id: "lotus-root-soup",
        name: "Lotus Root Pork Rib Soup",
        description: "Slow-boiled lotus root and pork rib soup, sweet and wholesome.",
        price: 38,
        isMarketPrice: false,
        isBanquetSet: false,
      },
    ],
  },
  {
    id: "vegetables-tofu",
    label: "Vegetables & Tofu",
    items: [
      {
        id: "stir-fried-lotus-root",
        name: "Stir-Fried Lotus Root",
        description: "Crunchy lotus root, wok-tossed with garlic.",
        price: 22,
        isMarketPrice: false,
        isBanquetSet: false,
        badges: ["Popular"],
      },
      {
        id: "stir-fried-eggplant",
        name: "Stir-Fried Eggplant",
        description: "Silky eggplant in a savoury garlic sauce.",
        price: 20,
        isMarketPrice: false,
        isBanquetSet: false,
      },
      {
        id: "seasonal-veg-century-egg",
        name: "Stir-Fried Seasonal Veg with Century Egg",
        description: "Seasonal greens tossed with preserved century egg.",
        price: 22,
        isMarketPrice: false,
        isBanquetSet: false,
      },
      {
        id: "taiwanese-egg",
        name: "Taiwanese Scrambled Egg with Tomato & Onion",
        description: "A comforting home-style Taiwanese classic.",
        price: 18,
        isMarketPrice: false,
        isBanquetSet: false,
      },
      {
        id: "steamed-tofu-salted-fish",
        name: "Steamed Bean Curd with Salted Fish",
        description: "Silky bean curd steamed with fragrant salted fish and minced pork.",
        price: 22,
        isMarketPrice: false,
        isBanquetSet: false,
      },
    ],
  },
  {
    id: "rice-noodles",
    label: "Rice & Noodles",
    items: [
      {
        id: "signature-fried-rice-beans",
        name: "Signature Fried Rice with Beans",
        description: "A Hua Yuan house specialty — fragrant fried rice with diced beans.",
        price: 22,
        isMarketPrice: false,
        isBanquetSet: false,
        badges: ["Signature"],
      },
      {
        id: "crab-fried-rice",
        name: "Crab Fried Rice",
        description: "Fried rice generously topped with fresh crab meat.",
        price: 28,
        isMarketPrice: false,
        isBanquetSet: false,
      },
      {
        id: "plain-fried-rice",
        name: "Plain Fried Rice",
        description: "Simple, fragrant wok-fried rice.",
        price: 10,
        isMarketPrice: false,
        isBanquetSet: false,
      },
      {
        id: "steamed-white-rice",
        name: "Steamed White Rice",
        description: "A bowl of steamed white rice.",
        price: 2,
        isMarketPrice: false,
        isBanquetSet: false,
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    items: [
      {
        id: "chinese-tea",
        name: "Chinese Tea (Pu-erh / Chrysanthemum)",
        description: "A pot of fragrant traditional Chinese tea.",
        price: 5,
        isMarketPrice: false,
        isBanquetSet: false,
      },
      {
        id: "fresh-lime-juice",
        name: "Fresh Lime Juice",
        description: "Freshly squeezed lime juice, sweet and tangy.",
        price: 8,
        isMarketPrice: false,
        isBanquetSet: false,
      },
      {
        id: "soft-drinks",
        name: "Soft Drinks",
        description: "Assorted soft drinks, chilled.",
        price: 4,
        isMarketPrice: false,
        isBanquetSet: false,
      },
    ],
  },
];

export const signatureDishes = [
  "lobster-fried-rice",
  "char-siew",
  "pork-stomach-soup",
  "steamed-fish",
  "sang-har-mee",
  "long-fu-ban",
];

export function findMenuItem(id: string): MenuItem | undefined {
  for (const category of menuCategories) {
    const item = category.items.find((i) => i.id === id);
    if (item) return item;
  }
  return undefined;
}
