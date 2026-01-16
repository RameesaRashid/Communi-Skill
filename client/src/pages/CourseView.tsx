import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext"; // Import useAuth to refresh credits
import type { Course } from "../types";
import {
  ChevronLeft,
  PlayCircle,
  FileText,
  CheckCircle,
  Loader2,
} from "lucide-react";

const CourseView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { refreshUser } = useAuth(); // Hook into the global credit state
  const [course, setCourse] = useState<Course | null>(null);
  const [completing, setCompleting] = useState(false); // UI state for the button

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await api.get(`/courses/${id}`);
        setCourse(res.data);
      } catch {
        navigate("/dashboard");
      }
    };
    fetchCourse();
  }, [id, navigate]);

  // The missing function to trigger credit rewards
  const handleComplete = async () => {
    setCompleting(true);
    try {
      // 1. Tell backend the course is finished
      await api.post(`/courses/complete/${id}`);

      // 2. Refresh local user state so Navbar shows updated credits
      await refreshUser();

      alert("Skill Mastered! You've successfully completed the course.");
      navigate("/dashboard");
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "An unknown error occurred";
      alert(errorMessage);
    } finally {
      setCompleting(false);
    }
  };

  if (!course)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Loader2 className="animate-spin text-indigo-600" size={40} />
        <p className="text-slate-500 font-bold">Opening Classroom...</p>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 animate-in fade-in duration-500">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 mb-6 font-bold hover:text-indigo-600 transition-colors"
      >
        <ChevronLeft size={16} /> Back to Dashboard
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2">
          <div className="bg-slate-900 aspect-video rounded-3xl mb-6 flex items-center justify-center text-white border-8 border-slate-800 shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-indigo-600/10 group-hover:bg-transparent transition-colors" />
            <div className="text-center z-10">
              <PlayCircle
                size={80}
                className="mx-auto mb-4 text-indigo-400 opacity-80 group-hover:scale-110 transition-transform"
              />
              <p className="text-slate-400 font-medium">
                Ready to start: {course.title}
              </p>
            </div>
          </div>
          <h1 className="text-4xl font-black text-slate-900 mb-4">
            {course.title}
          </h1>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 mb-8">
            <h2 className="font-bold text-slate-800 mb-2">About this Skill</h2>
            <p className="text-slate-600 leading-relaxed">
              {course.description}
            </p>
          </div>
        </div>

        {/* Sidebar Curriculum */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xl shadow-slate-200/50 h-fit sticky top-24">
          <h3 className="font-black text-lg mb-6 flex items-center gap-2 text-slate-800">
            <FileText size={20} className="text-indigo-600" /> Course Content
          </h3>
          <div className="space-y-3">
            {[1, 2, 3].map((lesson) => (
              <div
                key={lesson}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-indigo-50 transition-all cursor-pointer group border border-transparent hover:border-indigo-100"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-xs font-bold shadow-sm group-hover:text-indigo-600 transition-colors">
                    0{lesson}
                  </div>
                  <span className="font-bold text-slate-700 text-sm group-hover:text-indigo-700">
                    Module {lesson}
                  </span>
                </div>
                <CheckCircle size={18} className="text-slate-300" />
              </div>
            ))}
          </div>

          <button
            onClick={handleComplete}
            disabled={completing}
            className={`w-full mt-10 py-4 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-2 shadow-lg ${
              completing
                ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                : "bg-green-500 text-white hover:bg-green-600 shadow-green-200 hover:shadow-green-300 active:scale-95"
            }`}
          >
            {completing ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                <CheckCircle size={22} /> Mark as Completed
              </>
            )}
          </button>
          <p className="text-[10px] text-center text-slate-400 mt-4 uppercase font-bold tracking-widest">
            Complete to release mentor credits
          </p>
        </div>
      </div>
    </div>
  );
};

export default CourseView;
