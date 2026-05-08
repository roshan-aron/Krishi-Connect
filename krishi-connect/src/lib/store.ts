// ── Server-side In-Memory Store ───────────────────────────────────────────────
// This module acts as the "database" for the duration of the dev server session.
// Data is reset when `npm run dev` restarts — no MySQL required.

export interface StoreUser {
  id: string;
  name: string;
  phone: string;
  email?: string;
  passwordHash: string; // In production: bcrypt. Here: plain for demo
  role: "farmer" | "buyer";
  location: string;
  createdAt: string;
  avatar?: string;
}

export interface StoreProduct {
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

export interface StoreMessage {
  id: string;
  fromId: string;
  toId: string;
  fromName: string;
  message: string;
  timestamp: string;
  read: boolean;
}

// ── Image URLs (Verified correct Unsplash photos) ─────────────────────────────
const IMAGES = {
  // Vegetables
  tomato:      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&q=80", // Red tomatoes
  onion:       "https://images.unsplash.com/photo-1518977956812-cd3adadaaf31?w=600&q=80", // Red onions
  potato:      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&q=80", // Potatoes
  carrot:      "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&q=80", // Carrots
  chilli:      "https://images.unsplash.com/photo-1585247226801-bc613c441316?w=600&q=80", // Red chillies
  cauliflower: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&q=80", // Cauliflower
  cabbage:     "https://images.unsplash.com/photo-1594282486756-576bf4f1ada3?w=600&q=80", // Green cabbage
  spinach:     "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&q=80", // Spinach
  corn:        "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600&q=80", // Sweet corn
  pumpkin:     "https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=600&q=80", // Pumpkin
  // Fruits
  mango:       "https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&q=80", // Mangoes
  grapes:      "https://images.unsplash.com/photo-1596363505729-4190a9506133?w=600&q=80", // Green grapes
  banana:      "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=600&q=80", // Bananas
  apple:       "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&q=80", // Apples
  // Grains
  rice:        "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80", // Rice
  wheat:       "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80", // Wheat
  // Pulses / Others
  lentils:     "https://images.unsplash.com/photo-1585934529323-93f8e5bd57e3?w=600&q=80", // Chana Dal / Lentils
  garlic:      "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=600&q=80", // Garlic
  ginger:      "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=600&q=80", // Ginger
  cotton:      "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=600&q=80", // Cotton
};

// ── Seed Data ─────────────────────────────────────────────────────────────────
function seedUsers(): StoreUser[] {
  return [
    {
      id: "farmer_1",
      name: "Ramesh Kumar",
      phone: "9876543210",
      email: "ramesh@example.com",
      passwordHash: "password123",
      role: "farmer",
      location: "Nashik, Maharashtra",
      createdAt: "2024-01-15T10:00:00Z",
    },
    {
      id: "farmer_2",
      name: "Sunita Devi",
      phone: "9123456789",
      passwordHash: "password123",
      role: "farmer",
      location: "Amritsar, Punjab",
      createdAt: "2024-02-10T10:00:00Z",
    },
    {
      id: "farmer_3",
      name: "Mohan Patel",
      phone: "9765432100",
      passwordHash: "password123",
      role: "farmer",
      location: "Anand, Gujarat",
      createdAt: "2024-02-20T10:00:00Z",
    },
    {
      id: "farmer_4",
      name: "Lakshmi Reddy",
      phone: "9654321098",
      passwordHash: "password123",
      role: "farmer",
      location: "Vijayawada, Andhra Pradesh",
      createdAt: "2024-03-01T10:00:00Z",
    },
    {
      id: "buyer_1",
      name: "Anil Sharma",
      phone: "9988776655",
      email: "anil@example.com",
      passwordHash: "password123",
      role: "buyer",
      location: "Mumbai, Maharashtra",
      createdAt: "2024-01-20T10:00:00Z",
    },
    {
      id: "buyer_2",
      name: "Priya Verma",
      phone: "9877665544",
      email: "priya@example.com",
      passwordHash: "password123",
      role: "buyer",
      location: "Delhi, Delhi",
      createdAt: "2024-02-05T10:00:00Z",
    },
  ];
}

function seedProducts(): StoreProduct[] {
  return [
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
      images: [IMAGES.tomato],
      grade: "A",
      description: "Freshly harvested red tomatoes from organic farm. No pesticides used. Perfect for cooking and salads.",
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
      images: [IMAGES.onion],
      grade: "A",
      description: "Premium quality red onions, perfect size and uniform colour. Dried and ready to ship.",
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
      images: [IMAGES.rice],
      grade: "A",
      description: "Long-grain aged basmati rice with signature aroma. Export quality, machine cleaned.",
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
      images: [IMAGES.wheat],
      grade: "B",
      description: "Fresh wheat harvest, suitable for atta milling. Cleaned and stored in dry conditions.",
      createdAt: "2024-03-12T10:00:00Z",
      inStock: true,
    },
    {
      id: "prod_5",
      farmerId: "farmer_1",
      farmerName: "Ramesh Kumar",
      farmerLocation: "Nashik, Maharashtra",
      farmerPhone: "9876543210",
      name: "Alphonso Mangoes",
      category: "fruits",
      quantity: 100,
      unit: "dozen",
      price: 350,
      images: [IMAGES.mango],
      grade: "A",
      description: "Original Alphonso (Hapus) mangoes from Devgad. Rich golden colour, sweet fragrance.",
      createdAt: "2024-03-15T10:00:00Z",
      inStock: true,
    },
    {
      id: "prod_6",
      farmerId: "farmer_1",
      farmerName: "Ramesh Kumar",
      farmerLocation: "Nashik, Maharashtra",
      farmerPhone: "9876543210",
      name: "Grapes (Kishmish)",
      category: "fruits",
      quantity: 200,
      unit: "kg",
      price: 80,
      images: [IMAGES.grapes],
      grade: "A",
      description: "Sweet seedless green grapes, export quality. Perfect for fresh consumption and winemaking.",
      createdAt: "2024-03-18T10:00:00Z",
      inStock: true,
    },
    {
      id: "prod_7",
      farmerId: "farmer_3",
      farmerName: "Mohan Patel",
      farmerLocation: "Anand, Gujarat",
      farmerPhone: "9765432100",
      name: "Baby Potatoes",
      category: "vegetables",
      quantity: 400,
      unit: "kg",
      price: 20,
      images: [IMAGES.potato],
      grade: "A",
      description: "Fresh baby potatoes from Gujarat. Perfect for curries and dum aloo preparations.",
      createdAt: "2024-03-20T10:00:00Z",
      inStock: true,
    },
    {
      id: "prod_8",
      farmerId: "farmer_3",
      farmerName: "Mohan Patel",
      farmerLocation: "Anand, Gujarat",
      farmerPhone: "9765432100",
      name: "Fresh Carrots",
      category: "vegetables",
      quantity: 250,
      unit: "kg",
      price: 30,
      images: [IMAGES.carrot],
      grade: "A",
      description: "Crunchy orange carrots, freshly harvested. High in beta-carotene.",
      createdAt: "2024-03-22T10:00:00Z",
      inStock: true,
    },
    {
      id: "prod_9",
      farmerId: "farmer_4",
      farmerName: "Lakshmi Reddy",
      farmerLocation: "Vijayawada, Andhra Pradesh",
      farmerPhone: "9654321098",
      name: "Red Chillies",
      category: "others",
      quantity: 150,
      unit: "kg",
      price: 120,
      images: [IMAGES.chilli],
      grade: "A",
      description: "Premium quality Guntur red chillies. Highly pungent, ideal for spice processing.",
      createdAt: "2024-03-25T10:00:00Z",
      inStock: true,
    },
    {
      id: "prod_10",
      farmerId: "farmer_4",
      farmerName: "Lakshmi Reddy",
      farmerLocation: "Vijayawada, Andhra Pradesh",
      farmerPhone: "9654321098",
      name: "Cauliflower",
      category: "vegetables",
      quantity: 180,
      unit: "kg",
      price: 35,
      images: [IMAGES.cauliflower],
      grade: "B",
      description: "White curd cauliflower, freshly cut from field. Good for curries and pickles.",
      createdAt: "2024-03-28T10:00:00Z",
      inStock: true,
    },
    {
      id: "prod_11",
      farmerId: "farmer_2",
      farmerName: "Sunita Devi",
      farmerLocation: "Amritsar, Punjab",
      farmerPhone: "9123456789",
      name: "Chana Dal",
      category: "pulses",
      quantity: 500,
      unit: "kg",
      price: 75,
      images: [IMAGES.lentils],
      grade: "B",
      description: "Clean split chickpeas, machine-processed. Ideal for dal, chaat and besan making.",
      createdAt: "2024-04-01T10:00:00Z",
      inStock: true,
    },
    {
      id: "prod_12",
      farmerId: "farmer_3",
      farmerName: "Mohan Patel",
      farmerLocation: "Anand, Gujarat",
      farmerPhone: "9765432100",
      name: "Fresh Bananas",
      category: "fruits",
      quantity: 300,
      unit: "dozen",
      price: 40,
      images: [IMAGES.banana],
      grade: "A",
      description: "Cavendish bananas, naturally ripened. Sweet and perfect for daily consumption.",
      createdAt: "2024-04-05T10:00:00Z",
      inStock: true,
    },
    {
      id: "prod_13",
      farmerId: "farmer_1",
      farmerName: "Ramesh Kumar",
      farmerLocation: "Nashik, Maharashtra",
      farmerPhone: "9876543210",
      name: "Green Cabbage",
      category: "vegetables",
      quantity: 200,
      unit: "kg",
      price: 15,
      images: [IMAGES.cabbage],
      grade: "B",
      description: "Tender green cabbage heads, fresh from the farm. Perfect for salads and sabzi.",
      createdAt: "2024-04-08T10:00:00Z",
      inStock: true,
    },
    {
      id: "prod_14",
      farmerId: "farmer_4",
      farmerName: "Lakshmi Reddy",
      farmerLocation: "Vijayawada, Andhra Pradesh",
      farmerPhone: "9654321098",
      name: "Sweet Corn",
      category: "vegetables",
      quantity: 400,
      unit: "kg",
      price: 28,
      images: [IMAGES.corn],
      grade: "A",
      description: "Yellow sweet corn, harvested at peak sweetness. Great for direct consumption and processing.",
      createdAt: "2024-04-10T10:00:00Z",
      inStock: true,
    },
    {
      id: "prod_15",
      farmerId: "farmer_3",
      farmerName: "Mohan Patel",
      farmerLocation: "Anand, Gujarat",
      farmerPhone: "9765432100",
      name: "Fresh Garlic",
      category: "others",
      quantity: 100,
      unit: "kg",
      price: 90,
      images: [IMAGES.garlic],
      grade: "A",
      description: "White garlic bulbs, fully dried and cured. Strong aroma, perfect for cooking and pickling.",
      createdAt: "2024-04-12T10:00:00Z",
      inStock: true,
    },
  ];
}

