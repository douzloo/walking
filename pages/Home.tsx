import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Common';
import { useStore } from '../context/StoreContext';

const Home: React.FC = () => {
  const { products } = useStore();
  const featuredProducts = products.filter(p => p.featured).slice(0, 3);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] bg-brand-black overflow-hidden flex items-center" aria-label="Hero Section">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent z-10 opacity-70"></div>
        <img 
          src="https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2070&auto=format&fit=crop" 
          alt="Close up of a premium sneaker on a dark background" 
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <span className="text-brand-accent font-bold tracking-widest uppercase mb-2 block animate-pulse">New Collection Drop</span>
            <h1 className="text-6xl md:text-8xl font-display font-bold text-white uppercase leading-none mb-6">
              Walk <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">The Future</span>
            </h1>
            <p className="text-gray-300 text-lg mb-8 max-w-lg leading-relaxed">
              Experience the fusion of high-performance tech and street-ready aesthetics. The new Velocity series is here.
            </p>
            <div className="flex space-x-4">
              <Link to="/shop" tabIndex={-1}>
                <Button variant="primary">Shop Now</Button>
              </Link>
              <Link to="/shop?category=running" tabIndex={-1}>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black">Explore Running</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 bg-white" aria-labelledby="categories-heading">
        <h2 id="categories-heading" className="sr-only">Product Categories</h2>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {['running', 'lifestyle', 'basketball'].map((cat) => (
               <Link key={cat} to={`/shop?category=${cat}`} className="group relative h-96 overflow-hidden block focus:outline-none focus:ring-4 focus:ring-brand-accent">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all z-10"></div>
                  <img 
                    src={`https://picsum.photos/seed/${cat}/600/800`} 
                    alt={`Shop ${cat} collection`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute bottom-8 left-8 z-20">
                    <h3 className="text-3xl font-display font-bold text-white uppercase italic">{cat}</h3>
                    <span className="text-brand-accent text-sm font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 duration-300 block mt-2" aria-hidden="true">View Collection <i className="fas fa-arrow-right ml-1"></i></span>
                  </div>
               </Link>
             ))}
           </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50" aria-labelledby="trending-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 id="trending-heading" className="text-4xl font-display font-bold text-brand-black uppercase">Trending Now</h2>
              <p className="text-gray-600 mt-2">The most sought-after styles this week.</p>
            </div>
            <Link to="/shop" className="hidden md:block text-sm font-bold uppercase border-b-2 border-brand-black pb-1 hover:text-brand-accent hover:border-brand-accent transition-colors focus:outline-none focus:text-brand-accent">View All</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Link key={product.id} to={`/product/${product.id}`} className="group bg-white p-4 transition-shadow hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-brand-black">
                <div className="relative aspect-square overflow-hidden mb-4 bg-gray-100">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name} 
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.price > 130 && (
                    <div className="absolute top-4 left-4 bg-brand-accent text-brand-black text-xs font-bold px-3 py-1 uppercase">
                      Premium
                    </div>
                  )}
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">{product.category}</p>
                    <h3 className="font-display font-bold text-xl uppercase group-hover:text-gray-700">{product.name}</h3>
                  </div>
                  <span className="font-sans font-bold text-lg">${product.price}</span>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
             <Link to="/shop" tabIndex={-1}>
               <Button variant="outline" fullWidth>View All Products</Button>
             </Link>
          </div>
        </div>
      </section>

      {/* Marquee - Hidden from screen readers as it's repetitive/decorative */}
      <div className="bg-brand-accent py-4 overflow-hidden whitespace-nowrap" aria-hidden="true">
        <div className="inline-block animate-[marquee_20s_linear_infinite] px-4">
          <span className="text-brand-black font-display font-bold text-2xl uppercase mx-8">Free Shipping on Orders Over $150</span>
          <span className="text-brand-black font-display font-bold text-2xl uppercase mx-8"> // </span>
          <span className="text-brand-black font-display font-bold text-2xl uppercase mx-8">30-Day Returns</span>
          <span className="text-brand-black font-display font-bold text-2xl uppercase mx-8"> // </span>
          <span className="text-brand-black font-display font-bold text-2xl uppercase mx-8">New Styles Added Weekly</span>
          <span className="text-brand-black font-display font-bold text-2xl uppercase mx-8"> // </span>
          <span className="text-brand-black font-display font-bold text-2xl uppercase mx-8">Walk Your Way</span>
          <span className="text-brand-black font-display font-bold text-2xl uppercase mx-8"> // </span>
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default Home;