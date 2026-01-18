import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Sparkles, ArrowRight, Star, Users, BookOpen } from "lucide-react";
import api from "../api/axiosInstance";

const HomeDiscovery = () => {
  const [featuredCourses, setFeaturedCourses] = useState([]);

  useEffect(() => {
    // Fetch courses/mentors even if not logged in
    const fetchContent = async () => {
      try {
        const res = await api.get("/discovery/featured");
        setFeaturedCourses(res.data);
      } catch (err) {
        console.log("Showing demo content");
      }
    };
    fetchContent();
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* 1. NAVIGATION BAR */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
            <span className="text-white font-bold text-lg">C</span>
          </div>
          <span className="text-2xl font-bold tracking-tight">CommuniSkill</span>
        </div>
        <div className="hidden md:flex gap-8 font-medium text-slate-600">
          <Link to="/" className="text-blue-600">Discover</Link>
          <Link to="/mentors" className="hover:text-blue-600 transition">Mentors</Link>
          <Link to="/pricing" className="hover:text-blue-600 transition">Credits</Link>
        </div>
        <div className="flex gap-4">
          <Link to="/login" className="px-6 py-2.5 font-semibold text-slate-600 hover:text-blue-600 transition">Sign In</Link>
          <Link to="/signup" className="px-6 py-2.5 bg-blue-600 text-white rounded-full font-semibold shadow-lg shadow-blue-100 hover:bg-blue-700 transition">Join Free</Link>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <header className="px-8 pt-16 pb-24 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
          <Sparkles size={16} /> 5 Free Credits for new learners
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
          Master any skill through <br />
          <span className="text-blue-600">Human Connection.</span>
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          The world's first credit-based skill exchange. Connect with mentors, 
          earn credits, and shape your professional future.
        </p>

        {/* SEARCH BAR */}
        <div className="max-w-2xl mx-auto relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={24} />
          <input 
            type="text" 
            placeholder="Search for a skill (e.g. React, UX Design, Public Speaking)..."
            className="w-full pl-16 pr-6 py-6 bg-white border border-slate-200 rounded-[24px] shadow-xl shadow-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-lg"
          />
          <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-600 transition-all">
            Find Mentor
          </button>
        </div>
      </header>

      {/* 3. DISCOVERY GRID (The "Proper Dashboard" Feel) */}
      <section className="bg-slate-50 px-8 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2">Popular Skills</h2>
              <p className="text-slate-500 font-medium">Top-rated mentors ready to help you grow.</p>
            </div>
            <button className="flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
              View all categories <ArrowRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* SAMPLE CARD - Repeat via .map() */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group">
                <div className="h-48 bg-slate-200 rounded-2xl mb-6 overflow-hidden">
                  <img src={`https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=400&auto=format&fit=crop`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">Technology</span>
                  <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                    <Star size={16} fill="currentColor" /> 4.9
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">Web Development Mastery</h3>
                <p className="text-slate-500 text-sm mb-6 line-clamp-2">Learn modern fullstack development with a senior mentor from Google.</p>
                <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-slate-100 rounded-full"></div>
                    <span className="text-sm font-bold text-slate-700">Alex Rivera</span>
                  </div>
                  <span className="text-blue-600 font-black">1 Credit / hr</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeDiscovery;