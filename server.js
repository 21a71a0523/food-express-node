require('dotenv').config();
console.log("MONGO_URI =", process.env.MONGO_URI); 
const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');
const connectDB = require('./db');
const crypto = require('crypto');
const dayjs = require('dayjs');
const utc = require('dayjs/plugin/utc');
const timezone = require('dayjs/plugin/timezone');


dayjs.extend(utc);
dayjs.extend(timezone);
 
const app = express();
const PORT = process.env.PORT || 3000;
let db;

(async () => {
  try {
    const connection = await connectDB();
    db = connection;  // <-- FIX: set db here

    app.listen(PORT, () => {
      console.log("Server running at http://localhost:" + PORT);
      console.log("MongoDB ready");
    });
  } catch (err) {
    console.error("Failed to connect to DB", err);
  }
})();


// Middleware

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(session({
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}));
app.use(express.static(path.join(__dirname, 'public')));

// Page Routes


app.get('/', (req, res) =>
  res.sendFile(path.join(__dirname, 'views', 'index.html'))
);

app.get('/homepage', (req, res) => {
  if (!req.session.user || req.session.user.role !== 'user')
    return res.redirect('/');
  res.sendFile(path.join(__dirname, 'views', 'homepage.html'));
});

// Admin login page
app.get('/admin_login', (req, res) =>
  res.sendFile(path.join(__dirname, 'views', 'admin_login.html'))
);

// Admin dashboard (Protected)
app.get('/admin', (req, res) => {
  if (!req.session.user || req.session.user.role !== 'admin')
    return res.redirect('/admin_login');
  res.sendFile(path.join(__dirname, 'views', 'admin.html'));
});

// Logout (Works for both)
app.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
});

// User Registration

app.post('/register', async (req, res) => {
  const { fName, lName, email, password } = req.body;
  const hashedPassword = crypto.createHash('md5').update(password).digest('hex');

  try {
    const existing = await db.collection('users').findOne({ email });
    if (existing) {
      req.session.error = 'Email already exists!';
      return res.redirect('/');
    }

    await db.collection('users').insertOne({
      firstName: fName,
      lastName: lName,
      email,
      password: hashedPassword
    });

    res.redirect('/');
  } catch (err) {
    req.session.error = 'Registration error';
    res.redirect('/');
  }
});


// Combined User + Admin Login


app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const hashedPassword = crypto.createHash('md5').update(password).digest('hex');

  try {
    // Step 1: Check admin collection
    let admin = await db.collection('admins').findOne({ email, password: hashedPassword });
    if (admin) {
      req.session.user = {
        id: admin._id,
        email: admin.email,
        role: 'admin'
      };
      delete req.session.error;  
      return res.redirect('/admin');
    }

  
    let user = await db.collection('users').findOne({ email, password: hashedPassword });
    if (user) {
      req.session.user = {
        id: user._id,
        email: user.email,
        role: 'user'
      };
      delete req.session.error;  
      return res.redirect('/homepage');
    }

    res.redirect('/?error=Invalid email or password');
  } catch (err) {
    res.redirect('/?error=Login error');
  }
});


// Admin Registration

app.post('/admin_register', async (req, res) => {
  const { email, password } = req.body;
  const hashedPassword = crypto.createHash('md5').update(password).digest('hex');

  try {
    const existing = await db.collection('admins').findOne({ email });
    if (existing) {
      req.session.admin_error = 'Admin email exists!';
      return res.redirect('/admin_login');
    }

    await db.collection('admins').insertOne({ email, password: hashedPassword });
    res.redirect('/admin_login');

  } catch (err) {
    req.session.admin_error = 'Admin registration error';
    res.redirect('/admin_login');
  }
});

// API: User Role Status

app.get('/api/user/status', (req, res) => {
  if (!req.session.user) {
    return res.json({ role: 'guest', loggedIn: false });
  }

  res.json({
    role: req.session.user.role,
    loggedIn: true
  });
});

 

// API: Orders (Admin Only)

app.get('/api/orders', async (req, res) => {
  if (!req.session.user || req.session.user.role !== 'admin')
    return res.status(401).json({ error: 'Unauthorized' });

  try {
    const orders = await db.collection('orders')
      .find({})
      .sort({ _id: -1 })
      .toArray();

    res.json(orders);

  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

// Process Order (User)


app.post('/process_order', async (req, res) => {
  const { user_name, phone, email, pincode, address, cart_data, subtotal, tax, delivery_fee, total } = req.body;

  try {
    await db.collection('orders').insertOne({
      user_name,
      phone,
      email,
      pincode,
      address,
      cart_data,
      subtotal: parseFloat(subtotal) || 0,
      tax: parseFloat(tax) || 0,
      delivery_fee: parseFloat(delivery_fee) || 0,
      total: parseFloat(total) || 0,
      status: 'pending',
      created_at: dayjs().tz("Asia/Kolkata").format("YYYY-MM-DD HH:mm:ss")
    });

    res.json({ success: true, message: 'Order placed!' });

  } catch (err) {
    res.json({ success: false, message: 'Order error' });
  }
});



// New Route: Orders Page (Protected)
app.get('/orders', (req, res) => {
  if (!req.session.user || req.session.user.role !== 'user') {
    return res.redirect('/');
  }
  res.sendFile(path.join(__dirname, 'views', 'orders.html'));
});

// New API Route: Fetch User Orders (Protected)
app.get('/api/user/orders', async (req, res) => {
  if (!req.session.user || req.session.user.role !== 'user') {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const userEmail = req.session.user.email;
    const orders = await db.collection('orders')
      .find({ email: userEmail })  // Filter by user's email
      .sort({ _id: -1 })  // Latest first
      .toArray();

    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

