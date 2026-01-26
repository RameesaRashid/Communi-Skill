import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import {
  Play,
  CheckCircle,
  ChevronLeft,
  Loader2,
  Video,
  FileText,
  Clock,
  BookOpen,
} from "lucide-react";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";
import confetti from "canvas-confetti";

const Classroom = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { loading: authLoading } = useAuth();

  const [course, setCourse] = useState<any>(null);
  const [activeLesson, setActiveLesson] = useState(0);
  const [isCompleting, setIsCompleting] = useState(false);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await api.get(`/courses/${id}`);
        setCourse(res.data);
      } catch {
        toast.error("Access Denied: Please enroll first");
        navigate("/dashboard");
      }
    };
    fetchContent();
  }, [id, navigate]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeLesson]);

  const getEmbedUrl = (url: string) => {
    if (!url) return null;
    let videoId = "";
    if (url.includes("v=")) {
      videoId = url.split("v=")[1].split("&")[0];
    } else if (url.includes("youtu.be/")) {
      videoId = url.split("youtu.be/")[1].split("?")[0];
    } else if (url.includes("embed/")) {
      return url;
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1` : url;
  };

  const totalLessons = course?.lessons?.length || 0;
  const progressPercentage =
    totalLessons > 0
      ? Math.round(((activeLesson + 1) / totalLessons) * 100)
      : 0;

  const handleCompleteCourse = async () => {
    try {
      setIsCompleting(true);
      await api.post(`/courses/complete/${id}`);

      const duration = 4 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function () {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);

        const particleCount = 50 * (timeLeft / duration);
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        });
      }, 250);

      toast.success("Skill Mastered! You've earned your badge. 🎉", {
        duration: 5000,
        style: {
          borderRadius: "20px",
          background: "#0f172a",
          color: "#fff",
          padding: "20px",
          fontWeight: "bold",
        },
      });

      setTimeout(() => navigate("/dashboard"), 3500);
      
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Error completing course");
    } finally {
      setIsCompleting(false);
    }
  };

  if (authLoading || !course)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <Loader2 className="animate-spin text-teal-600 mb-4" size={48} />
        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs animate-pulse">Syncing your classroom...</p>
      </div>
    );

  const currentLesson = course.lessons?.[activeLesson] || null;

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* HEADER: Dynamic Progress */}
      <header className="bg-slate-950 text-white py-4 px-6 h-20 flex justify-between items-center sticky top-20 z-50 border-b border-white/5 shadow-xl">
        <button
          onClick={() => navigate("/dashboard")}
          className="cursor-pointer group flex items-center gap-3 hover:text-teal-400 transition-all font-bold text-sm"
        >
          <div className="p-2 rounded-xl group-hover:bg-teal-500/20 transition-colors">
            <ChevronLeft size={18} />
          </div>
          <span className="hidden sm:inline">Exit Classroom</span>
        </button>

        <div className="hidden lg:flex flex-col items-center max-w-md">
          <p className="text-[10px] uppercase text-teal-500 font-black tracking-[0.2em] mb-1">Current Course</p>
          <h1 className="font-bold text-sm truncate w-full text-center text-slate-200">
            {course.title}
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right hidden md:block">
            <p className="text-[10px] uppercase text-slate-500 font-black tracking-widest">Mastery</p>
            <p className="text-sm font-black text-teal-400">{progressPercentage}%</p>
          </div>
          <div className="w-24 md:w-32 h-2.5 bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/5">
            <div
              className="bg-gradient-to-r from-teal-600 to-teal-400 h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <div className="flex flex-col lg:flex-row flex-grow">
        
        {/* LEFT: Video & Reading Material */}
        <div className="flex-grow flex flex-col bg-slate-50 overflow-y-auto custom-scrollbar">
          {/* Video Theater Box */}
          <div className="w-full bg-slate-950 p-0 md:p-6 lg:p-10">
            <div className="max-w-5xl mx-auto aspect-video w-full bg-black rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] overflow-hidden border border-white/5 relative group">
              {currentLesson?.videoUrl ? (
                <iframe
                  src={getEmbedUrl(currentLesson.videoUrl) ?? undefined }
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 text-slate-600">
                  <Video size={64} className="mb-4 opacity-20" />
                  <p className="font-bold uppercase tracking-widest text-xs">Conceptual Module: No Video</p>
                </div>
              )}
            </div>
          </div>

          {/* Lesson Content */}
          <div className="max-w-5xl mx-auto w-full p-8 md:p-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-teal-100 text-teal-700 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                Module {activeLesson + 1}
              </div>
              <div className="flex items-center gap-1 text-slate-400 text-xs font-bold">
                <Clock size={14} />
                <span>Est. 15 mins</span>
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 leading-tight">
              {currentLesson?.title || "Untitled Lesson"}
            </h2>

            <div className="bg-white rounded-[3px] p-8 md:p-10 border border-slate-200 mb-12">
              <div className="flex items-center gap-3 mb-8 border-b border-slate-50 pb-6">
                <div className="w-10 h-10 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600">
                  <FileText size={20} />
                </div>
                <h3 className="font-black text-slate-800 uppercase tracking-wide text-sm">Learning Materials</h3>
              </div>

              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed text-lg">
                {currentLesson?.content ? (
                  <p className="whitespace-pre-wrap">{currentLesson.content}</p>
                ) : (
                  <div className="flex flex-col items-center py-10 text-slate-400">
                    <BookOpen size={40} className="mb-4 opacity-10" />
                    <p className="italic text-sm">Watch the video above to complete this module.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Modern Sidebar Curriculum */}
        <aside className="w-full lg:w-[420px] bg-white border-l border-slate-100 flex flex-col h-[500px] lg:h-[calc(100vh-80px)] sticky top-40">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white/80 backdrop-blur-md">
            <h3 className="font-black text-slate-900 uppercase tracking-tighter text-base">Course Content</h3>
            <span className="bg-slate-900 text-white text-[10px] font-black px-2 py-1 rounded-md">
              {totalLessons} UNITS
            </span>
          </div>

          <div className="flex-grow overflow-y-auto divide-y divide-slate-50 custom-scrollbar">
            {course.lessons?.map((lesson: any, lIdx: number) => (
              <button
                key={lIdx}
                onClick={() => setActiveLesson(lIdx)}
                className={`w-full flex items-center gap-4 px-6 py-6 transition-all text-left group relative ${
                  activeLesson === lIdx
                    ? "bg-teal-50/50"
                    : "hover:bg-slate-50"
                }`}
              >
                {activeLesson === lIdx && (
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-teal-600 shadow-[2px_0_10px_rgba(20,184,166,0.3)]" />
                )}
                
                <div className={`shrink-0 w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs transition-all ${
                  activeLesson === lIdx 
                    ? "bg-teal-600 text-white scale-110" 
                    : activeLesson > lIdx 
                      ? "bg-teal-100 text-teal-600" 
                      : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"
                }`}>
                  {activeLesson > lIdx ? <CheckCircle size={16} /> : lIdx + 1}
                </div>

                <div className="flex flex-col overflow-hidden">
                  <span className={`text-sm font-black truncate leading-tight ${
                    activeLesson === lIdx ? "text-teal-900" : "text-slate-700"
                  }`}>
                    {lesson.title}
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[9px] uppercase font-bold text-slate-400 tracking-widest">
                      {lesson.videoUrl ? "Video session" : "Reading unit"}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* SIDEBAR FOOTER ACTION */}
          <div className="p-8 bg-white border-t border-slate-100">
            {activeLesson < totalLessons - 1 ? (
              <button
                onClick={() => setActiveLesson((prev) => prev + 1)}
                className="w-full bg-slate-900 hover:bg-teal-600 text-white py-5 rounded-[22px] font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 shadow-xl hover:shadow-teal-500/20 active:scale-95"
              >
                Next Module <Play size={14} fill="currentColor" />
              </button>
            ) : (
              <button
                onClick={handleCompleteCourse}
                disabled={isCompleting}
                className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-slate-200 text-white py-5 rounded-[22px] font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 shadow-xl shadow-teal-500/30 active:scale-95"
              >
                {isCompleting ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : (
                  <CheckCircle size={18} />
                )}
                Claim Mastery
              </button>
            )}
            <p className="text-[9px] text-center text-slate-400 mt-5 font-bold uppercase tracking-tight">
              Review completed? Finish to release credits.
            </p>
          </div>
        </aside>
      </div>

      <Footer />
    </div>
  );
};

export default Classroom;