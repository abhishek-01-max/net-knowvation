import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Eye, EyeOff, Check } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1); // 1: email, 2: password, 3: complete
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePassword = (password: string) => {
    return password.length >= 8;
  };

  const handleEmailStep = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.email) {
      setError('Please enter an email address.');
      return;
    }

    if (!validateEmail(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setStep(2);
  };

  const handlePasswordStep = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.password) {
      setError('Please enter a password.');
      return;
    }

    if (!validatePassword(formData.password)) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setStep(3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name) {
      setError('Please enter your name.');
      return;
    }

    try {
      const success = await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      if (success) {
        navigate('/profiles');
      } else {
        setError('An account with this email already exists. Please try signing in instead.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-black relative">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=1200&h=800&fit=crop&auto=format"
          alt="Netflix Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Header */}
      <div className="relative z-10 p-6">
        <Link to="/" className="inline-block">
          <div className="text-netflix-red text-3xl font-bold">NETFLIX</div>
        </Link>
      </div>

      {/* Registration Form */}
      <div className="relative z-10 flex items-center justify-center min-h-[80vh] px-4">
        <div className="w-full max-w-md bg-black/80 p-8 rounded-md">
          {/* Progress Indicator */}
          <div className="flex items-center mb-8">
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 1 ? 'bg-netflix-red text-white' : 'bg-gray-600 text-gray-300'
              }`}>
                {step > 1 ? <Check className="w-4 h-4" /> : '1'}
              </div>
              <div className="text-xs text-gray-400 ml-2">Email</div>
            </div>
            <div className={`w-8 h-0.5 mx-2 ${step >= 2 ? 'bg-netflix-red' : 'bg-gray-600'}`} />
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 2 ? 'bg-netflix-red text-white' : 'bg-gray-600 text-gray-300'
              }`}>
                {step > 2 ? <Check className="w-4 h-4" /> : '2'}
              </div>
              <div className="text-xs text-gray-400 ml-2">Password</div>
            </div>
            <div className={`w-8 h-0.5 mx-2 ${step >= 3 ? 'bg-netflix-red' : 'bg-gray-600'}`} />
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 3 ? 'bg-netflix-red text-white' : 'bg-gray-600 text-gray-300'
              }`}>
                3
              </div>
              <div className="text-xs text-gray-400 ml-2">Profile</div>
            </div>
          </div>

          {error && (
            <Alert className="mb-6 bg-red-600/90 border-red-500 text-white">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Step 1: Email */}
          {step === 1 && (
            <form onSubmit={handleEmailStep}>
              <h1 className="text-white text-3xl font-semibold mb-4">
                Ready to watch? Enter your email to create or restart your membership.
              </h1>
              
              <div className="space-y-4">
                <Input
                  type="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                  className="w-full bg-netflix-gray-800 border-netflix-gray-600 text-white placeholder-gray-400 h-12 rounded"
                  disabled={isLoading}
                />

                <Button
                  type="submit"
                  className="w-full bg-netflix-red hover:bg-red-700 text-white h-12 rounded font-semibold"
                  disabled={isLoading}
                >
                  Get Started
                </Button>
              </div>
            </form>
          )}

          {/* Step 2: Password */}
          {step === 2 && (
            <form onSubmit={handlePasswordStep}>
              <h1 className="text-white text-2xl font-semibold mb-4">
                Create your password
              </h1>
              <p className="text-gray-400 mb-6">
                Just a few more steps and you're done! We hate paperwork, too.
              </p>
              
              <div className="space-y-4">
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={formData.password}
                    onChange={(e) => updateFormData('password', e.target.value)}
                    className="w-full bg-netflix-gray-800 border-netflix-gray-600 text-white placeholder-gray-400 h-12 rounded pr-12"
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                <div className="relative">
                  <Input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={(e) => updateFormData('confirmPassword', e.target.value)}
                    className="w-full bg-netflix-gray-800 border-netflix-gray-600 text-white placeholder-gray-400 h-12 rounded pr-12"
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                <div className="flex space-x-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="flex-1 border-gray-600 text-gray-400 hover:text-white hover:border-white"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-netflix-red hover:bg-red-700 text-white h-12 rounded font-semibold"
                    disabled={isLoading}
                  >
                    Next
                  </Button>
                </div>
              </div>
            </form>
          )}

          {/* Step 3: Name */}
          {step === 3 && (
            <form onSubmit={handleSubmit}>
              <h1 className="text-white text-2xl font-semibold mb-4">
                What should we call you?
              </h1>
              <p className="text-gray-400 mb-6">
                Your name will appear on your Netflix profile.
              </p>
              
              <div className="space-y-4">
                <Input
                  type="text"
                  placeholder="Full name"
                  value={formData.name}
                  onChange={(e) => updateFormData('name', e.target.value)}
                  className="w-full bg-netflix-gray-800 border-netflix-gray-600 text-white placeholder-gray-400 h-12 rounded"
                  disabled={isLoading}
                />

                <div className="flex space-x-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(2)}
                    className="flex-1 border-gray-600 text-gray-400 hover:text-white hover:border-white"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-netflix-red hover:bg-red-700 text-white h-12 rounded font-semibold"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creating Account...
                      </>
                    ) : (
                      'Create Account'
                    )}
                  </Button>
                </div>
              </div>
            </form>
          )}

          <div className="mt-8 text-gray-400 text-sm text-center">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="text-white hover:underline">
                Sign in
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
