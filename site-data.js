window.WANDERLY_CONFIG = {
  owner: "Bhavya",
  email: "bhavyapatagar40@gmail.com",
  officeName: "Wanderly Qatar Travel Studio",
  officeAddress: "Office address to be confirmed, Doha, Qatar (editable demo detail; not a verified business address)",
  phone: "+974-XXXX-XXXX (editable demo number)",
  workingDays: "Sunday–Thursday (editable demo schedule)",
  workingHours: "9:00 AM–6:00 PM AST (editable demo hours)",
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  pinterest: "https://www.pinterest.com/"
};

window.WANDERLY_DESTINATIONS = [
  {
    id: "doha", name: "Doha", region: "Qatar", category: "City",
    image: "https://images.unsplash.com/photo-1685113872064-de4180a0ea93?auto=format&fit=crop&w=1400&q=85",
    alt: "Doha skyline glowing at sunset",
    description: "A striking mix of waterfront promenades, modern architecture, museums and lively traditional souqs.",
    location: "Doha, Qatar",
    attractions: ["Museum of Islamic Art", "Souq Waqif", "Doha Corniche"],
    activities: ["Stroll the Corniche at sunset", "Explore the old souq", "Visit a museum or gallery"],
    hours: "Opening hours vary by venue and season. Check official visitor information before your visit.",
    priceMin: 28000, priceMax: 78000, priceMid: 48000, international: true
  },
  {
    id: "lusail", name: "Lusail Marina", region: "Lusail, Qatar", category: "Waterfront",
    image: "https://images.unsplash.com/photo-1700901742651-6b353164caf3?auto=format&fit=crop&w=1400&q=85",
    alt: "The crescent-shaped Katara Towers rising above the Lusail waterfront",
    description: "Discover a contemporary waterfront district of striking architecture, promenades and easy-going evenings by the marina.",
    location: "Lusail Marina Promenade, Lusail, Qatar",
    attractions: ["Lusail Marina Promenade", "Place Vendôme", "Katara Towers (exterior views)"],
    activities: ["Walk the marina", "Browse Place Vendôme", "Enjoy a waterfront dinner"],
    hours: "Outdoor public areas are generally accessible; venue and retail hours vary. Verify current schedules locally.",
    priceMin: 32000, priceMax: 92000, priceMid: 59000, international: true
  },
  {
    id: "the-pearl", name: "The Pearl", region: "Doha, Qatar", category: "Waterfront",
    image: "https://images.unsplash.com/photo-1647252262017-582a7dbb73d0?auto=format&fit=crop&w=1400&q=85",
    alt: "Waterfront towers and marina in Doha, Qatar",
    description: "Spend a relaxed day among marina views, café terraces and the colourful lanes of Porto Arabia and Qanat Quartier.",
    location: "The Pearl-Qatar, Doha, Qatar",
    attractions: ["Porto Arabia Marina", "Qanat Quartier", "The Pearl promenade"],
    activities: ["Walk the marina promenade", "Take a café break by the water", "Browse the neighbourhood boutiques"],
    hours: "Public promenades are open-air; individual shops, restaurants and attractions set their own hours.",
    priceMin: 34000, priceMax: 98000, priceMid: 63000, international: true
  },
  {
    id: "katara", name: "Katara Cultural Village", region: "Doha, Qatar", category: "Culture",
    image: "https://images.unsplash.com/photo-1669300884869-e6e11c67c031?auto=format&fit=crop&w=1400&q=85",
    alt: "Traditional dhow boats beside Doha's Museum of Islamic Art",
    description: "A thoughtful mix of galleries, performance spaces, architecture and a beachside setting on Doha's eastern shore.",
    location: "Katara Cultural Village, Doha, Qatar",
    attractions: ["Katara Amphitheatre", "Katara Mosque", "Katara Beach"],
    activities: ["Explore the cultural precinct", "Catch an exhibition or performance", "Relax along the beach"],
    hours: "Gallery, performance and beach schedules vary by event and season. Check venue notices before travelling.",
    priceMin: 29000, priceMax: 82000, priceMid: 52000, international: true
  },
  {
    id: "inland-sea", name: "Inland Sea", region: "Southern Qatar", category: "Desert",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1400&q=85",
    alt: "Golden desert dunes stretching toward the horizon",
    description: "Head south for a memorable desert landscape where rolling dunes meet the water. Go with a licensed local operator.",
    location: "Khor Al Adaid (Inland Sea), southern Qatar",
    attractions: ["Khor Al Adaid nature reserve", "Desert dunes", "Coastal viewpoints"],
    activities: ["Book a guided four-wheel-drive excursion", "Watch the changing desert light", "Plan a responsible, leave-no-trace visit"],
    hours: "Access and excursions are operator-, weather- and season-dependent. Use an authorised guide and confirm conditions.",
    priceMin: 42000, priceMax: 115000, priceMid: 76000, international: true
  },
  {
    id: "al-wakrah", name: "Al Wakrah", region: "Al Wakrah, Qatar", category: "Coast",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=85",
    alt: "A calm shoreline with gentle waves beneath a warm sky",
    description: "Take a slower coastal day with heritage streets, open-air seafront walks and the easy rhythm of a southern seaside town.",
    location: "Al Wakrah Souq and waterfront, Al Wakrah, Qatar",
    attractions: ["Souq Al Wakrah", "Al Wakrah Beach", "Al Janoub Stadium exterior"],
    activities: ["Walk the souq lanes", "Enjoy the waterfront at golden hour", "Try a local café or seafood restaurant"],
    hours: "Shop and restaurant hours differ; beach facilities and access may change. Check locally before visiting.",
    priceMin: 26000, priceMax: 72000, priceMid: 45000, international: true
  }
];

