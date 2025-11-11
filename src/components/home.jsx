import React, { useState, useEffect } from 'react';
import { Menu, Search, User, ShoppingCart, ChevronDown, ChevronLeft, ChevronRight, MapPin, Package, Tag, Heart, Star, TrendingUp, Zap, Shield, Phone, Mail, Download, Facebook, Twitter, Instagram, Youtube, Globe, Bell, Gift, Percent, Award, Clock, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MegaMart = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  const heroSlides = [
    {
      id: 'hero1',
      title: "Premium Smart Wearables",
      subtitle: "Experience Innovation",
      description: "Next-generation technology meets elegant design",
      discount: "70",
      badge: "NEW ARRIVAL",
      color: "from-violet-600 to-indigo-600"
    },
    {
      id: 'hero2',
      title: "Flagship Smartphones",
      subtitle: "Unmatched Performance",
      description: "Cutting-edge technology at your fingertips",
      discount: "65",
      badge: "TRENDING",
      color: "from-blue-600 to-cyan-600"
    },
    {
      id: 'hero3',
      title: "Smart Home Ecosystem",
      subtitle: "Connected Living",
      description: "Transform your home with intelligent devices",
      discount: "60",
      badge: "BEST SELLER",
      color: "from-emerald-600 to-teal-600"
    }
  ];

  const smartphones = [
    { 
      id: 'phone1', 
      name: "Galaxy S23 Ultra", 
      specs: "12GB RAM | 256GB Storage",
      price: "₹89,999", 
      oldPrice: "₹1,24,999", 
      save: "₹35,000", 
      discount: "28", 
      rating: 4.8,
      reviews: "12.5k",
      badge: "Premium"
    },
    { 
      id: 'phone2', 
      name: "iPhone 14 Pro", 
      specs: "6GB RAM | 128GB Storage",
      price: "₹1,19,999", 
      oldPrice: "₹1,39,999", 
      save: "₹20,000", 
      discount: "14", 
      rating: 4.9,
      reviews: "18.2k",
      badge: "Bestseller"
    },
    { 
      id: 'phone3', 
      name: "OnePlus 11 5G", 
      specs: "8GB RAM | 128GB Storage",
      price: "₹56,999", 
      oldPrice: "₹61,999", 
      save: "₹5,000", 
      discount: "8", 
      rating: 4.6,
      reviews: "8.9k",
      badge: "Hot Deal"
    },
    { 
      id: 'phone4', 
      name: "Pixel 7 Pro", 
      specs: "12GB RAM | 256GB Storage",
      price: "₹79,999", 
      oldPrice: "₹89,999", 
      save: "₹10,000", 
      discount: "11", 
      rating: 4.7,
      reviews: "6.3k",
      badge: "Editor's Choice"
    },
    { 
      id: 'phone5', 
      name: "Xiaomi 13 Pro", 
      specs: "12GB RAM | 256GB Storage",
      price: "₹74,999", 
      oldPrice: "₹82,999", 
      save: "₹8,000", 
      discount: "10", 
      rating: 4.5,
      reviews: "9.7k",
      badge: "Limited Stock"
    }
  ];

  const categories = [
    { id: 'cat1', name: "Smartphones", icon: "📱", count: "2.5k+ Items", gradient: "from-blue-500 to-indigo-600" },
    { id: 'cat2', name: "Beauty", icon: "💄", count: "1.8k+ Items", gradient: "from-pink-500 to-rose-600" },
    { id: 'cat3', name: "Electronics", icon: "⚡", count: "3.2k+ Items", gradient: "from-amber-500 to-orange-600" },
    { id: 'cat4', name: "Furniture", icon: "🛋️", count: "950+ Items", gradient: "from-emerald-500 to-teal-600" },
    { id: 'cat5', name: "Watches", icon: "⌚", count: "1.2k+ Items", gradient: "from-violet-500 to-purple-600" },
    { id: 'cat6', name: "Home Decor", icon: "🏠", count: "2.1k+ Items", gradient: "from-cyan-500 to-blue-600" },
    { id: 'cat7', name: "Fashion", icon: "👗", count: "4.5k+ Items", gradient: "from-fuchsia-500 to-pink-600" },
    { id: 'cat8', name: "Gaming", icon: "🎮", count: "890+ Items", gradient: "from-red-500 to-orange-600" }
  ];

  const brands = [
    { 
      id: 'brand1', 
      name: "Apple", 
      tagline: "Think Different", 
      description: "Premium devices with seamless ecosystem",
      discount: "Up to 15% Off",
      gradient: "from-slate-900 via-gray-900 to-slate-800",
      textColor: "text-white"
    },
    { 
      id: 'brand2', 
      name: "Samsung", 
      tagline: "Do What You Can't", 
      description: "Innovation in every pixel",
      discount: "Up to 40% Off",
      gradient: "from-blue-600 via-indigo-600 to-blue-700",
      textColor: "text-white"
    },
    { 
      id: 'brand3', 
      name: "Sony", 
      tagline: "Be Moved", 
      description: "Entertainment redefined",
      discount: "Up to 35% Off",
      gradient: "from-violet-600 via-purple-600 to-violet-700",
      textColor: "text-white"
    }
  ];

  const essentials = [
    { id: 'ess1', name: "Organic Vegetables", discount: "30", icon: "🥬", price: "From ₹29", gradient: "from-green-50 to-emerald-50" },
    { id: 'ess2', name: "Fresh Fruits", discount: "25", icon: "🍎", price: "From ₹49", gradient: "from-red-50 to-rose-50" },
    { id: 'ess3', name: "Premium Berries", discount: "20", icon: "🍓", price: "From ₹199", gradient: "from-pink-50 to-rose-50" },
    { id: 'ess4', name: "Exotic Fruits", discount: "35", icon: "🥭", price: "From ₹89", gradient: "from-orange-50 to-amber-50" },
    { id: 'ess5', name: "Dairy Products", discount: "15", icon: "🥛", price: "From ₹45", gradient: "from-blue-50 to-cyan-50" },
    { id: 'ess6', name: "Fresh Bakery", discount: "40", icon: "🍞", price: "From ₹35", gradient: "from-amber-50 to-yellow-50" }
  ];

  const features = [
    { icon: Truck, title: "Free Delivery", description: "On orders above ₹499", color: "text-blue-600", bg: "bg-blue-50" },
    { icon: Shield, title: "Secure Payment", description: "100% Protected", color: "text-green-600", bg: "bg-green-50" },
    { icon: Award, title: "Authentic Products", description: "Guaranteed Quality", color: "text-purple-600", bg: "bg-purple-50" },
    { icon: Clock, title: "24/7 Support", description: "Dedicated Assistance", color: "text-orange-600", bg: "bg-orange-50" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const handleProductClick = (product) => {
    navigate('/home-preview', { state: { product } });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Premium Announcement Bar */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-2.5">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Gift size={16} className="animate-pulse" />
              <span className="font-medium">Free Gift on First Order</span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <Percent size={16} />
              <span className="font-medium">Extra 10% Off on Prepaid Orders</span>
            </div>
            <div className="hidden lg:flex items-center gap-2">
              <Truck size={16} />
              <span className="font-medium">Same Day Delivery Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* Professional Header */}
      <header className={`bg-white sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-lg' : 'shadow-sm'} border-b border-gray-100`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Top Header */}
          <div className="flex items-center justify-between py-4 border-b border-gray-100">
            <div className="flex items-center gap-8">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <ShoppingCart className="text-white" size={22} strokeWidth={2.5} />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">MegaMart</h1>
                  <p className="text-xs text-gray-500">Premium Shopping</p>
                </div>
              </div>

              {/* Location */}
              <button className="hidden lg:flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition-colors group">
                <MapPin size={18} className="group-hover:scale-110 transition-transform" />
                <div className="text-left">
                  <p className="text-xs text-gray-500">Deliver to</p>
                  <p className="text-sm font-semibold">Mumbai 400001</p>
                </div>
                <ChevronDown size={16} />
              </button>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <button className="hidden md:flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-all">
                <Bell size={20} />
                <span className="text-sm font-medium">Offers</span>
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">5</span>
              </button>
              <button className="hidden md:flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-all">
                <User size={20} />
                <span className="text-sm font-medium">Account</span>
                <ChevronDown size={16} />
              </button>
              <button className="relative flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg hover:shadow-indigo-500/50 transition-all">
                <ShoppingCart size={20} />
                <span className="text-sm font-semibold hidden sm:inline">Cart</span>
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg">3</span>
              </button>
            </div>
          </div>

          {/* Search & Navigation */}
          <div className="py-3">
            <div className="flex items-center gap-4">
              {/* Search Bar */}
              <div className="flex-1 max-w-2xl">
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-indigo-600 transition-colors" size={20} />
                  <input
                    type="text"
                    placeholder="Search for products, brands, and more..."
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 transition-all text-sm"
                  />
                </div>
              </div>

              {/* Quick Links */}
              <div className="hidden xl:flex items-center gap-1">
                <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">Deals</button>
                <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">New</button>
                <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">Gift Cards</button>
              </div>
            </div>
          </div>
        </div>

        {/* Categories Navigation */}
        <div className="bg-gray-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex gap-1 py-2 overflow-x-auto scrollbar-hide">
              {['All Categories', 'Electronics', 'Fashion', 'Home & Living', 'Beauty', 'Sports', 'Books', 'Toys', 'Groceries'].map((item, idx) => (
                <button 
                  key={item} 
                  className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-all ${
                    idx === 0 
                      ? 'bg-indigo-600 text-white shadow-md' 
                      : 'text-gray-700 hover:bg-white hover:shadow-sm'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Slider */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        <div className={`relative bg-gradient-to-br ${heroSlides[currentSlide].color} rounded-2xl overflow-hidden h-[450px] md:h-[550px] shadow-2xl`}>
          {/* Decorative Elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center">
            <div className="w-full md:w-1/2 px-8 md:px-16 z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full mb-6 border border-white/30">
                <TrendingUp size={16} className="text-white" />
                <span className="text-white text-sm font-bold tracking-wide">{heroSlides[currentSlide].badge}</span>
              </div>
              
              <p className="text-white/90 text-lg mb-3 font-medium">{heroSlides[currentSlide].subtitle}</p>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">{heroSlides[currentSlide].title}</h2>
              <p className="text-white/80 text-base md:text-lg mb-6 max-w-md">{heroSlides[currentSlide].description}</p>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-xl px-6 py-3">
                  <p className="text-white/80 text-sm mb-1">Save Up To</p>
                  <p className="text-white text-3xl font-bold">{heroSlides[currentSlide].discount}% OFF</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold hover:bg-gray-50 transform hover:scale-105 transition-all shadow-xl hover:shadow-2xl">
                  Shop Now
                </button>
                <button className="px-8 py-4 bg-white/20 backdrop-blur-md text-white border-2 border-white/30 rounded-xl font-bold hover:bg-white/30 transition-all">
                  Learn More
                </button>
              </div>
            </div>

            {/* Placeholder Image */}
            <div className="hidden md:flex w-1/2 items-center justify-center p-12">
              <div className="w-full max-w-md h-96 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-xl border-2 border-white/20 flex items-center justify-center shadow-2xl">
                <ShoppingCart size={120} className="text-white/30" strokeWidth={1} />
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="absolute inset-0 flex items-center justify-between px-4 z-10 pointer-events-none">
            <button 
              onClick={prevSlide} 
              className="w-12 h-12 bg-white/90 hover:bg-white backdrop-blur-sm rounded-full shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all pointer-events-auto flex items-center justify-center"
            >
              <ChevronLeft size={24} className="text-gray-700" strokeWidth={2.5} />
            </button>
            <button 
              onClick={nextSlide} 
              className="w-12 h-12 bg-white/90 hover:bg-white backdrop-blur-sm rounded-full shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all pointer-events-auto flex items-center justify-center"
            >
              <ChevronRight size={24} className="text-gray-700" strokeWidth={2.5} />
            </button>
          </div>

          {/* Pagination */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === currentSlide ? 'w-8 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-lg transition-all group">
              <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className={feature.color} size={24} />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Premium Smartphones */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-sm font-semibold mb-3">
              <Zap size={14} />
              FLASH SALE
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Premium Smartphones
            </h2>
            <p className="text-gray-600">Flagship performance at unbeatable prices</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all font-semibold group border border-indigo-200">
            View All 
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {smartphones.map((phone, idx) => (
            <div 
              key={idx} 
              className="group bg-white rounded-xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-indigo-200 transform hover:-translate-y-2 overflow-hidden cursor-pointer"
              onClick={() => handleProductClick(phone)}
            >
              <div className="relative p-4">
                <button className="absolute top-2 right-2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-red-50 transition-all z-10 group/heart">
                  <Heart size={18} className="text-gray-400 group-hover/heart:text-red-500 group-hover/heart:fill-red-500 transition-all" />
                </button>
                
                <div className="absolute top-2 left-2 z-10">
                  <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                    {phone.discount}% OFF
                  </div>
                  <div className="bg-white/95 backdrop-blur-sm text-gray-900 text-xs font-semibold px-3 py-1 rounded-full mt-1 border border-gray-200">
                    {phone.badge}
                  </div>
                </div>

                {/* Placeholder Product Image */}
                <div className="w-full h-48 mb-4 bg-gradient-to-br from-gray-100 to-gray-50 rounded-xl flex items-center justify-center border border-gray-200">
                  <ShoppingCart size={60} className="text-gray-300" strokeWidth={1} />
                </div>

                <div className="flex items-center gap-1.5 mb-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className={i < Math.floor(phone.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-gray-700">{phone.rating}</span>
                  <span className="text-xs text-gray-400">({phone.reviews})</span>
                </div>

                <h3 className="font-bold text-base text-gray-900 mb-1 truncate group-hover:text-indigo-600 transition-colors">
                  {phone.name}
                </h3>
                <p className="text-xs text-gray-500 mb-3">{phone.specs}</p>

                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-2xl font-bold text-gray-900">{phone.price}</span>
                  <span className="text-sm text-gray-400 line-through">{phone.oldPrice}</span>
                </div>
                <p className="text-sm text-green-600 font-semibold mb-4">Save {phone.save}</p>

                <button className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transform hover:scale-[1.02] transition-all">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="bg-gradient-to-b from-gray-50 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Shop by Category
              </h2>
              <p className="text-gray-600">Explore our wide range of products</p>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all font-semibold group border border-indigo-200">
              All Categories
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((cat, idx) => (
              <div key={idx} className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 p-6 text-center cursor-pointer border border-gray-100 hover:border-indigo-200 transform hover:-translate-y-2">
                <div className={`w-16 h-16 bg-gradient-to-br ${cat.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 text-3xl shadow-lg group-hover:scale-110 transition-transform`}>
                  {cat.icon}
                </div>
                <h3 className="font-bold text-sm text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-gray-500">{cat.count}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Premium Brands */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-50 text-purple-600 rounded-full text-sm font-semibold mb-3">
              <Award size={14} />
              PREMIUM BRANDS
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Top Electronics Brands
            </h2>
            <p className="text-gray-600">Trusted quality from world leaders</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map((brand, idx) => (
            <div key={idx} className={`relative bg-gradient-to-br ${brand.gradient} rounded-2xl p-8 overflow-hidden h-72 group hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02]`}>
              {/* Decorative Background */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
              </div>

              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full mb-4 border border-white/30">
                    <Shield size={14} className={brand.textColor} />
                    <span className={`text-xs font-bold ${brand.textColor}`}>AUTHORIZED</span>
                  </div>
                  <h3 className={`text-4xl font-bold mb-2 ${brand.textColor}`}>
                    {brand.name}
                  </h3>
                  <p className={`text-lg font-medium mb-2 ${brand.textColor} opacity-90`}>
                    {brand.tagline}
                  </p>
                  <p className={`text-sm ${brand.textColor} opacity-75 mb-4`}>
                    {brand.description}
                  </p>
                  <div className={`text-2xl font-bold ${brand.textColor}`}>
                    {brand.discount}
                  </div>
                </div>

                <button className="w-full py-3 bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-xl font-semibold hover:bg-white/30 transition-all">
                  Explore Now
                </button>
              </div>

              {/* Placeholder Brand Logo */}
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 w-32 h-32 group-hover:scale-110 transition-transform duration-500">
                <div className="w-full h-full bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 flex items-center justify-center">
                  <Package size={60} className="text-white/50" strokeWidth={1} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Essentials */}
      <div className="bg-gradient-to-b from-green-50/50 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-600 rounded-full text-sm font-semibold mb-3">
                <Package size={14} />
                FRESH DAILY
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Daily Essentials
              </h2>
              <p className="text-gray-600">Fresh products delivered to your doorstep</p>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 text-green-600 hover:bg-green-50 rounded-xl transition-all font-semibold group border border-green-200">
              View All
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {essentials.map((item, idx) => (
              <div 
                key={idx} 
                className={`group bg-gradient-to-br ${item.gradient} rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 p-5 text-center cursor-pointer border border-gray-100 hover:border-green-300 transform hover:-translate-y-2`}
                onClick={() => handleProductClick(item)}
              >
                {/* Placeholder Product Image */}
                <div className="w-full h-32 mb-4 bg-white/50 rounded-xl flex items-center justify-center border border-gray-200">
                  <Package size={50} className="text-gray-300" strokeWidth={1} />
                </div>
                
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="text-sm font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                  {item.name}
                </h3>
                <p className="text-base font-bold text-gray-900 mb-2">{item.price}</p>
                <div className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                  <Tag size={12} />
                  {item.discount}% OFF
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6 border border-white/30">
              <Bell size={16} className="text-white" />
              <span className="text-white text-sm font-bold">EXCLUSIVE OFFERS</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Get 15% Off Your First Order
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Subscribe to our newsletter and never miss exclusive deals
            </p>
            <div className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-xl focus:outline-none focus:ring-4 focus:ring-white/30 text-gray-900"
              />
              <button className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold hover:bg-gray-50 transform hover:scale-105 transition-all shadow-xl">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Footer */}
      <footer className="bg-gray-900 text-white border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <ShoppingCart className="text-white" size={24} strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">MegaMart</h3>
                  <p className="text-xs text-gray-400">Premium Shopping</p>
                </div>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Your trusted destination for premium products, exceptional service, and unbeatable prices. Experience shopping redefined.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-indigo-600 rounded-lg flex items-center justify-center transition-all">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-indigo-600 rounded-lg flex items-center justify-center transition-all">
                  <Twitter size={18} />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-indigo-600 rounded-lg flex items-center justify-center transition-all">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-indigo-600 rounded-lg flex items-center justify-center transition-all">
                  <Youtube size={18} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Globe size={18} className="text-indigo-400" />
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {['About Us', 'Careers', 'Press', 'Blog', 'Affiliate Program'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-2 group">
                      <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Care */}
            <div>
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Shield size={18} className="text-indigo-400" />
                Customer Care
              </h4>
              <ul className="space-y-2.5">
                {['Help Center', 'Track Order', 'Returns', 'Shipping Info', 'Warranty'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-2 group">
                      <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Phone size={18} className="text-indigo-400" />
                Contact Us
              </h4>
              <div className="space-y-4">
                <a href="tel:+912021831123" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center">
                    <Phone size={16} className="text-indigo-400" />
                  </div>
                  <span className="text-sm">+91 20218 3123</span>
                </a>
                <a href="mailto:support@megamart.com" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center">
                    <Mail size={16} className="text-indigo-400" />
                  </div>
                  <span className="text-sm">support@megamart.com</span>
                </a>
              </div>
              
              <div className="mt-6">
                <p className="text-sm text-gray-400 mb-3">Download Our App</p>
                <div className="space-y-2">
                  <a href="#" className="flex items-center gap-3 bg-gray-800 hover:bg-gray-700 rounded-lg p-3 transition-all">
                    <Download size={20} className="text-indigo-400" />
                    <div className="text-left">
                      <p className="text-xs text-gray-400">Download on</p>
                      <p className="text-sm font-bold">App Store</p>
                    </div>
                  </a>
                  <a href="#" className="flex items-center gap-3 bg-gray-800 hover:bg-gray-700 rounded-lg p-3 transition-all">
                    <Download size={20} className="text-green-400" />
                    <div className="text-left">
                      <p className="text-xs text-gray-400">Get it on</p>
                      <p className="text-sm font-bold">Google Play</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
              <p>&copy; 2025 MegaMart. All rights reserved. Crafted with excellence.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MegaMart;