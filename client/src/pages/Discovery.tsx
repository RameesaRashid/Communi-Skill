import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';
import type { Course } from '../types';
import { Search, BookOpen, User as UserIcon} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Discovery = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { refreshUser } = useAuth(); // We'll add this to refresh credits after enrollment

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get('/courses/all'); // Ensure this route exists on backend
        setCourses(res.data);
      } catch (err) {
        console.error("Discovery error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const handleEnroll = async (courseId: string) => {
    if (!window.confirm("Enroll for 1 credit?")) return;
    
    try {
      await api.post(`/courses/enroll/${courseId}`);
      alert("Successfully enrolled!");
      // We need to update the global user credits in the Navbar/Dashboard
      await refreshUser(); 
    } catch (err: any) {
      alert(err.response?.data?.message || "Enrollment failed");
    }
  };

  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="p-10 text-center">Loading marketplace...</div>;

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      {/* Search and Hero Section */}
      <section className="mb-12 text-center">
        <h1 className="text-4xl font-black text-slate-900 mb-4">Master New Skills</h1>
        <p className="text-slate-500 mb-8">Trade your knowledge. No money, just expertise.</p>
        
        <div className="relative max-w-xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search skills (e.g., React, Cooking, Piano)..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-slate-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 outline-none transition-all shadow-sm"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCourses.map((course) => (
          <div key={course._id} className="bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-indigo-100 transition-all flex flex-col">
            <div className="h-48 bg-slate-100 flex items-center justify-center text-slate-300 relative">
              <BookOpen size={64} />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-black text-indigo-600 shadow-sm">
                {course.category}
              </div>
            </div>
            
            <div className="p-6 flex-grow">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400 mb-3">
                <UserIcon size={14} />
                <span>By {course.instructor.name}</span>
              </div>
              <h3 className="text-xl font-extrabold text-slate-800 mb-3">{course.title}</h3>
              <p className="text-slate-500 text-sm line-clamp-2 mb-6">{course.description}</p>
            </div>

            <div className="p-6 border-t border-slate-50 flex items-center justify-between mt-auto">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-black text-slate-300">Price</span>
                <span className="text-lg font-black text-indigo-600">1 Credit</span>
              </div>
              <button 
                onClick={() => handleEnroll(course._id)}
                className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-600 transition-colors shadow-lg shadow-slate-200"
              >
                Enroll Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Discovery;