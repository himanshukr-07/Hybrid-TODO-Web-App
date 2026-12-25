const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const path = require('path');
const User = require('./models/User');

const app = express();
const PORT = 3000;

// CONFIGURATION
const MONGO_URI = 'mongodb://127.0.0.1:27017/hybrid_todo';
const JWT_SECRET = 'hybrid_secret_key_99';
const FLASK_APP_URL = 'http://localhost:5000';

// MIDDLEWARE
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

// DATABASE
mongoose.connect(MONGO_URI)
 .then(() => console.log('✅ Node Service: Connected to MongoDB'))
 .catch(err => console.error('❌ MongoDB Connection Error:', err));

// ROUTES
app.get('/login', (req, res) => {
  if (req.cookies.token) return res.redirect(FLASK_APP_URL);
  res.render('index', { mode: 'login', error: null });
});

app.get('/signup', (req, res) => {
  if (req.cookies.token) return res.redirect(FLASK_APP_URL);
  res.render('index', { mode: 'signup', error: null });
});

app.post('/signup', async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.render('index', { mode: 'signup', error: 'Email already registered.' });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    await User.create({ username, email, password: hashedPassword });
    res.redirect('/login');
  } catch (err) {
    console.error(err);
    res.render('index', { mode: 'signup', error: 'Error during signup.' });
  }
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.render('index', { mode: 'login', error: 'Invalid email or password.' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.render('index', { mode: 'login', error: 'Invalid email or password.' });

    const payload = { sub: user._id.toString(), username: user.username, email: user.email };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '2h' });

res.cookie('token', token, {
  httpOnly: true,
  maxAge: 7200000,
  sameSite: 'None',  
  secure: true,
  path: '/'
});
    res.redirect(FLASK_APP_URL);
  } catch (err) {
    console.error(err);
    res.render('index', { mode: 'login', error: 'Server error.' });
  }
});

app.get('/logout', (req, res) => {
  res.clearCookie('token', { path: '/' });
  res.redirect('/login');
});

app.get('/', (req, res) => res.redirect('/login'));

app.listen(PORT, () => {
  console.log(`🚀 Node Auth Service running on http://localhost:${PORT}`);
});
