import React, { useState } from 'react';
import { Eye, EyeOff, ShoppingCart, Menu, Check } from 'lucide-react';
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [confirmPasswordTouched, setConfirmPasswordTouched] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [termsError, setTermsError] = useState('');
  
  // Password validation states
  const [validations, setValidations] = useState({
    minLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumeric: false
  });

  const validateEmail = (value) => {
    const trimmed = value.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!trimmed) return "Email is required.";
    if (trimmed.length > 254) return "Email is too long.";
    if (!regex.test(trimmed)) return "Please enter a valid email address (e.g., example@gmail.com).";

    return "";
  };

  const validatePassword = (value) => {
    return {
      minLength: value.length >= 8,
      hasUppercase: /[A-Z]/.test(value),
      hasLowercase: /[a-z]/.test(value),
      hasNumeric: /[0-9]/.test(value)
    };
  };

  const isPasswordValid = () => {
    return validations.minLength && 
           validations.hasUppercase && 
           validations.hasLowercase && 
           validations.hasNumeric;
  };

  const validateConfirmPassword = (value) => {
    if (!value) return "Please confirm your password.";
    if (value !== password) return "Passwords do not match.";
    return "";
  };

  const handleSubmit = () => {
    const emailErrorMsg = validateEmail(email);
    setEmailError(emailErrorMsg);
    setPasswordTouched(true);
    setConfirmPasswordTouched(true);

    if (emailErrorMsg) {
      return;
    }

    if (!isPasswordValid()) {
      setPasswordError("Password must meet all requirements.");
      return;
    }

    const confirmError = validateConfirmPassword(confirmPassword);
    setConfirmPasswordError(confirmError);

    if (confirmError) {
      return;
    }

    if (!agreeTerms) {
      setTermsError("You must agree to the terms and conditions.");
      return;
    }

    console.log('Signup submitted', { fullName, email: email.trim(), password, confirmPassword });
    navigate('/home');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setValidations(validatePassword(value));
    if (passwordError) setPasswordError("");
  };

  const handleConfirmPasswordChange = (e) => {
    const value = e.target.value;
    setConfirmPassword(value);
    const error = validateConfirmPassword(value);
    setConfirmPasswordError(error);
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setEmailError(validateEmail(value));
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Signup Form */}
      <div className="w-full lg:w-1/2 flex flex-col bg-white">
        {/* Header */}
        <div className="flex items-center justify-between p-6 lg:p-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-800 rounded-full flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-amber-400 rounded-full relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
                </div>
              </div>
            </div>
            <span className="text-2xl font-serif text-gray-900">BreathFlow</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 bg-teal-50 rounded-lg hover:bg-teal-100 transition-colors">
              <ShoppingCart className="w-6 h-6 text-teal-700" />
            </button>
            <div className="relative">
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all duration-200 flex items-center justify-center border border-gray-200"
              >
                <Menu className="w-6 h-6 text-gray-700" />
              </button>
              {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl py-2 z-50 border border-gray-100 overflow-hidden transform transition-all duration-200 ease-in-out scale-100 opacity-100">
                  <Link 
                    to="/login" 
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors duration-150 flex items-center gap-2" 
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="w-4 h-4 bg-gray-400 rounded-full flex items-center justify-center text-xs font-bold text-white">L</span>
                    Login
                  </Link>
                  <Link 
                    to="/forget" 
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors duration-150 flex items-center gap-2" 
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="w-4 h-4 bg-gray-400 rounded-full flex items-center justify-center text-xs font-bold text-white">F</span>
                    Forget Password
                  </Link>
                  <Link 
                    to="/terms" 
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors duration-150 flex items-center gap-2" 
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="w-4 h-4 bg-gray-400 rounded-full flex items-center justify-center text-xs font-bold text-white">T</span>
                    Terms & Conditions
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Signup Form Container */}
        <div className="flex-1 flex items-center justify-center px-6 lg:px-16 py-8">
          <div className="w-full max-w-md">
            {/* Welcome Text */}
            <div className="mb-8">
              <h2 className="text-2xl lg:text-3xl font-serif text-gray-900 mb-2">
                Join <span className="text-amber-500">BreathFlow</span> today
              </h2>
            </div>

            {/* Signup Heading */}
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-8">
              Sign Up
            </h1>

            {/* Form */}
            <div className="space-y-6">
              {/* Full Name Input */}
              <div className="space-y-1">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors text-gray-900 placeholder-gray-500 border-gray-300 focus:border-emerald-800"
                />
              </div>

              {/* Email Input */}
              <div className="space-y-1">
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={handleEmailChange}
                  onKeyPress={handleKeyPress}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors text-gray-900 placeholder-gray-500
                    ${emailError ? "border-red-500 focus:border-red-500" : "border-gray-300 focus:border-emerald-800"}`}
                />
                {emailError && (
                  <p className="text-red-500 text-sm">{emailError}</p>
                )}
              </div>

              {/* Password Input */}
              <div className="space-y-1">
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={password}
                    onChange={handlePasswordChange}
                    onFocus={() => setPasswordTouched(true)}
                    onKeyPress={handleKeyPress}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors text-gray-900 placeholder-gray-500 pr-12
                      ${passwordTouched && !isPasswordValid() ? "border-red-500 focus:border-red-500" : "border-gray-300 focus:border-emerald-800"}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-800"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                
                {/* Password Validation Checklist */}
                {passwordTouched && (
                  <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-5 h-5 rounded flex items-center justify-center ${
                        validations.minLength ? 'bg-emerald-500' : 'bg-gray-300'
                      }`}>
                        {validations.minLength && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className={`text-sm ${validations.minLength ? 'text-emerald-700' : 'text-gray-600'}`}>
                        Minimum 8 Characters
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className={`w-5 h-5 rounded flex items-center justify-center ${
                        validations.hasUppercase ? 'bg-emerald-500' : 'bg-gray-300'
                      }`}>
                        {validations.hasUppercase && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className={`text-sm ${validations.hasUppercase ? 'text-emerald-700' : 'text-gray-600'}`}>
                        At least 1 uppercase letter
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className={`w-5 h-5 rounded flex items-center justify-center ${
                        validations.hasLowercase ? 'bg-emerald-500' : 'bg-gray-300'
                      }`}>
                        {validations.hasLowercase && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className={`text-sm ${validations.hasLowercase ? 'text-emerald-700' : 'text-gray-600'}`}>
                        At least 1 lowercase letter
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className={`w-5 h-5 rounded flex items-center justify-center ${
                        validations.hasNumeric ? 'bg-emerald-500' : 'bg-gray-300'
                      }`}>
                        {validations.hasNumeric && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className={`text-sm ${validations.hasNumeric ? 'text-emerald-700' : 'text-gray-600'}`}>
                        At least 1 numeric value
                      </span>
                    </div>
                  </div>
                )}
                {passwordError && (
                  <p className="text-red-500 text-sm">{passwordError}</p>
                )}
              </div>

              {/* Confirm Password Input */}
              <div className="space-y-1">
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={handleConfirmPasswordChange}
                    onFocus={() => setConfirmPasswordTouched(true)}
                    onKeyPress={handleKeyPress}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors text-gray-900 placeholder-gray-500 pr-12
                      ${confirmPasswordError ? "border-red-500 focus:border-red-500" : "border-gray-300 focus:border-emerald-800"}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-800"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {confirmPasswordError && (
                  <p className="text-red-500 text-sm">{confirmPasswordError}</p>
                )}
              </div>

              {/* Terms Checkbox */}
              <div className="space-y-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <div 
                    className={`w-5 h-5 rounded border-2 transition-colors flex items-center justify-center ${
                      agreeTerms 
                        ? 'bg-emerald-500 border-emerald-500' 
                        : 'border-gray-300 bg-white'
                    }`}
                    onClick={() => setAgreeTerms(!agreeTerms)}
                  >
                    {agreeTerms && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                  <span className="text-sm text-gray-700">
                    I agree to the <Link to="/terms" className="text-emerald-600 hover:underline">Terms & Conditions</Link>
                  </span>
                </label>
                {termsError && (
                  <p className="text-red-500 text-sm">{termsError}</p>
                )}
              </div>

              {/* Signup Button */}
              <button
                onClick={handleSubmit}
                className="w-full bg-emerald-900 text-white py-3 rounded-lg font-medium hover:bg-emerald-800 transition-colors"
              >
                Sign Up
              </button>

              {/* Login Link */}
              <div className="text-center">
                <span className="text-gray-900">Already have an account? </span>
                <Link to="/login" className="text-amber-500 font-medium hover:text-amber-600 transition-colors">
                  Log In
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 lg:p-8 text-sm text-gray-600">
          <div>
            Copyright © 2025 <span className="text-amber-500">BreathFlow</span> All rights reserved.
          </div>
          <div>
            <Link to="/terms" className="hover:text-emerald-800 transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>

      {/* Right Side - Image and Quote (Hidden on Mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-emerald-900 relative overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-90"
          style={{
            backgroundImage: `url('data:image/svg+xml,%3Csvg width="800" height="1000" xmlns="http://www.w3.org/2000/svg"%3E%3Cdefs%3E%3Cpattern id="leaves" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse"%3E%3Cpath d="M50,50 Q50,20 70,30 T90,50 T70,70 T50,50" fill="%23166534" opacity="0.3"/%3E%3Cpath d="M150,100 Q150,70 170,80 T190,100 T170,120 T150,100" fill="%23166534" opacity="0.4"/%3E%3Cpath d="M100,150 Q100,120 120,130 T140,150 T120,170 T100,150" fill="%23065f46" opacity="0.3"/%3E%3C/pattern%3E%3C/defs%3E%3Crect width="800" height="1000" fill="%23064e3b"/%3E%3Crect width="800" height="1000" fill="url(%23leaves)"/%3E%3C/svg%3E')`
          }}
        />
        
        {/* Leaf Illustrations Overlay */}
        <div className="absolute inset-0">
          {/* Top Left Leaves */}
          <div className="absolute top-20 left-10 w-64 h-64 opacity-60">
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100,40 Q80,50 70,70 Q60,90 65,110 Q70,90 85,80 Q100,70 100,40" fill="#15803d" opacity="0.7"/>
              <path d="M100,40 Q120,50 130,70 Q140,90 135,110 Q130,90 115,80 Q100,70 100,40" fill="#16a34a" opacity="0.8"/>
            </svg>
          </div>
          
          {/* Center Leaves */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-70">
            <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M150,100 Q130,110 120,130 Q110,150 115,170 L150,150 L150,100" fill="#166534" opacity="0.6"/>
              <path d="M150,100 Q170,110 180,130 Q190,150 185,170 L150,150 L150,100" fill="#15803d" opacity="0.7"/>
              <path d="M150,150 Q130,160 120,180 Q110,200 115,220 L150,200 L150,150" fill="#22c55e" opacity="0.5"/>
              <path d="M150,150 Q170,160 180,180 Q190,200 185,220 L150,200 L150,150" fill="#16a34a" opacity="0.6"/>
            </svg>
          </div>
          
          {/* Bottom Right Leaves */}
          <div className="absolute bottom-20 right-10 w-80 h-80 opacity-60">
            <svg viewBox="0 0 250 250" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M125,80 Q105,90 95,110 Q85,130 90,150 Q95,130 110,120 Q125,110 125,80" fill="#86efac" opacity="0.4"/>
              <path d="M125,80 Q145,90 155,110 Q165,130 160,150 Q155,130 140,120 Q125,110 125,80" fill="#4ade80" opacity="0.5"/>
            </svg>
          </div>
        </div>

        {/* Quote Section */}
        <div className="absolute bottom-20 left-0 right-0 px-16 z-10">
          <blockquote className="text-center">
            <p className="text-white text-3xl lg:text-4xl font-serif mb-4">
              "Save the Planet...Buy Organic"
            </p>
            <footer className="text-white text-lg">
              —Nancy Philips
            </footer>
          </blockquote>
          
          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-8">
            <div className="w-3 h-3 rounded-full bg-white"></div>
            <div className="w-3 h-3 rounded-full bg-white opacity-50"></div>
            <div className="w-3 h-3 rounded-full bg-white opacity-50"></div>
          </div>
        </div>
      </div>
    </div>
  );
}