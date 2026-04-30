import React from 'react';
import { Link } from 'react-router-dom';
import { FaTruck, FaUndo, FaShieldAlt, FaHeadset, FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaShoppingCart } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer>
      {/* Features Banner */}
      <div className="bg-light-primary border-y border-primary border-opacity-20">
        <div className="container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-4">
            <div className="text-primary text-3xl"><FaTruck /></div>
            <div>
              <h4 className="font-bold text-gray-800">Free Shipping</h4>
              <p className="text-gray-500 text-xs">On orders over 500 EGP</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-primary text-3xl"><FaUndo /></div>
            <div>
              <h4 className="font-bold text-gray-800">Easy Returns</h4>
              <p className="text-gray-500 text-xs">14-day return policy</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-primary text-3xl"><FaShieldAlt /></div>
            <div>
              <h4 className="font-bold text-gray-800">Secure Payment</h4>
              <p className="text-gray-500 text-xs">100% secure checkout</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-primary text-3xl"><FaHeadset /></div>
            <div>
              <h4 className="font-bold text-gray-800">24/7 Support</h4>
              <p className="text-gray-500 text-xs">Contact us anytime</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-gradient-to-b from-dark-primary to-dark-primary/90 text-blue-100 py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          <div className="lg:col-span-2">
            <Link to="/" className="bg-white inline-block px-4 py-3 rounded-md mb-6 hover:opacity-90 transition">
              <span className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <FaShoppingCart className="text-primary" />
                <span className="tracking-tighter">ProCart</span>
              </span>
            </Link>
            <p className="text-sm text-blue-200 mb-6 leading-relaxed pr-8">
              ProCart is your one-stop destination for quality products. From fresh groceries to electronics, we bring you the best brands at competitive prices with a seamless shopping experience.
            </p>
            <ul className="text-sm space-y-3 mb-6 font-medium">
              <li className="flex items-center gap-2"><span className="text-accent font-bold">+1 (800) 123-4567</span></li>
              <li className="flex items-center gap-2"><span className="text-accent font-bold hover:underline cursor-pointer">support@freshcart.com</span></li>
              <li className="flex items-center gap-2"><span className="text-blue-200">123 Commerce Street, New York, NY 10001</span></li>
            </ul>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-blue-700 flex items-center justify-center hover:bg-accent text-white transition cursor-pointer"><FaFacebookF size={14}/></a>
              <a href="#" className="w-10 h-10 rounded-full bg-blue-700 flex items-center justify-center hover:bg-accent text-white transition cursor-pointer"><FaTwitter size={14}/></a>
              <a href="#" className="w-10 h-10 rounded-full bg-blue-700 flex items-center justify-center hover:bg-accent text-white transition cursor-pointer"><FaInstagram size={14}/></a>
              <a href="#" className="w-10 h-10 rounded-full bg-blue-700 flex items-center justify-center hover:bg-accent text-white transition cursor-pointer"><FaYoutube size={14}/></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6 text-lg tracking-wide border-b border-blue-700 pb-2 inline-block">Shop</h3>
            <ul className="space-y-4 text-sm text-blue-200 font-medium tracking-wide">
              <li><Link to="/products" className="hover:text-accent transition hover:pl-2 flex items-center">All Products</Link></li>
              <li><Link to="/categories" className="hover:text-accent transition hover:pl-2 flex items-center">Categories</Link></li>
              <li><Link to="/brands" className="hover:text-accent transition hover:pl-2 flex items-center">Brands</Link></li>
              <li><Link to="/products?category=electronics" className="hover:text-accent transition hover:pl-2 flex items-center">Electronics</Link></li>
              <li><Link to="/products?category=6439d5b90049ad0b52b90048" className="hover:text-accent transition hover:pl-2 flex items-center">Men's Fashion</Link></li>
              <li><Link to="/products?category=6439d58a0049ad0b52b9003f" className="hover:text-accent transition hover:pl-2 flex items-center">Women's Fashion</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6 text-lg tracking-wide border-b border-blue-700 pb-2 inline-block">Account</h3>
            <ul className="space-y-4 text-sm text-blue-200 font-medium tracking-wide">
              <li><Link to="/profile" className="hover:text-accent transition hover:pl-2 flex items-center">My Account</Link></li>
              <li><Link to="/orders" className="hover:text-accent transition hover:pl-2 flex items-center">Order History</Link></li>
              <li><Link to="/wishlist" className="hover:text-accent transition hover:pl-2 flex items-center">Wishlist</Link></li>
              <li><Link to="/cart" className="hover:text-accent transition hover:pl-2 flex items-center">Shopping Cart</Link></li>
              <li><Link to="/login" className="hover:text-accent transition hover:pl-2 flex items-center">Sign In</Link></li>
              <li><Link to="/register" className="hover:text-accent transition hover:pl-2 flex items-center">Create Account</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6 text-lg tracking-wide border-b border-blue-700 pb-2 inline-block">Support</h3>
            <ul className="space-y-4 text-sm text-blue-200 font-medium tracking-wide">
              <li><Link to="/contact" className="hover:text-accent transition hover:pl-2 flex items-center">Contact Us</Link></li>
              <li><Link to="/help" className="hover:text-accent transition hover:pl-2 flex items-center">Help Center</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition hover:pl-2 flex items-center">Shipping Info</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition hover:pl-2 flex items-center">Returns & Refunds</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition hover:pl-2 flex items-center">Track Order</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-6 text-lg tracking-wide border-b border-gray-800 pb-2 inline-block">Legal</h3>
            <ul className="space-y-4 text-sm text-gray-400 font-medium tracking-wide">
              <li><Link to="/" className="hover:text-primary transition hover:pl-2 flex items-center">Privacy Policy</Link></li>
              <li><Link to="/" className="hover:text-primary transition hover:pl-2 flex items-center">Terms of Service</Link></li>
              <li><Link to="/" className="hover:text-primary transition hover:pl-2 flex items-center">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-blue-700 flex flex-col md:flex-row justify-between items-center text-xs text-blue-300 gap-4">
           <div>© 2026 ProCart. All rights reserved.</div>
           <div className="flex gap-4">
              <span>Payment Methods:</span>
              <div className="flex gap-2">
                 <span className="bg-blue-700 px-2 rounded">Visa</span>
                 <span className="bg-blue-700 px-2 rounded">Mastercard</span>
                 <span className="bg-blue-700 px-2 rounded">PayPal</span>
              </div>
           </div>
        </div>
      </div>
    </footer>
  );
}
