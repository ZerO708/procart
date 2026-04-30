import React, { useEffect, useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { axiosClient } from '../api/axiosClient';
import ProductCard from '../components/ProductCard';
import { FaSearch, FaSlidersH, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export default function Search() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  // Local state for UI
  const [localQuery, setLocalQuery] = useState(initialQuery);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);

  useEffect(() => {
    // Update local query if URL param changes
    setLocalQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const catRes = await axiosClient.get('/categories');
        setCategories(catRes.data.data.slice(0, 10)); // Mock limit

        const brandRes = await axiosClient.get('/brands');
        setBrands(brandRes.data.data.slice(0, 8)); // Mock limit

        const prodRes = await axiosClient.get('/products');
        setProducts(prodRes.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCategoryChange = (id) => {
     setSelectedCategories(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]);
  };

  const handleBrandChange = (id) => {
     setSelectedBrands(prev => prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]);
  };

  // Compute filtered products dynamically
  const filteredProducts = useMemo(() => {
     return products.filter(p => {
        let match = true;
        if (localQuery) {
           match = match && p.title.toLowerCase().includes(localQuery.toLowerCase());
        }
        if (selectedCategories.length > 0) {
           const productCatId = p.category?._id || p.category;
           match = match && selectedCategories.includes(productCatId);
        }
        if (selectedBrands.length > 0) {
           const productBrandId = p.brand?._id || p.brand;
           match = match && selectedBrands.includes(productBrandId);
        }
        if (minPrice && !isNaN(minPrice)) {
           match = match && p.price >= Number(minPrice);
        }
        if (maxPrice && !isNaN(maxPrice)) {
           match = match && p.price <= Number(maxPrice);
        }
        return match;
     });
  }, [products, localQuery, selectedCategories, selectedBrands, minPrice, maxPrice]);

  return (
    <div className="bg-gray-50 min-h-screen pb-16 pt-8">
      <div className="container mx-auto px-4 max-w-[1400px]">
        {/* Breadcrumb & Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
           <div>
              <div className="text-xs font-semibold tracking-wide mb-2 flex gap-2 text-gray-400 uppercase">
                 <Link to="/" className="hover:text-primary transition">Home</Link>
                 <span>/</span>
                 <span className="text-gray-800">Search Results</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Product Search Page</h1>
           </div>

           <div className="flex items-center gap-4 text-sm font-semibold text-gray-500">
              <label>Sort By:</label>
              <select className="bg-white border border-gray-200 text-gray-700 py-2 px-4 rounded-lg outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm hover:border-gray-300 transition cursor-pointer">
                 <option>Relevance</option>
                 <option>Price: Low to High</option>
                 <option>Price: High to Low</option>
                 <option>Top Rated</option>
              </select>
           </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
           
           {/* Left Sidebar Filters */}
           <div className="w-full lg:w-1/4 xl:w-1/5 bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24 hidden lg:block">
              <div className="flex items-center gap-2 font-bold text-gray-800 mb-6 pb-4 border-b border-gray-100">
                 <FaSlidersH className="text-primary" /> Filters
              </div>

              {/* Search Bar */}
              <div className="mb-8">
                 <div className="relative">
                    <input type="text" placeholder="Search for products..." value={localQuery} onChange={e => setLocalQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition text-sm font-medium placeholder-gray-400" />
                    <FaSearch className="absolute left-4 top-3.5 text-gray-400 text-xs" />
                 </div>
              </div>

              {/* Categories */}
              <div className="mb-8">
                 <h3 className="font-bold text-gray-800 text-sm mb-4">Categories</h3>
                 <div className="space-y-3 max-h-48 overflow-y-auto scrollbar-hide">
                    {categories.map((cat) => (
                       <label key={cat._id} className="flex items-center gap-3 cursor-pointer group">
                          <input type="checkbox" checked={selectedCategories.includes(cat._id)} onChange={() => handleCategoryChange(cat._id)} className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary accent-primary cursor-pointer transition border" />
                          <span className="text-sm font-medium text-gray-600 group-hover:text-primary transition line-clamp-1">{cat.name}</span>
                       </label>
                    ))}
                 </div>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                 <h3 className="font-bold text-gray-800 text-sm mb-4">Price Range</h3>
                 <div className="flex items-center gap-2 mb-3">
                    <div className="relative flex-1">
                       <span className="absolute left-2 top-2 text-[10px] text-gray-400 uppercase font-bold">Min</span>
                       <input type="number" placeholder="0" value={minPrice} onChange={e => setMinPrice(e.target.value)} className="w-full pl-8 pr-2 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs font-semibold focus:outline-none focus:border-primary transition" />
                    </div>
                    <span className="text-gray-300">-</span>
                    <div className="relative flex-1">
                       <span className="absolute left-2 top-2 text-[10px] text-gray-400 uppercase font-bold">Max</span>
                       <input type="number" placeholder="5000" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} className="w-full pl-8 pr-2 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs font-semibold focus:outline-none focus:border-primary transition" />
                    </div>
                 </div>
              </div>

              {/* Brands */}
              <div>
                 <h3 className="font-bold text-gray-800 text-sm mb-4">Brands</h3>
                 <div className="space-y-3 max-h-48 overflow-y-auto scrollbar-hide">
                    {brands.map((brand) => (
                       <label key={brand._id} className="flex items-center gap-3 cursor-pointer group">
                          <input type="checkbox" checked={selectedBrands.includes(brand._id)} onChange={() => handleBrandChange(brand._id)} className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary accent-primary cursor-pointer transition border" />
                          <span className="text-sm font-medium text-gray-600 group-hover:text-primary transition line-clamp-1">{brand.name}</span>
                       </label>
                    ))}
                 </div>
              </div>
           </div>

           {/* Mobile Filter Toggle (Visible only on small screens) */}
           <div className="lg:hidden w-full mb-4">
               <button className="w-full bg-white border border-gray-200 rounded-lg py-3 font-bold text-gray-700 flex items-center justify-center gap-2 shadow-sm">
                  <FaSlidersH className="text-primary"/> Toggle Filters
               </button>
           </div>

           {/* Right Content */}
           <div className="w-full lg:w-3/4 xl:w-4/5 flex flex-col min-h-[60vh]">
              {loading ? (
                <div className="flex justify-center items-center h-64 w-full"><div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div></div>
              ) : filteredProducts.length === 0 ? (
                <div className="text-center py-24 bg-white rounded-xl shadow-sm border border-gray-100 w-full flex-grow flex flex-col justify-center items-center">
                   <FaSearch className="text-4xl text-gray-200 mb-4" />
                   <h3 className="text-xl font-bold text-gray-800 mb-2">No products found for your criteria</h3>
                   <p className="text-gray-500 text-sm">Try adjusting your filters or search query.</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 flex-grow items-start content-start mb-8">
                    {filteredProducts.map((item) => (
                      <ProductCard key={item.id || item._id} product={item} />
                    ))}
                  </div>

                  {/* Pagination Component Mock */}
                  <div className="mt-auto flex justify-center w-full pb-8">
                     <div className="flex items-center gap-2">
                        <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-white border border-gray-200 text-gray-400 hover:text-primary hover:border-primary transition disabled:opacity-50" disabled>
                           <FaChevronLeft className="text-xs" />
                        </button>
                        <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-primary text-white font-bold shadow-sm">1</button>
                        <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-white border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 transition">2</button>
                        <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-white border border-gray-200 text-gray-600 font-bold hover:bg-gray-50 transition">3</button>
                        <span className="text-gray-400 font-bold px-1">...</span>
                        <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-white border border-gray-200 text-gray-400 hover:text-primary hover:border-primary transition">
                           <FaChevronRight className="text-xs" />
                        </button>
                     </div>
                  </div>
                </>
              )}
           </div>

        </div>
      </div>
    </div>
  );
}
