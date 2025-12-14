import { PrismaClient, Category, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Starting seed...');

  // Clean existing data
  await prisma.purchase.deleteMany();
  await prisma.refreshToken.deleteMany();
  await prisma.sweet.deleteMany();
  await prisma.user.deleteMany();

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.create({
    data: {
      email: 'admin@sweetshop.com',
      password: adminPassword,
      name: 'Shop Admin',
      role: Role.ADMIN,
    },
  });
  console.log('✅ Created admin user:', admin.email);

  // Create regular user
  const userPassword = await bcrypt.hash('user123', 10);
  const user = await prisma.user.create({
    data: {
      email: 'user@sweetshop.com',
      password: userPassword,
      name: 'John Customer',
      role: Role.USER,
    },
  });
  console.log('✅ Created regular user:', user.email);

  // Create sweets
  const sweets = await prisma.sweet.createMany({
    data: [
      // Chocolates
      {
        name: 'Belgian Dark Chocolate Truffle',
        category: Category.CHOCOLATE,
        price: 320,
        quantity: 50,
      },
      {
        name: 'Milk Chocolate Bar',
        category: Category.CHOCOLATE,
        price: 250,
        quantity: 100,
      },
      {
        name: 'White Chocolate Raspberry',
        category: Category.CHOCOLATE,
        price: 320,
        quantity: 35,
      },
      // Candies
      {
        name: 'Rainbow Lollipop',
        category: Category.CANDY,
        price: 60,
        quantity: 200,
      },
      {
        name: 'Sour Gummy Bears',
        category: Category.CANDY,
        price: 120,
        quantity: 150,
      },
      {
        name: 'Caramel Toffee',
        category: Category.CANDY,
        price: 110,
        quantity: 80,
      },
      // Cakes
      {
        name: 'Red Velvet Cupcake',
        category: Category.CAKE,
        price: 220,
        quantity: 25,
      },
      {
        name: 'Chocolate Lava Cake',
        category: Category.CAKE,
        price: 380,
        quantity: 15,
      },
      {
        name: 'Vanilla Bean Cheesecake',
        category: Category.CAKE,
        price: 420,
        quantity: 10,
      },
      // Cookies
      {
        name: 'Chocolate Chip Cookie',
        category: Category.COOKIE,
        price: 90,
        quantity: 100,
      },
      {
        name: 'Oatmeal Raisin Cookie',
        category: Category.COOKIE,
        price: 90,
        quantity: 75,
      },
      {
        name: 'Double Fudge Brownie',
        category: Category.COOKIE,
        price: 260,
        quantity: 60,
      },
      // Ice Cream
      {
        name: 'Vanilla Bean Ice Cream',
        category: Category.ICE_CREAM,
        price: 180,
        quantity: 40,
      },
      {
        name: 'Strawberry Sorbet',
        category: Category.ICE_CREAM,
        price: 160,
        quantity: 30,
      },
      {
        name: 'Mint Chocolate Chip Ice Cream',
        category: Category.ICE_CREAM,
        price: 220,
        quantity: 25,
      },
      // Pastries
      {
        name: 'French Croissant',
        category: Category.PASTRY,
        price: 140,
        quantity: 45,
      },
      {
        name: 'Apple Strudel',
        category: Category.PASTRY,
        price: 240,
        quantity: 20,
      },
      {
        name: 'Cream Puff',
        category: Category.PASTRY,
        price: 180,
        quantity: 35,
      },
      // Other
      {
        name: 'Cotton Candy Bag',
        category: Category.OTHER,
        price: 100,
        quantity: 50,
      },
      {
        name: 'Honey Dipper Stick',
        category: Category.OTHER,
        price: 70,
        quantity: 100,
      },
    ],
  });

  console.log(`✅ Created ${sweets.count} sweets`);
  console.log('🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
