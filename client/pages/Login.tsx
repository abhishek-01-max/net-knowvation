import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('demo@netflix.com');
  const [password, setPassword] = useState('password');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    try {
      const success = await login({ email, password });
      if (success) {
        navigate('/profiles');
      } else {
        setError('Invalid email or password. Please check your credentials and try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-black relative">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=1200&h=800&fit=crop&auto=format"
          alt="Netflix Background"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Header */}
      <div className="relative z-10 p-6">
        <Link to="/" className="inline-block">
          <div className="text-netflix-red text-3xl font-bold">NETFLIX</div>
        </Link>
      </div>

      {/* Login Form */}
      <div className="relative z-10 flex items-center justify-center min-h-[80vh] px-4">
        <div className="w-full max-w-md bg-black/75 p-8 rounded-md">
          <h1 className="text-white text-3xl font-semibold mb-8">Sign In</h1>

          {error && (
            <Alert className="mb-6 bg-red-600/90 border-red-500 text-white">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Input
                type="email"
                placeholder="Email or phone number"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-netflix-gray-800 border-netflix-gray-600 text-white placeholder-gray-400 h-12 rounded"
                disabled={isLoading}
              />
            </div>

            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-netflix-gray-800 border-netflix-gray-600 text-white placeholder-gray-400 h-12 rounded pr-12"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>

            <Button
              type="submit"
              className="w-full bg-netflix-red hover:bg-red-700 text-white h-12 rounded font-semibold"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </Button>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-gray-400">
                <input 
                  type="checkbox" 
                  className="mr-2 rounded"
                  defaultChecked
                />
                Remember me
              </label>
              <Link to="/help" className="text-gray-400 hover:text-white">
                Need help?
              </Link>
            </div>
          </form>

          <div className="mt-8 text-gray-400 text-sm">
            <p>
              New to Netflix?{' '}
              <Link to="/register" className="text-white hover:underline">
                Sign up now
              </Link>
              .
            </p>
            <p className="mt-4 text-xs">
              This page is protected by Google reCAPTCHA to ensure you're not a bot.{' '}
              <span className="text-blue-500 cursor-pointer hover:underline">
                Learn more
              </span>
              .
            </p>
          </div>

          {/* Demo Credentials */}
          <div className="mt-8 p-4 bg-gray-800/50 rounded border border-gray-600">
            <h3 className="text-white text-sm font-semibold mb-2">Demo Credentials:</h3>
            <p className="text-gray-300 text-xs">Email: demo@netflix.com</p>
            <p className="text-gray-300 text-xs">Password: password</p>
          </div>
        </div>
      </div>
    </div>
  );
}
