import express from 'express';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import cors from 'cors';
import bcrypt from 'bcrypt'; // <-- 1. IMPORT BCRYPT

const app = express();
const PORT = 5000;
const JWT_SECRET = 'your-super-secret-jwt-key';

// ✅ Enable CORS
app.use(cors());

// ✅ Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ MongoDB Connection
mongoose.connect('mongodb+srv://vikaspathakbca2020_db_user:<db_password>@cluster0.bbykwwe.mongodb.net/?appName=Cluster0')
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.error('❌ MongoDB Error:', err.message));

// ✅ User Schema (No changes needed)
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // This will now store a HASH
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// ✅ Test Route (FIXED: was (req, Post), changed to (req, res))
app.get('/', (req, res) => { // <-- 2. FIXED TYPO
  res.json({ message: '🚀 OrgaFarm API is running!' });
});

// ✅ Register Route (NOW SECURE)
app.post('/api/register', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        error: 'Email and password are required' 
      });
    }

    const existingUser = await User.findOne({ email: email.trim() });
    if (existingUser) {
      return res.status(400).json({ 
        error: 'User already exists' 
      });
    }

    // --- 3. HASH THE PASSWORD ---
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    // ----------------------------

    // Create new user with the HASHED password
    const newUser = new User({
      email: email.trim(),
      password: hashedPassword // <-- 4. SAVE THE HASH, NOT THE PASSWORD
    });

    await newUser.save();
    console.log('✅ User registered:', email);

    return res.status(201).json({
      message: 'User registered successfully',
      user: { 
        id: newUser._id, 
        email: newUser.email 
      }
    });

  } catch (error) {
    console.error('❌ Register error:', error);
    return res.status(500).json({ 
      error: 'Internal server error' 
    });
  }
});

// ✅ Login Route (NOW SECURE)
app.post('/api/login', async (req, res) => {
  try {
    console.log('📩 Login request:', req.body);
    
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        error: 'Email and password are required' 
      });
    }

    // --- 5. SECURE LOGIN LOGIC ---
    // 1. Find user by EMAIL ONLY
    const user = await User.findOne({ email: email.trim() });

    // 2. If no user, send 401
    if (!user) {
      console.log('❌ User not found:', email);
      return res.status(401).json({ 
        error: 'Invalid credentials' 
      });
    }

    // 3. Compare the provided password with the HASH in the database
    const isMatch = await bcrypt.compare(password, user.password);

    // 4. If passwords don't match, send 401
    if (!isMatch) {
      console.log('❌ Invalid password for:', email);
      return res.status(401).json({ 
        error: 'Invalid credentials' 
      });
    }
    // ----------------------------

    // If we get here, the password was correct!
    console.log('✅ User logged in:', user.email);

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return res.status(200).json({
      message: 'Login successful',
      token,
      user: { 
        id: user._id, 
        email: user.email 
      },
    });
  } catch (error) {
    console.error('❌ Login error:', error);
    return res.status(500).json({ 
      error: 'Internal server error' 
    });
  }
});

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});