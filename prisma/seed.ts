import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

const users = Array.from({ length: 5 }, (_, index) => ({
  id: `seed-user-${index + 1}`,
  email: `user${index + 1}@example.com`,
  name: `Dummy User ${index + 1}`,
}));

const products = [
  { id: "seed-product-1", name: "Mechanical Keyboard", price: 850000 },
  { id: "seed-product-2", name: "Wireless Mouse", price: 350000 },
  { id: "seed-product-3", name: "USB-C Hub", price: 275000 },
  { id: "seed-product-4", name: "Laptop Stand", price: 420000 },
  { id: "seed-product-5", name: "Webcam HD", price: 650000 },
  { id: "seed-product-6", name: "Desk Lamp", price: 230000 },
  { id: "seed-product-7", name: "Noise Cancelling Headphones", price: 1250000 },
  { id: "seed-product-8", name: "Portable SSD 1TB", price: 1450000 },
  { id: "seed-product-9", name: "Monitor 24 inch", price: 2100000 },
  { id: "seed-product-10", name: "Ergonomic Chair", price: 3200000 },
];

const statuses = ["pending", "paid", "shipped", "completed"];

const orders = Array.from({ length: 20 }, (_, index) => ({
  id: `seed-order-${index + 1}`,
  userId: users[index % users.length].id,
  productId: products[index % products.length].id,
  quantity: (index % 3) + 1,
  status: statuses[index % statuses.length],
}));

async function main() {
  await prisma.$transaction([
    ...users.map((user) =>
      prisma.user.upsert({
        where: { id: user.id },
        update: { email: user.email, name: user.name },
        create: user,
      }),
    ),
    ...products.map((product) =>
      prisma.product.upsert({
        where: { id: product.id },
        update: { name: product.name, price: product.price },
        create: product,
      }),
    ),
    ...orders.map((order) =>
      prisma.order.upsert({
        where: { id: order.id },
        update: {
          userId: order.userId,
          productId: order.productId,
          quantity: order.quantity,
          status: order.status,
        },
        create: order,
      }),
    ),
  ]);

  console.log("Seed selesai: 5 users, 10 products, 20 orders.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
