// Stay categories shown in the "Choose your stay" section.
// Photos are web-sized copies of the originals in public/assets/Resorts/resort1..4.

export type Stay = {
  slug: string;
  href: string;
  tag: string;
  name: string;
  description: string;
  minPrice: number;
  maxPrice: number;
  image: string;
  alt: string;
};

export const stays: Stay[] = [
  {
    slug: "budget",
    href: "/resorts/budget-stay",
    tag: "BUDGET",
    name: "Budget Stay",
    description: "Comfortable, value-for-money rooms",
    minPrice: 1500,
    maxPrice: 2500,
    image: "/assets/stays/budget.jpg",
    alt: "Aerial view of the resort beside a forest lake",
  },
  {
    slug: "premium",
    href: "/resorts/premium-stay",
    tag: "PREMIUM",
    name: "Premium Stay",
    description: "Upgraded rooms with more space",
    minPrice: 2500,
    maxPrice: 3500,
    image: "/assets/stays/premium.jpg",
    alt: "Stone cottages around a swimming pool",
  },
  {
    slug: "luxury",
    href: "/resorts/luxury-stay",
    tag: "LUXURY",
    name: "Luxury Stay",
    description: "Our finest rooms and service",
    minPrice: 1200,
    maxPrice: 2000,
    image: "/assets/stays/luxury.jpg",
    alt: "Villa with a swimming pool in front",
  },
  {
    slug: "riverside",
    href: "/resorts/riverside-stay",
    tag: "RIVERSIDE / JUNGLE",
    name: "Riverside & Deep Jungle",
    description: "Rooms by the river and in the forest",
    minPrice: 1500,
    maxPrice: 2500,
    image: "/assets/stays/riverside.jpg",
    alt: "Wooden cottages raised among dense forest",
  },
];

export const formatPrice = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export const getStay = (slug: string) => {
  const stay = stays.find((item) => item.slug === slug);
  if (!stay) throw new Error(`Unknown stay: ${slug}`);
  return stay;
};
