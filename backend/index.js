console.log("INDEX RUNNING");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config({ path: __dirname + "/.env" });

const connectDB = require("./config/db");

// Connect Database
connectDB();

const app = express();

// Middleware
app.use(cors(
  {
    origin: ["http://localhost:3000",'http://127.0.0.1:3000'],
    credentials: true,
  } 
));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Ropa backend is working properly!");
});

app.use('/api/auth',require('./routes/authRoutes'));
app.use('/api/products',require('./routes/productRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/payment',require('./routes/paymentRoutes'));
app.use('/api/analytics',require('./routes/analyticsRoutes'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
