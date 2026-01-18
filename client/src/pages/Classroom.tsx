import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import {
  Play,
  CheckCircle,
  ChevronLeft,
  Loader2,
} from "lucide-react";
import Footer from "../components/Footer";

const Classroom = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState<any>(null);
  const [activeLesson, setActiveLesson] = useState(0);
  const [isCompleting, setIsCompleting] = useState(false);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await api.get(`/courses/${id}`);
        setCourse(res.data);
      } catch (err) {
        console.error("Failed to fetch course content", err);
        navigate("/dashboard");
      }
    };
    fetchContent();
  }, [id, navigate]);

  // Calculate progress based on active lesson
  const totalLessons = course?.curriculum?.reduce((acc: number, mod: any) => acc + mod.lessons.length, 0) || 1;
  const progressPercentage = Math.round(((activeLesson + 1) / totalLessons) * 100);

  const handleCompleteCourse = async () => {
    try {
      setIsCompleting(true);
      // Calls the logic that moves course to 'completedCourses' and rewards Mentor +2 credits
      await api.post(`/courses/complete/${id}`);
      
      alert("Congratulations! You've finished the course and the mentor has been rewarded.");
      
      // Redirect to dashboard where the course will now appear in "Finished Lessons"
      navigate("/dashboard");
    } catch (err: any) {
      alert(err.response?.data?.message || "Error completing course");
    } finally {
      setIsCompleting(false);
    }
  };

  if (!course) return null;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* 1. HEADER: Progress & Nav */}
      <header className="bg-slate-900 text-white py-4 px-6 h-20 flex justify-between items-center sticky top-0 z-50">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 hover:text-teal-400 transition-colors font-medium"
        >
          <ChevronLeft size={20} />
          <span className="hidden sm:inline">Back to Dashboard</span>
        </button>
        
        <h1 className="hidden md:block font-bold text-base truncate max-w-md">
          {course.title}
        </h1>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] uppercase text-slate-400 font-bold tracking-widest">Your Progress</p>
            <p className="text-xs font-bold text-teal-400">{progressPercentage}% Complete</p>
          </div>
          <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="bg-teal-500 h-full transition-all duration-500" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      </header>

      {/* 2. MAIN CONTENT AREA */}
      <div className="flex flex-col lg:flex-row flex-grow overflow-hidden">
        
        {/* LEFT COLUMN: Video Player & Info */}
        <div className="flex-grow flex flex-col bg-black">
          {/* Video Placeholder */}
          <div className="aspect-video w-full flex items-center justify-center relative group bg-slate-950">
            <div className="text-center text-slate-600">
              <Play size={80} className="mx-auto mb-4 opacity-20 group-hover:opacity-40 transition-opacity" />
              <p className="text-sm font-medium">
                Streaming: {course.curriculum?.[0]?.lessons[activeLesson] || "Module Lesson"}
              </p>
            </div>

            {/* Content Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-black via-black/60 to-transparent">
              <span className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-2 block">
                Lesson {activeLesson + 1}
              </span>
              <h2 className="text-2xl font-bold text-white mb-2">
                {course.curriculum?.[0]?.lessons[activeLesson] || "Introduction"}
              </h2>
              <p className="text-slate-300 text-sm max-w-2xl">
                In this session, we deep dive into the core concepts of {course.category}. 
                Follow along with the instructor and complete the exercises mentioned.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Sidebar Curriculum */}
        <aside className="w-full lg:w-[400px] border-l border-slate-100 flex flex-col bg-slate-50 h-[600px] lg:h-auto">
          <div className="p-6 border-b border-slate-200 bg-white">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              Course Curriculum
            </h3>
          </div>

          {/* Scrollable Lesson List */}
          <div className="flex-grow overflow-y-auto divide-y divide-slate-100">
            {course.curriculum?.map((module: any, mIdx: number) => (
              <div key={mIdx}>
                <div className="bg-slate-200/50 px-6 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  {module.title}
                </div>
                {module.lessons.map((lesson: string, lIdx: number) => (
                  <button
                    key={lIdx}
                    onClick={() => setActiveLesson(lIdx)}
                    className={`w-full flex items-center gap-4 px-6 py-5 transition-all text-left border-l-4 ${
                      activeLesson === lIdx
                        ? "bg-white border-teal-600 shadow-sm"
                        : "border-transparent hover:bg-white/50"
                    }`}
                  >
                    <div className={activeLesson === lIdx ? "text-teal-600" : "text-slate-300"}>
                      {activeLesson > lIdx ? <CheckCircle size={18} /> : <Play size={18} />}
                    </div>
                    <span className={`text-sm font-semibold ${activeLesson === lIdx ? "text-slate-900" : "text-slate-500"}`}>
                      {lesson}
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </div>

          {/* 3. PINNED BOTTOM ACTION: Mark as Complete */}
          <div className="p-6 bg-white border-t border-slate-200 border-b-1 shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
            <button
              onClick={handleCompleteCourse}
              disabled={isCompleting}
              className="w-full bg-teal-500 hover:bg-teal-600 disabled:bg-slate-300 text-white py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-3 shadow-lg shadow-teal-100 active:scale-[0.98]"
            >
              {isCompleting ? <Loader2 className="animate-spin" size={20} /> : <CheckCircle size={20} />}
              Mark Course as Complete
            </button>
            <p className="text-[10px] text-center text-slate-400 mt-4 leading-relaxed px-2">
              Verifying completion sends <span className="text-teal-600 font-bold">2 Credits</span> to the mentor's wallet.
            </p>
          </div>
        </aside>
      </div>
      
      <Footer />
    </div>
  );
};

export default Classroom;