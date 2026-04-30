import React, { useEffect, useState } from 'react';
import { axiosClient } from '../api/axiosClient';
import ProductCard from '../components/ProductCard';
import ReactSlick from 'react-slick';
import { Link, useNavigate } from 'react-router-dom';
import { FaTruck, FaShieldAlt, FaUndo, FaHeadset, FaArrowRight, FaEnvelope, FaStar, FaApple, FaGooglePlay } from 'react-icons/fa';

const Slider = ReactSlick.default || ReactSlick;

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const getProducts = async () => {
    try {
      const { data } = await axiosClient.get('/products');
      setProducts(data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const getCategories = async () => {
    try {
      const { data } = await axiosClient.get('/categories');
      setCategories(data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    Promise.all([getProducts(), getCategories()]).finally(() => setLoading(false));
  }, []);

  const heroSliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    arrows: true,
  };

  if (loading) {
    return <div className="flex justify-center items-center h-[70vh]"><div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div></div>;
  }

  return (
    <div className="bg-gradient-to-b from-slate-50 to-blue-50 min-h-screen pb-12">

      {/* Hero Slider */}
      <div className="mb-0 relative">
        <Slider {...heroSliderSettings} className="hero-slider overflow-hidden cursor-grab">
          {[1, 2, 3].map((slide) => (
            <div key={slide} className="relative h-[400px] md:h-[550px] w-full focus:outline-none">
              {/* Background Image with Blue Overlay */}
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop')` }}
              >
                <div className="absolute inset-0 bg-primary/75 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-dark-primary/95 to-transparent"></div>
              </div>
              
              <div className="container mx-auto px-12 h-full relative z-10 flex flex-col justify-center">
                <div className="max-w-2xl text-white">
                  <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold mb-4 leading-tight tracking-tight">
                    Fresh Products Delivered<br/>to your Door
                  </h1>
                  <p className="text-lg md:text-xl font-medium mb-8 opacity-90">
                    Get {slide * 10}% off your first order
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button onClick={() => navigate('/products')} className="bg-white text-primary font-bold px-8 py-3 rounded-lg hover:bg-slate-100 transition shadow-lg hover:shadow-xl">
                      Shop Now
                    </button>
                    <button onClick={() => navigate('/products')} className="bg-accent text-white font-bold px-8 py-3 rounded-lg hover:bg-amber-500 transition shadow-lg">
                      View Deals
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <div className="container mx-auto px-4 relative z-20">
        {/* Features Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16 -mt-8">
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex items-center gap-4 hover:shadow-lg hover:border-primary transition">
             <div className="text-primary bg-light-primary p-3 rounded-full"><FaTruck className="text-xl" /></div>
             <div>
               <h4 className="font-bold text-gray-800 text-sm">Free Shipping</h4>
               <p className="text-xs text-gray-500">On orders over 500 EGP</p>
             </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex items-center gap-4 hover:shadow-lg hover:border-primary transition">
             <div className="text-primary bg-light-primary p-3 rounded-full"><FaShieldAlt className="text-xl" /></div>
             <div>
               <h4 className="font-bold text-gray-800 text-sm">Secure Payment</h4>
               <p className="text-xs text-gray-500">100% secure transactions</p>
             </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex items-center gap-4 hover:shadow-lg hover:border-primary transition">
             <div className="text-primary bg-light-primary p-3 rounded-full"><FaUndo className="text-xl" /></div>
             <div>
               <h4 className="font-bold text-gray-800 text-sm">Easy Returns</h4>
               <p className="text-xs text-gray-500">14-day return policy</p>
             </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex items-center gap-4 hover:shadow-lg hover:border-primary transition">
             <div className="text-primary bg-light-primary p-3 rounded-full"><FaHeadset className="text-xl" /></div>
             <div>
               <h4 className="font-bold text-gray-800 text-sm">24/7 Support</h4>
               <p className="text-xs text-gray-500">Dedicated support team</p>
             </div>
          </div>
        </div>

        {/* Shop By Category */}
        <div className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-2">
               <div className="w-1.5 h-8 bg-primary rounded-full"></div>
               <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Shop By <span className="text-primary">Category</span></h2>
            </div>
            <Link to="/categories" className="text-primary font-medium flex items-center gap-2 hover:text-dark-primary transition">
              View All Categories <FaArrowRight className="text-xs" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.slice(0, 12).map((cat) => (
              <Link key={cat._id} to={`/products?category=${cat._id}`} className="group p-4 bg-white rounded-lg shadow-md border border-gray-100 flex flex-col items-center gap-4 hover:shadow-lg hover:border-primary transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-24 h-24 rounded-full bg-light-primary flex items-center justify-center overflow-hidden p-2 group-hover:bg-primary transition-colors duration-300">
                   <img src={cat.image} alt={cat.name} className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-center text-sm font-bold text-gray-700 group-hover:text-primary transition-colors">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>

        {/* Promotional Banners */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
           {/* Left Banner */}
           <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-8 lg:p-10 text-white shadow-lg relative overflow-hidden group">
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
              <div className="relative z-10 w-full">
                 <span className="inline-flex items-center gap-1 bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider mb-3">🔥 Deal of the Day</span>
                 <h2 className="text-3xl font-bold mb-1 tracking-tight">Fresh Organic Fruits</h2>
                 <p className="text-sm font-medium opacity-90 mb-5">Get up to 40% off on selected organic fruits</p>
                 <div className="flex items-center gap-3 mb-6">
                    <span className="text-3xl font-black tracking-tight">40% OFF</span>
                    <span className="text-[10px] text-white/90">Use code: <strong className="tracking-wider bg-white/20 px-1 py-0.5 rounded ml-1">ORGANIC40</strong></span>
                 </div>
                 <Link to="/products" className="bg-white text-primary hover:bg-slate-100 px-5 py-2 rounded-full font-bold text-sm transition inline-flex items-center gap-2 shadow-md">
                    Shop Now <FaArrowRight className="text-xs" />
                 </Link>
              </div>
           </div>

           {/* Right Banner */}
           <div className="bg-gradient-to-r from-accent to-yellow-500 rounded-xl p-8 lg:p-10 text-white shadow-lg relative overflow-hidden group">
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
              <div className="relative z-10 w-full">
                 <span className="inline-flex items-center gap-1 bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider mb-3">✨ New Arrivals</span>
                 <h2 className="text-3xl font-bold mb-1 tracking-tight">Exotic Vegetables</h2>
                 <p className="text-sm font-medium opacity-90 mb-5">Discover our latest collection of premium vegetables</p>
                 <div className="flex items-center gap-3 mb-6">
                    <span className="text-3xl font-black tracking-tight">25% OFF</span>
                    <span className="text-[10px] text-white/90">Use code: <strong className="tracking-wider bg-white/20 px-1 py-0.5 rounded ml-1">FRESH25</strong></span>
                 </div>
                 <Link to="/products" className="bg-white text-amber-600 hover:bg-slate-100 px-5 py-2 rounded-full font-bold text-sm transition inline-flex items-center gap-2 shadow-md">
                    Explore Now <FaArrowRight className="text-xs" />
                 </Link>
              </div>
           </div>
        </div>

        {/* Products Grid */}
        <div>
          <div className="flex items-center gap-2 mb-8">
             <div className="w-1.5 h-8 bg-primary rounded-full"></div>
             <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Featured <span className="text-primary">Products</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {products.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>

        {/* Newsletter & App Download Section */}
        <div className="mt-16 bg-light-primary border border-primary border-opacity-20 rounded-2xl p-8 lg:p-12 flex flex-col lg:flex-row gap-12 items-center">
           
           {/* Left: Newsletter */}
           <div className="w-full lg:w-1/2">
              <div className="flex items-center gap-3 mb-6">
                 <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white text-xl shadow-md">
                    <FaEnvelope />
                 </div>
                 <div>
                    <h5 className="font-bold text-primary tracking-widest text-[10px] uppercase">Newsletter</h5>
                    <p className="text-xs text-gray-500 font-semibold">50,000+ subscribers</p>
                 </div>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-3 tracking-tight">
                 Get the Freshest Updates <span className="text-primary">Delivered Free</span>
              </h2>
              <p className="text-gray-500 mb-6 font-medium">Weekly recipes, seasonal offers & exclusive member perks.</p>
              
              <div className="flex flex-wrap gap-3 mb-8">
                 <span className="bg-white border border-primary border-opacity-30 text-gray-600 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm"><span className="w-2 h-2 rounded-full bg-primary"></span> Fresh Picks Weekly</span>
                 <span className="bg-white border border-primary border-opacity-30 text-gray-600 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm"><span className="w-2 h-2 rounded-full bg-primary"></span> Free Delivery Codes</span>
                 <span className="bg-white border border-primary border-opacity-30 text-gray-600 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm"><span className="w-2 h-2 rounded-full bg-primary"></span> Members-Only Deals</span>
              </div>

              <form className="flex flex-col sm:flex-row gap-3 mb-4">
                 <input type="email" placeholder="you@example.com" className="flex-1 bg-white border border-gray-200 rounded-lg py-3.5 px-5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition shadow-sm" required />
                 <button type="submit" className="bg-primary hover:bg-dark-primary text-white font-bold py-3.5 px-8 rounded-lg shadow-md transition flex items-center justify-center gap-2">
                    Subscribe <FaArrowRight className="text-xs" />
                 </button>
              </form>
              <p className="text-[10px] text-gray-400 font-semibold flex items-center gap-1">
                 <FaStar className="text-yellow-400" /> Unsubscribe anytime. No spam, ever.
              </p>
           </div>

           {/* Right: App Download */}
           <div className="w-full lg:w-1/2">
              <div className="bg-gradient-to-br from-dark-primary to-primary rounded-2xl p-8 lg:p-10 shadow-xl relative overflow-hidden group">
                 <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent"></div>
                 <div className="relative z-10 w-full md:w-4/5">
                    <span className="inline-block bg-white/10 text-accent border border-accent border-opacity-40 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest mb-4">📱 Mobile App</span>
                    <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Shop Faster on Our App</h2>
                    <p className="text-sm font-medium text-blue-100 mb-8">Get app-exclusive deals & 15% off your first order.</p>
                    
                    <div className="flex flex-col gap-3 mb-8">
                       <button className="bg-white/10 hover:bg-white/20 border border-white/10 transition-colors rounded-xl px-5 py-3 flex items-center gap-4 text-white text-left w-full sm:w-64 backdrop-blur-sm">
                          <FaApple className="text-3xl" />
                          <div>
                             <div className="text-[9px] uppercase tracking-wider opacity-80">Download on the</div>
                             <div className="font-bold text-sm">App Store</div>
                          </div>
                       </button>
                       <button className="bg-white/10 hover:bg-white/20 border border-white/10 transition-colors rounded-xl px-5 py-3 flex items-center gap-4 text-white text-left w-full sm:w-64 backdrop-blur-sm">
                          <FaGooglePlay className="text-3xl" />
                          <div>
                             <div className="text-[9px] uppercase tracking-wider opacity-80">GET IT ON</div>
                             <div className="font-bold text-sm">Google Play</div>
                          </div>
                       </button>
                    </div>

                    <div className="flex items-center gap-2 text-yellow-400 text-xs">
                       <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                       <span className="text-white font-semibold ml-2">4.9 · 100K+ downloads</span>
                    </div>
                 </div>
              </div>
           </div>

        </div>

      </div>
    </div>
  );
}