function seedMessages(): StoreMessage[] {
  return [
    {
      id: "msg_1",
      fromId: "buyer_1",
      toId: "farmer_1",
      fromName: "Anil Sharma",
      message: "Namaste! I saw your tomatoes listing. Is it still available?",
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      read: true,
    },
    {
      id: "msg_2",
      fromId: "farmer_1",
      toId: "buyer_1",
      fromName: "Ramesh Kumar",
      message: "Ji haan! 500 kg available hai. Grade A quality, freshly harvested this morning.",
      timestamp: new Date(Date.now() - 3500000).toISOString(),
      read: true,
    },
    {
      id: "msg_3",
      fromId: "buyer_1",
      toId: "farmer_1",
      fromName: "Anil Sharma",
      message: "What is the final rate for 50 kg? Can you deliver to Mumbai?",
      timestamp: new Date(Date.now() - 3400000).toISOString(),
      read: true,
    },
    {
      id: "msg_4",
      fromId: "farmer_1",
      toId: "buyer_1",
      fromName: "Ramesh Kumar",
      message: "For 50 kg I can give ₹22/kg. Delivery to Mumbai in 2 days — freight charges ₹200 extra.",
      timestamp: new Date(Date.now() - 3300000).toISOString(),
      read: false,
    },
    {
      id: "msg_5",
      fromId: "buyer_2",
      toId: "farmer_2",
      fromName: "Priya Verma",
      message: "Hello! I need 200 kg of Basmati rice. What is the minimum order?",
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      read: true,
    },
    {
      id: "msg_6",
      fromId: "farmer_2",
      toId: "buyer_2",
      fromName: "Sunita Devi",
      message: "Minimum order is 50 kg. For 200 kg I can offer ₹62/kg with free delivery to Delhi.",
      timestamp: new Date(Date.now() - 7000000).toISOString(),
      read: true,
    },
  ];
}