window.WANDERLY_PACKAGES = [
  {
    id: "city-break", name: "Doha, in good company", destinationId: "doha", tier: "Essential",
    days: 4, nights: 3, hotel: "A considered city stay", price: 34900, multiplier: 0.9,
    image: "https://images.unsplash.com/photo-1669300884869-e6e11c67c031?auto=format&fit=crop&w=1200&q=85",
    alt: "Traditional dhows on Doha's waterfront",
    activities: ["Souq Waqif and old Doha", "Museum and Corniche afternoon", "A neighbourhood food evening"]
  },
  {
    id: "desert-coast", name: "Dunes, then the sea", destinationId: "inland-sea", tier: "Signature",
    days: 5, nights: 4, hotel: "A boutique Doha base", price: 62900, multiplier: 1.15,
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=85",
    alt: "Warm sunset light across desert dunes",
    activities: ["Guided Inland Sea excursion", "Doha cultural quarter", "Slow waterfront morning"]
  },
  {
    id: "qatar-grand", name: "Qatar, beautifully", destinationId: "lusail", tier: "Luxe",
    days: 6, nights: 5, hotel: "A sample marina-view suite", price: 104900, multiplier: 1.5,
    image: "https://images.unsplash.com/photo-1700901742651-6b353164caf3?auto=format&fit=crop&w=1200&q=85",
    alt: "Lusail's crescent-shaped Katara Towers above the city",
    activities: ["Private-style city discovery", "Lusail and The Pearl", "A guided desert day"]
  }
];

