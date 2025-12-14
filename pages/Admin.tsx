import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import { Button, Input } from '../components/Common';
import { generateProductDescription } from '../services/geminiService';

const Admin: React.FC = () => {
  const { products, addProduct, deleteProduct, isAdmin } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    brand: 'Walkin',
    price: 0,
    category: 'lifestyle',
    description: '',
    imageUrl: 'https://picsum.photos/seed/new/800/800',
    sizes: [7, 8, 9, 10, 11]
  });
  const [aiLoading, setAiLoading] = useState(false);

  if (!isAdmin) {
    return <div className="p-20 text-center font-bold text-red-500 uppercase">Access Denied: Admins Only</div>;
  }

  const handleGenerateDesc = async () => {
    if (!formData.name) {
      alert("Please enter a product name first.");
      return;
    }
    setAiLoading(true);
    const desc = await generateProductDescription(formData.name!, formData.category || 'sneakers');
    setFormData(prev => ({ ...prev, description: desc }));
    setAiLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    const newProduct: Product = {
      id: Date.now().toString(),
      name: formData.name!,
      brand: formData.brand!,
      price: Number(formData.price),
      category: (formData.category as any) || 'lifestyle',
      description: formData.description || '',
      sizes: formData.sizes || [],
      imageUrl: formData.imageUrl || '',
      featured: false
    };

    addProduct(newProduct);
    setIsAdding(false);
    setFormData({ name: '', brand: 'Walkin', price: 0, category: 'lifestyle', description: '', imageUrl: 'https://picsum.photos/seed/new/800/800', sizes: [7,8,9,10] });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-display font-bold uppercase">Dashboard</h1>
        <Button onClick={() => setIsAdding(!isAdding)} variant={isAdding ? 'secondary' : 'primary'}>
          {isAdding ? 'Cancel' : 'Add New Product'}
        </Button>
      </div>

      {isAdding && (
        <div className="bg-white p-8 border border-gray-200 mb-12 shadow-lg animate-fade-in">
          <h2 className="text-xl font-bold uppercase mb-6">New Product Details</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <Input label="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Price" type="number" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} />
                <div>
                   <label className="text-xs font-bold uppercase text-gray-500 block mb-1">Category</label>
                   <select 
                     className="w-full border-b-2 border-gray-200 py-2 bg-transparent focus:outline-none"
                     value={formData.category}
                     onChange={e => setFormData({...formData, category: e.target.value as any})}
                   >
                     <option value="lifestyle">Lifestyle</option>
                     <option value="running">Running</option>
                     <option value="basketball">Basketball</option>
                     <option value="skate">Skate</option>
                   </select>
                </div>
              </div>
              <Input label="Image URL" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
            </div>
            
            <div className="flex flex-col">
              <div className="flex justify-between items-baseline mb-1">
                 <label className="text-xs font-bold uppercase text-gray-500">Description</label>
                 <button type="button" onClick={handleGenerateDesc} className="text-xs text-brand-accent font-bold uppercase hover:underline">
                   {aiLoading ? 'Generating...' : 'Auto-Generate with AI'}
                 </button>
              </div>
              <textarea 
                className="w-full h-32 border-2 border-gray-100 p-3 text-sm focus:border-brand-black focus:outline-none mb-6 resize-none"
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                placeholder="Product description..."
              ></textarea>
              
              <div className="mt-auto">
                <Button fullWidth type="submit">Save Product</Button>
              </div>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white overflow-hidden border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Product</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Price</th>
              <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((product) => (
              <tr key={product.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <img className="h-10 w-10 object-cover" src={product.imageUrl} alt="" />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{product.name}</div>
                      <div className="text-xs text-gray-500">{product.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 uppercase">{product.category}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold">${product.price}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => deleteProduct(product.id)} className="text-red-600 hover:text-red-900 font-bold uppercase text-xs">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin;
