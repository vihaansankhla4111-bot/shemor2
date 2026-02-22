export const BRAND_NAME = "Sheमोर";
export const WHATSAPP_NUMBER = "918306227590";
export const INSTAGRAM_HANDLE = "shemor._";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;
export const ADDRESS = "SheMor, Mangal Bhawan Complex, Haat Rd, near bal Mandir School, Bhimganj Mandi, Kota, Rajasthan 324001";

export const COLLECTIONS = [
  {
    id: "ready-made-suits",
    title: "Ready Made Suits",
    image: "https://picsum.photos/seed/suit-1/800/1000",
    description: "Elegant ready-to-wear suits for every occasion."
  },
  {
    id: "cotton-cord-sets",
    title: "Cotton Cord Sets",
    image: "https://picsum.photos/seed/cord-1/800/1000",
    description: "Chic and comfortable cotton cord sets for modern grace."
  },
  {
    id: "bridal",
    title: "Bridal Lehengas",
    image: "https://picsum.photos/seed/bridal/800/1000",
    description: "Royal ensembles for your most special day."
  },
  {
    id: "party",
    title: "Party Wear",
    image: "https://picsum.photos/seed/party/800/1000",
    description: "Elegant designs for evening celebrations."
  },
  {
    id: "sarees",
    title: "Designer Sarees",
    image: "https://picsum.photos/seed/saree/800/1000",
    description: "Timeless drapes with a modern touch."
  }
];

export const REELS = [
  { id: "DUxU1ojEjKl", cover: "https://picsum.photos/seed/reel1/450/800" },
  { id: "DUskpb1kjth", cover: "https://picsum.photos/seed/reel2/450/800" },
  { id: "DUnYP71km_3", cover: "https://picsum.photos/seed/reel3/450/800" },
  { id: "DUTIhNYEo44", cover: "https://picsum.photos/seed/reel4/450/800" },
  { id: "DSsBs2igqww", cover: "https://picsum.photos/seed/reel5/450/800" },
  { id: "DSPXPl0iRzf", cover: "https://picsum.photos/seed/reel6/450/800" },
  { id: "DR9fgNakoJ_", cover: "https://picsum.photos/seed/reel7/450/800" },
  { id: "C_x9_x_x_x1", cover: "https://picsum.photos/seed/reel8/450/800" },
  { id: "C_x9_x_x_x2", cover: "https://picsum.photos/seed/reel9/450/800" },
  { id: "C_x9_x_x_x3", cover: "https://picsum.photos/seed/reel10/450/800" },
  { id: "C_x9_x_x_x4", cover: "https://picsum.photos/seed/reel11/450/800" },
  { id: "C_x9_x_x_x5", cover: "https://picsum.photos/seed/reel12/450/800" },
  { id: "C_x9_x_x_x6", cover: "https://picsum.photos/seed/reel13/450/800" },
  { id: "C_x9_x_x_x7", cover: "https://picsum.photos/seed/reel14/450/800" },
  { id: "C_x9_x_x_x8", cover: "https://picsum.photos/seed/reel15/450/800" },
  { id: "C_x9_x_x_x9", cover: "https://picsum.photos/seed/reel16/450/800" },
  { id: "C_x9_x_x_x10", cover: "https://picsum.photos/seed/reel17/450/800" },
  { id: "C_x9_x_x_x11", cover: "https://picsum.photos/seed/reel18/450/800" },
  { id: "C_x9_x_x_x12", cover: "https://picsum.photos/seed/reel19/450/800" },
  { id: "C_x9_x_x_x13", cover: "https://picsum.photos/seed/reel20/450/800" },
  { id: "C_x9_x_x_x14", cover: "https://picsum.photos/seed/reel21/450/800" },
  { id: "C_x9_x_x_x15", cover: "https://picsum.photos/seed/reel22/450/800" },
  { id: "C_x9_x_x_x16", cover: "https://picsum.photos/seed/reel23/450/800" },
  { id: "C_x9_x_x_x17", cover: "https://picsum.photos/seed/reel24/450/800" }
];

export const IN_STORE_SERVICES = [
  {
    title: "In-Store Rental",
    desc: "Visit our boutique to try on your favorite outfits and rent them instantly for your event.",
    icon: "Store"
  },
  {
    title: "Custom Fitting",
    desc: "Our in-house tailors ensure every rental or purchase fits you perfectly.",
    icon: "Scissors"
  },
  {
    title: "Bridal Consultation",
    desc: "Book a private session with our stylists to find your dream bridal look.",
    icon: "Gem"
  }
];

export const FAQS = [
  {
    question: "How does the rental process work?",
    answer: "You can select an outfit, check availability on WhatsApp, and book it for your event. We handle the cleaning and maintenance."
  },
  {
    question: "Do you provide alterations?",
    answer: "Yes, we provide minor alterations to ensure the outfit fits you perfectly for your special occasion."
  },
  {
    question: "What is the security deposit?",
    answer: "A refundable security deposit is required for all rentals, which is returned once the outfit is received back in good condition."
  },
  {
    question: "Can I buy the outfits instead of renting?",
    answer: "Yes, many of our designer pieces are available for both rent and sale. Please enquire on WhatsApp for specific pricing."
  }
];

export const FEATURES = [
  { title: "Premium Quality", icon: "Crown" },
  { title: "Affordable Rental", icon: "Tag" },
  { title: "Personalized Styling", icon: "Sparkles" },
  { title: "Latest Designs", icon: "TrendingUp" },
  { title: "Hygienic Outfits", icon: "ShieldCheck" }
];

export const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    text: "The lehenga I rented for my brother's wedding was absolutely stunning. Everyone asked where I got it from!",
    rating: 5
  },
  {
    name: "Anjali Gupta",
    text: "Sheमोर has the best collection in Kota. The fitting was perfect and the service was very professional.",
    rating: 5
  },
  {
    name: "Megha Singh",
    text: "Loved the variety of sarees. The rental process is so easy and affordable. Highly recommended!",
    rating: 5
  }
];

export const getWhatsAppLink = (message: string) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
