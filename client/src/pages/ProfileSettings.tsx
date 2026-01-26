import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axiosInstance";
import {
  User,
  Settings,
  Save,
  Plus,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";

const ProfileSettings = () => {
  const { user, login } = useAuth(); // To update local state after saving
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    skillsToTeach: [] as { skillName: string; proficiency: string }[],
    skillsToLearn: [] as string[],
  });

  const [newLearnSkill, setNewLearnSkill] = useState("");

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        skillsToTeach: user.skillsToTeach || [],
        skillsToLearn: user.skillsToLearn || [],
      });
    }
  }, [user]);

  const handleAddTeachSkill = () => {
    setFormData({
      ...formData,
      skillsToTeach: [
        ...formData.skillsToTeach,
        { skillName: "", proficiency: "Beginner" },
      ],
    });
  };

  const handleRemoveTeachSkill = (index: number) => {
    const updated = formData.skillsToTeach.filter((_, i) => i !== index);
    setFormData({ ...formData, skillsToTeach: updated });
  };

  const handleUpdateTeachSkill = (
    index: number,
    field: string,
    value: string
  ) => {
    const updated = [...formData.skillsToTeach];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, skillsToTeach: updated });
  };

  const handleAddLearnSkill = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && newLearnSkill.trim()) {
      e.preventDefault();
      if (!formData.skillsToLearn.includes(newLearnSkill.trim())) {
        setFormData({
          ...formData,
          skillsToLearn: [...formData.skillsToLearn, newLearnSkill.trim()],
        });
      }
      setNewLearnSkill("");
    }
  };

  const handleRemoveLearnSkill = (skill: string) => {
    setFormData({
      ...formData,
      skillsToLearn: formData.skillsToLearn.filter((s) => s !== skill),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const res = await api.put("/auth/update-profile", formData);
      toast.success("Profile Updated!", {
        style: {
          border: "1px solid #10b981",
          padding: "16px",
          color: "#10b981",
        },
      });
      // Update the context/local storage so the UI reflects changes immediately
      login(res.data.token, res.data.user);
      setMessage({ type: "success", text: "Profile updated successfully!" });
    } catch {
      setMessage({ type: "error", text: "Failed to update profile." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-slate-900 rounded-full text-white shadow-lg">
          <Settings size={26} />
        </div>
        <div>
          <h1 className="text-3xl font-black text-slate-900">
            Profile Settings
          </h1>
          <p className="text-slate-500 font-medium">
            Update your identity and expertise
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Info */}
        <div className="bg-white p-8 rounded-lg border border-slate-300">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <User size={20} className="text-teal-600" /> Basic Information
          </h2>
          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-bold text-slate-700 ml-1">
                Full Name
              </span>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="mt-1 w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                placeholder="Your Name"
              />
            </label>
          </div>
        </div>

        {/* Skills to Teach */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-300">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 size={20} className="text-teal-600" /> Skills I Can
              Teach
            </h2>
            <button
              type="button"
              onClick={handleAddTeachSkill}
              className="flex items-center gap-2 text-teal-600 font-bold text-sm hover:bg-teal-50 px-4 py-2 rounded-xl transition-all"
            >
              <Plus size={18} /> Add Skill
            </button>
          </div>

          <div className="space-y-3">
            {formData.skillsToTeach.map((skill, index) => (
              <div
                key={index}
                className="flex gap-3 items-center animate-in fade-in slide-in-from-top-2"
              >
                <input
                  type="text"
                  placeholder="Skill (e.g. React)"
                  value={skill.skillName}
                  onChange={(e) =>
                    handleUpdateTeachSkill(index, "skillName", e.target.value)
                  }
                  className="flex-grow p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-teal-500"
                />
                <select
                  value={skill.proficiency}
                  onChange={(e) =>
                    handleUpdateTeachSkill(index, "proficiency", e.target.value)
                  }
                  className="p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-teal-500 font-medium"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Expert</option>
                </select>
                <button
                  type="button"
                  onClick={() => handleRemoveTeachSkill(index)}
                  className="p-3 text-slate-400 hover:text-red-500 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Skills to Learn */}
        <div className="bg-white p-8 rounded-sm border border-slate-300">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <AlertCircle size={20} className="text-teal-600" /> Skills I Want to
            Learn
          </h2>
          <input
            type="text"
            placeholder="Type a skill and press Enter..."
            value={newLearnSkill}
            onChange={(e) => setNewLearnSkill(e.target.value)}
            onKeyDown={handleAddLearnSkill}
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl mb-4 outline-none focus:border-teal-500"
          />
          <div className="flex flex-wrap gap-2">
            {formData.skillsToLearn.map((skill) => (
              <span
                key={skill}
                className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => handleRemoveLearnSkill(skill)}
                  className="hover:text-teal-400"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-4">
          {message && (
            <div
              className={`p-4 rounded-2xl flex items-center gap-3 font-bold ${
                message.type === "success"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {message.type === "success" ? (
                <CheckCircle2 size={20} />
              ) : (
                <AlertCircle size={20} />
              )}
              {message.text}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-5 bg-teal-600 text-white rounded-[2rem] font-black text-lg hover:bg-teal-700 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Save size={24} />
            )}
            Save Profile Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileSettings;
