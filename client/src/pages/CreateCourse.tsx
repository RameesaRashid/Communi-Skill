import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';
import { Sparkles, ChevronLeft, Save } from 'lucide-react';

const CreateCourse = () => {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/courses/create', formData);
      await refreshUser(); // Update state to show they are now a mentor
      navigate('/dashboard');
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to create course");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 mb-6 transition-colors font-bold text-sm"
      >
        <ChevronLeft size={16} /> Back to Studio
      </button>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl shadow-indigo-100/50 overflow-hidden">
        <div className="bg-indigo-600 p-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="text-indigo-200" />
            <span className="uppercase tracking-widest text-[10px] font-black opacity-80">Mentor Studio</span>
          </div>
          <h1 className="text-3xl font-black">Design Your Course</h1>
          <p className="text-indigo-100 mt-2">Share your expertise and earn 2 credits for every student taught.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-black text-slate-700 uppercase tracking-wide mb-2">Course Title</label>
            <input 
              type="text"
              required
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-indigo-500 outline-none transition-all"
              placeholder="e.g., Master React Patterns or French for Beginners"
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-black text-slate-700 uppercase tracking-wide mb-2">Category</label>
            <select 
              required
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-indigo-500 outline-none transition-all appearance-none bg-white"
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            >
              <option value="">Select a category</option>
              <option value="Programming">Programming</option>
              <option value="Design">Design</option>
              <option value="Cooking">Cooking</option>
              <option value="Music">Music</option>
              <option value="Business">Business</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-black text-slate-700 uppercase tracking-wide mb-2">Description</label>
            <textarea 
              required
              rows={4}
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-indigo-500 outline-none transition-all"
              placeholder="What will students learn in your session?"
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-lg hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? "Launching..." : <><Save size={20} /> Launch Course</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateCourse;