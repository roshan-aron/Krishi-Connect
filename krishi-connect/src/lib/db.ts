// lib/data/db.ts
// Demo-ready mock database using in-memory JSON store
// Swap these with real MongoDB/PostgreSQL calls in production

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: "farmer" | "buyer";
  location?: string;
  createdAt: string;
  avatar?: string;
}

export interface FarmerProfile {
  userId: string;
  landSize: string;
  landDocs: string[];
  landVerified: "pending" | "verified" | "failed" | "none";
  crops: string[];
  village?: string;
  state?: string;
  bio?: string;
}

export interface Product {
  id: string;
  farmerId: string;
  farmerName: string;
  farmerLocation: string;
  farmerPhone: string;
  name: string;
  category: "vegetables" | "fruits" | "grains" | "pulses" | "others";
  quantity: number;
  unit: string;
  price: number;
  images: string[];
  grade: "A" | "B" | "C" | null;
  description?: string;
  createdAt: string;
  inStock: boolean;
}

export interface Order {
  id: string;
  buyerId: string;
  buyerName: string;
  sellerId: string;
  sellerName: string;
  productId: string;
  productName: string;
  quantity: number;
  total: number;
  status: "pending" | "confirmed" | "dispatched" | "delivered" | "cancelled";
  paymentMethod: string;
  paymentId?: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  fromId: string;
  toId: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface Scheme {
  id: string;
  name: string;
  nameHi: string;
  description: string;
  eligibility: string[];
  crops: string[];
  states: string[];
  minLand?: number;
  maxLand?: number;
  benefit: string;
  link: string;
  category: "subsidy" | "insurance" | "loan" | "training" | "market";
}

// ── Seed Data ────────────────────────────────────────────────────────────────

export const DEMO_USERS: User[] = [
  {
    id: "farmer_1",
    name: "Ramesh Kumar",
    phone: "9876543210",
    email: "ramesh@example.com",
    role: "farmer",
    location: "Nashik, Maharashtra",
    createdAt: "2024-01-15T10:00:00Z",
    avatar: "",
  },
  {
    id: "farmer_2",
    name: "Sunita Devi",
    phone: "9123456789",
    role: "farmer",
    location: "Amritsar, Punjab",
    createdAt: "2024-02-10T10:00:00Z",
    avatar: "",
  },
  {
    id: "buyer_1",
    name: "Anil Sharma",
    phone: "9988776655",
    email: "anil@example.com",
    role: "buyer",
    location: "Mumbai, Maharashtra",
    createdAt: "2024-01-20T10:00:00Z",
    avatar: "",
  },
];

export const DEMO_FARMER_PROFILES: FarmerProfile[] = [
  {
    userId: "farmer_1",
    landSize: "5",
    landDocs: [],
    landVerified: "verified",
    crops: ["tomatoes", "onions", "wheat"],
    village: "Igatpuri",
    state: "Maharashtra",
    bio: "Third-generation farmer growing organic vegetables.",
  },
  {
    userId: "farmer_2",
    landSize: "12",
    landDocs: [],
    landVerified: "pending",
    crops: ["rice", "wheat", "sugarcane"],
    village: "Tarn Taran",
    state: "Punjab",
    bio: "Specializing in high-yield rice varieties.",
  },
];

export const DEMO_PRODUCTS: Product[] = [
  {
    id: "prod_1",
    farmerId: "farmer_1",
    farmerName: "Ramesh Kumar",
    farmerLocation: "Nashik, Maharashtra",
    farmerPhone: "9876543210",
    name: "Fresh Tomatoes",
    category: "vegetables",
    quantity: 500,
    unit: "kg",
    price: 25,
    images: [],
    grade: "A",
    description: "Freshly harvested red tomatoes from organic farm. No pesticides used.",
    createdAt: "2024-03-01T10:00:00Z",
    inStock: true,
  },
  {
    id: "prod_2",
    farmerId: "farmer_1",
    farmerName: "Ramesh Kumar",
    farmerLocation: "Nashik, Maharashtra",
    farmerPhone: "9876543210",
    name: "Red Onions",
    category: "vegetables",
    quantity: 300,
    unit: "kg",
    price: 18,
    images: [],
    grade: "A",
    description: "Premium quality red onions, perfect size and colour.",
    createdAt: "2024-03-05T10:00:00Z",
    inStock: true,
  },
  {
    id: "prod_3",
    farmerId: "farmer_2",
    farmerName: "Sunita Devi",
    farmerLocation: "Amritsar, Punjab",
    farmerPhone: "9123456789",
    name: "Basmati Rice",
    category: "grains",
    quantity: 1000,
    unit: "kg",
    price: 65,
    images: [],
    grade: "A",
    description: "Aged basmati rice with long grains and signature aroma.",
    createdAt: "2024-03-10T10:00:00Z",
    inStock: true,
  },
  {
    id: "prod_4",
    farmerId: "farmer_2",
    farmerName: "Sunita Devi",
    farmerLocation: "Amritsar, Punjab",
    farmerPhone: "9123456789",
    name: "Wheat (Gehun)",
    category: "grains",
    quantity: 2000,
    unit: "kg",
    price: 22,
    images: [],
    grade: "B",
    description: "Fresh wheat harvest, suitable for atta milling.",
    createdAt: "2024-03-12T10:00:00Z",
    inStock: true,
  },
  {
    id: "prod_5",
    farmerId: "farmer_1",
    farmerName: "Ramesh Kumar",
    farmerLocation: "Nashik, Maharashtra",
    farmerPhone: "9876543210",
    name: "Grapes (Kishmish variety)",
    category: "fruits",
    quantity: 200,
    unit: "kg",
    price: 80,
    images: [],
    grade: "A",
    description: "Sweet seedless green grapes, export quality.",
    createdAt: "2024-03-15T10:00:00Z",
    inStock: true,
  },
  {
    id: "prod_6",
    farmerId: "farmer_2",
    farmerName: "Sunita Devi",
    farmerLocation: "Amritsar, Punjab",
    farmerPhone: "9123456789",
    name: "Chana Dal",
    category: "pulses",
    quantity: 500,
    unit: "kg",
    price: 75,
    images: [],
    grade: "B",
    description: "Clean split chickpeas, machine-processed.",
    createdAt: "2024-03-18T10:00:00Z",
    inStock: true,
  },
  {
    id: "prod_7",
    farmerId: "farmer_1",
    farmerName: "Ramesh Kumar",
    farmerLocation: "Nashik, Maharashtra",
    farmerPhone: "9876543210",
    name: "Alphonso Mangoes",
    category: "fruits",
    quantity: 100,
    unit: "dozen",
    price: 350,
    images: [],
    grade: "A",
    description: "Original Alphonso (Hapus) mangoes from Devgad.",
    createdAt: "2024-03-20T10:00:00Z",
    inStock: true,
  },
  {
    id: "prod_8",
    farmerId: "farmer_2",
    farmerName: "Sunita Devi",
    farmerLocation: "Amritsar, Punjab",
    farmerPhone: "9123456789",
    name: "Mustard Seeds",
    category: "others",
    quantity: 800,
    unit: "kg",
    price: 55,
    images: [],
    grade: "B",
    description: "Yellow mustard seeds for oil extraction or condiments.",
    createdAt: "2024-03-22T10:00:00Z",
    inStock: true,
  },
];

export const DEMO_ORDERS: Order[] = [
  {
    id: "ord_1",
    buyerId: "buyer_1",
    buyerName: "Anil Sharma",
    sellerId: "farmer_1",
    sellerName: "Ramesh Kumar",
    productId: "prod_1",
    productName: "Fresh Tomatoes",
    quantity: 50,
    total: 1250,
    status: "delivered",
    paymentMethod: "UPI",
    paymentId: "pay_demo_001",
    createdAt: "2024-03-02T14:00:00Z",
  },
  {
    id: "ord_2",
    buyerId: "buyer_1",
    buyerName: "Anil Sharma",
    sellerId: "farmer_2",
    sellerName: "Sunita Devi",
    productId: "prod_3",
    productName: "Basmati Rice",
    quantity: 100,
    total: 6500,
    status: "dispatched",
    paymentMethod: "Card",
    paymentId: "pay_demo_002",
    createdAt: "2024-03-11T09:00:00Z",
  },
];

export const DEMO_SCHEMES: Scheme[] = [
  {
    id: "sch_1",
    name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
    nameHi: "प्रधानमंत्री किसान सम्मान निधि",
    description: "Direct income support of ₹6,000 per year to small and marginal farmers, paid in three equal installments.",
    eligibility: ["Indian citizen", "Land ownership required", "Small or marginal farmer"],
    crops: ["all"],
    states: ["all"],
    minLand: 0,
    maxLand: 5,
    benefit: "₹6,000/year in 3 installments",
    link: "https://pmkisan.gov.in",
    category: "subsidy",
  },
  {
    id: "sch_2",
    name: "PMFBY (Pradhan Mantri Fasal Bima Yojana)",
    nameHi: "प्रधानमंत्री फसल बीमा योजना",
    description: "Crop insurance scheme providing financial support to farmers suffering crop loss/damage due to unforeseen events.",
    eligibility: ["Farming crop on insured land", "Enrolled before crop season"],
    crops: ["rice", "wheat", "tomatoes", "onions", "grapes", "cotton"],
    states: ["all"],
    benefit: "Up to full crop value coverage",
    link: "https://pmfby.gov.in",
    category: "insurance",
  },
  {
    id: "sch_3",
    name: "KCC (Kisan Credit Card)",
    nameHi: "किसान क्रेडिट कार्ड",
    description: "Provides short-term credit for cultivation, post-harvest expenses, and allied activities at concessional interest rates.",
    eligibility: ["Farmer or agricultural worker", "Valid bank account"],
    crops: ["all"],
    states: ["all"],
    benefit: "Credit up to ₹3 lakh at 7% interest (4% effective)",
    link: "https://www.nabard.org/content1.aspx?id=572",
    category: "loan",
  },
  {
    id: "sch_4",
    name: "eNAM (National Agriculture Market)",
    nameHi: "राष्ट्रीय कृषि बाजार",
    description: "Online trading platform for agricultural commodities allowing farmers to sell to buyers across India.",
    eligibility: ["Registered farmer", "Produces must be graded"],
    crops: ["all"],
    states: ["all"],
    benefit: "Better price discovery, reduced middlemen",
    link: "https://www.enam.gov.in",
    category: "market",
  },
  {
    id: "sch_5",
    name: "PKVY (Paramparagat Krishi Vikas Yojana)",
    nameHi: "परम्परागत कृषि विकास योजना",
    description: "Promotes organic farming cluster approach with financial assistance for certification and inputs.",
    eligibility: ["Farmer group of 50+", "Commitment to organic farming"],
    crops: ["vegetables", "fruits", "grains"],
    states: ["all"],
    minLand: 0,
    maxLand: 50,
    benefit: "₹50,000/hectare over 3 years",
    link: "https://pgsindia-ncof.gov.in",
    category: "subsidy",
  },
  {
    id: "sch_6",
    name: "RKVY (Rashtriya Krishi Vikas Yojana)",
    nameHi: "राष्ट्रीय कृषि विकास योजना",
    description: "State-level schemes to incentivise states to increase public investment in Agriculture.",
    eligibility: ["Individual farmer or FPO"],
    crops: ["all"],
    states: ["all"],
    benefit: "Project-based grants and subsidies",
    link: "https://rkvy.nic.in",
    category: "subsidy",
  },
  {
    id: "sch_7",
    name: "Soil Health Card Scheme",
    nameHi: "मृदा स्वास्थ्य कार्ड योजना",
    description: "Free soil testing and health card to help farmers understand soil nutrient status and improve yield.",
    eligibility: ["Any Indian farmer"],
    crops: ["all"],
    states: ["all"],
    benefit: "Free soil analysis + fertilizer recommendations",
    link: "https://soilhealth.dac.gov.in",
    category: "training",
  },
  {
    id: "sch_8",
    name: "Maharashtra Shetkari Sanman Yojana",
    nameHi: "महाराष्ट्र शेतकरी सन्मान योजना",
    description: "Maharashtra state scheme providing direct benefit transfer to small farmers for crop support.",
    eligibility: ["Maharashtra resident farmer"],
    crops: ["all"],
    states: ["Maharashtra"],
    benefit: "₹12,000/year supplemental income",
    link: "https://mahadbt.maharashtra.gov.in",
    category: "subsidy",
  },
  {
    id: "sch_9",
    name: "Punjab Kisan Karj Mafi Yojana",
    nameHi: "पंजाब किसान कर्ज माफी योजना",
    description: "Punjab state agricultural loan waiver scheme for small and marginal farmers.",
    eligibility: ["Punjab resident farmer", "Loan from nationalized bank"],
    crops: ["rice", "wheat"],
    states: ["Punjab"],
    benefit: "Loan waiver up to ₹2 lakh",
    link: "https://punjab.gov.in",
    category: "loan",
  },
  {
    id: "sch_10",
    name: "National Horticulture Mission (NHM)",
    nameHi: "राष्ट्रीय बागवानी मिशन",
    description: "Promotes holistic growth of horticulture sector with subsidies on infrastructure and planting material.",
    eligibility: ["Horticulture farmer"],
    crops: ["fruits", "vegetables"],
    states: ["all"],
    benefit: "50-100% subsidy on selected equipment",
    link: "https://nhb.gov.in",
    category: "subsidy",
  },
];

export const MARKET_PRICES_FALLBACK = [
  { commodity: "Tomato", market: "Nashik", state: "Maharashtra", minPrice: 800, maxPrice: 1200, modalPrice: 1000, date: new Date().toLocaleDateString("en-IN") },
  { commodity: "Onion", market: "Lasalgaon", state: "Maharashtra", minPrice: 600, maxPrice: 900, modalPrice: 750, date: new Date().toLocaleDateString("en-IN") },
  { commodity: "Potato", market: "Agra", state: "Uttar Pradesh", minPrice: 500, maxPrice: 800, modalPrice: 650, date: new Date().toLocaleDateString("en-IN") },
  { commodity: "Rice (Basmati)", market: "Amritsar", state: "Punjab", minPrice: 2800, maxPrice: 3500, modalPrice: 3100, date: new Date().toLocaleDateString("en-IN") },
  { commodity: "Wheat", market: "Ludhiana", state: "Punjab", minPrice: 1900, maxPrice: 2200, modalPrice: 2050, date: new Date().toLocaleDateString("en-IN") },
  { commodity: "Chana Dal", market: "Indore", state: "Madhya Pradesh", minPrice: 4200, maxPrice: 5000, modalPrice: 4600, date: new Date().toLocaleDateString("en-IN") },
  { commodity: "Mango (Alphonso)", market: "Ratnagiri", state: "Maharashtra", minPrice: 15000, maxPrice: 22000, modalPrice: 18000, date: new Date().toLocaleDateString("en-IN") },
  { commodity: "Cabbage", market: "Bangalore", state: "Karnataka", minPrice: 400, maxPrice: 700, modalPrice: 550, date: new Date().toLocaleDateString("en-IN") },
  { commodity: "Paddy (Dhan)", market: "Cuttack", state: "Odisha", minPrice: 1800, maxPrice: 2100, modalPrice: 1950, date: new Date().toLocaleDateString("en-IN") },
  { commodity: "Cotton", market: "Akola", state: "Maharashtra", minPrice: 6200, maxPrice: 7000, modalPrice: 6600, date: new Date().toLocaleDateString("en-IN") },
  { commodity: "Mustard", market: "Jaipur", state: "Rajasthan", minPrice: 4500, maxPrice: 5500, modalPrice: 5000, date: new Date().toLocaleDateString("en-IN") },
  { commodity: "Carrot", market: "Shimla", state: "Himachal Pradesh", minPrice: 1200, maxPrice: 1800, modalPrice: 1500, date: new Date().toLocaleDateString("en-IN") },
];
