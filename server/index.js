require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const { connectDB } = require('./config/db');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Connect to MongoDB
connectDB().then(() => {
  // Seed demo data after DB connection
  seedDemoData();
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/product'));
app.use('/api/chat', require('./routes/chat'));

// Socket.IO
const onlineUsers = new Map();

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('userOnline', (userId) => {
    onlineUsers.set(userId, socket.id);
    io.emit('onlineUsers', Array.from(onlineUsers.keys()));
  });

  socket.on('sendMessage', (data) => {
    const receiverSocket = onlineUsers.get(data.receiverId);
    if (receiverSocket) {
      io.to(receiverSocket).emit('receiveMessage', data);
    }
  });

  socket.on('disconnect', () => {
    for (const [userId, socketId] of onlineUsers.entries()) {
      if (socketId === socket.id) {
        onlineUsers.delete(userId);
        break;
      }
    }
    io.emit('onlineUsers', Array.from(onlineUsers.keys()));
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'AgriLink API is running' });
});

// Seed demo data
async function seedDemoData() {
  const User = require('./models/User');
  const Product = require('./models/Product');
  
  const userCount = await User.countDocuments();
  if (userCount > 0) return;
  
  console.log('Seeding demo data...');
  
  const farmer1 = await User.create({
    name: 'Rajesh Kumar',
    email: 'farmer@test.com',
    password: '123456',
    role: 'farmer',
    phone: '9876543210',
    address: 'Nashik, Maharashtra',
    farmName: 'Green Valley Farm',
    farmLocation: 'Nashik, Maharashtra',
    farmSize: '10 acres',
    crops: ['Tomatoes', 'Onions', 'Potatoes', 'Wheat'],
    description: 'Organic farming since 2010. We grow fresh vegetables using traditional methods.'
  });
  
  const farmer2 = await User.create({
    name: 'Priya Sharma',
    email: 'priya@test.com',
    password: '123456',
    role: 'farmer',
    phone: '9876543211',
    address: 'Pune, Maharashtra',
    farmName: 'Sunrise Organic Farm',
    farmLocation: 'Pune, Maharashtra',
    farmSize: '5 acres',
    crops: ['Rice', 'Mango', 'Banana'],
    description: 'Certified organic farm specializing in tropical fruits.'
  });
  
  await User.create({
    name: 'Amit Consumer',
    email: 'consumer@test.com',
    password: '123456',
    role: 'consumer',
    phone: '9876543212',
    address: 'Mumbai, Maharashtra'
  });
  
  const products = [
    { name: 'Fresh Tomatoes', description: 'Farm fresh red tomatoes, perfect for cooking and salads', category: 'vegetables', price: 40, quantity: 100, unit: 'kg', farmer: farmer1._id, organic: true, location: 'Nashik' },
    { name: 'Organic Onions', description: 'Naturally grown onions with rich flavor', category: 'vegetables', price: 30, quantity: 200, unit: 'kg', farmer: farmer1._id, organic: true, location: 'Nashik' },
    { name: 'Golden Potatoes', description: 'Freshly harvested potatoes, great for frying', category: 'vegetables', price: 25, quantity: 150, unit: 'kg', farmer: farmer1._id, organic: false, location: 'Nashik' },
    { name: 'Alphonso Mango', description: 'Sweet and juicy Alphonso mangoes from Ratnagiri', category: 'fruits', price: 200, quantity: 50, unit: 'kg', farmer: farmer2._id, organic: true, location: 'Pune' },
    { name: 'Basmati Rice', description: 'Premium long grain basmati rice', category: 'grains', price: 80, quantity: 300, unit: 'kg', farmer: farmer2._id, organic: false, location: 'Pune' },
    { name: 'Fresh Bananas', description: 'Ripe and fresh bananas, rich in potassium', category: 'fruits', price: 50, quantity: 80, unit: 'kg', farmer: farmer2._id, organic: true, location: 'Pune' },
    { name: 'Whole Wheat', description: 'High quality whole wheat flour for chapatis', category: 'grains', price: 35, quantity: 250, unit: 'kg', farmer: farmer1._id, organic: true, location: 'Nashik' },
    { name: 'Farm Fresh Milk', description: 'Pure cow milk from our dairy farm', category: 'dairy', price: 60, quantity: 50, unit: 'litre', farmer: farmer1._id, organic: true, location: 'Nashik' }
  ];
  
  await Product.insertMany(products);
  console.log('Demo data seeded successfully!');
}

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
