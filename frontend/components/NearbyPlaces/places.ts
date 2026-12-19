// Places near Dandeli shown in the NearbyPlaces carousel.
// Photo sources and licences: public/assets/places/CREDITS.md

export type PhotoCredit = { author: string; license: string; source: string };

export type Place = {
  title: string;
  description: string;
  badge?: string;
  image?: string; // path under /public
  credit?: PhotoCredit; // CC BY / BY-SA photos: shown in the footer's photo credits
};

export const places: Place[] = [
  { title: "Moulangi Eco Park", description: "A peaceful riverside park on the banks of the Kali, perfect for a quiet afternoon.", image: "/assets/places/moulangi-eco-park.jpg", credit: { author: "BE Arpita", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Moulangi_falls.jpg" } },
  { title: "Syntheri Rocks", description: "A towering granite rock face with the Kaneri river rushing past its base.", image: "/assets/places/syntheri-rocks.jpg", credit: { author: "Parag Bahl", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Water_Channel_at_Syntheri_Rocks.jpg" } },
  { title: "Kavala Caves", description: "Ancient limestone caves with a natural Shivalinga, reached by a forest stairway.", image: "/assets/places/kavala-caves.jpg", credit: { author: "Vinaykri222", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Kavala_karnataka01.jpg" } },
  { title: "Sykes Point", description: "A sweeping viewpoint over the Kali valley and the forested hills beyond.", image: "/assets/places/sykes-point.jpg", credit: { author: "Vikas.rumale", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Syke%27s_point.jpg" } },
  { title: "Supa Dam", description: "A massive dam across the Kali river, holding back a vast forest-ringed reservoir.", image: "/assets/places/supa-dam.jpg", credit: { author: "Chinmayisk", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Supa_dam_back_waters.JPG" } },
  { title: "Ulavi Channabasaveshwara Temple", description: "A revered pilgrimage temple set deep in the forest, dedicated to saint Channabasavanna.", image: "/assets/places/ulavi-channabasaveshwara-temple.jpg" },
  { title: "Sathodi Falls", description: "A wide, gushing waterfall tucked away in dense jungle near Yellapur.", image: "/assets/places/sathodi-falls.jpg", credit: { author: "Rohan Dhule", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Sathodi_Falls_-_Yellapur.jpg" } },
  { title: "Magod Falls", description: "The Bedti river plunges down a steep rocky gorge in a spectacular drop.", image: "/assets/places/magod-falls.jpg", credit: { author: "Prad.gk", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Magod_Falls_Karnataka.JPG" } },
  { title: "Dandeli Wildlife Sanctuary", description: "Home to hornbills, black panthers and elephants in the heart of the Western Ghats.", image: "/assets/places/dandeli-wildlife-sanctuary.jpg", credit: { author: "Drashokk", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Malabar_Pied_Hornbill_06.jpg" } },
  { title: "Anshi National Park", description: "Untouched evergreen forests that form part of the Kali Tiger Reserve.", image: "/assets/places/anshi-national-park.jpg", credit: { author: "Dinesh Valke", license: "CC BY-SA 2.0", source: "https://www.flickr.com/photo.gne?id=8890831927" } },
];
