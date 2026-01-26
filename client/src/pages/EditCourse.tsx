import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axiosInstance";
import {
  ChevronLeft,
  Save,
  Plus,
  Trash2,
  Loader2,
  Image as ImageIcon,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const EditCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const lessonsEndRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    thumbnail: "", // Added thumbnail field
  });

  const [lessons, setLessons] = useState<any[]>([]);

  // 1. Fetch existing data on load
  useEffect(() => {
    const fetchCourse = async () => {
      console.log("Effect running. User status:", !!user);

      if (!user?._id) {
        console.log("Waiting for user session...");
        return;
      }

      try {
        console.log("Fetching course with ID:", id);
        const res = await api.get(`/courses/${id}`);

        const { title, description, category, lessons, instructor, thumbnail } =
          res.data;

        // Normalize IDs
        const instructorId = (instructor?._id || instructor).toString();
        const currentUserId = user._id.toString();

        console.log("Comparing IDs:", { instructorId, currentUserId });

        if (instructorId !== currentUserId) {
          alert("You do not have permission to edit this course.");
          return navigate("/dashboard");
        }

        setFormData({
          title: title || "",
          description: description || "",
          category: category || "Programming",
          thumbnail: thumbnail || "", // Initialize thumbnail
        });
        setLessons(lessons || []);
        setLoading(false);
      } catch (err) {
        console.error("Fetch Error:", err);
        setLoading(false);
        navigate("/dashboard");
      }
    };

    fetchCourse();
  }, [id, user?._id, navigate]);

  const addLessonField = () => {
    setLessons([...lessons, { title: "", videoUrl: "", content: "" }]);
    setTimeout(
      () => lessonsEndRef.current?.scrollIntoView({ behavior: "smooth" }),
      100
    );
  };

  const removeLessonField = (index: number) => {
    if (lessons.length === 1) return;
    setLessons(lessons.filter((_, i) => i !== index));
  };

  const handleLessonChange = (index: number, field: string, value: string) => {
    const updatedLessons = [...lessons];
    updatedLessons[index] = { ...updatedLessons[index], [field]: value };
    setLessons(updatedLessons);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Saving this data:", { ...formData, lessons }); // CHECK THIS IN CONSOLE
    setSaving(true);
    try {
      await api.put(`/courses/${id}`, { ...formData, lessons });
      alert("Course updated successfully!");
      navigate("/dashboard");
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to update course");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (
      window.confirm(
        "Are you sure you want to delete this course? This action cannot be undone."
      )
    ) {
      try {
        await api.delete(`/courses/${id}`);
        alert("Course deleted.");
        navigate("/dashboard");
      } catch {
        alert("Failed to delete course.");
      }
    }
  };

  const handleUpload = () => {
    const cloud = (window as any).cloudinary;

    if (!cloud) {
      // Attempt to manually trigger a reload or alert the user about ad-blockers
      alert(
        "The upload widget could not be reached. Please disable any Ad-Blockers and refresh the page."
      );
      return;
    }

    try {
      const widget = cloud.createUploadWidget(
        {
          cloudName: "dpltxkcur",
          uploadPreset: "commuskill_preset",
          sources: ["local", "url", "camera"],
          multiple: false,
          cropping: true,
          croppingAspectRatio: 1.77,
          theme: "minimal",
        },
        (error: any, result: any) => {
          if (!error && result && result.event === "success") {
            setFormData((prev) => ({
              ...prev,
              thumbnail: result.info.secure_url,
            }));
          }
        }
      );
      widget.open();
    } catch (err) {
      console.error("Widget Error:", err);
    }
  };

  // useEffect(() => {
  //   const existingScript = document.getElementById("cloudinary-widget-script");

  //   if (!existingScript) {
  //     const script = document.createElement("script");
  //     script.src = "https://upload-widget.cloudinary.com/global/all.js";
  //     script.id = "cloudinary-widget-script";
  //     script.crossOrigin = "anonymous"; // Add this line!
  //     script.async = true;
  //     document.body.appendChild(script);
  //   }
  // }, []);

  if (loading)
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="animate-spin text-teal-600" size={40} />
      </div>
    );

  return (
    <div className="max-w-full mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-teal-600 mb-6 font-bold text-sm"
      >
        <ChevronLeft size={16} /> Cancel Edits
      </button>

      <div className="bg-slate-50 rounded-sm border-1 border-slate-200 overflow-hidden px-10">
        <div className="pt-10 flex justify-end">
          <button
            type="button"
            onClick={handleDelete}
            className="flex items-center gap-2 border border-gray-300 py-2 px-4 rounded-full text-red-500 hover:bg-red-50 font-bold text-xs cursor-pointer transition-colors"
          >
            <Trash2 size={14} /> Delete Course
          </button>
        </div>
        <div className="px-8 pb-8 text-black">
          <div className="flex items-center gap-3 mb-2">
            <span className="uppercase tracking-widest text-[10px] font-black opacity-80">
              Editor Mode
            </span>
          </div>
          <h1 className="text-3xl font-black border-b-1 border-gray-200 pb-4">
            Edit Your Course
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="px-8 pt-2 pb-10 space-y-10">
          {/* Basic Info Section */}
          <div className="space-y-6">
            <h2 className="text-xl font-black text-slate-800">
              1. Update Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-black text-slate-700 uppercase tracking-wide mb-2">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-teal-500 outline-none"
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>

              <div className="md:col-span-2 space-y-4">
                <label className="block text-sm font-black text-slate-700 uppercase tracking-wide">
                  Course Thumbnail
                </label>

                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  {/* Preview */}
                  <div className="aspect-video w-64 rounded-xl overflow-hidden border-2 border-slate-200 bg-slate-100">
                    <img
                      src={
                        formData.thumbnail ||
                        "https://placehold.co/600x400?text=No+Image"
                      }
                      alt="Course Thumbnail"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://placehold.co/600x400?text=Invalid+Image";
                      }}
                    />
                  </div>

                  <div className="flex flex-col gap-2 w-full">
                    <button
                      type="button"
                      onClick={handleUpload}
                      className="bg-white border-2 border-teal-600 text-teal-600 px-6 py-3 rounded-xl font-bold hover:bg-teal-50 transition-all"
                    >
                      Upload from Device
                    </button>
                    <p className="text-xs text-slate-400">
                      Or paste a direct image URL below:
                    </p>
                    <input
                      type="url"
                      placeholder="https://example.com/image.jpg"
                      value={formData.thumbnail}
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-teal-500 outline-none"
                      onChange={(e) =>
                        setFormData({ ...formData, thumbnail: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-black text-slate-700 uppercase tracking-wide mb-2">
                  Category
                </label>
                <select
                  required
                  value={formData.category}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-teal-500 outline-none appearance-none bg-white"
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                >
                  <option value="Programming">Programming</option>
                  <option value="Design">Design</option>
                  <option value="Cooking">Cooking</option>
                  <option value="Music">Music</option>
                  <option value="Business">Business</option>
                </select>
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Lessons Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-slate-800">
                2. Manage Curriculum
              </h2>
              <button
                type="button"
                onClick={addLessonField}
                className="bg-teal-50 text-teal-600 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2"
              >
                <Plus size={16} /> Add Lesson
              </button>
            </div>

            <div className="space-y-4">
              {lessons.map((lesson, index) => (
                <div
                  key={index}
                  className="bg-slate-50 p-6 rounded-2xl border border-slate-200 relative"
                >
                  <button
                    type="button"
                    onClick={() => removeLessonField(index)}
                    className="absolute top-4 right-4 text-slate-300 hover:text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <input
                        placeholder="Lesson Title"
                        required
                        className="w-full px-4 py-2 rounded-lg border border-slate-200"
                        value={lesson.title}
                        onChange={(e) =>
                          handleLessonChange(index, "title", e.target.value)
                        }
                      />
                    </div>
                    <input
                      placeholder="Video URL"
                      className="w-full px-4 py-2 rounded-lg border border-slate-200"
                      value={lesson.videoUrl}
                      onChange={(e) =>
                        handleLessonChange(index, "videoUrl", e.target.value)
                      }
                    />
                    <textarea
                      placeholder="Content"
                      rows={2}
                      className="w-full px-4 py-2 rounded-lg border border-slate-200 md:col-span-2"
                      value={lesson.content}
                      onChange={(e) =>
                        handleLessonChange(index, "content", e.target.value)
                      }
                    />
                  </div>
                </div>
              ))}
              <div ref={lessonsEndRef} />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-65 shadow-sm bg-teal-600 text-white py-4 rounded-full font-black text-sm hover:bg-teal-700 transition-all flex items-center justify-center gap-2"
          >
            {saving ? (
              "Saving Changes..."
            ) : (
              <>
                <Save size={18} /> Update Course Content
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditCourse;
