import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Button, Input } from '../components/Common';

const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  
  const { login } = useStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth
    if (!email || !password) return;
    if (!isLogin && !name) return;

    login(email, name || email.split('@')[0]);
    navigate(redirect);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-display font-bold uppercase mb-2">
            {isLogin ? 'Welcome Back' : 'Join The Crew'}
          </h1>
          <p className="text-gray-500 text-sm">
            {isLogin ? 'Sign in to access your orders and profile.' : 'Create an account to track orders and checkout faster.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <Input 
              label="Full Name" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="JORDON JUMPMAN"
            />
          )}
          <Input 
            label="Email Address" 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="NAME@EXAMPLE.COM"
          />
          <Input 
            label="Password" 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="••••••••"
          />

          <Button fullWidth type="submit">
            {isLogin ? 'Login' : 'Create Account'}
          </Button>
        </form>

        <div className="mt-8 text-center text-sm">
          <span className="text-gray-500">{isLogin ? "Don't have an account? " : "Already have an account? "}</span>
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="font-bold text-black uppercase underline hover:text-brand-accent"
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-100 text-center text-xs text-gray-400">
          <p>Admin Access Hint: Use an email containing "admin" to unlock the Admin Dashboard.</p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
