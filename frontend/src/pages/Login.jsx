import React, { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle, CheckCircle } from 'lucide-react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import heroback from '../assets/nc_home/plant_hero.jpg';
import logo from '../assets/nc_logo/WebsiteLogoWhite03.png';
import apiClient from '../api/client';
// import { useAuth } from '../context/AuthContext';
import { useDispatch } from 'react-redux';

import { loginSuccess } from '../features/auth/authSlice';

import { parseJwt } from '../utils/jwtHelper';
const Login = () => {
  const navigate = useNavigate();
  // const { loginContext } = useAuth();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const isAdminMode = searchParams.get('mode') === 'admin';
  const { executeRecaptcha } = useGoogleReCaptcha();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (!executeRecaptcha) {
      setError("Security verification is still loading. Please try again in a moment.");
      setLoading(false);
      return;
    }

     try {
      const recaptchaToken = await executeRecaptcha('login');

      const endpoint = isAdminMode ? '/auth/admin-login' : '/auth/login';
      const payload = {
        ...formData,
        recaptchaToken
      };

      const res = await apiClient.post(endpoint, payload);
      const { data } = res;

      setSuccess('Login successful! Redirecting...');
      
      // const tokenPayload = JSON.parse(atob(data.data.accessToken.split('.')[1]));
      // const userPermissions = tokenPayload.permissions || [];
      // const loggedInUser = data.data.user;
      // const roleSlug = loggedInUser?.systemRole?.slug?.toUpperCase();
      // const isAdmin = roleSlug === 'SUPER_ADMIN' || roleSlug === 'ADMIN';

      // loginContext(loggedInUser, data.data.accessToken);
const accessToken =
  data.data.accessToken;

const loggedInUser =
  data.data.user;

const tokenPayload =
  parseJwt(accessToken);

const userWithPerms = {
  ...loggedInUser,
  permissions:
    loggedInUser.permissions ||
    tokenPayload?.permissions ||
    [],
};

const roleSlug =
  loggedInUser?.systemRole?.slug?.toUpperCase();

const isAdmin =
  roleSlug === 'SUPER_ADMIN' ||
  roleSlug === 'ADMIN';

localStorage.setItem(
  'accessToken',
  accessToken
);

dispatch(
  loginSuccess(userWithPerms)
);
      setTimeout(() => {
        if (isAdmin) {
          navigate('/admin', { replace: true }); 
        } else {
          navigate('/', { replace: true });
        }
      }, 1500);

    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Unable to connect to the server.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const activeColor = '#7BA641';
  const shadowColor = 'rgba(123, 166, 65, 0.25)';

  return (
    <div 
      className="h-dvh w-full flex items-center justify-center relative overflow-hidden font-sans bg-zinc-950 px-4 py-4"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(9, 9, 11, 0.75), rgba(9, 9, 11, 0.9)), url(${heroback})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Background Glowing Orbs - restored to visible ambient glow */}
      <div 
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] pointer-events-none transition-opacity duration-1000"
        style={{ backgroundColor: activeColor, opacity: 0.14 }}
      />
      <div 
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-[120px] pointer-events-none transition-opacity duration-1000"
        style={{ backgroundColor: activeColor, opacity: 0.09 }}
      />

      {/* Main Glassmorphism Card */}
      <div 
        className="relative w-full max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto hide-scrollbar backdrop-blur-2xl bg-zinc-950/70 border rounded-[2rem] p-6 sm:p-7 text-white shadow-2xl flex flex-col items-center"
        style={{
          borderColor: 'rgba(123, 166, 65, 0.15)',
          boxShadow: `0 0 60px ${shadowColor}, 0 0 100px rgba(0,0,0,0.4), inset 0 0 20px rgba(255, 255, 255, 0.02)`,
        }}
      >
        
        {/* Logo Section - Blended, Premium (no white box, matches dark glass card) */}
        <div className="flex flex-col items-center mb-5 cursor-pointer select-none">
          <Link to="/" className="flex items-center justify-center hover:opacity-90 transition-opacity">
            <img 
              src={logo} 
              alt="NatureCube Logo" 
              className="h-11 md:h-12 w-auto object-contain drop-shadow-[0_0_15px_rgba(123,166,65,0.35)]"
            />
          </Link>
        </div>

        <h2 className="text-2xl font-bold tracking-wide text-zinc-100 mb-4 text-center">
          {isAdminMode ? 'Admin Portal Sign In' : 'Welcome Back'}
        </h2>

        {error && (
          <div className="w-full flex items-start gap-3 bg-red-950/45 border border-red-500/30 text-red-200 text-sm px-3.5 py-2.5 rounded-xl mb-4 animate-shake animate-duration-300">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="w-full flex items-start gap-3 bg-emerald-950/45 border border-emerald-500/30 text-emerald-200 text-sm px-3.5 py-2.5 rounded-xl mb-4">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="w-full space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-400 tracking-wider uppercase block">
              Email Address
            </label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-[#7BA641] transition-colors" />
              <input 
                type="email" 
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                placeholder="you@example.com"
                className="w-full pl-12 pr-4 py-3.5 bg-zinc-900/60 border border-white/10 rounded-2xl text-white placeholder:text-zinc-600 focus:outline-none transition-all duration-300 text-sm"
                style={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}
                onFocus={(e) => {
                  e.target.style.borderColor = activeColor;
                  e.target.style.boxShadow = `0 0 12px ${shadowColor}`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-zinc-400 tracking-wider uppercase block">
                Password
              </label>
              <Link 
                to="/forgot-password" 
                className="text-xs text-zinc-500 hover:text-[#7BA641] transition-colors"
              >
                Forgot?
              </Link>
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-[#7BA641] transition-colors" />
              <input 
                type={showPassword ? 'text' : 'password'} 
                name="password"
                required
                value={formData.password}
                onChange={handleInputChange}
                placeholder="••••••••"
                className="w-full pl-12 pr-12 py-3.5 bg-zinc-900/60 border border-white/10 rounded-2xl text-white placeholder:text-zinc-600 focus:outline-none transition-all duration-300 text-sm"
                style={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}
                onFocus={(e) => {
                  e.target.style.borderColor = activeColor;
                  e.target.style.boxShadow = `0 0 12px ${shadowColor}`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-2xl font-semibold text-sm tracking-wide transition-colors duration-300 flex items-center justify-center gap-2 group active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer mt-4"
            style={{
              backgroundColor: activeColor,
              color: 'white',
              boxShadow: `0 4px 30px rgba(123, 166, 65, 0.5)`,
            }}
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-5 text-sm text-zinc-400">
          New to NatureCube?{' '}
          <Link to="/register" className="text-[#7BA641] hover:text-[#6b9337] font-medium transition-colors">
            Sign Up
          </Link>
        </div>

        {/*  Google reCAPTCHA Compliance Text */}
        <div className="mt-5 pt-4 border-t border-white/10 w-full text-center space-y-2">
          <p className="text-[10px] text-zinc-500 leading-relaxed max-w-[280px] mx-auto">
            This site is protected by reCAPTCHA and the Google{' '}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="text-[#7BA641] hover:underline transition-colors">Privacy Policy</a> and{' '}
            <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer" className="text-[#7BA641] hover:underline transition-colors">Terms of Service</a> apply.
          </p>
          <p className="text-[10px] text-zinc-600 leading-relaxed max-w-[280px] mx-auto">
            Secured access using corporate credentials. Managed by internal IT operations &trade;.
          </p>
        </div>
        
      </div>
    </div>
  );
};

export default Login;
