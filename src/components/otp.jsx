import React, { useState, useRef, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';
import { Link, useNavigate } from "react-router-dom";

export default function OrgaFarmOTP() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [timer, setTimer] = useState(60);
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const validateOTP = (otpArray) => {
    const otpString = otpArray.join('');
    if (!otpString || otpString.length !== 6) return "OTP must be 6 digits.";
    if (!/^\d{6}$/.test(otpString)) return "Please enter a valid 6-digit OTP.";
    return "";
  };

  const handleOTPChange = (index, value) => {
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Ensure single digit
    setOtp(newOtp);
    setOtpError(validateOTP(newOtp));

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleBackspace = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    const digits = pastedData.replace(/\D/g, '').slice(0, 6);
    const newOtp = digits.padEnd(6, '').split('');
    setOtp(newOtp);
    setOtpError(validateOTP(newOtp));
    if (digits.length > 0) {
      inputRefs.current[digits.length - 1 || 0].focus();
    }
  };

  const handleSubmit = () => {
    const error = validateOTP(otp);
    setOtpError(error);
    if (error) {
      return;
    }
    console.log('OTP verified', { otp: otp.join('') });
    navigate('/newpassword');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  const handleResend = () => {
    if (timer === 0) {
      setTimer(60);
      setOtp(['', '', '', '', '', '']);
      setOtpError('');
      console.log('New OTP sent');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - OTP Form */}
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

        {/* OTP Form Container */}
        <div className="flex-1 flex items-center justify-center px-6 lg:px-16 py-8">
          <div className="w-full max-w-md">
            {/* Welcome Text */}
            <div className="mb-8">
              <h2 className="text-2xl lg:text-3xl font-serif text-gray-900 mb-2">
                Verify your <span className="text-amber-500">BreathFlow</span> account
              </h2>
            </div>

            {/* OTP Heading */}
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-8">
              Enter OTP
            </h1>

            {/* Form */}
            <div className="space-y-6">
              {/* OTP Inputs */}
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  6-digit code sent to your email
                </label>
                <div className="flex justify-between gap-2">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOTPChange(index, e.target.value)}
                      onKeyDown={(e) => handleBackspace(index, e)}
                      onPaste={handlePaste}
                      onKeyPress={handleKeyPress}
                      className={`w-12 h-12 text-center text-lg font-bold border-2 rounded-lg focus:outline-none transition-colors text-gray-900
                        ${otpError ? "border-red-500 focus:border-red-500" : "border-gray-300 focus:border-emerald-800"}`}
                    />
                  ))}
                </div>
                {otpError && (
                  <p className="text-red-500 text-sm">{otpError}</p>
                )}
              </div>

              {/* Verify Button */}
              <button
                onClick={handleSubmit}
                className="w-full bg-emerald-900 text-white py-3 rounded-lg font-medium hover:bg-emerald-800 transition-colors"
              >
                Verify OTP
              </button>

              {/* Resend or Back to Login */}
              <div className="text-center space-y-2">
                <Link to="/login" className="text-amber-500 font-medium hover:text-amber-600 transition-colors block">
                  Back to Log In
                </Link>
                <button 
                  onClick={handleResend}
                  disabled={timer > 0}
                  className={`text-sm transition-colors ${
                    timer > 0 
                      ? 'text-gray-400 cursor-not-allowed' 
                      : 'text-gray-600 hover:text-emerald-800 cursor-pointer'
                  }`}
                >
                  {timer > 0 ? `Resend in ${timer}s` : 'Resend OTP'}
                </button>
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
            backgroundImage: `url('data:image/svg+xml,%3Csvg width="800" height="1000" xmlns="http://www.w3.org/2000/svg"%3E%3Cdefs%3E%3Cpattern id="leaves" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse"%3E%3Cpath d="M50,50 Q50,20 70,30 T90,50 T70,70 T50,50" fill="%23166534" opacity="0.3"/%3E%3Cpath d="M150,100 Q150,70 170,80 T190,100 T170,120 T150,100" fill="%23166534" opacity="0.4"/%3E%3Cpath d="M100,150 Q100,120 120,130 T140,150 T120,170 T100,150" fill="%23065f46" opacity="0.3"/%3C/pattern%3E%3C/defs%3E%3Crect width="800" height="1000" fill="%23064e3b"/%3E%3Crect width="800" height="1000" fill="url(%23leaves)"/%3E%3C/svg%3E')`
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