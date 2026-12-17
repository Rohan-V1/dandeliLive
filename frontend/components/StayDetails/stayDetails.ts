// Content for the sections below the hero on each resort page.
// Photos are web-sized copies of the originals in public/assets/Resorts/resort1..4.

export type GalleryCategory = { id: string; label: string; images: string[] };

export type StayDetails = {
  about: { heading: [string, string]; text: string; highlights: string[] };
  rooms: Record<"group" | "family" | "couples", string>; // image per room type
  gallery: GalleryCategory[];
};

const images = (slug: string, category: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/assets/stays/${slug}/gallery/${category}-${i + 1}.jpg`);

const rooms = (slug: string) => ({
  group: `/assets/stays/${slug}/rooms/group.jpg`,
  family: slug === "budget" ? "/assets/stays/budget/gallery/bedrooms-2.jpg" : `/assets/stays/${slug}/rooms/family.jpg`,
  couples: slug === "budget" ? "/assets/stays/budget/rooms/family.jpg" : `/assets/stays/${slug}/rooms/couples.jpg`,
});

export const stayDetails: Record<string, StayDetails> = {
  budget: {
    about: {
      heading: ["Comfort without", "the frills."],
      text: "Our Budget Stay sits beside a quiet forest lake, with simple, clean rooms, a swimming pool and green lawns to unwind on. An easy, value-for-money base for exploring Dandeli.",
      highlights: ["Lakeside setting", "Swimming pool", "Garden cottages", "All meals included"],
    },
    rooms: rooms("budget"),
    gallery: [
      { id: "bedrooms", label: "Bedrooms", images: images("budget", "bedrooms", 3) },
      { id: "pool", label: "Swimming pool", images: images("budget", "pool", 3) },
      { id: "outdoors", label: "Outdoors", images: images("budget", "outdoors", 2) },
    ],
  },
  premium: {
    about: {
      heading: ["Stone cottages", "under the trees."],
      text: "Stone-walled cottages with private verandahs, set among tall trees near the river and around a large swimming pool. Roomier rooms, a buffet restaurant on site and campfire evenings.",
      highlights: ["Stone cottages", "Swimming pool", "River views", "Campfire evenings"],
    },
    rooms: rooms("premium"),
    gallery: [
      { id: "bedrooms", label: "Bedrooms", images: images("premium", "bedrooms", 4) },
      { id: "pool", label: "Swimming pool", images: images("premium", "pool", 2) },
      { id: "dining", label: "Dining", images: images("premium", "dining", 3) },
      { id: "outdoors", label: "Outdoors", images: images("premium", "outdoors", 4) },
    ],
  },
  luxury: {
    about: {
      heading: ["Our finest", "stay in the wild."],
      text: "A garden villa with its own swimming pool, tent cottages under the trees and spacious rooms, with a covered dining hall, open lawns and campfire nights under the stars.",
      highlights: ["Villa with pool", "Tent cottages", "Dining hall", "Camping & campfire"],
    },
    rooms: rooms("luxury"),
    gallery: [
      { id: "bedrooms", label: "Bedrooms", images: images("luxury", "bedrooms", 4) },
      { id: "pool", label: "Swimming pool", images: images("luxury", "pool", 3) },
      { id: "dining", label: "Dining", images: images("luxury", "dining", 4) },
      { id: "outdoors", label: "Outdoors", images: images("luxury", "outdoors", 4) },
    ],
  },
  riverside: {
    about: {
      heading: ["Deep in the jungle,", "close to the river."],
      text: "Deluxe cottages raised among dense forest, plus family rooms and a dormitory for bigger groups. A forest pool, restaurant, play area and camping tents make this the wildest way to stay in Dandeli.",
      highlights: ["Forest cottages", "Swimming pool", "Restaurant", "Camping tents"],
    },
    rooms: rooms("riverside"),
    gallery: [
      { id: "bedrooms", label: "Bedrooms", images: images("riverside", "bedrooms", 4) },
      { id: "pool", label: "Swimming pool", images: images("riverside", "pool", 2) },
      { id: "dining", label: "Dining", images: images("riverside", "dining", 1) },
      { id: "outdoors", label: "Outdoors", images: images("riverside", "outdoors", 4) },
    ],
  },
};

export const roomTypes = [
  { id: "group", tag: "GROUPS", name: "Group Rooms", text: "Shared rooms with several beds, ideal for friends, teams and school trips." },
  { id: "family", tag: "FAMILIES", name: "Family Rooms", text: "Extra beds and space so parents and kids can stay together." },
  { id: "couples", tag: "COUPLES", name: "Couple Rooms", text: "A private room with a double bed, just for two." },
] as const;

export const food = {
  text: [
    "We offer a variety of vegetarian and non-vegetarian dishes. Our regular buffet, lunch, dinner, and breakfast menus feature exotic ingredients and familiar dishes with flavorful options.",
    "Our skilled chefs are always ready to satisfy your cravings with Indian, Chinese, and continental delights.",
  ],
  menus: ["Veg Buffet", "Non-veg Buffet", "Fusion Buffet", "Continental", "Seasonal Sea Food", "Traditional Snacks"],
  images: ["/assets/stays/food/1.jpg", "/assets/stays/food/2.jpg", "/assets/stays/food/3.jpg"],
};
