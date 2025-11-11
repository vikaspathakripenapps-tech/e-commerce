import React from 'react';
import { Routes, Route } from "react-router-dom";
import Login from "./components/login";
import Signup from "./components/newaccount";
import TermsAndConditions from "./components/terms";
import ForgetPassword from "./components/forget";
import OTP from "./components/otp";
import NewPassword from "./components/newpassword";
import Home from "./components/home";
import HomePreview from "./components/home-preview.jsx";

export default function App() {
  return (
    <Routes>
      {/* 👇 Default route goes to Signup */}
      <Route path="/" element={<Signup />} />
      
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/terms" element={<TermsAndConditions />} />
      <Route path="/forget" element={<ForgetPassword />} />
      <Route path="/otp" element={<OTP />} />
      <Route path="/newpassword" element={<NewPassword />} />
      <Route path="/home" element={<Home />} />
      <Route path="/home-preview" element={<HomePreview />} />

      <Route path="*" element={<div>404 - Page Not Found</div>} />
    </Routes>
  );
}
