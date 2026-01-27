import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axiosInstance";
import type { Course } from "../types";
import { Search, User as UserIcon, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import RegisterPromptModal from "../components/RegisterPrompt";
import EnrollmentConfirmModal from "../components/EnrollmentConfirmModal";
import HeroSectionVideo from "../assets/HeroSection.mp4";
import Footer from "../components/Footer";
import { TypeAnimation } from "react-type-animation";
import AOS from "aos";
import "aos/dist/aos.css";

const Discovery = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState("latest");

  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out",
    });
  }, []);

  const categories = ["All", ...new Set(courses.map((c) => c.category))];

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

  const handleEnrollClick = (course: Course) => {
    if (!user) {
      setIsRegisterModalOpen(true);
      return;
    }
    setSelectedCourse(course);
    setIsEnrollModalOpen(true);
  };

  const processEnrollment = async () => {
    if (!selectedCourse) return;
    try {
      setIsEnrollModalOpen(false);
      await api.post(`/courses/enroll/${selectedCourse._id}`);
      alert("Successfully enrolled!");
      await refreshUser();
    } catch (err: any) {
      alert(err.response?.data?.message || "Enrollment failed");
    }
  };

  const filteredCourses = courses.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || c.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedCourses = [...filteredCourses].sort((a, b) => {
    if (sortBy === "popular") {
      return (
        (b.enrolledStudents?.length || 0) - (a.enrolledStudents?.length || 0)
      );
    }
    if (sortBy === "alphabet") {
      return a.title.localeCompare(b.title);
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  if (loading)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3">
        <Loader2 className="animate-spin text-teal-600" size={40} />
        <p className="text-slate-500 font-medium">Loading marketplace...</p>
      </div>
    );

  return (
    <div className="overflow-x-hidden">
      <RegisterPromptModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
      />

      <EnrollmentConfirmModal
        isOpen={isEnrollModalOpen}
        onClose={() => setIsEnrollModalOpen(false)}
        onConfirm={processEnrollment}
        courseTitle={selectedCourse?.title || ""}
        userCredits={user?.credits || 0}
        onOpenBuyModal={() => {
          setIsEnrollModalOpen(false); // Close this modal
          setIsBuyModalOpen(true); // Open your buy credits modal
        }}
      />

      {/* Hero Section */}
      <section className="relative mb-16 text-center overflow-hidden h-[70vh] md:h-140">
        <video
          src={HeroSectionVideo}
          autoPlay
          loop
          muted
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <div className="relative z-20 max-w-5xl mx-auto px-4 items-center mt-60">
          <h1 className="text-3xl md:text-7xl font-extrabold text-white mb-6 tracking-tight min-h-[1.2em]">
            <TypeAnimation
              sequence={[
                "Master New Skills",
                4000,
                "Trade Your Expertise",
                4000,
                "Grow Your Career",
                4000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              cursor={true}
            />
          </h1>
          <p
            className="text-sm md:text-lg text-white/80 mb-10 max-w-4xl mx-auto leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            The world's first credit-based skill exchange. Learn anything by
            trading your expertise.
          </p>
          <div
            className="relative group max-w-100 md:max-w-5xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <Search
              className="absolute left-5 top-1/2 -translate-y-1/2 text-black/70"
              size={22}
            />
            <input
              type="text"
              placeholder="Search skills (e.g., React, Cooking, Piano)..."
              className="w-full pl-14 pr-6 py-4 rounded-full border border-white/30 outline-none transition-all shadow-lg text-slate-900 bg-white/90 focus:bg-white"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="max-w-full px-4 md:px-15 mb-10" data-aos="fade-down">
        <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold text-sm transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? "bg-teal-600 text-white shadow-md shadow-teal-200"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-teal-400"
              }`}
            >
              {cat}
            </button>
          ))}
          <div className="flex items-center gap-4 ml-auto">
            <span className="text-slate-400 text-sm font-medium hidden md:block">
              {filteredCourses.length} courses
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-slate-200 text-slate-600 text-sm rounded-lg px-4 py-2 outline-none cursor-pointer hover:border-teal-400"
            >
              <option value="latest">Newest First</option>
              <option value="popular">Most Popular</option>
              <option value="alphabet">A - Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredCourses.length === 0 && !loading && (
        <div className="text-center py-20" data-aos="zoom-in">
          <p className="text-slate-400 text-lg">
            No skills found matching your search.
          </p>
          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("All");
            }}
            className="text-teal-600 font-bold mt-2 hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-full px-15 py-5 mb-20">
        {sortedCourses.map((course, index) => (
          <div
            key={course._id}
            data-aos="fade-up"
            data-aos-delay={(index % 3) * 100} // Staggers cards in each row
            className="group bg-white rounded-xs overflow-hidden border border-slate-200 shadow-xs hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col"
          >
            {/* Thumbnail Image Section */}
            <div className="aspect-video w-full overflow-hidden relative bg-slate-100">
              <img
                src={
                  course.thumbnail ||
                  "https://placehold.co/600x400?text=No+Preview"
                }
                alt={course.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://placehold.co/600x400?text=Course+Preview";
                }}
              />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-teal-600 shadow-sm">
                  {course.category}
                </span>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-8 flex-grow">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-slate-400 mb-4">
                <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center">
                  <UserIcon size={12} className="text-teal-600" />
                </div>

                <Link
                  to={`/profile/${course.instructor._id || course.instructor}`}
                  className="hover:underline"
                >
                  By {course.instructor?.name || "Expert"}
                </Link>
              </div>

              <Link to={`/course/${course._id}`}>
                <h3 className="text-xl font-black text-slate-900 mb-3 leading-tight hover:text-teal-600 transition-colors line-clamp-2">
                  {course.title}
                </h3>
              </Link>

              <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-6">
                {course.description}
              </p>

              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Price
                  </span>
                  <span className="text-xl font-extrabold text-slate-900">
                    1 Credit
                  </span>
                </div>
                {user?.role !== "admin" && (
                  <button
                    onClick={() => handleEnrollClick(course)}
                    className="bg-teal-600 hover:bg-teal-700 text-white text-sm px-5 py-2 rounded-xl font-bold transition-all active:scale-95"
                  >
                    Enroll Now
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Add this near your other modal components at the bottom of Discovery.tsx */}
      {isBuyModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white p-8 rounded-3xl max-w-sm w-full text-center">
            <h2 className="text-2xl font-bold mb-4">Top Up Credits</h2>
            <p className="text-slate-500 mb-6">
              You need more credits to enroll. Would you like to go to your
              profile to add more?
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => navigate("/profile-settings")} // Adjust route as needed
                className="bg-teal-600 text-white py-3 rounded-xl font-bold"
              >
                Go to Settings
              </button>
              <button
                onClick={() => setIsBuyModalOpen(false)}
                className="text-slate-400 font-bold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default Discovery;
