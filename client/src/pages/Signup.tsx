import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axiosInstance';
import {
  User,
  Mail,
  Lock,
  Sparkles,
} from 'lucide-react';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    skillsToTeach: '',
    skillsToLearn: ''
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...formData,
        skillsToTeach: formData.skillsToTeach.split(',').map(s => ({
          skillName: s.trim(),
          proficiency: 'Intermediate'
        })),
        skillsToLearn: formData.skillsToLearn.split(',').map(s => s.trim())
      };

      await api.post('/auth/register', payload);
      alert('Account created! Now you can sign in.');
      navigate('/login');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-300 max-w-lg bg-white rounded-3xl shadow-xl p-8">
        
        {/* HEADER */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Create Account
          </h2>
          <p className="text-gray-500 mt-2">
            Join CommuniSkill and start growing today
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div className="relative">
            <User className="absolute left-3 top-3.5 text-gray-400" size={18} />
            <input
              type="text"
              required
              placeholder="Full Name"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
            <input
              type="email"
              required
              placeholder="Email Address"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
            <input
              type="password"
              required
              placeholder="Create Password"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>

          {/* Teach */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase ml-1">
              Skills You Can Teach
            </label>
            <input
              type="text"
              required
              placeholder="React, Cooking, Piano..."
              className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
              onChange={(e) =>
                setFormData({ ...formData, skillsToTeach: e.target.value })
              }
            />
          </div>

          {/* Learn */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase ml-1">
              Skills You Want to Learn
            </label>
            <input
              type="text"
              required
              placeholder="Python, French, Yoga..."
              className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
              onChange={(e) =>
                setFormData({ ...formData, skillsToLearn: e.target.value })
              }
            />
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-teal-500 hover:bg-teal-600 disabled:bg-gray-400 text-white py-4 rounded-lg font-bold text-lg transition flex items-center justify-center gap-2"
          >
            {loading ? 'Creating...' : (
              <>
                <Sparkles size={20} />
                Start Learning
              </>
            )}
          </button>
        </form>

        {/* FOOTER */}
        <p className="mt-8 text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-teal-600 font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
