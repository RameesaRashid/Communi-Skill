import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import type { Course } from "../types";
import { Search, BookOpen, User as UserIcon, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import RegisterPromptModal from "../components/RegisterPrompt";
import EnrollmentConfirmModal from "../components/EnrollmentConfirmModal"; // Import the new modal
import HeroSectionVideo from "../assets/HeroSection.mp4";
import Footer from "../components/Footer";
import { Link } from 'react-router-dom';

const Discovery = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  // States for Enrollment Modal
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get("/courses/all");
        setCourses(res.data);
      } catch (err) {
        console.error("Discovery error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  // 1. Handle the initial click
  const handleEnrollClick = (course: Course) => {
    if (!user) {
      setIsRegisterModalOpen(true);
      return;
    }
    setSelectedCourse(course);
    setIsEnrollModalOpen(true);
  };

  // 2. Handle the final API call after modal confirmation
  const processEnrollment = async () => {
    if (!selectedCourse) return;

    try {
      setIsEnrollModalOpen(false); // Close modal immediately
      await api.post(`/courses/enroll/${selectedCourse._id}`);
      alert("Successfully enrolled!");
      await refreshUser();
    } catch (err: any) {
      alert(err.response?.data?.message || "Enrollment failed");
    }
  };

  const filteredCourses = courses.filter(
    (c) =>
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3">
        <Loader2 className="animate-spin text-teal-600" size={40} />
        <p className="text-slate-500 font-medium">Loading marketplace...</p>
      </div>
    );

  return (
    <>
      {/* Auth Modal for Guests */}
      <RegisterPromptModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
      />

      {/* Enrollment Modal for Logged-in Users */}
      <EnrollmentConfirmModal
        isOpen={isEnrollModalOpen}
        onClose={() => setIsEnrollModalOpen(false)}
        onConfirm={processEnrollment}
        courseTitle={selectedCourse?.title || ""}
        userCredits={user?.credits || 0}
      />

      {/* Hero Section */}
      <section className="relative mb-16 text-center overflow-hidden h-180">
        {/* Background Video */}
        <video
          src={HeroSectionVideo}
          autoPlay
          loop
          muted
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        {/* Overlay (optional, for better readability) */}
        <div className="absolute inset-0 bg-black/40 z-10"></div>

        {/* Content */}
        <div className="relative z-20 max-w-5xl mx-auto px-0 items-center mt-60">
          <h1 className="text-5xl font-extrabold text-white mb-6 tracking-tight">
            Master New <span className="text-teal-400">Skills</span>
          </h1>
          <p className="text-lg text-white/80 mb-10 max-w-4xl mx-auto leading-relaxed">
            The world's first credit-based skill exchange. Learn anything by
            trading your expertise.
          </p>

          <div className="relative group">
            <Search
              className="absolute left-5 top-1/2 -translate-y-1/2 text-black/70 transition-colors"
              size={22}
            />
            <input
              type="text"
              placeholder="Search skills (e.g., React, Cooking, Piano)..."
              className="w-full pl-14 pr-6 py-3 rounded-lg border border-white/30 focus:border-teal-400 focus:ring-1 focus:ring-teal-300 outline-none transition-all shadow-sm text-slate-900 bg-white/90"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-full px-15 py-5">
        {filteredCourses.map((course) => (
          <div
            key={course._id}
            className="group bg-white border-1 border-slate-200 overflow-hidden hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col"
          >
            <div className="h-48 bg-slate-50 flex items-center justify-center text-slate-200 relative overflow-hidden">
              <BookOpen
                size={64}
                className="group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-5 right-5 bg-white shadow-sm px-4 py-1.5 rounded-full text-xs font-bold text-teal-600">
                {course.category}
              </div>
            </div>

            <div className="p-8 flex-grow">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-slate-400 mb-4">
                <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center">
                  <UserIcon size={12} className="text-teal-600" />
                </div>
                <span>By {course.instructor?.name || "Expert"}</span>
              </div>
              <Link to={`/course/${course._id}`}>
                <h3 className="text-2xl font-bold text-[#1E293B] mb-3 leading-tight hover:text-teal-600 transition-colors cursor-pointer">
                  {course.title}
                </h3>
              </Link>
              <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">
                {course.description}
              </p>
            </div>

            <div className="p-8 pt-0 mt-auto">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Price
                  </span>
                  <span className="text-xl font-extrabold text-[#1E293B]">
                    1 Credit
                  </span>
                </div>
                <button
                  onClick={() => handleEnrollClick(course)}
                  className="bg-teal-600 hover:bg-teal-700 text-white px-7 py-3 rounded-xl font-bold transition-all shadow-md active:scale-95"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
};

export default Discovery;
