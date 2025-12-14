import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Button, Badge } from '../components/Common';
import { getStylingAdvice } from '../services/geminiService';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, user } = useStore();
  
  const product = products.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAskingAi, setIsAskingAi] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'shipping'>('details');

  if (!product) {
    return <div className="p-20 text-center font-bold">Product not found</div>;
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }
    addToCart(product, selectedSize);
    // Simple visual feedback
    const btn = document.getElementById('add-btn');
    if (btn) {
      const original = btn.innerText;
      btn.innerText = "ADDED!";
      setTimeout(() => btn.innerText = original, 2000);
    }
  };

  const handleAskAi = async () => {
    if (!aiQuestion.trim()) return;
    setIsAskingAi(true);
    const advice = await getStylingAdvice(product.name, aiQuestion);
    setAiResponse(advice);
    setIsAskingAi(false);
  };

  const isWishlisted = user?.wishlist.includes(product.id);

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Image Section */}
          <div className="space-y-4">
             <div className="aspect-square bg-gray-100 overflow-hidden relative">
               <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
               {product.featured && <div className="absolute top-6 left-6"><Badge>Best Seller</Badge></div>}
               <button 
                 onClick={() => toggleWishlist(product.id)}
                 className={`absolute top-6 right-6 h-10 w-10 flex items-center justify-center rounded-full bg-white shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-brand-black ${isWishlisted ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                 aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                 aria-pressed={isWishlisted}
               >
                 <i className={`${isWishlisted ? 'fas' : 'far'} fa-heart`} aria-hidden="true"></i>
               </button>
             </div>
             <div className="grid grid-cols-4 gap-4" role="list">
               {[1,2,3,4].map(i => (
                 <div key={i} className="aspect-square bg-gray-100 cursor-pointer hover:opacity-75 focus-within:ring-2 focus-within:ring-brand-black" role="listitem">
                   <button className="w-full h-full block focus:outline-none" aria-label={`View view ${i}`}>
                     <img src={`https://picsum.photos/seed/${product.id}-${i}/200/200`} alt="" className="w-full h-full object-cover" />
                   </button>
                 </div>
               ))}
             </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col h-full">
            <div className="mb-8">
              <h3 className="text-brand-accent font-bold uppercase tracking-wider text-sm mb-2">{product.brand} // {product.category}</h3>
              <h1 className="text-5xl font-display font-bold uppercase leading-none mb-4">{product.name}</h1>
              <p className="text-2xl font-sans font-bold text-gray-900">${product.price.toFixed(2)}</p>
            </div>

            <div className="mb-8 border-b border-gray-200 pb-8">
              <div role="tablist" className="flex space-x-8 mb-4">
                 <button 
                   role="tab"
                   aria-selected={activeTab === 'details'}
                   aria-controls="panel-details"
                   id="tab-details"
                   onClick={() => setActiveTab('details')}
                   className={`font-bold uppercase text-sm pb-2 focus:outline-none focus:ring-2 focus:ring-brand-accent rounded-sm ${activeTab === 'details' ? 'border-b-2 border-black text-black' : 'text-gray-400 hover:text-black'}`}
                 >
                   Description
                 </button>
                 <button 
                   role="tab"
                   aria-selected={activeTab === 'shipping'}
                   aria-controls="panel-shipping"
                   id="tab-shipping"
                   onClick={() => setActiveTab('shipping')}
                   className={`font-bold uppercase text-sm pb-2 focus:outline-none focus:ring-2 focus:ring-brand-accent rounded-sm ${activeTab === 'shipping' ? 'border-b-2 border-black text-black' : 'text-gray-400 hover:text-black'}`}
                 >
                   Shipping & Returns
                 </button>
              </div>
              <div 
                role="tabpanel" 
                id={`panel-${activeTab}`} 
                aria-labelledby={`tab-${activeTab}`}
                className="text-gray-600 leading-relaxed text-sm h-24 overflow-y-auto no-scrollbar focus:outline-none"
                tabIndex={0}
              >
                {activeTab === 'details' ? product.description : "Free standard shipping on orders over $150. Returns accepted within 30 days of purchase in original condition."}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <span id="size-label" className="font-bold uppercase text-sm">Select Size (US)</span>
                <button className="text-xs text-gray-500 underline focus:outline-none focus:text-black">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-3" role="radiogroup" aria-labelledby="size-label">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    role="radio"
                    aria-checked={selectedSize === size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-sm font-bold border transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-brand-black ${selectedSize === size ? 'border-black bg-black text-white' : 'border-gray-300 text-gray-600 hover:border-black'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-12">
              <Button 
                id="add-btn" 
                fullWidth 
                onClick={handleAddToCart} 
                disabled={!selectedSize}
                className={!selectedSize ? 'opacity-50 cursor-not-allowed' : ''}
              >
                {selectedSize ? `Add to Cart - $${product.price}` : 'Select a Size'}
              </Button>
            </div>

            {/* AI Stylist */}
            <div className="bg-gray-50 p-6 border border-gray-200 mt-auto">
              <div className="flex items-center gap-2 mb-3">
                <i className="fas fa-robot text-brand-accent" aria-hidden="true"></i>
                <h3 className="font-display font-bold uppercase text-sm">Walkin AI Stylist</h3>
              </div>
              {!aiResponse ? (
                <div className="flex gap-2">
                   <label htmlFor="ai-question" className="sr-only">Ask AI a question</label>
                   <input 
                     id="ai-question"
                     type="text" 
                     value={aiQuestion}
                     onChange={(e) => setAiQuestion(e.target.value)}
                     placeholder="e.g. What do I wear with these?"
                     className="flex-grow bg-white border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                   />
                   <button 
                    onClick={handleAskAi}
                    disabled={isAskingAi}
                    className="bg-brand-black text-white px-4 py-2 text-sm font-bold uppercase hover:bg-gray-800 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-black"
                   >
                     {isAskingAi ? '...' : 'Ask'}
                   </button>
                </div>
              ) : (
                <div className="animate-fade-in" role="status">
                   <p className="text-sm text-gray-700 italic mb-3">"{aiResponse}"</p>
                   <button onClick={() => { setAiResponse(''); setAiQuestion(''); }} className="text-xs text-brand-accent font-bold uppercase underline focus:outline-none focus:text-black">Ask another question</button>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;