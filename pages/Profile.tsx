import React from 'react';
import { useStore } from '../context/StoreContext';
import { Navigate } from 'react-router-dom';

const Profile: React.FC = () => {
  const { user, orders, products, logout } = useStore();

  if (!user) return <Navigate to="/auth" />;

  const wishlistProducts = products.filter(p => user.wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-brand-black text-white p-8 mb-12 flex justify-between items-center">
        <div>
           <h1 className="text-3xl font-display font-bold uppercase mb-2">Hello, {user.name}</h1>
           <p className="text-gray-400 text-sm">{user.email}</p>
        </div>
        <div className="text-right hidden md:block">
           <p className="font-bold text-2xl text-brand-accent">{orders.length}</p>
           <p className="text-xs uppercase text-gray-400">Orders Placed</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
           <h2 className="text-xl font-display font-bold uppercase mb-6 border-b border-gray-200 pb-2">Order History</h2>
           {orders.length === 0 ? (
             <p className="text-gray-500 text-sm">You haven't placed any orders yet.</p>
           ) : (
             <div className="space-y-6">
               {orders.map(order => (
                 <div key={order.id} className="bg-white border border-gray-200 p-6">
                   <div className="flex justify-between items-start mb-4">
                     <div>
                       <span className="text-xs font-bold text-gray-500 uppercase block mb-1">Order ID</span>
                       <span className="font-mono font-bold">{order.id}</span>
                     </div>
                     <div className="text-right">
                       <span className="text-xs font-bold text-gray-500 uppercase block mb-1">Total</span>
                       <span className="font-bold">${order.total.toFixed(2)}</span>
                     </div>
                   </div>
                   <div className="space-y-2 mb-4">
                     {order.items.map(item => (
                       <div key={item.cartId} className="text-sm flex justify-between">
                         <span className="text-gray-600">{item.quantity}x {item.name} (Size {item.selectedSize})</span>
                         <span>${(item.price * item.quantity).toFixed(2)}</span>
                       </div>
                     ))}
                   </div>
                   <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                     <span className="inline-block px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold uppercase rounded">{order.status}</span>
                     <span className="text-xs text-gray-400">{new Date(order.date).toLocaleDateString()}</span>
                   </div>
                 </div>
               ))}
             </div>
           )}
        </div>

        <div>
           <h2 className="text-xl font-display font-bold uppercase mb-6 border-b border-gray-200 pb-2">Wishlist</h2>
           {wishlistProducts.length === 0 ? (
             <p className="text-gray-500 text-sm">Your wishlist is empty.</p>
           ) : (
             <div className="grid grid-cols-1 gap-4">
               {wishlistProducts.map(product => (
                 <div key={product.id} className="flex gap-4 bg-white p-3 border border-gray-100">
                    <img src={product.imageUrl} className="w-16 h-16 object-cover bg-gray-100" />
                    <div>
                      <h4 className="font-bold text-sm uppercase">{product.name}</h4>
                      <p className="text-gray-500 text-xs">${product.price}</p>
                    </div>
                 </div>
               ))}
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
