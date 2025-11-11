import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

// Generate JWT token
const generateToken = (user) => {
  return jwt.sign({ email: user.email, id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
};

// Generate 6-digit OTP and save to user
const generateOTP = async (user) => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  user.otp = otp;
  user.otpExpiry = Date.now() + 5 * 60 * 1000;  // 5 minutes
  await user.save();
  return otp;
};

// Generate reset token and save to user
const generateResetToken = async (user) => {
  const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, { expiresIn: '15m' });
  user.resetToken = token;
  user.resetTokenExpiry = Date.now() + 15 * 60 * 1000;
  await user.save();
  return token;
};

export { generateToken, generateOTP, generateResetToken };