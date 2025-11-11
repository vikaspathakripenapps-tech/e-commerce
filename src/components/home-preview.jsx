import React, { useState } from 'react';
import { ShoppingCart, User, Search, Share2, Star, Minus, Plus, ChevronLeft, ChevronRight, Heart, Tag, TrendingUp } from 'lucide-react';

const ProductDetailsPage = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('S');
  const [quantity, setQuantity] = useState(1);
  const [logoUrl, setLogoUrl] = useState('');
  const [showLogoInput, setShowLogoInput] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const productImages = [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=800&auto=format&fit=crop'
  ];

  const sizes = ['S', 'M', 'L', 'XL', '2XL'];

  const recommendedProducts = [
    { 
      id: 1, 
      name: 'Black Automatic Watch', 
      price: 169.99, 
      oldPrice: 199.99, 
      rating: 4.9, 
      reviews: 98, 
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop'
    },
    { 
      id: 2, 
      name: 'Silver Chronograph', 
      price: 189.99, 
      oldPrice: 229.99, 
      rating: 4.8, 
      reviews: 156, 
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&auto=format&fit=crop'
    },
    { 
      id: 3, 
      name: 'Gold Classic Watch', 
      price: 199.99, 
      oldPrice: 249.99, 
      rating: 4.7, 
      reviews: 203, 
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=400&auto=format&fit=crop'
    },
    { 
      id: 4, 
      name: 'Sport Digital Watch', 
      price: 149.99, 
      oldPrice: 179.99, 
      rating: 4.6, 
      reviews: 87, 
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=400&auto=format&fit=crop'
    },
  ];

  const keywords = ['men\'s fashion', 'winter hat', 'colorful accessory', 'warm headwear'];

  const handleQuantityChange = (delta) => {
    setQuantity(Math.max(1, quantity + delta));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex flex-col items-start">
              {logoUrl ? (
                <img src={logoUrl} alt="NEXTON" className="h-8" onError={(e) => setLogoUrl('')} />
              ) : (
                <div className="font-bold text-xl bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">NEXTON</div>
              )}
              <button 
                onClick={() => setShowLogoInput(!showLogoInput)}
                className="text-xs text-slate-500 hover:text-slate-700"
              >
                {showLogoInput ? 'Cancel' : 'Set logo'}
              </button>
            </div>

            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder="Search in products..."
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <User size={20} className="text-slate-600" />
              </button>
              <button className="p-2 hover:bg-slate-100 rounded-xl transition-colors relative">
                <ShoppingCart size={20} className="text-slate-600" />
                <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                  2
                </span>
              </button>
            </div>
          </div>

          {showLogoInput && (
            <div className="pb-4">
              <input
                type="text"
                placeholder="Enter logo URL"
                value={logoUrl}
                onChange={(e) => setLogoUrl(e.target.value)}
                className="w-full max-w-md px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          )}
        </div>
      </header>

      {/* Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative bg-slate-100 rounded-2xl aspect-square overflow-hidden group">
              <img
                src={productImages[selectedImage]}
                alt="Product"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-emerald-500 text-white px-3 py-1.5 rounded-xl text-xs font-semibold shadow-lg">
                  New Arrival
                </span>
              </div>
              <button 
                onClick={() => setIsFavorite(!isFavorite)}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2.5 rounded-xl hover:bg-white transition-all shadow-lg"
              >
                <Heart size={20} className={isFavorite ? "fill-red-500 text-red-500" : "text-slate-600"} />
              </button>
              <button className="absolute top-16 right-4 bg-white/90 backdrop-blur-sm p-2.5 rounded-xl hover:bg-white transition-all shadow-lg">
                <Share2 size={20} className="text-slate-600" />
              </button>
              
              {/* Navigation Arrows for Mobile */}
              <button 
                onClick={() => setSelectedImage(Math.max(0, selectedImage - 1))}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-xl lg:hidden shadow-lg"
                disabled={selectedImage === 0}
              >
                <ChevronLeft size={20} className="text-slate-700" />
              </button>
              <button 
                onClick={() => setSelectedImage(Math.min(productImages.length - 1, selectedImage + 1))}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-xl lg:hidden shadow-lg"
                disabled={selectedImage === productImages.length - 1}
              >
                <ChevronRight size={20} className="text-slate-700" />
              </button>
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-3">
              {productImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === idx 
                      ? 'border-emerald-500 shadow-md' 
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Rating & Price */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1.5 bg-amber-50 px-3 py-1.5 rounded-lg">
                  <Star size={16} className="fill-amber-400 text-amber-400" />
                  <span className="font-semibold text-slate-900">4.9</span>
                </div>
                <span className="text-slate-600 text-sm">142 reviews</span>
                <div className="flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg ml-auto">
                  <TrendingUp size={16} className="text-emerald-600" />
                  <span className="text-xs font-semibold text-emerald-700">Trending</span>
                </div>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-slate-900">${(169.99 * quantity).toFixed(2)}</span>
                <span className="text-2xl text-slate-400 line-through">${(199.99 * quantity).toFixed(2)}</span>
                <span className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-bold">-15%</span>
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Size: <span className="text-emerald-600">{selectedSize}</span>
              </label>
              <div className="flex gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-2.5 rounded-xl border-2 font-medium transition-all ${
                      selectedSize === size
                        ? 'bg-emerald-500 text-white border-emerald-500 shadow-md'
                        : size === '2XL'
                        ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                        : 'border-slate-200 text-slate-700 hover:border-emerald-500'
                    }`}
                    disabled={size === '2XL'}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center border-2 border-slate-200 rounded-xl overflow-hidden w-full sm:w-auto bg-white">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  className="px-5 py-3 hover:bg-slate-50 transition-colors"
                >
                  <Minus size={18} className="text-slate-700" />
                </button>
                <span className="px-6 py-3 border-x-2 border-slate-200 font-semibold min-w-[60px] text-center text-slate-900">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  className="px-5 py-3 hover:bg-slate-50 transition-colors"
                >
                  <Plus size={18} className="text-slate-700" />
                </button>
              </div>
              <button className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-3 rounded-xl hover:from-emerald-700 hover:to-teal-700 transition-all flex items-center justify-center gap-2 font-semibold shadow-lg shadow-emerald-500/30">
                <ShoppingCart size={20} />
                Add to cart
              </button>
            </div>

            {/* Price Breakdown */}
            <div className="border-t border-slate-200 pt-6 space-y-3 bg-slate-50 rounded-xl p-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">${169.99} × {quantity}</span>
                <span className="font-medium text-slate-900">${(169.99 * quantity).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Tax estimate</span>
                <span className="font-medium text-slate-900">$0</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-3 border-t border-slate-200">
                <span className="text-slate-900">Total</span>
                <span className="text-emerald-600">${(169.99 * quantity).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Description */}
        <div className="mt-12 space-y-8">
          <div>
            <h2 className="text-3xl font-bold mb-4 text-slate-900">Black Automatic Watch</h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              The St. Louis Meramec Canoe Company was founded by Alfred Wickett in 1922. Wickett had
              previously worked for the Old Town Canoe Co from 1900 to 1914. Manufacturing of the classic
              wooden canoes in Valley Park, Missouri ceased in 1978.
            </p>
          </div>

          {/* Fabric & Care */}
          <div className="bg-slate-50 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4 text-slate-900">Fabric + Care</h3>
            <div className="space-y-2 text-slate-700">
              <p className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                Material: Soft wool blend
              </p>
              <p className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                Color: Various
              </p>
            </div>
          </div>

          {/* Sale Performance */}
          <div className="bg-slate-50 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4 text-slate-900">Sale performance</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900">0</div>
                <div className="text-sm text-slate-600">Sales</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900">-</div>
                <div className="text-sm text-slate-600">Review Count</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900">-</div>
                <div className="text-sm text-slate-600">Review Average</div>
              </div>
            </div>
          </div>

          {/* Keywords */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-slate-900">Keywords</h3>
            <div className="flex flex-wrap gap-2">
              {keywords.map((keyword, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-slate-100 rounded-xl text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors cursor-pointer border border-slate-200"
                >
                  #{keyword}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Recommended Products */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-8 text-slate-900">Recommended products</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {recommendedProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all group border border-slate-200">
                <div className="relative bg-slate-100 aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-all shadow-lg">
                    <ShoppingCart size={16} className="text-slate-700" />
                  </button>
                  <button className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-all shadow-lg">
                    <Heart size={16} className="text-slate-700" />
                  </button>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm mb-1 text-slate-900">{product.name}</h3>
                  <p className="text-xs text-slate-500 mb-2">{product.category}</p>
                  <div className="flex items-center gap-1 mb-3">
                    <Star size={14} className="fill-amber-400 text-amber-400" />
                    <span className="text-sm font-medium text-slate-900">{product.rating}</span>
                    <span className="text-xs text-slate-500">({product.reviews})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">${product.price}</span>
                    <span className="text-sm text-slate-400 line-through">${product.oldPrice}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="font-bold text-xl mb-4 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">NEXTON</div>
              <div className="space-y-2">
                <a href="#" className="block text-sm text-slate-400 hover:text-white transition-colors">Facebook</a>
                <a href="#" className="block text-sm text-slate-400 hover:text-white transition-colors">Youtube</a>
                <a href="#" className="block text-sm text-slate-400 hover:text-white transition-colors">Telegram</a>
                <a href="#" className="block text-sm text-slate-400 hover:text-white transition-colors">Twitter</a>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Getting started</h3>
              <div className="space-y-2">
                <a href="#" className="block text-sm text-slate-400 hover:text-white transition-colors">Release Notes</a>
                <a href="#" className="block text-sm text-slate-400 hover:text-white transition-colors">Upgrade Guide</a>
                <a href="#" className="block text-sm text-slate-400 hover:text-white transition-colors">Browser Support</a>
                <a href="#" className="block text-sm text-slate-400 hover:text-white transition-colors">Dark Mode</a>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Explore</h3>
              <div className="space-y-2">
                <a href="#" className="block text-sm text-slate-400 hover:text-white transition-colors">Prototyping</a>
                <a href="#" className="block text-sm text-slate-400 hover:text-white transition-colors">Design systems</a>
                <a href="#" className="block text-sm text-slate-400 hover:text-white transition-colors">Pricing</a>
                <a href="#" className="block text-sm text-slate-400 hover:text-white transition-colors">Security</a>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Community</h3>
              <div className="space-y-2">
                <a href="#" className="block text-sm text-slate-400 hover:text-white transition-colors">Discussion Forums</a>
                <a href="#" className="block text-sm text-slate-400 hover:text-white transition-colors">Code of Conduct</a>
                <a href="#" className="block text-sm text-slate-400 hover:text-white transition-colors">Contributing</a>
                <a href="#" className="block text-sm text-slate-400 hover:text-white transition-colors">API Reference</a>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-slate-800 gap-4">
            <p className="text-sm text-slate-400">Nexton eCommerce. © 2024</p>
            <div className="flex gap-2">
              <div className="bg-slate-800 text-white px-3 py-1 rounded-lg text-xs font-semibold">VISA</div>
              <div className="bg-slate-800 text-white px-3 py-1 rounded-lg text-xs font-semibold">PayPal</div>
              <div className="bg-slate-800 text-white px-3 py-1 rounded-lg text-xs font-semibold">Stripe</div>
              <div className="bg-slate-800 text-white px-3 py-1 rounded-lg text-xs font-semibold">Klarna</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ProductDetailsPage;