// ── Order Types ───────────────────────────────────────────────────────────────

export interface TrackingUpdate {
  status: string;
  timestamp: string;
  location?: string;
  note?: string;
}

export interface StoreOrder {
  id: string;
  buyerId: string;
  buyerName: string;
  sellerId: string;
  sellerName: string;
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  total: number;
  status: "placed" | "confirmed" | "packed" | "dispatched" | "out_for_delivery" | "delivered" | "cancelled";
  paymentMethod: string;
  paymentId: string;
  deliveryAddress: string;
  estimatedDelivery: string;
  deliveryPartner: { name: string; phone: string; vehicle: string };
  trackingUpdates: TrackingUpdate[];
  createdAt: string;
}

function seedOrders(): StoreOrder[] {
  const now = Date.now();
  return [
    {
      id: "ord_1",
      buyerId: "buyer_1", buyerName: "Anil Sharma",
      sellerId: "farmer_1", sellerName: "Ramesh Kumar",
      productId: "prod_1", productName: "Fresh Tomatoes",
      productImage: IMAGES.tomato,
      quantity: 50, unit: "kg", unitPrice: 25, total: 1250,
      status: "delivered", paymentMethod: "UPI", paymentId: "pay_demo_001",
      deliveryAddress: "Mumbai, Maharashtra",
      estimatedDelivery: new Date(now - 86400000).toISOString(),
      deliveryPartner: { name: "Raju Singh", phone: "9000000001", vehicle: "Mini Truck" },
      trackingUpdates: [
        { status: "placed", timestamp: new Date(now - 432000000).toISOString(), note: "Order placed" },
        { status: "confirmed", timestamp: new Date(now - 345600000).toISOString(), note: "Farmer confirmed" },
        { status: "packed", timestamp: new Date(now - 259200000).toISOString(), note: "Packed for shipping" },
        { status: "dispatched", timestamp: new Date(now - 172800000).toISOString(), location: "Nashik", note: "Left warehouse" },
        { status: "out_for_delivery", timestamp: new Date(now - 100800000).toISOString(), location: "Mumbai", note: "Out for delivery" },
        { status: "delivered", timestamp: new Date(now - 86400000).toISOString(), location: "Mumbai", note: "Delivered" },
      ],
      createdAt: new Date(now - 432000000).toISOString(),
    },
    {
      id: "ord_2",
      buyerId: "buyer_1", buyerName: "Anil Sharma",
      sellerId: "farmer_2", sellerName: "Sunita Devi",
      productId: "prod_3", productName: "Basmati Rice",
      productImage: IMAGES.rice,
      quantity: 100, unit: "kg", unitPrice: 65, total: 6500,
      status: "dispatched", paymentMethod: "Card", paymentId: "pay_demo_002",
      deliveryAddress: "Mumbai, Maharashtra",
      estimatedDelivery: new Date(now + 172800000).toISOString(),
      deliveryPartner: { name: "Vikram Yadav", phone: "9000000002", vehicle: "Tempo" },
      trackingUpdates: [
        { status: "placed", timestamp: new Date(now - 259200000).toISOString(), note: "Order placed" },
        { status: "confirmed", timestamp: new Date(now - 172800000).toISOString(), note: "Farmer confirmed" },
        { status: "packed", timestamp: new Date(now - 100800000).toISOString(), note: "Packed" },
        { status: "dispatched", timestamp: new Date(now - 43200000).toISOString(), location: "Amritsar", note: "In transit" },
      ],
      createdAt: new Date(now - 259200000).toISOString(),
    },
  ];
}

