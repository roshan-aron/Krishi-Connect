// prisma/seed.ts
// Run with: npx ts-node prisma/seed.ts
// Or add "prisma": { "seed": "ts-node prisma/seed.ts" } to package.json

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const IMAGES = {
  tomato:      "https://images.unsplash.com/photo-1607305387299-a3d9611cd469?w=600&q=80",
  onion:       "https://images.unsplash.com/photo-1508747703725-719777637510?w=600&q=80",
  potato:      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&q=80",
  carrot:      "https://images.unsplash.com/photo-1447175008436-054170c2e979?w=600&q=80",
  chilli:      "https://images.unsplash.com/photo-1526346698789-22fd84314424?w=600&q=80",
  cauliflower: "https://images.unsplash.com/photo-1510627489930-0c1b0bfb6785?w=600&q=80",
  cabbage:     "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=600&q=80",
  corn:        "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600&q=80",
  mango:       "https://images.unsplash.com/photo-1591073113125-e46713c829ed?w=600&q=80",
  grapes:      "https://images.unsplash.com/photo-1601574465779-76d6dbb88557?w=600&q=80",
  banana:      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&q=80",
  rice:        "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80",
  wheat:       "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80",
  lentils:     "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=600&q=80",
  garlic:      "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=600&q=80",
};

