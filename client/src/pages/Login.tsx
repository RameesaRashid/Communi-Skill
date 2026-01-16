import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axiosInstance';
import { Mail, Lock, LogIn, ArrowRight, Eye } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.token, res.data.user);
      navigate('/dashboard');
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* Main Container */}
      <div className="flex w-full max-w-7xl h-[750px] bg-[#1a1c26] shadow-2xl overflow-hidden border border-slate-800">
        
        {/* LEFT SIDE: Hero Section (Visible on MD+) */}
        <div className="hidden md:flex md:w-[45%] relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200" 
            alt="Learning" 
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
          {/* Purple Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#7c5dfa] via-transparent to-black/40"></div>
          
          <div className="relative z-10 p-12 flex flex-col justify-between h-full w-full">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black text-white tracking-tighter italic">CommuniSkill</span>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-white leading-tight mb-4">
                Master new skills, <br />
                Shape your future.
              </h2>
              <p className="text-slate-200 text-lg">Join 10k+ learners today.</p>
              
              {/* Pagination Dots like in reference */}
              <div className="flex gap-2 mt-8">
                <div className="w-8 h-1 bg-white rounded-full"></div>
                <div className="w-4 h-1 bg-white/30 rounded-full"></div>
                <div className="w-4 h-1 bg-white/30 rounded-full"></div>
              </div>
            </div>

            <button className="flex items-center gap-2 text-white/80 hover:text-white transition text-sm">
              Back to website <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* RIGHT SIDE: Form Section */}
        <div className="w-full md:w-[55%] p-8 md:p-16 flex flex-col justify-center bg-[#1a1c26] text-white rounded-l-2xl">
          <div className="mb-10">
            <h1 className="text-4xl font-bold mb-2">Welcome Back</h1>
            <p className="text-slate-400">
              Don't have an account? <Link to="/signup" className="text-[#7c5dfa] font-semibold hover:underline">Sign up</Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-[#252836] border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-[#7c5dfa] focus:border-transparent transition-all placeholder:text-slate-600"
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between px-1">
                <label className="text-sm font-medium text-slate-300">Password</label>
                <button type="button" className="text-xs text-slate-500 hover:text-[#7c5dfa]">Forgot password?</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="password" 
                  placeholder="Enter your password" 
                  className="w-full bg-[#252836] border border-slate-700 rounded-2xl py-4 pl-12 pr-12 text-white focus:outline-none focus:ring-2 focus:ring-[#7c5dfa] focus:border-transparent transition-all placeholder:text-slate-600"
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                />
                <Eye className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 cursor-pointer hover:text-white transition" size={18} />
              </div>
            </div>

            <button type="submit" className="w-full bg-[#7c5dfa] hover:bg-[#6a4cf0] text-white py-4 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 transform active:scale-95">
              <LogIn size={20} /> Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-10 text-center">
            <hr className="border-slate-800" />
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#1a1c26] px-4 text-xs text-slate-500 uppercase tracking-widest">
              Or continue with
            </span>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 bg-transparent border border-slate-700 py-3 rounded-2xl hover:bg-slate-800 transition font-medium text-slate-200">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
              Google
            </button>
            <button className="flex items-center justify-center gap-3 bg-transparent border border-slate-700 py-3 rounded-2xl hover:bg-slate-800 transition font-medium text-slate-200">
              <img src="https://www.svgrepo.com/show/511330/apple-fill.svg" className="w-5 h-5 invert" alt="Apple" />
              Facebook
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;