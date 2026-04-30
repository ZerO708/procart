import React, { useEffect, useState, useContext, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { axiosClient } from '../api/axiosClient';
import { CartContext } from '../contexts/CartContext';
import { WishlistContext } from '../contexts/WishlistContext';
import { FaStar, FaRegStar, FaBolt, FaHeart, FaShareAlt, FaTruck, FaUndo, FaShieldAlt, FaCheck, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import ProductCard from '../components/ProductCard';
import ReactSlick from 'react-slick';

const Slider = ReactSlick.default || ReactSlick;

export default function Details() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('shipping'); // default tab from screenshot 1
  
  const sliderRef = useRef(null);
  
  const { addProductToCart } = useContext(CartContext);
  const { wishlistIds, toggleWishlist } = useContext(WishlistContext);

  useEffect(() => {
    const getProduct = async () => {
      setLoading(true);
      try {
        const { data } = await axiosClient.get(`/products/${id}`);
        setProduct(data.data);
        setMainImage(data.data.imageCover);
        
        if (data.data.category?._id) {
           const relRes = await axiosClient.get(`/products?category=${data.data.category._id}`);
           const relProds = relRes.data.data.filter(p => (p.id || p._id) !== id);
           setRelatedProducts(relProds);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getProduct();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div></div>;
  }

  if (!product) {
    return <div className="text-center py-20 text-xl font-bold">Product not found!</div>;
  }

  const isWishlisted = wishlistIds?.includes(product._id || product.id);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.round(rating)) stars.push(<FaStar key={i} className="text-yellow-400" />);
        else stars.push(<FaRegStar key={i} className="text-gray-300" />);
    }
    return stars;
  };

  const increaseQuantity = () => {
      if (quantity < (product.quantity || 10)) setQuantity(q => q + 1);
  }
  const decreaseQuantity = () => {
      if (quantity > 1) setQuantity(q => q - 1);
  }

  const sliderSettings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 4 } },
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ]
  };

  return (
    <div className="bg-white min-h-screen pb-16 pt-6 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Breadcrumb */}
        <div className="text-xs font-semibold tracking-wide mb-8 flex gap-2 text-gray-400 uppercase">
           <Link to="/" className="hover:text-primary transition flex items-center gap-2">
             <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>
             Home
           </Link>
           <span>&gt;</span>
           <Link to={`/products?category=${product.category?._id}`} className="hover:text-primary transition">{product.category?.name || 'Category'}</Link>
           <span>&gt;</span>
           {product.brand && <><Link to={`/products?brand=${product.brand?._id}`} className="hover:text-primary transition">{product.brand.name}</Link><span>&gt;</span></>}
           <span className="text-gray-800 line-clamp-1 truncate w-48 block">{product.title}</span>
        </div>

        {/* Top Product Information */}
        <div className="flex flex-col md:flex-row gap-12 mb-16">
           {/* Left: Images */}
           <div className="w-full md:w-1/2">
              <div className="bg-gray-50 rounded-xl mb-4 overflow-hidden flex items-center justify-center p-8 border border-gray-100 aspect-square">
                 <img src={mainImage} alt={product.title} className="max-w-full max-h-full object-contain mix-blend-multiply" />
              </div>
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                 {[product.imageCover, ...(product.images || [])].filter((v, i, a) => a.indexOf(v) === i).map((img, idx) => (
                    <button 
                       key={idx} 
                       onClick={() => setMainImage(img)}
                       className={`w-24 h-24 flex-shrink-0 bg-gray-50 rounded-lg p-2 border-2 transition ${mainImage === img ? 'border-primary' : 'border-gray-100 hover:border-gray-200'}`}
                    >
                       <img src={img} alt="" className="w-full h-full object-contain mix-blend-multiply" />
                    </button>
                 ))}
              </div>
           </div>

           {/* Right: Details */}
           <div className="w-full md:w-1/2 flex flex-col">
              <div className="flex gap-2 text-[10px] font-bold uppercase tracking-wider mb-3">
                 <span className="bg-green-50 text-primary px-3 py-1 rounded-full">{product.category?.name}</span>
                 {product.brand && <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full">{product.brand?.name}</span>}
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
              
              <div className="flex items-center gap-2 mb-4">
                 <div className="flex text-sm">{renderStars(product.ratingsAverage || 4.2)}</div>
                 <span className="text-sm font-semibold text-gray-500">{product.ratingsAverage || 4.2} ({product.ratingsQuantity || 10} reviews)</span>
              </div>

              <div className="text-4xl font-black text-gray-900 mb-4 tracking-tight">
                 {product.price} EGP
              </div>

              <div className="mb-6">
                 <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-600 font-bold text-[11px] rounded-sm tracking-wide">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                    In Stock
                 </span>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6 font-medium">
                 {product.description}
              </p>

              <div className="mb-8">
                 <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Quantity</label>
                 <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gray-300 rounded-md bg-white">
                       <button onClick={decreaseQuantity} className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-gray-800 transition"><span className="text-xl leading-none">-</span></button>
                       <span className="w-10 text-center font-bold text-sm text-gray-800">{quantity}</span>
                       <button onClick={increaseQuantity} className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-gray-800 transition"><span className="text-xl leading-none">+</span></button>
                    </div>
                    <span className="text-sm font-semibold text-gray-400">{product.quantity || Math.floor(Math.random() * 300) + 50} available</span>
                 </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 flex justify-between items-center mb-6 border border-gray-100">
                 <span className="text-sm font-bold text-gray-500">Total Price:</span>
                 <span className="text-2xl font-black text-primary">{(product.price * quantity).toFixed(2)} EGP</span>
              </div>

              <div className="flex gap-4 mb-4">
                 <button onClick={() => {
                     for(let i=0; i<quantity; i++) addProductToCart(product);
                 }} className="flex-1 bg-primary hover:bg-green-600 text-white font-bold py-3.5 rounded-md shadow-sm transition flex items-center justify-center">
                    Add to Cart
                 </button>
                 <button className="flex-1 bg-gray-900 hover:bg-black text-white font-bold py-3.5 rounded-md shadow-sm transition flex items-center justify-center gap-2">
                    <FaBolt className="text-yellow-400" /> Buy Now
                 </button>
              </div>

              <div className="flex gap-4 mb-8">
                 <button onClick={() => toggleWishlist(product)} className="flex-1 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-bold py-3.5 rounded-md transition flex items-center justify-center gap-2">
                    <FaHeart className={isWishlisted ? "text-red-500" : "text-gray-400"} /> 
                    {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                 </button>
                 <button className="w-14 border border-gray-300 bg-white hover:bg-gray-50 text-gray-600 rounded-md flex items-center justify-center transition">
                    <FaShareAlt />
                 </button>
              </div>

              <div className="flex justify-between items-start border-t border-gray-100 pt-6">
                 <div className="flex items-start gap-3 w-1/3 pr-2">
                    <FaTruck className="text-gray-400 text-xl flex-shrink-0 mt-0.5" />
                    <div>
                       <div className="text-xs font-bold text-gray-800">Free Delivery</div>
                       <div className="text-[10px] text-gray-500 leading-tight">Orders over $50</div>
                    </div>
                 </div>
                 <div className="flex items-start gap-3 w-1/3 px-2 border-l border-gray-100">
                    <FaUndo className="text-gray-400 text-xl flex-shrink-0 mt-0.5" />
                    <div>
                       <div className="text-xs font-bold text-gray-800">30 Days Return</div>
                       <div className="text-[10px] text-gray-500 leading-tight">Money back</div>
                    </div>
                 </div>
                 <div className="flex items-start gap-3 w-1/3 pl-2 border-l border-gray-100">
                    <FaShieldAlt className="text-gray-400 text-xl flex-shrink-0 mt-0.5" />
                    <div>
                       <div className="text-xs font-bold text-gray-800">Secure Payment</div>
                       <div className="text-[10px] text-gray-500 leading-tight">100% Protected</div>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Info Tabs Block */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm mb-16 overflow-hidden">
           <div className="flex border-b border-gray-100">
              <button 
                 onClick={() => setActiveTab('details')}
                 className={`flex-1 py-4 px-6 text-sm font-bold transition flex flex-col items-center gap-2 ${activeTab === 'details' ? 'text-primary border-b-2 border-primary' : 'text-gray-500 hover:text-gray-800'}`}
              >
                 Product Details
              </button>
              <button 
                 onClick={() => setActiveTab('reviews')}
                 className={`flex-1 py-4 px-6 text-sm font-bold transition flex flex-col items-center gap-2 ${activeTab === 'reviews' ? 'text-primary border-b-2 border-primary' : 'text-gray-500 hover:text-gray-800'}`}
              >
                 Reviews (2)
              </button>
              <button 
                 onClick={() => setActiveTab('shipping')}
                 className={`flex-1 py-4 px-6 text-sm font-bold transition flex flex-col items-center gap-2 ${activeTab === 'shipping' ? 'text-primary border-b-2 border-primary' : 'text-gray-500 hover:text-gray-800'}`}
              >
                 Shipping & Returns
              </button>
           </div>
           
           <div className="p-8 lg:p-10">
              
              {/* Tab 1: Product Details */}
              {activeTab === 'details' && (
                 <div>
                    <h3 className="font-bold text-gray-800 mb-2">About this Product</h3>
                    <p className="text-sm text-gray-600 mb-8">{product.description || 'Material Polyester Blend Colour Name Multicolour Department Women'}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                       <div>
                          <h4 className="font-bold text-gray-800 mb-4 text-sm border-b border-gray-100 pb-2">Product Information</h4>
                          <ul className="text-sm text-gray-600 space-y-3">
                             <li className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-400">Category</span> <span className="font-semibold text-gray-800">{product.category?.name || 'Women\'s Fashion'}</span></li>
                             <li className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-400">Subcategory</span> <span className="font-semibold text-gray-800">Women's Clothing</span></li>
                             <li className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-400">Brand</span> <span className="font-semibold text-gray-800">{product.brand?.name || 'Defacto'}</span></li>
                             <li className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-400">Items Sold</span> <span className="font-semibold text-gray-800">640+ sold</span></li>
                          </ul>
                       </div>
                       <div>
                          <h4 className="font-bold text-gray-800 mb-4 text-sm border-b border-gray-100 pb-2">Key Features</h4>
                          <ul className="text-sm text-gray-600 space-y-3">
                             <li className="flex items-center gap-2"><FaCheck className="text-primary text-xs" /> Premium Quality Product</li>
                             <li className="flex items-center gap-2"><FaCheck className="text-primary text-xs" /> 100% Authentic Guarantee</li>
                             <li className="flex items-center gap-2"><FaCheck className="text-primary text-xs" /> Fast & Secure Packaging</li>
                             <li className="flex items-center gap-2"><FaCheck className="text-primary text-xs" /> Quality Tested</li>
                          </ul>
                       </div>
                    </div>
                 </div>
              )}

              {/* Tab 2: Reviews */}
              {activeTab === 'reviews' && (
                 <div className="max-w-3xl mx-auto py-4">
                    <div className="flex flex-col md:flex-row gap-12 items-center text-center md:text-left mb-12">
                       <div className="flex flex-col items-center">
                          <div className="text-6xl font-black text-gray-800 mb-2">5</div>
                          <div className="flex text-lg mb-1">{renderStars(5)}</div>
                          <p className="text-xs text-gray-400">Based on 2 reviews</p>
                       </div>
                       <div className="flex-1 w-full flex flex-col gap-2">
                          {[5,4,3,2,1].map(star => (
                             <div key={star} className="flex items-center gap-4">
                                <div className="text-xs text-gray-500 font-bold whitespace-nowrap">{star} star</div>
                                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                   <div className={`h-full ${star === 5 ? 'w-[60%] bg-yellow-400' : star === 4 ? 'w-[25%] bg-yellow-400' : 'w-[5%] bg-yellow-400'}`}></div>
                                </div>
                                <div className="text-xs text-gray-400 w-8 text-right">{star === 5 ? '60%' : star === 4 ? '25%' : '5%'}</div>
                             </div>
                          ))}
                       </div>
                    </div>

                    <div className="text-center bg-gray-50 rounded-xl p-8 border border-gray-100">
                       <FaStar className="text-gray-300 text-3xl mx-auto mb-3" />
                       <p className="text-gray-500 font-medium mb-3 text-sm">Customer reviews will be displayed here.</p>
                       <button className="text-primary font-bold text-sm hover:underline">Write a Review</button>
                    </div>
                 </div>
              )}

              {/* Tab 3: Shipping & Returns */}
              {activeTab === 'shipping' && (
                 <div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                       <div className="bg-green-50/50 p-6 rounded-xl border border-green-100">
                          <div className="flex items-center gap-3 mb-4">
                             <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center"><FaTruck /></div>
                             <h4 className="font-bold text-gray-800">Shipping Information</h4>
                          </div>
                          <ul className="text-sm text-gray-600 space-y-2">
                             <li className="flex items-start gap-2"><FaCheck className="text-primary mt-1 flex-shrink-0" /> Free shipping on orders over $50</li>
                             <li className="flex items-start gap-2"><FaCheck className="text-primary mt-1 flex-shrink-0" /> Standard delivery: 3-5 business days</li>
                             <li className="flex items-start gap-2"><FaCheck className="text-primary mt-1 flex-shrink-0" /> Express delivery available (1-2 business days)</li>
                             <li className="flex items-start gap-2"><FaCheck className="text-primary mt-1 flex-shrink-0" /> Track your order in real-time</li>
                          </ul>
                       </div>
                       
                       <div className="bg-green-50/50 p-6 rounded-xl border border-green-100">
                          <div className="flex items-center gap-3 mb-4">
                             <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center"><FaUndo /></div>
                             <h4 className="font-bold text-gray-800">Returns & Refunds</h4>
                          </div>
                          <ul className="text-sm text-gray-600 space-y-2">
                             <li className="flex items-start gap-2"><FaCheck className="text-primary mt-1 flex-shrink-0" /> 30-day hassle-free returns</li>
                             <li className="flex items-start gap-2"><FaCheck className="text-primary mt-1 flex-shrink-0" /> Full refund or exchange available</li>
                             <li className="flex items-start gap-2"><FaCheck className="text-primary mt-1 flex-shrink-0" /> Free return shipping on defective items</li>
                             <li className="flex items-start gap-2"><FaCheck className="text-primary mt-1 flex-shrink-0" /> Easy online return process</li>
                          </ul>
                       </div>
                    </div>

                    <div className="bg-gray-50 flex items-center gap-4 p-5 rounded-xl border border-gray-100">
                       <div className="text-gray-400 text-2xl"><FaShieldAlt /></div>
                       <div>
                          <h5 className="font-bold text-gray-800 text-sm">Buyer Protection Guarantee</h5>
                          <p className="text-xs text-gray-500">Get a full refund if your order doesn't arrive or isn't as described. We ensure your shopping experience is safe and secure.</p>
                       </div>
                    </div>
                 </div>
              )}

           </div>
        </div>

        {/* You May Also Like */}
        {relatedProducts.length > 0 && (
           <div className="mb-16">
              <div className="flex justify-between items-center mb-8">
                 <div className="flex items-center gap-2">
                    <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                    <h2 className="text-xl font-bold text-gray-800 tracking-tight">You May Also <span className="text-primary">Like</span></h2>
                 </div>
                 
                 <div className="flex gap-2">
                    <button onClick={() => sliderRef.current?.slickPrev()} className="w-8 h-8 border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary hover:bg-green-50 transition"><FaChevronLeft className="text-xs" /></button>
                    <button onClick={() => sliderRef.current?.slickNext()} className="w-8 h-8 border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary hover:bg-green-50 transition"><FaChevronRight className="text-xs" /></button>
                 </div>
              </div>

              <div className="mx-[-8px]">
                 <Slider ref={sliderRef} {...sliderSettings}>
                    {relatedProducts.map(item => (
                       <div key={item._id || item.id} className="px-2">
                          <ProductCard product={item} />
                       </div>
                    ))}
                 </Slider>
              </div>
           </div>
        )}

      </div>
    </div>
  );
}