window.WANDERLY_HOTEL_TIERS = [
  { id: "classic", name: "Classic Room", rating: "4.7", pricePerNight: 9200, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85", imageAlt: "A calm, contemporary hotel room", facilities: ["Wi-Fi", "Breakfast option", "City access"] },
  { id: "view", name: "Waterfront Room", rating: "4.8", pricePerNight: 14800, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85", imageAlt: "A bright hotel suite with a private balcony", facilities: ["Wi-Fi", "Waterfront view", "Pool access"] },
  { id: "suite", name: "Signature Suite", rating: "4.9", pricePerNight: 24600, image: "https://images.unsplash.com/photo-1578774204375-826dc5d996ed?auto=format&fit=crop&w=1000&q=85", imageAlt: "An elegant resort suite with a view", facilities: ["Wi-Fi", "Lounge access", "Private transfer"] }
];

window.WANDERLY_HOTELS = [
  {
    id: "souq-house", name: "Souq House Doha", area: "Souq Waqif, Doha",
    location: "Souq Waqif, Al Jasra, Doha, Qatar", rating: "4.7", reviewCount: 328, pricePerNight: 9200,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85",
    alt: "Warmly lit boutique hotel exterior with a courtyard pool",
    gallery: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=85"
    ],
    facilities: ["Courtyard pool", "Breakfast", "Free Wi-Fi", "Souq access"],
    description: "A sample boutique stay concept close to Doha's traditional market quarter. Listing, amenities, rating and rate are illustrative demo content.",
    rooms: [
      { id: "classic", name: "Classic room", guests: 2, price: 9200, detail: "Queen bed · 28 m² · breakfast option" },
      { id: "courtyard", name: "Courtyard room", guests: 2, price: 12800, detail: "King bed · courtyard outlook · breakfast option" },
      { id: "suite", name: "Souq suite", guests: 3, price: 18900, detail: "King bed · separate sitting area · breakfast option" }
    ],
    reviews: [
      { author: "Sample guest", text: "A lovely base for an evening wander through the souq.", date: "Illustrative review" },
      { author: "Sample guest", text: "The warm interiors made this feel like a special city break.", date: "Illustrative review" }
    ]
  },
  {
    id: "west-bay", name: "West Bay Skyline Stay", area: "West Bay, Doha",
    location: "West Bay, Doha, Qatar", rating: "4.8", reviewCount: 412, pricePerNight: 14800,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=85",
    alt: "Modern resort hotel with a blue outdoor pool",
    gallery: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1578774204375-826dc5d996ed?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85"
    ],
    facilities: ["Outdoor pool", "Spa", "Fitness room", "Waterfront access"],
    description: "A sample contemporary hotel concept for travellers who want a polished city base near West Bay. Listing, amenities, rating and rate are demo estimates.",
    rooms: [
      { id: "classic", name: "City room", guests: 2, price: 14800, detail: "King or twin beds · 32 m² · city outlook" },
      { id: "view", name: "Skyline room", guests: 2, price: 19600, detail: "King bed · high-floor skyline outlook" },
      { id: "suite", name: "Executive suite", guests: 3, price: 28900, detail: "King bed · separate lounge · lounge access" }
    ],
    reviews: [
      { author: "Sample guest", text: "A serene place to return to after a day around the city.", date: "Illustrative review" },
      { author: "Sample guest", text: "The pool and skyline make an appealing weekend pairing.", date: "Illustrative review" }
    ]
  },
  {
    id: "pearl-garden", name: "The Pearl Garden Resort", area: "The Pearl-Qatar, Doha",
    location: "The Pearl-Qatar, Doha, Qatar", rating: "4.9", reviewCount: 276, pricePerNight: 22600,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=85",
    alt: "A resort pool surrounded by palms and sun loungers",
    gallery: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1578774204375-826dc5d996ed?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85"
    ],
    facilities: ["Infinity pool", "Private beach access", "Spa", "Dining"],
    description: "A sample resort concept for a slower waterfront stay on The Pearl. Property details, guest rating and prices are illustrative, not a live listing.",
    rooms: [
      { id: "classic", name: "Garden room", guests: 2, price: 22600, detail: "King bed · garden outlook · 36 m²" },
      { id: "view", name: "Marina room", guests: 2, price: 29400, detail: "King bed · marina-facing balcony" },
      { id: "suite", name: "Pearl suite", guests: 4, price: 42800, detail: "One bedroom · separate lounge · balcony" }
    ],
    reviews: [
      { author: "Sample guest", text: "A gentle resort-style pause with the marina close by.", date: "Illustrative review" },
      { author: "Sample guest", text: "The sample suite layout feels made for a longer escape.", date: "Illustrative review" }
    ]
  },
  {
    id: "lusail-marina", name: "Lusail Marina Retreat", area: "Lusail Marina, Qatar",
    location: "Lusail Marina Promenade, Lusail, Qatar", rating: "4.8", reviewCount: 193, pricePerNight: 18700,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1400&q=85",
    alt: "A refined resort hotel exterior beside a swimming pool",
    gallery: [
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1578774204375-826dc5d996ed?auto=format&fit=crop&w=1000&q=85"
    ],
    facilities: ["Marina views", "Rooftop pool", "Breakfast", "Family rooms"],
    description: "A sample marina-side hotel concept with a relaxed, modern feel. Amenities, reviews, nightly rates and availability are illustrative demo details.",
    rooms: [
      { id: "classic", name: "Marina room", guests: 2, price: 18700, detail: "King or twin beds · 34 m² · marina view" },
      { id: "view", name: "Deluxe room", guests: 2, price: 23900, detail: "King bed · balcony · high-floor view" },
      { id: "suite", name: "Family suite", guests: 4, price: 35200, detail: "Two bedrooms · lounge · marina outlook" }
    ],
    reviews: [
      { author: "Sample guest", text: "A bright base for exploring Lusail's waterfront.", date: "Illustrative review" },
      { author: "Sample guest", text: "The family suite plan leaves plenty of room to unwind.", date: "Illustrative review" }
    ]
  }
];