async function main() {
  console.log("🌱 Seeding Krishi Connect database...");

  // Clear existing data
  await prisma.message.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  // Create farmers
  const farmer1 = await prisma.user.create({
    data: {
      id: "farmer_1",
      name: "Ramesh Kumar",
      phone: "9876543210",
      email: "ramesh@example.com",
      password: "password123",
      role: "FARMER",
      location: "Nashik, Maharashtra",
    },
  });

  const farmer2 = await prisma.user.create({
    data: {
      id: "farmer_2",
      name: "Sunita Devi",
      phone: "9123456789",
      password: "password123",
      role: "FARMER",
      location: "Amritsar, Punjab",
    },
  });

  const farmer3 = await prisma.user.create({
    data: {
      id: "farmer_3",
      name: "Mohan Patel",
      phone: "9765432100",
      password: "password123",
      role: "FARMER",
      location: "Anand, Gujarat",
    },
  });

  const farmer4 = await prisma.user.create({
    data: {
      id: "farmer_4",
      name: "Lakshmi Reddy",
      phone: "9654321098",
      password: "password123",
      role: "FARMER",
      location: "Vijayawada, Andhra Pradesh",
    },
  });

  // Create buyers
  const buyer1 = await prisma.user.create({
    data: {
      id: "buyer_1",
      name: "Anil Sharma",
      phone: "9988776655",
      email: "anil@example.com",
      password: "password123",
      role: "BUYER",
      location: "Mumbai, Maharashtra",
    },
  });

  const buyer2 = await prisma.user.create({
    data: {
      id: "buyer_2",
      name: "Priya Verma",
      phone: "9877665544",
      email: "priya@example.com",
      password: "password123",
      role: "BUYER",
      location: "Delhi, Delhi",
    },
  });

  // Create products
  const products = [
    { farmerId: farmer1.id, farmerName: farmer1.name, farmerLocation: farmer1.location, farmerPhone: farmer1.phone, name: "Fresh Tomatoes", category: "VEGETABLES" as const, quantity: 500, unit: "kg", price: 25, images: JSON.stringify([IMAGES.tomato]), grade: "A" as const, description: "Freshly harvested red tomatoes from organic farm. No pesticides used." },
    { farmerId: farmer1.id, farmerName: farmer1.name, farmerLocation: farmer1.location, farmerPhone: farmer1.phone, name: "Red Onions", category: "VEGETABLES" as const, quantity: 300, unit: "kg", price: 18, images: JSON.stringify([IMAGES.onion]), grade: "A" as const, description: "Premium quality red onions with perfect size and uniform colour." },
    { farmerId: farmer2.id, farmerName: farmer2.name, farmerLocation: farmer2.location, farmerPhone: farmer2.phone, name: "Basmati Rice", category: "GRAINS" as const, quantity: 1000, unit: "kg", price: 65, images: JSON.stringify([IMAGES.rice]), grade: "A" as const, description: "Long-grain aged basmati rice with signature aroma. Export quality." },
    { farmerId: farmer2.id, farmerName: farmer2.name, farmerLocation: farmer2.location, farmerPhone: farmer2.phone, name: "Wheat (Gehun)", category: "GRAINS" as const, quantity: 2000, unit: "kg", price: 22, images: JSON.stringify([IMAGES.wheat]), grade: "B" as const, description: "Fresh wheat harvest, suitable for atta milling." },
    { farmerId: farmer1.id, farmerName: farmer1.name, farmerLocation: farmer1.location, farmerPhone: farmer1.phone, name: "Alphonso Mangoes", category: "FRUITS" as const, quantity: 100, unit: "dozen", price: 350, images: JSON.stringify([IMAGES.mango]), grade: "A" as const, description: "Original Alphonso (Hapus) mangoes from Devgad. Rich golden colour, sweet fragrance." },
    { farmerId: farmer1.id, farmerName: farmer1.name, farmerLocation: farmer1.location, farmerPhone: farmer1.phone, name: "Grapes (Kishmish)", category: "FRUITS" as const, quantity: 200, unit: "kg", price: 80, images: JSON.stringify([IMAGES.grapes]), grade: "A" as const, description: "Sweet seedless green grapes, export quality." },
    { farmerId: farmer3.id, farmerName: farmer3.name, farmerLocation: farmer3.location, farmerPhone: farmer3.phone, name: "Baby Potatoes", category: "VEGETABLES" as const, quantity: 400, unit: "kg", price: 20, images: JSON.stringify([IMAGES.potato]), grade: "A" as const, description: "Fresh baby potatoes from Gujarat. Perfect for curries and dum aloo." },
    { farmerId: farmer3.id, farmerName: farmer3.name, farmerLocation: farmer3.location, farmerPhone: farmer3.phone, name: "Fresh Carrots", category: "VEGETABLES" as const, quantity: 250, unit: "kg", price: 30, images: JSON.stringify([IMAGES.carrot]), grade: "A" as const, description: "Crunchy orange carrots, freshly harvested. High in beta-carotene." },
    { farmerId: farmer4.id, farmerName: farmer4.name, farmerLocation: farmer4.location, farmerPhone: farmer4.phone, name: "Guntur Red Chillies", category: "OTHERS" as const, quantity: 150, unit: "kg", price: 120, images: JSON.stringify([IMAGES.chilli]), grade: "A" as const, description: "Premium quality Guntur red chillies. Highly pungent, ideal for spice processing." },
    { farmerId: farmer4.id, farmerName: farmer4.name, farmerLocation: farmer4.location, farmerPhone: farmer4.phone, name: "Cauliflower", category: "VEGETABLES" as const, quantity: 180, unit: "kg", price: 35, images: JSON.stringify([IMAGES.cauliflower]), grade: "B" as const, description: "White curd cauliflower, freshly cut from field." },
    { farmerId: farmer2.id, farmerName: farmer2.name, farmerLocation: farmer2.location, farmerPhone: farmer2.phone, name: "Chana Dal", category: "PULSES" as const, quantity: 500, unit: "kg", price: 75, images: JSON.stringify([IMAGES.lentils]), grade: "B" as const, description: "Clean split chickpeas, machine-processed." },
    { farmerId: farmer3.id, farmerName: farmer3.name, farmerLocation: farmer3.location, farmerPhone: farmer3.phone, name: "Fresh Bananas", category: "FRUITS" as const, quantity: 300, unit: "dozen", price: 40, images: JSON.stringify([IMAGES.banana]), grade: "A" as const, description: "Cavendish bananas, naturally ripened. Sweet and perfect for daily consumption." },
    { farmerId: farmer1.id, farmerName: farmer1.name, farmerLocation: farmer1.location, farmerPhone: farmer1.phone, name: "Green Cabbage", category: "VEGETABLES" as const, quantity: 200, unit: "kg", price: 15, images: JSON.stringify([IMAGES.cabbage]), grade: "B" as const, description: "Tender green cabbage heads, fresh from the farm." },
    { farmerId: farmer4.id, farmerName: farmer4.name, farmerLocation: farmer4.location, farmerPhone: farmer4.phone, name: "Sweet Corn", category: "VEGETABLES" as const, quantity: 400, unit: "kg", price: 28, images: JSON.stringify([IMAGES.corn]), grade: "A" as const, description: "Yellow sweet corn, harvested at peak sweetness." },
    { farmerId: farmer3.id, farmerName: farmer3.name, farmerLocation: farmer3.location, farmerPhone: farmer3.phone, name: "Fresh Garlic", category: "OTHERS" as const, quantity: 100, unit: "kg", price: 90, images: JSON.stringify([IMAGES.garlic]), grade: "A" as const, description: "White garlic bulbs, fully dried and cured. Strong aroma." },
  ];

  for (const p of products) {
    await prisma.product.create({ data: { ...p, inStock: true } });
  }

  // Seed some messages
  await prisma.message.create({
    data: { fromId: buyer1.id, toId: farmer1.id, fromName: buyer1.name, message: "Namaste! I saw your tomatoes listing. Is it still available?", read: true },
  });
  await prisma.message.create({
    data: { fromId: farmer1.id, toId: buyer1.id, fromName: farmer1.name, message: "Ji haan! 500 kg available hai. Grade A quality, freshly harvested this morning.", read: true },
  });
  await prisma.message.create({
    data: { fromId: buyer1.id, toId: farmer1.id, fromName: buyer1.name, message: "What is the final rate for 50 kg? Can you deliver to Mumbai?", read: true },
  });
  await prisma.message.create({
    data: { fromId: farmer1.id, toId: buyer1.id, fromName: farmer1.name, message: "For 50 kg I can give ₹22/kg. Delivery in 2 days — freight charges ₹200 extra.", read: false },
  });

  console.log("✅ Database seeded successfully!");
  console.log(`   Users: 4 farmers, 2 buyers`);
  console.log(`   Products: ${products.length} listings`);
  console.log(`   Messages: 4 seed messages`);
}

main()
  .catch((e) => { console.error("❌ Seed failed:", e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
