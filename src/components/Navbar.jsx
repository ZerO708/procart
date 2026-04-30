import React, { useContext, useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { CartContext } from '../contexts/CartContext';
import { WishlistContext } from '../contexts/WishlistContext';
import { axiosClient } from '../api/axiosClient';
import { FaShoppingCart, FaHeart, FaSearch, FaHeadset, FaUser, FaAngleDown, FaRegUserCircle, FaRegListAlt, FaRegHeart, FaMapMarkerAlt, FaCog, FaSignOutAlt } from 'react-icons/fa';

export default function Navbar() {
  const { token, setToken } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);
  const { wishlistIds } = useContext(WishlistContext);
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await axiosClient.get('/categories');
        setCategories(data.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCategories();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    navigate('/login');
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-dark-primary to-primary py-2.5 border-b border-dark-primary text-white text-xs hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center text-[11px] font-bold">
          <div className="flex gap-6 items-center">
            <span className="flex items-center gap-1">🚚 Free Shipping on Orders 500 EGP</span>
            <span className="flex items-center gap-1">✨ New Arrivals Daily</span>
          </div>
          <div className="flex gap-6 items-center">
            <span className="flex items-center gap-1">📞 +1 (800) 123-4567</span>
            <span className="flex items-center gap-1">📧 support@freshcart.com</span>
            {!token && (
              <div className="flex items-center gap-3 border-l border-white border-opacity-30 pl-4">
                <Link to="/login" className="hover:text-accent transition-colors flex items-center gap-1"><FaUser/> Sign In</Link>
                <span>|</span>
                <Link to="/register" className="hover:text-accent transition-colors flex items-center gap-1"><FaUser/> Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-6 relative">
          
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold flex items-center gap-2 min-w-fit">
            <FaShoppingCart className="text-primary" />
            <span className="tracking-tighter text-gray-800">ProCart</span>
          </Link>

          {/* SearchBar */}
          <form onSubmit={(e) => { e.preventDefault(); const q = e.target.search.value; if(q) navigate(`/search?q=${q}`); else navigate('/search'); }} className="hidden lg:flex flex-grow max-w-lg relative">
            <input type="text" name="search" placeholder="Search for products, brands and more..." className="w-full pl-6 pr-12 py-3 bg-white border border-gray-300 rounded-full focus:outline-none focus:border-primary transition font-medium text-sm text-gray-600" />
            <button type="submit" className="absolute right-0 top-0 h-full px-5 bg-primary text-white rounded-r-full hover:bg-dark-primary transition">
              <FaSearch />
            </button>
          </form>

          {/* Nav Links */}
          <ul className="hidden lg:flex items-center gap-6 font-bold text-gray-700 text-sm">
            <li><NavLink to="/" className={({isActive}) => isActive ? "text-primary" : "hover:text-primary transition"}>Home</NavLink></li>
            <li><NavLink to="/products" className={({isActive}) => isActive ? "text-primary" : "hover:text-primary transition"}>Shop</NavLink></li>
            
            {/* Dropdown */}
            <li 
              className="relative py-4 cursor-pointer group"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <div className="flex items-center gap-1 hover:text-primary transition">
                Categories <FaAngleDown className="text-[10px]" />
              </div>
              {isDropdownOpen && (
                <div className="absolute top-12 left-0 bg-white shadow-xl border border-gray-100 rounded-md py-2 w-56 flex flex-col z-50">
                   <Link to="/products" className="px-5 py-2 hover:text-primary hover:bg-gray-50 text-sm font-medium">All Categories</Link>
                   {categories.filter(c => c.name.toLowerCase() === 'electronics' || c.slug === 'electronics').map(elec => (
                     <Link key={elec._id} to={`/products?category=${elec._id}`} className="px-5 py-2 hover:text-primary hover:bg-gray-50 text-sm font-medium transition-colors border-t border-gray-50">Electronics</Link>
                   ))}
                   {categories.slice(0, 6).map(cat => (
                     <Link key={cat._id} to={`/products?category=${cat._id}`} className="px-5 py-2 hover:text-primary hover:bg-gray-50 text-sm font-medium transition-colors border-t border-gray-50">{cat.name}</Link>
                   ))}
                </div>
              )}
            </li>

            <li><NavLink to="/brands" className={({isActive}) => isActive ? "text-primary" : "hover:text-primary transition"}>Brands</NavLink></li>
          </ul>

          {/* Action Icons */}
          <div className="flex items-center gap-6">
            <Link to="/contact" className="hidden xl:flex items-center gap-2 border-r border-gray-200 pr-6 group">
              <FaHeadset className="text-3xl text-gray-400 group-hover:text-primary transition" />
              <div className="text-xs">
                <span className="block font-bold text-gray-800 group-hover:text-primary transition">Support</span>
                <span className="block text-primary font-bold">24/7 Help</span>
              </div>
            </Link>

            <div className="flex items-center gap-5">
              <Link to="/wishlist" className="relative text-xl text-gray-600 hover:text-primary transition">
                 <FaHeart/>
                 {wishlistIds?.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full leading-none">{wishlistIds.length}</span>
                 )}
              </Link>
              <Link to="/cart" className="relative text-xl text-gray-600 hover:text-primary transition">
                 <FaShoppingCart />
                 <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full leading-none">{cartCount}</span>
              </Link>
              
              {token ? (
                 <div className="relative lg:ml-2" onMouseEnter={() => setIsUserDropdownOpen(true)} onMouseLeave={() => setIsUserDropdownOpen(false)}>
                    <div className="flex items-center gap-2 cursor-pointer border-l border-gray-200 pl-4 py-1">
                       <span className="text-gray-600 font-bold text-sm hidden lg:block hover:text-primary transition">Ahmed Abd Al-Muti</span>
                       <div className="w-8 h-8 bg-light-primary text-primary rounded-full flex items-center justify-center font-bold text-sm border border-primary border-opacity-20 uppercase transition hover:bg-primary hover:text-white">
                          <FaUser className="text-xs" />
                       </div>
                    </div>
                    
                    {isUserDropdownOpen && (
                       <div className="absolute top-full right-0 mt-0 pt-2 w-64 z-50">
                          <div className="bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden">
                             <div className="p-4 border-b border-gray-50 flex items-center gap-3 bg-light-primary">
                                <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold border border-primary flex-shrink-0">
                                   <FaUser />
                                </div>
                                <div className="overflow-hidden">
                                   <h6 className="font-bold text-gray-800 text-sm truncate">Ahmed Abd Al-Muti</h6>
                                   <p className="text-xs text-gray-500 truncate">ahmedmuti@gmail.com</p>
                                </div>
                             </div>
                             <div className="py-2">
                                <Link to="/profile/settings" className="flex items-center gap-3 px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-primary hover:bg-light-primary transition"><FaRegUserCircle className="text-lg opacity-70" /> My Profile</Link>
                                <Link to="/profile/orders" className="flex items-center gap-3 px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-primary hover:bg-light-primary transition"><FaRegListAlt className="text-lg opacity-70" /> My Orders</Link>
                                <Link to="/wishlist" className="flex items-center gap-3 px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-primary hover:bg-light-primary transition"><FaRegHeart className="text-lg opacity-70" /> My Wishlist</Link>
                                <Link to="/profile/addresses" className="flex items-center gap-3 px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-primary hover:bg-light-primary transition"><FaMapMarkerAlt className="text-lg opacity-70" /> Addresses</Link>
                                <Link to="/profile/settings" className="flex items-center gap-3 px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-primary hover:bg-light-primary transition"><FaCog className="text-lg opacity-70" /> Settings</Link>
                             </div>
                             <div className="border-t border-gray-50 py-2">
                                <button onClick={handleLogout} className="flex items-center gap-3 px-5 py-2.5 text-sm font-bold text-red-500 hover:bg-red-50 w-full text-left transition"><FaSignOutAlt className="text-lg opacity-70" /> Sign Out</button>
                             </div>
                          </div>
                       </div>
                    )}
                 </div>
              ) : (
                 <Link to="/login" className="bg-primary hover:bg-dark-primary text-white px-5 py-2.5 rounded-full font-bold text-sm shadow-md transition ml-2 flex gap-2 items-center"><FaUser /> Sign In</Link>
              )}
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