// ── Global Store (module-level singleton) ─────────────────────────────────────
declare global {
  // eslint-disable-next-line no-var
  var __krishiStore: {
    users: StoreUser[];
    products: StoreProduct[];
    messages: StoreMessage[];
    orders: StoreOrder[];
  } | undefined;
}

if (!global.__krishiStore) {
  global.__krishiStore = {
    users: seedUsers(),
    products: seedProducts(),
    messages: seedMessages(),
    orders: seedOrders(),
  };
}

export const store = global.__krishiStore;

// ── Helper Functions ──────────────────────────────────────────────────────────

export function getUserByPhone(phone: string): StoreUser | undefined {
  return store.users.find((u) => u.phone === phone);
}

export function getUserById(id: string): StoreUser | undefined {
  return store.users.find((u) => u.id === id);
}

export function createUser(data: Omit<StoreUser, "id" | "createdAt">): StoreUser {
  const newUser: StoreUser = {
    ...data,
    id: `${data.role}_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  store.users.push(newUser);
  return newUser;
}

export function getProducts(filters?: {
  category?: string;
  search?: string;
  grade?: string;
  farmerId?: string;
}): StoreProduct[] {
  let products = [...store.products];
  if (filters?.category && filters.category !== "all") {
    products = products.filter((p) => p.category === filters.category);
  }
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.farmerLocation.toLowerCase().includes(q) ||
        p.farmerName.toLowerCase().includes(q)
    );
  }
  if (filters?.grade && filters.grade !== "all") {
    products = products.filter((p) => p.grade === filters.grade);
  }
  if (filters?.farmerId) {
    products = products.filter((p) => p.farmerId === filters.farmerId);
  }
  return products;
}

export function getProductById(id: string): StoreProduct | undefined {
  return store.products.find((p) => p.id === id);
}

export function createProduct(data: Omit<StoreProduct, "id" | "createdAt">): StoreProduct {
  const newProduct: StoreProduct = {
    ...data,
    id: `prod_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  store.products.push(newProduct);
  return newProduct;
}

export function getMessages(userId1: string, userId2: string): StoreMessage[] {
  return store.messages.filter(
    (m) =>
      (m.fromId === userId1 && m.toId === userId2) ||
      (m.fromId === userId2 && m.toId === userId1)
  ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
}

export function createMessage(data: Omit<StoreMessage, "id">): StoreMessage {
  const newMsg: StoreMessage = {
    ...data,
    id: `msg_${Date.now()}_${Math.random().toString(36).slice(2)}`,
  };
  store.messages.push(newMsg);
  return newMsg;
}

export function getConversations(userId: string) {
  const msgs = store.messages.filter(
    (m) => m.fromId === userId || m.toId === userId
  );
  const partnerIds = new Set<string>();
  msgs.forEach((m) => {
    partnerIds.add(m.fromId === userId ? m.toId : m.fromId);
  });

  return Array.from(partnerIds).map((partnerId) => {
    const partner = getUserById(partnerId);
    const conversation = getMessages(userId, partnerId);
    const lastMsg = conversation[conversation.length - 1];
    const unread = conversation.filter((m) => m.toId === userId && !m.read).length;
    return {
      partnerId,
      partnerName: partner?.name || "Unknown",
      partnerRole: partner?.role || "farmer",
      partnerLocation: partner?.location || "",
      lastMessage: lastMsg?.message || "",
      lastTimestamp: lastMsg?.timestamp || "",
      unread,
    };
  });
}

export function markMessagesRead(fromId: string, toId: string) {
  store.messages.forEach((m) => {
    if (m.fromId === fromId && m.toId === toId) {
      m.read = true;
    }
  });
}

// ── Order Helpers ─────────────────────────────────────────────────────────────

export function getOrders(filters?: { buyerId?: string; sellerId?: string }): StoreOrder[] {
  let orders = [...store.orders];
  if (filters?.buyerId) orders = orders.filter((o) => o.buyerId === filters.buyerId);
  if (filters?.sellerId) orders = orders.filter((o) => o.sellerId === filters.sellerId);
  return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getOrderById(id: string): StoreOrder | undefined {
  return store.orders.find((o) => o.id === id);
}

export function createOrder(data: Omit<StoreOrder, "id" | "createdAt" | "trackingUpdates" | "estimatedDelivery" | "deliveryPartner">): StoreOrder {
  const partners = [
    { name: "Raju Singh", phone: "9000000001", vehicle: "Mini Truck" },
    { name: "Vikram Yadav", phone: "9000000002", vehicle: "Tempo" },
    { name: "Suresh Kumar", phone: "9000000003", vehicle: "Pickup Van" },
  ];
  const newOrder: StoreOrder = {
    ...data,
    id: `ord_${Date.now()}`,
    createdAt: new Date().toISOString(),
    estimatedDelivery: new Date(Date.now() + 3 * 86400000).toISOString(),
    deliveryPartner: partners[Math.floor(Math.random() * partners.length)],
    trackingUpdates: [
      { status: "placed", timestamp: new Date().toISOString(), note: "Order placed successfully" },
    ],
  };
  store.orders.push(newOrder);
  return newOrder;
}

export function updateOrderStatus(orderId: string, status: StoreOrder["status"], location?: string, note?: string) {
  const order = store.orders.find((o) => o.id === orderId);
  if (!order) return null;
  order.status = status;
  order.trackingUpdates.push({
    status,
    timestamp: new Date().toISOString(),
    location,
    note: note || status.replace(/_/g, " "),
  });
  return order;
}

// ── Recommendation Helpers ────────────────────────────────────────────────────

const SEASONAL_CATEGORIES: Record<number, string[]> = {
  0: ["grains", "vegetables"], 1: ["grains", "vegetables"], 2: ["fruits", "vegetables"],
  3: ["fruits", "vegetables"], 4: ["fruits", "others"],    5: ["fruits", "others"],
  6: ["vegetables", "grains"],  7: ["vegetables", "grains"], 8: ["vegetables", "pulses"],
  9: ["vegetables", "pulses"], 10: ["grains", "pulses"],   11: ["grains", "pulses"],
};

const RELATED_CATEGORIES: Record<string, string[]> = {
  vegetables: ["fruits", "others"],
  fruits: ["vegetables", "others"],
  grains: ["pulses", "others"],
  pulses: ["grains", "vegetables"],
  others: ["vegetables", "pulses"],
};

export function getRecommendedProducts(buyerLocation?: string, limit = 6) {
  const all = [...store.products].filter((p) => p.inStock);
  const month = new Date().getMonth();
  const seasonal = SEASONAL_CATEGORIES[month] || ["vegetables"];

  // Location-based: same state
  const buyerState = buyerLocation?.split(",").pop()?.trim().toLowerCase() || "";
  const nearby = buyerState
    ? all.filter((p) => p.farmerLocation.toLowerCase().includes(buyerState))
    : [];

  // Seasonal
  const seasonalProducts = all.filter((p) => seasonal.includes(p.category));

  // Merge & deduplicate, prioritize Grade A
  const seen = new Set<string>();
  const recommended: StoreProduct[] = [];
  for (const p of [...nearby, ...seasonalProducts, ...all]) {
    if (!seen.has(p.id)) {
      seen.add(p.id);
      recommended.push(p);
    }
  }
  recommended.sort((a, b) => {
    if (a.grade === "A" && b.grade !== "A") return -1;
    if (b.grade === "A" && a.grade !== "A") return 1;
    return 0;
  });

  return recommended.slice(0, limit);
}

export function getTrendingProducts(buyerLocation?: string, limit = 6) {
  const all = [...store.products].filter((p) => p.inStock && p.grade === "A");
  const buyerState = buyerLocation?.split(",").pop()?.trim().toLowerCase() || "";
  if (buyerState) {
    const local = all.filter((p) => p.farmerLocation.toLowerCase().includes(buyerState));
    if (local.length >= 3) return local.slice(0, limit);
  }
  return all.slice(0, limit);
}

export function getRelatedProducts(category: string, excludeId: string, limit = 4) {
  const related = RELATED_CATEGORIES[category] || [];
  const all = [...store.products].filter((p) => p.inStock && p.id !== excludeId);
  const results = all.filter((p) => related.includes(p.category) || p.category === category);
  return results.slice(0, limit);
}

