// src/pages/CreateNewPassword.jsx  (or wherever you keep it)

import React, { useState } from 'react';
import { Eye, EyeOff, ShoppingCart } from 'lucide-react';
import { Link, useNavigate } from "react-router-dom";

export default function CreateNewPassword() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [confirmPasswordTouched, setConfirmPasswordTouched] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false); // NEW

  const [validations, setValidations] = useState({
    minLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumeric: false
  });

  const validatePassword = (value) => ({
    minLength: value.length >= 8,
    hasUppercase: /[A-Z]/.test(value),
    hasLowercase: /[a-z]/.test(value),
    hasNumeric: /[0-9]/.test(value)
  });

  const isPasswordValid = () => 
    validations.minLength && validations.hasUppercase && 
    validations.hasLowercase && validations.hasNumeric;

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setValidations(validatePassword(value));
    if (passwordError) setPasswordError('');
  };

  const handleConfirmPasswordChange = (e) => {
    const value = e.target.value;
    setConfirmPassword(value);
    if (confirmPasswordError) setConfirmPasswordError('');
  };

  const handleSubmit = async () => {
    setPasswordTouched(true);
    setConfirmPasswordTouched(true);
    setIsSubmitting(true);

    // Check password strength
    if (!isPasswordValid()) {
      setPasswordError("Please fulfill all password requirements.");
      setIsSubmitting(false);
      return;
    }

    // Check password match
    if (password !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match.");
      setIsSubmitting(false);
      return;
    }

    if (!confirmPassword) {
      setConfirmPasswordError("Please confirm your password.");
      setIsSubmitting(false);
      return;
    }

    // Simulate API call (replace with real one later)
    await new Promise(resolve => setTimeout(resolve, 1200));

    console.log("Password changed successfully!");
    
    // SUCCESS → Go back to Login
    navigate('/login');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isSubmitting) {
      handleSubmit();
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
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
          <button className="p-2 bg-teal-50 rounded-lg hover:bg-teal-100 transition-colors">
            <ShoppingCart className="w-6 h-6 text-teal-700" />
          </button>
        </div>

        {/* Form Container */}
        <div className="flex-1 flex items-center justify-center px-6 lg:px-16 py-8">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <h2 className="text-2xl lg:text-3xl font-serif text-gray-900 mb-2">
                Welcome back to <span className="text-amber-500">BreathFlow</span>
              </h2>
            </div>

            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-8">
              Create New Password
            </h1>

            <div className="space-y-6">

              {/* New Password */}
              <div className="space-y-1">
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="New Password"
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

                {/* Validation Checklist */}
                {passwordTouched && (
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3 text-sm">
                    {[
                      { key: 'minLength', label: 'Minimum 8 characters' },
                      { key: 'hasUppercase', label: 'At least 1 uppercase letter' },
                      { key: 'hasLowercase', label: 'At least 1 lowercase letter' },
                      { key: 'hasNumeric', label: 'At least 1 number' }
                    ].map(item => (
                      <div key={item.key} className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                          validations[item.key] ? 'bg-emerald-600' : 'bg-gray-300'
                        }`}>
                          {validations[item.key] && (
                            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className={validations[item.key] ? 'text-emerald-700 font-medium' : 'text-gray-600'}>
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {passwordError && <p className="text-red-500 text-sm mt-2">{passwordError}</p>}
              </div>

              {/* Confirm Password */}
              <div className="space-y-1">
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm New Password"
                    value={confirmPassword}
                    onChange={handleConfirmPasswordChange}
                    onFocus={() => setConfirmPasswordTouched(true)}
                    onKeyPress={handleKeyPress}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors pr-12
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
                {confirmPasswordError && <p className="text-red-500 text-sm mt-2">{confirmPasswordError}</p>}
              </div>

              {/* Back to Login */}
              <div className="pt-2">
                <Link 
                  to="/login" 
                  className="flex items-center gap-1 text-emerald-700 hover:text-emerald-900 font-medium transition-colors"
                >
                  ← Back to Login
                </Link>
              </div>

              {/* Submit Button with Loading */}
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={`w-full py-3.5 rounded-lg font-medium text-white transition-all flex items-center justify-center gap-3
                  ${isSubmitting 
                    ? 'bg-emerald-700 cursor-not-allowed' 
                    : 'bg-emerald-900 hover:bg-emerald-800 active:scale-95'
                  }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Creating Password...
                  </>
                ) : (
                  'Create New Password'
                )}
              </button>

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

      {/* Right Side - Decorative (Hidden on Mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-emerald-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-90"
          style={{backgroundImage: `url('data:image/svg+xml,%3Csvg width="800" height="1000" xmlns="http://www.w3.org/2000/svg"%3E%3Cdefs%3E%3Cpattern id="leaves" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse"%3E%3Cpath d="M50,50 Q50,20 70,30 T90,50 T70,70 T50,50" fill="%23166534" opacity="0.3"/%3E%3Cpath d="M150,100 Q150,70 170,80 T190,100 T170,120 T150,100" fill="%23166534" opacity="0.4"/%3E%3Cpath d="M100,150 Q100,120 120,130 T140,150 T120,170 T100,150" fill="%23065f46" opacity="0.3"/%3E%3C/pattern%3E%3C/defs%3E%3Crect width="800" height="1000" fill="%23064e3b"/%3E%3Crect width="800" height="1000" fill="url(%23leaves)"/%3E%3C/svg%3E')`}}
        />

        {/* Leaf Decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 opacity-60">
            <svg viewBox="0 0 200 200" fill="none"><path d="M100,40 Q80,50 70,70 Q60,90 65,110 Q70,90 85,80 Q100,70 100,40" fill="#15803d" opacity="0.7"/><path d="M100,40 Q120,50 130,70 Q140,90 135,110 Q130,90 115,80 Q100,70 100,40" fill="#16a34a" opacity="0.8"/></svg>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-70">
            <svg viewBox="0 0 300 300" fill="none"><path d="M150,100 Q130,110 120,130 Q110,150 115,170 L150,150 L150,100" fill="#166534" opacity="0.6"/><path d="M150,100 Q170,110 180,130 Q190,150 185,170 L150,150 L150,100" fill="#15803d" opacity="0.7"/></svg>
          </div>
        </div>

        {/* Quote */}
        <div className="absolute bottom-20 left-0 right-0 px-16 text-center z-10">
          <blockquote>
            <p className="text-white text-3xl lg:text-4xl font-serif mb-4">
              "Save the Planet...Buy Organic"
            </p>
            <footer className="text-white text-lg">—Nancy Philips</footer>
          </blockquote>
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