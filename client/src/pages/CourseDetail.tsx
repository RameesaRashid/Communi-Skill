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
} from "lucide-react";
import EnrollmentConfirmModal from "../components/EnrollmentConfirmModal";
import RegisterPromptModal from "../components/RegisterPrompt";
import Footer from "../components/Footer";

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();

  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [activeModule, setActiveModule] = useState<number | null>(0);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await api.get(`/courses/${id}`);
        setCourse(res.data);
      } catch (err) {
        console.error("Error fetching course details:", err);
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
      alert("Welcome to the course!");
      await refreshUser();
    } catch (err: any) {
      alert(err.response?.data?.message || "Enrollment failed");
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-teal-600" size={40} />
      </div>
    );

  if (!course) return <div className="p-20 text-center">Course not found.</div>;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex-grow">
        {/* Header Navigation */}
        <div className="max-w-7xl mx-auto px-4 pt-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-500 hover:text-teal-600 transition-colors font-semibold"
          >
            <ChevronLeft size={20} /> Back to Discovery
          </button>
        </div>

        <main className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Content */}
          <div className="lg:col-span-2 space-y-10">
            <section>
              <span className="bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">
                {course.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 mt-6 mb-4">
                {course.title}
              </h1>
              <p className="text-xl text-slate-500 leading-relaxed">
                {course.description}
              </p>
            </section>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-sm">
                <Clock className="text-teal-600 mb-3" size={24} />
                <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">
                  Duration
                </p>
                <p className="text-lg font-bold text-slate-800">4-6 Hours</p>
              </div>
              <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-sm">
                <PlayCircle className="text-teal-600 mb-3" size={24} />
                <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">
                  Lessons
                </p>
                <p className="text-lg font-bold text-slate-800">12 Modules</p>
              </div>
              <div className="bg-white p-6 rounded-sm border border-slate-100 shadow-sm">
                <Award className="text-teal-600 mb-3" size={24} />
                <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">
                  Certification
                </p>
                <p className="text-lg font-bold text-slate-800">
                  Skill Verified
                </p>
              </div>
            </div>

            <section className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">
                What you'll learn
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Master core fundamentals",
                  "Practical real-world projects",
                  "Direct mentorship access",
                  "Resource library inclusion",
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-slate-600"
                  >
                    <CheckCircle
                      className="text-teal-500 mt-1 shrink-0"
                      size={18}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-12">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-slate-800">
                  Course Curriculum
                </h2>
                <span className="text-sm font-medium text-slate-400">
                  12 Lessons • 4h 30m total
                </span>
              </div>

              <div className="space-y-4">
                {/* Mock curriculum data - later you can fetch this from course.curriculum */}
                {[
                  {
                    title: "Introduction & Foundations",
                    lessons: [
                      "Welcome to the course",
                      "Core Concepts Overview",
                      "Setting up your environment",
                    ],
                  },
                  {
                    title: "Deep Dive into Architecture",
                    lessons: [
                      "Understanding the workflow",
                      "Component Lifecycle",
                      "State Management",
                    ],
                  },
                  {
                    title: "Practical Implementation",
                    lessons: [
                      "Building your first project",
                      "Handling API requests",
                      "Error Handling",
                    ],
                  },
                ].map((module, idx) => (
                  <div
                    key={idx}
                    className="border border-slate-100 rounded-2xl overflow-hidden bg-white shadow-sm"
                  >
                    <button
                      onClick={() =>
                        setActiveModule(activeModule === idx ? null : idx)
                      }
                      className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center font-bold text-sm">
                          {idx + 1}
                        </div>
                        <span className="font-bold text-slate-700">
                          {module.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`text-slate-400 transition-transform ${
                          activeModule === idx ? "rotate-180" : ""
                        }`}
                        size={20}
                      />
                    </button>

                    {activeModule === idx && (
                      <div className="px-6 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-200">
                        {module.lessons.map((lesson, lIdx) => (
                          <div
                            key={lIdx}
                            className="flex items-center gap-3 text-slate-500 text-sm pl-12 py-1"
                          >
                            <PlayCircle size={14} className="text-teal-400" />
                            <span>{lesson}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Enrollment Card */}
          <div className="lg:col-span-1 border-1 border-slate-200">
            <div className="sticky top-10 bg-white rounded-sm p-8 border border-slate-100 shadow-xl shadow-slate-50">
              <div className="h-70 bg-slate-50 rounded-[30px] flex items-center justify-center text-slate-200 mb-8">
                <BookOpen size={80} />
              </div>

              <div className="flex justify-between items-end mb-8">
                <div>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">
                    Exchange Price
                  </p>
                  <p className="text-xl font-black text-slate-900">1 Credit</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-teal-600">Instructor</p>
                  <p className="text-slate-800 font-medium">
                    {course.instructor?.name}
                  </p>
                </div>
              </div>

              <button
                onClick={handleEnrollClick}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-2xl font-bold text-sm transition-all shadow-sm shadow-teal-200 active:scale-95"
              >
                Enroll Now
              </button>

              <p className="text-center text-slate-400 text-xs mt-6">
                Enrollment gives you lifetime access to this course material.
              </p>
            </div>
          </div>
        </main>
      </div>

      <Footer />

      {/* Modals */}
      <RegisterPromptModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
      />
      <EnrollmentConfirmModal
        isOpen={isEnrollModalOpen}
        onClose={() => setIsEnrollModalOpen(false)}
        onConfirm={processEnrollment}
        courseTitle={course.title}
        userCredits={user?.credits || 0}
      />
    </div>
  );
};

export default CourseDetail;
