import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext";
import {
  Sparkles,
  ChevronLeft,
  Save,
  Plus,
  Trash2,
  BookOpen,
  Video,
  FileText,
} from "lucide-react";

const CreateCourse = () => {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const lessonsEndRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    thumbnail: "",
  });

  const [lessons, setLessons] = useState([
    { title: "", videoUrl: "", content: "" },
  ]);

  const scrollToBottom = () => {
    lessonsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const addLessonField = () => {
    setLessons([...lessons, { title: "", videoUrl: "", content: "" }]);
    // Timeout allows the new field to render before scrolling
    setTimeout(scrollToBottom, 100);
  };

  const removeLessonField = (index: number) => {
    if (lessons.length === 1) return; // Keep at least one lesson
    const updatedLessons = lessons.filter((_, i) => i !== index);
    setLessons(updatedLessons);
  };

  const handleLessonChange = (index: number, field: string, value: string) => {
    const updatedLessons = [...lessons];
    updatedLessons[index] = { ...updatedLessons[index], [field]: value };
    setLessons(updatedLessons);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Sending combined formData and lessons array
      await api.post("/courses/create", { ...formData, lessons });
      alert(
        "Course launched successfully with " + lessons.length + " lessons!"
      );
      await refreshUser();
      navigate("/dashboard");
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to create course");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-teal-600 mb-6 transition-colors font-bold text-sm"
      >
        <ChevronLeft size={16} /> Back to Studio
      </button>

      <div className="bg-white rounded-sm border border-slate-100 shadow-2xl shadow-teal-100/50 overflow-hidden">
        {/* Header */}
        <div className="bg-teal-600 p-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="text-teal-100" />
            <span className="uppercase tracking-widest text-[10px] font-extrabold opacity-80">
              Mentor Studio
            </span>
          </div>
          <h1 className="text-2xl font-black">Design Your Course</h1>
          <p className="text-teal-100 mt-2 text-sm">
            Share your expertise and earn 2 credits for every student taught.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-10">
          {/* Section 1: Basic Info */}
          <div className="space-y-6">
            <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
              <span className="bg-teal-100 text-teal-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">
                1
              </span>
              Basic Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-black text-slate-700 uppercase tracking-wide mb-2">
                  Course Title
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-teal-500 outline-none transition-all"
                  placeholder="e.g., Master React Patterns"
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-black text-slate-700 uppercase tracking-wide mb-2">
                  Category
                </label>
                <select
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-teal-500 outline-none transition-all appearance-none bg-white"
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                >
                  <option value="">Select a category</option>
                  <option value="Programming">Programming</option>
                  <option value="Design">Design</option>
                  <option value="Cooking">Cooking</option>
                  <option value="Music">Music</option>
                  <option value="Business">Business</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-black text-slate-700 uppercase tracking-wide mb-2">
                Description
              </label>
              <textarea
                required
                rows={3}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-teal-500 outline-none transition-all"
                placeholder="What will students learn?"
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Section 2: Lessons Content */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <span className="bg-teal-100 text-teal-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">
                  2
                </span>
                Curriculum (Lessons)
              </h2>
              <button
                type="button"
                onClick={addLessonField}
                className="flex items-center gap-2 bg-teal-50 text-teal-600 px-4 py-2 rounded-lg font-bold hover:bg-teal-100 transition-all text-sm"
              >
                <Plus size={16} /> Add New Lesson
              </button>
            </div>

            <div className="space-y-4">
              {lessons.map((lesson, index) => (
                <div
                  key={index}
                  className="group relative bg-slate-50 p-6 rounded-2xl border-2 border-transparent hover:border-teal-200 transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-black text-teal-600 uppercase">
                      Lesson {index + 1}
                    </span>
                    {lessons.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeLessonField(index)}
                        className="text-slate-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <div className="flex items-center gap-2 mb-2 text-slate-600 font-bold text-xs uppercase">
                        <BookOpen size={14} /> Lesson Title
                      </div>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:border-teal-500"
                        placeholder="e.g., Introduction to Hooks"
                        value={lesson.title}
                        onChange={(e) =>
                          handleLessonChange(index, "title", e.target.value)
                        }
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2 text-slate-600 font-bold text-xs uppercase">
                        <Video size={14} /> Video Link (YouTube/Vimeo)
                      </div>
                      <input
                        type="url"
                        className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:border-teal-500"
                        placeholder="https://..."
                        value={lesson.videoUrl}
                        onChange={(e) =>
                          handleLessonChange(index, "videoUrl", e.target.value)
                        }
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold tracking-wide mb-2 text-slate-600 uppercase">
                        Course Thumbnail URL
                      </label>
                      <input
                        type="url"
                        placeholder="https://example.com/image.jpg"
                        value={formData.thumbnail}
                        className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-teal-500 outline-none"
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            thumbnail: e.target.value,
                          })
                        }
                      />
                      <p className="text-[10px] text-slate-400 mt-1 italic">
                        Pro tip: Use high-quality landscape images for better
                        engagement.
                      </p>
                    </div>

                    <div className="md:col-span-2">
                      <div className="flex items-center gap-2 mb-2 text-slate-600 font-bold text-xs uppercase">
                        <FileText size={14} /> Lesson Text / Instructions
                      </div>
                      <textarea
                        rows={2}
                        className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none focus:border-teal-500"
                        placeholder="Explain the lesson concepts..."
                        value={lesson.content}
                        onChange={(e) =>
                          handleLessonChange(index, "content", e.target.value)
                        }
                      />
                    </div>
                  </div>
                </div>
              ))}
              <div ref={lessonsEndRef} />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="cursor-pointer w-60 ml-235 bg-teal-600 text-white py-5 rounded-2xl font-black text-xs hover:bg-teal-600 transition-all flex items-center justify-center gap-2 shadow-xl hover:shadow-teal-200 disabled:opacity-50"
          >
            {loading ? (
              "Launching Skill..."
            ) : (
              <>
                <Save size={18} /> Launch & Publish Course
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateCourse;
