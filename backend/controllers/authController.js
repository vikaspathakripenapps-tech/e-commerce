import User from '../models/userModel.js';
import { generateToken, generateOTP, generateResetToken } from '../services/authService.js';
import { sendOTPEmail } from '../utils/emailService.js';

// Register
export const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const user = new User({ email, password });
    await user.save();

    const token = generateToken(user);
    res.status(201).json({ token, message: 'User registered', user: { id: user._id, email: user.email } });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const isValid = await user.comparePassword(password);
    if (!isValid) return res.status(401).json({ error: 'Invalid credentials' });

    const token = generateToken(user);
    res.json({ token, message: 'Login successful', user: { id: user._id, email: user.email } });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Forgot Password
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const otp = await generateOTP(user);
    await sendOTPEmail(email, otp);

    res.json({ message: 'OTP sent to your email' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Verify OTP
export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });
    if (!user || !user.otp) return res.status(404).json({ error: 'Invalid or expired OTP' });

    if (Date.now() > user.otpExpiry) return res.status(400).json({ error: 'OTP expired' });
    if (user.otp !== otp) return res.status(401).json({ error: 'Invalid OTP' });

    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    const resetToken = await generateResetToken(user);
    res.json({ resetToken, message: 'OTP verified. Proceed to reset password.' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};
