import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import type { Course } from "../types";
import { useAuth } from "../context/AuthContext";
import {
  BookOpen,
  Clock,
  Award,
  CheckCircle,
  ChevronLeft,
  Loader2,
  PlayCircle,
  ChevronDown,
  Users,
  Layers,
} from "lucide-react";
import EnrollmentConfirmModal from "../components/EnrollmentConfirmModal";
import RegisterPromptModal from "../components/RegisterPrompt";
import BuyCreditsModal from "../components/BuyCreditsModal";
import Footer from "../components/Footer";
import toast from "react-hot-toast";

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();

  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [activeModule, setActiveModule] = useState<number | null>(0);

  const openBuyModalFromEnroll = () => {
    setIsEnrollModalOpen(false);
    setTimeout(() => setIsBuyModalOpen(true), 200);
  };

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await api.get(`/courses/${id}`);
        setCourse(res.data);
      } catch (err) {
        console.error("Error fetching course details:", err);
        toast.error("Failed to load course details");
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  const handleEnrollClick = () => {
    if (!user) {
      setIsRegisterModalOpen(true);
      return;
    }
    setIsEnrollModalOpen(true);
  };

  const processEnrollment = async () => {
    try {
      setIsEnrollModalOpen(false);
      await api.post(`/courses/enroll/${id}`);

      toast.success("Enrolled Successfully!", {
        icon: "🎉",
        style: {
          borderRadius: "15px",
          background: "#0f172a",
          color: "#fff",
        },
      });

      await refreshUser();
      navigate(`/classroom/${id}`);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Enrollment failed");
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="animate-spin text-teal-600" size={48} />
          <p className="text-slate-400 font-medium animate-pulse">Loading course data...</p>
        </div>
      </div>
    );

  if (!course) return <div className="p-20 text-center font-bold text-slate-500">Course not found.</div>;

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center">
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 text-slate-500 hover:text-teal-600 transition-all font-bold text-sm"
          >
            <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> 
            Back to Discovery
          </button>
        </div>
      </nav>

      <div className="flex-grow">
        {/* Hero Section */}
        <div className="bg-slate-900 py-16 md:py-14 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-teal-900/20 via-slate-900 to-slate-900" />
          
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="bg-teal-500/20 text-teal-300 border border-teal-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                    {course.category}
                  </span>
                </div>
                
                <h1 className="text-3xl md:text-[3rem] font-black tracking-tight leading-tight">
                  {course.title}
                </h1>
                
                <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed">
                  {course.description}
                </p>

                <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-slate-400">
                  <div className="flex items-center gap-2">
                    <Users size={18} className="text-teal-500" />
                    <span className="font-medium text-slate-200">{course.enrolledStudents?.length || 0} Students enrolled</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={18} className="text-teal-500" />
                    <span className="font-medium text-slate-200">Self-paced learning</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <main className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Detailed Info */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Clock, label: "Duration", val: "6+ Hours", color: "text-blue-500" },
                { icon: PlayCircle, label: "Modules", val: `${course.lessons?.length || 0} Lessons`, color: "text-teal-500" },
                { icon: Layers, label: "Level", val: "All Levels", color: "text-purple-500" },
                { icon: Award, label: "Certificate", val: "Included", color: "text-amber-500" },
              ].map((stat, i) => (
                <div key={i} className="bg-slate-50 border border-slate-100 p-4 rounded-2xl">
                  <stat.icon className={`${stat.color} mb-2`} size={20} />
                  <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">{stat.label}</p>
                  <p className="font-bold text-slate-800">{stat.val}</p>
                </div>
              ))}
            </div>

            {/* Learning Objectives */}
            <section className="bg-slate-50/50 rounded-[32px] p-8 md:p-10 border border-slate-100">
              <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <CheckCircle className="text-teal-600" /> What you'll achieve
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                {[
                  "Master industrial-grade workflows",
                  "Build a professional portfolio piece",
                  "Access to exclusive mentor resources",
                  "Lifetime access to course updates",
                  "Verified skill badge for your profile",
                  "Community support & networking",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-slate-600 font-medium">
                    <div className="w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-teal-600" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Curriculum */}
            <section>
              <h2 className="text-2xl font-black text-slate-900 mb-6">Curriculum</h2>
              <div className="space-y-3">
                {course.lessons && course.lessons.length > 0 ? (
                  course.lessons.map((lesson, idx) => (
                    <div 
                      key={idx}
                      className="group flex items-center justify-between p-5 bg-white border border-slate-100 rounded-2xl hover:border-teal-200 hover:shadow-md hover:shadow-teal-500/5 transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-600 flex items-center justify-center font-black text-sm transition-colors">
                          {idx + 1}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{lesson.title}</p>
                          <p className="text-xs text-slate-400 font-medium">Video Lesson • 12:00 mins</p>
                        </div>
                      </div>
                      <PlayCircle className="text-slate-200 group-hover:text-teal-500 transition-colors" size={24} />
                    </div>
                  ))
                ) : (
                  <p className="text-slate-400 italic">Curriculum details coming soon.</p>
                )}
              </div>
            </section>
          </div>

          {/* Right: Floating Enrollment Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white rounded-[40px] overflow-hidden border border-slate-200 shadow-xl shadow-slate-200/60 transition-all hover:shadow-teal-500/10">
                {/* Thumbnail Display */}
                <div className="relative h-56 w-full bg-slate-100">
                  <img 
                    src={course.thumbnail || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop"} 
                    alt={course.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <p className="text-white text-[8px] font-bold uppercase tracking-widest bg-teal-600 px-3 py-1 rounded-full">
                      Preview Course
                    </p>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex justify-between items-center mb-8">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Price</p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-slate-900">1</span>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Credit</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Mentor</p>
                      <p className="text-slate-900 text-sm font-bold">
                        {course.instructor?.name || "Expert Mentor"}
                      </p>
                    </div>
                  </div>

                  {user?.role !== "admin" ? (
                    <button
                      onClick={handleEnrollClick}
                      className="w-full bg-teal-600 hover:bg-teal-700 text-white py-5 rounded-[20px] font-extrabold text-xs uppercase tracking-widest transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-2"
                    >
                      Enroll Now <ChevronDown size={16} className="-rotate-90" />
                    </button>
                  ) : (
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                       <p className="text-xs font-bold text-slate-500">Admin Mode Enabled</p>
                    </div>
                  )}

                  <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-6">
                    30-Day Money Back Guarantee
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />

      {/* Mobile Sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-lg border-t border-slate-100 z-50">
        <button
          onClick={handleEnrollClick}
          className="w-full bg-teal-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-teal-500/20"
        >
          Enroll for 1 Credit
        </button>
      </div>

      {/* Modals */}
      <RegisterPromptModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
      />

      <EnrollmentConfirmModal
        isOpen={isEnrollModalOpen}
        onClose={() => setIsEnrollModalOpen(false)}
        onConfirm={processEnrollment}
        onOpenBuyModal={openBuyModalFromEnroll}
        courseTitle={course.title}
        userCredits={user?.credits || 0}
      />

      <BuyCreditsModal
        isOpen={isBuyModalOpen}
        onClose={() => setIsBuyModalOpen(false)}
      />
    </div>
  );
};

export default CourseDetail;