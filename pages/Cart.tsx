import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Button, Input } from '../components/Common';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity, placeOrder, user } = useStore();
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zipCode: ''
  });

  // Pre-fill user data if available
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        email: user.email,
        firstName: user.name.split(' ')[0] || '',
        lastName: user.name.split(' ').slice(1).join(' ') || ''
      }));
    }
  }, [user]);

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckoutClick = () => {
    if (!user) {
      navigate('/auth?redirect=cart');
      return;
    }
    setShowCheckoutForm(true);
  };

  const submitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      address: formData.address,
      city: formData.city,
      zipCode: formData.zipCode,
      // Format products as a readable string for the spreadsheet
      products: cart.map(item => `${item.quantity}x ${item.name} (Size ${item.selectedSize})`).join(', '),
      totalAmount: total.toFixed(2)
    };

    try {
      // Send data to Google Apps Script
      // Using no-cors and text/plain to avoid CORS preflight issues with GAS
      await fetch('https://script.google.com/macros/s/AKfycbzdDU5JR5LGe54RKXQqTu95NI1nU_KIPloo08MLIzzLIIwyZ9FQdWQ7D059G6vmTzJ3IA/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain'
        },
        body: JSON.stringify(payload)
      });
    } catch (error) {
      console.error('Error sending order to script:', error);
      // We proceed to complete the order locally even if script logging fails
    }

    // Simulate a short delay for UX purposes then complete order
    setTimeout(() => {
      placeOrder();
      setLoading(false);
      setIsCheckingOut(true);
    }, 1000);
  };

  if (isCheckingOut) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center" role="status" aria-live="polite">
        <div className="h-20 w-20 bg-brand-accent rounded-full flex items-center justify-center mb-6">
          <i className="fas fa-check text-4xl text-black" aria-hidden="true"></i>
        </div>
        <h2 className="text-4xl font-display font-bold uppercase mb-4">Order Confirmed!</h2>
        <p className="text-gray-600 mb-8 max-w-md">Thank you for coppin' the latest heat. Your order ID is #ORD-{Date.now().toString().slice(-6)}. We'll email you tracking info shortly.</p>
        <Button onClick={() => navigate('/shop')}>Continue Shopping</Button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8">
        <i className="fas fa-shopping-basket text-6xl text-gray-200 mb-6" aria-hidden="true"></i>
        <h2 className="text-2xl font-display font-bold uppercase mb-4">Your cart is empty</h2>
        <Button onClick={() => navigate('/shop')}>Start Shopping</Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white">
      <h1 className="text-4xl font-display font-bold uppercase mb-12">
        {showCheckoutForm ? 'Checkout Details' : 'Your Cart'}
      </h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Cart Items OR Checkout Form */}
        <div className="lg:col-span-2 space-y-8">
          {!showCheckoutForm ? (
            // Cart Items List
            cart.map((item) => (
              <div key={item.cartId} className="flex gap-6 border-b border-gray-100 pb-8">
                <div className="h-32 w-32 flex-shrink-0 bg-gray-100 overflow-hidden">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-display font-bold text-lg uppercase"><Link to={`/product/${item.id}`} className="hover:underline focus:outline-none focus:text-brand-accent">{item.name}</Link></h3>
                      <p className="text-gray-500 text-sm">Size: {item.selectedSize} // {item.category}</p>
                    </div>
                    <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between items-end">
                     <div className="flex items-center border border-gray-300">
                       <button 
                         className="px-3 py-1 hover:bg-gray-100 focus:outline-none focus:bg-gray-200" 
                         onClick={() => updateCartQuantity(item.cartId, item.quantity - 1)}
                         aria-label="Decrease quantity"
                       >-</button>
                       <span className="px-3 py-1 text-sm font-bold min-w-[30px] text-center" aria-live="polite">{item.quantity}</span>
                       <button 
                         className="px-3 py-1 hover:bg-gray-100 focus:outline-none focus:bg-gray-200" 
                         onClick={() => updateCartQuantity(item.cartId, item.quantity + 1)}
                         aria-label="Increase quantity"
                       >+</button>
                     </div>
                     <button 
                       onClick={() => removeFromCart(item.cartId)}
                       className="text-xs font-bold uppercase text-gray-500 hover:text-red-500 underline focus:outline-none focus:text-red-500"
                       aria-label={`Remove ${item.name} from cart`}
                     >
                       Remove
                     </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            // Checkout Form
            <form id="checkout-form" onSubmit={submitOrder} className="space-y-6 animate-fade-in bg-gray-50 p-6 border border-gray-200">
              <h3 className="font-display font-bold text-xl uppercase mb-4">Shipping Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input 
                  label="First Name" 
                  name="firstName" 
                  value={formData.firstName} 
                  onChange={handleInputChange} 
                  required 
                  placeholder="JANE"
                />
                <Input 
                  label="Last Name" 
                  name="lastName" 
                  value={formData.lastName} 
                  onChange={handleInputChange} 
                  required 
                  placeholder="DOE"
                />
              </div>
              <Input 
                label="Email" 
                name="email" 
                type="email" 
                value={formData.email} 
                onChange={handleInputChange} 
                required 
                placeholder="NAME@EXAMPLE.COM"
              />
              <Input 
                label="Address" 
                name="address" 
                value={formData.address} 
                onChange={handleInputChange} 
                required 
                placeholder="123 STREET AVE"
              />
              <div className="grid grid-cols-2 gap-6">
                <Input 
                  label="City" 
                  name="city" 
                  value={formData.city} 
                  onChange={handleInputChange} 
                  required 
                  placeholder="NEW YORK"
                />
                <Input 
                  label="Zip Code" 
                  name="zipCode" 
                  value={formData.zipCode} 
                  onChange={handleInputChange} 
                  required 
                  placeholder="10001"
                />
              </div>
              <div className="pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => setShowCheckoutForm(false)}
                  type="button"
                  className="mr-4"
                >
                  Back to Cart
                </Button>
              </div>
            </form>
          )}
        </div>

        {/* Summary */}
        <div className="bg-gray-50 p-8 h-fit border border-gray-100">
          <h3 className="font-display font-bold text-xl uppercase mb-6">Summary</h3>
          <div className="space-y-4 text-sm mb-8">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-bold">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Shipping</span>
              <span className="font-bold">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between pt-4 border-t border-gray-200 text-lg">
              <span className="font-bold">Total</span>
              <span className="font-bold text-brand-black">${total.toFixed(2)}</span>
            </div>
          </div>
          
          {!showCheckoutForm ? (
            <Button fullWidth onClick={handleCheckoutClick}>
              Proceed to Checkout
            </Button>
          ) : (
            <Button fullWidth type="submit" form="checkout-form" disabled={loading} aria-busy={loading}>
              {loading ? <i className="fas fa-spinner fa-spin" aria-hidden="true"></i> : 'Place Order'}
            </Button>
          )}
          
          <p className="text-xs text-center text-gray-500 mt-4">
            <i className="fas fa-lock" aria-hidden="true"></i> Secure Checkout
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;