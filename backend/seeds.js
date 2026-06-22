const dotenv = require("dotenv");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const Product = require("./models/Product");
const User = require("./models/user");
const Order = require("./models/order");

dotenv.config({ path: __dirname + "/.env" });

const products = [
  {
    name: "Classic White Shirt",
    description:
      "A crisp cotton shirt with a regular fit, button-down front, and clean everyday styling.",
    price: 1299,
    category: "Men",
    stock: 35,
    imageurl: [
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    name: "Denim Jacket",
    description:
      "Medium-wash denim jacket with front pockets and a relaxed streetwear-inspired fit.",
    price: 2499,
    category: "Women",
    stock: 18,
    imageurl: [
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    name: "Black Slim Fit Jeans",
    description:
      "Stretchable black jeans designed for comfort, durability, and a sharp slim silhouette.",
    price: 1799,
    category: "Men",
    stock: 28,
    imageurl: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    name: "Floral Summer Dress",
    description:
      "Lightweight floral dress with a soft flowy shape, perfect for casual outings.",
    price: 2199,
    category: "Women",
    stock: 22,
    imageurl: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    name: "Everyday Hoodie",
    description:
      "Soft fleece hoodie with a kangaroo pocket and ribbed cuffs for cool-weather layering.",
    price: 1599,
    category: "Unisex",
    stock: 40,
    imageurl: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    name: "Running Sneakers",
    description:
      "Lightweight sneakers with cushioned soles and breathable mesh for daily movement.",
    price: 2999,
    category: "Footwear",
    stock: 16,
    imageurl: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    ],
  },
];

const users = [
  {
    name: "Admin User",
    email: "admin@ropa.com",
    password: "admin123",
    role: "admin",
    verified: true,
  },
  {
    name: "Rahul Sharma",
    email: "rahul@example.com",
    password: "user123",
    role: "user",
    verified: true,
  },
  {
    name: "Priya Mehta",
    email: "priya@example.com",
    password: "user123",
    role: "user",
    verified: true,
  },
];

const addresses = [
  {
    fullname: "Rahul Sharma",
    street: "42 MG Road",
    city: "Bengaluru",
    state: "Karnataka",
    postalCode: "560001",
    country: "India",
  },
  {
    fullname: "Priya Mehta",
    street: "18 Linking Road",
    city: "Mumbai",
    state: "Maharashtra",
    postalCode: "400050",
    country: "India",
  },
];

const seedDatabase = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing in backend/.env");
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding");

    await Promise.all([Product.deleteMany(), User.deleteMany(), Order.deleteMany()]);

    const createdProducts = await Product.insertMany(products);

    const hashedUsers = await Promise.all(
      users.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
      }))
    );

    const createdUsers = await User.insertMany(hashedUsers);
    const regularUsers = createdUsers.filter((user) => user.role === "user");

    const orders = [
      {
        user: regularUsers[0]._id,
        items: [
          {
            productId: createdProducts[0]._id,
            qty: 1,
            price: createdProducts[0].price,
          },
          {
            productId: createdProducts[4]._id,
            qty: 2,
            price: createdProducts[4].price,
          },
        ],
        totalPrice: createdProducts[0].price + createdProducts[4].price * 2,
        address: addresses[0],
        paymentId: "pay_dummy_ropa_001",
        status: "delivered",
      },
      {
        user: regularUsers[1]._id,
        items: [
          {
            productId: createdProducts[1]._id,
            qty: 1,
            price: createdProducts[1].price,
          },
          {
            productId: createdProducts[5]._id,
            qty: 1,
            price: createdProducts[5].price,
          },
        ],
        totalPrice: createdProducts[1].price + createdProducts[5].price,
        address: addresses[1],
        paymentId: "pay_dummy_ropa_002",
        status: "shipped",
      },
      {
        user: regularUsers[0]._id,
        items: [
          {
            productId: createdProducts[2]._id,
            qty: 1,
            price: createdProducts[2].price,
          },
        ],
        totalPrice: createdProducts[2].price,
        address: addresses[0],
        status: "pending",
      },
    ];

    await Order.insertMany(orders);

    console.log("Dummy data inserted successfully");
    console.log(`Products: ${createdProducts.length}`);
    console.log(`Users: ${createdUsers.length}`);
    console.log(`Orders: ${orders.length}`);
    console.log("Admin login: admin@ropa.com / admin123");
    console.log("User login: rahul@example.com / user123");
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB connection closed");
  }
};

seedDatabase();
