import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../constants';
import { Button, Input } from '../components/Common';

const Shop: React.FC = () => {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter States
  const categoryFilter = searchParams.get('category') || 'all';
  const [searchTerm, setSearchTerm] = useState('');
  const [maxPrice, setMaxPrice] = useState(200);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchCat = categoryFilter === 'all' || p.category === categoryFilter;
      const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchPrice = p.price <= maxPrice;
      return matchCat && matchSearch && matchPrice;
    });
  }, [products, categoryFilter, searchTerm, maxPrice]);

  const handleCategoryChange = (cat: string) => {
    setSearchParams({ category: cat });
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-brand-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-display font-bold uppercase">Shop Collection</h1>
          <p className="text-gray-400 mt-2">Find your perfect pair.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-12">
          
          {/* Sidebar Filters */}
          <div 
            className={`md:w-64 flex-shrink-0 ${mobileFilterOpen ? 'fixed inset-0 z-50 bg-white p-6 overflow-y-auto' : 'hidden md:block'}`}
            role={mobileFilterOpen ? "dialog" : undefined}
            aria-modal={mobileFilterOpen ? "true" : undefined}
            aria-label="Product Filters"
          >
            <div className="flex justify-between items-center md:hidden mb-6">
              <h2 className="font-display font-bold text-2xl uppercase">Filters</h2>
              <button onClick={() => setMobileFilterOpen(false)} aria-label="Close filters"><i className="fas fa-times text-2xl" aria-hidden="true"></i></button>
            </div>

            <div className="space-y-8">
              {/* Search */}
              <div>
                <Input 
                  label="Search Products"
                  placeholder="SEARCH PRODUCTS..." 
                  value={searchTerm} 
                  onChange={(e) => setSearchTerm(e.target.value)} 
                />
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-bold text-sm uppercase mb-4 text-gray-700">Category</h3>
                <ul className="space-y-2">
                  {CATEGORIES.map(cat => (
                    <li key={cat}>
                      <button 
                        onClick={() => { handleCategoryChange(cat); setMobileFilterOpen(false); }}
                        className={`text-sm uppercase tracking-wide hover:text-brand-accent focus:outline-none focus:underline ${categoryFilter === cat ? 'font-bold text-black border-l-4 border-brand-accent pl-2' : 'text-gray-500'}`}
                        aria-current={categoryFilter === cat ? 'page' : undefined}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price */}
              <div>
                <label htmlFor="price-range" className="font-bold text-sm uppercase mb-4 block text-gray-700">Max Price: ${maxPrice}</label>
                <input 
                  id="price-range"
                  type="range" 
                  min="50" 
                  max="300" 
                  value={maxPrice} 
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-brand-black" 
                />
              </div>
            </div>
            
            {mobileFilterOpen && (
               <div className="mt-8">
                 <Button fullWidth onClick={() => setMobileFilterOpen(false)}>Apply Filters</Button>
               </div>
            )}
          </div>

          {/* Product Grid */}
          <div className="flex-grow">
            {/* Toolbar */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-600 text-sm font-bold uppercase">{filteredProducts.length} Results</span>
              <button 
                className="md:hidden font-bold uppercase text-sm flex items-center gap-2 border border-gray-300 px-4 py-2"
                onClick={() => setMobileFilterOpen(true)}
              >
                <i className="fas fa-sliders-h" aria-hidden="true"></i> Filter
              </button>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <Link key={product.id} to={`/product/${product.id}`} className="group block focus:outline-none focus:ring-2 focus:ring-brand-black">
                    <div className="relative aspect-[4/5] bg-gray-100 mb-4 overflow-hidden">
                      <img 
                        src={product.imageUrl} 
                        alt={product.name} 
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <Button fullWidth variant="secondary" className="text-xs py-3" tabIndex={-1}>View Details</Button>
                      </div>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-gray-500 text-xs font-bold uppercase mb-1">{product.category}</p>
                        <h3 className="font-display font-bold text-lg uppercase group-hover:text-brand-gray">{product.name}</h3>
                      </div>
                      <span className="font-sans font-bold">${product.price}</span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-gray-50">
                <h3 className="font-display font-bold text-2xl uppercase text-gray-400 mb-4">No Kicks Found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters or search criteria.</p>
                <Button onClick={() => { setSearchParams({ category: 'all' }); setSearchTerm(''); setMaxPrice(300); }}>Clear All Filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;