import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axiosInstance";
import {
  BookOpen,
  Award,
  PlusCircle,
  Layout,
  ArrowRight,
  PlayCircle,
} from "lucide-react";
import type { Course } from "../types";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"learner" | "mentor">("learner");
  const [myCourses, setMyCourses] = useState<Course[]>([]);
  const [teachingCourses, setTeachingCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const res = await api.get("/users/dashboard-stats");
        setMyCourses(res.data.enrolled || []);
        setTeachingCourses(res.data.teaching || []);
      } catch (err) {
        console.error("Failed to fetch dashboard data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
        <p className="text-gray-500 font-medium">Loading your ecosystem...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 animate-in fade-in duration-500">
      {/* Welcome Header */}
      <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Welcome back, <span className="text-indigo-600">{user?.name}</span>!
          </h1>
          <p className="text-lg text-slate-500 mt-2">
            Manage your learning and teaching from one place.
          </p>
        </div>

        {/* Credit Widget */}
        <div className="bg-white border-2 border-indigo-50 rounded-2xl p-5 shadow-xl shadow-indigo-100/50 flex items-center gap-5 transition-transform hover:scale-105">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-xl text-white shadow-lg shadow-indigo-200">
            <Award size={28} />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-[0.2em]">
              Available Balance
            </p>
            <p className="text-2xl font-black text-slate-800">
              {user?.credits} <span className="text-indigo-600">Credits</span>
            </p>
          </div>
        </div>
      </header>

      {/* Modern Tabs */}
      <div className="flex gap-8 border-b border-slate-200 mb-10">
        <button
          onClick={() => setActiveTab("learner")}
          className={`group flex items-center gap-2 pb-4 px-2 font-bold text-sm uppercase tracking-wider transition-all relative ${
            activeTab === "learner"
              ? "text-indigo-600"
              : "text-slate-400 hover:text-slate-600"
          }`}
        >
          <BookOpen size={18} />
          My Learning Portal
          {activeTab === "learner" && (
            <div className="absolute bottom-0 left-0 w-full h-1 bg-indigo-600 rounded-t-full animate-in slide-in-from-left-2" />
          )}
        </button>
        <button
          onClick={() => setActiveTab("mentor")}
          className={`group flex items-center gap-2 pb-4 px-2 font-bold text-sm uppercase tracking-wider transition-all relative ${
            activeTab === "mentor"
              ? "text-indigo-600"
              : "text-slate-400 hover:text-slate-600"
          }`}
        >
          <Layout size={18} />
          Mentor Studio
          {activeTab === "mentor" && (
            <div className="absolute bottom-0 left-0 w-full h-1 bg-indigo-600 rounded-t-full animate-in slide-in-from-left-2" />
          )}
        </button>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {activeTab === "learner" ? (
          <>
            {myCourses.length > 0 ? (
              myCourses.map((course) => (
                <div
                  key={course._id}
                  className="group bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">
                      {course.category}
                    </span>
                    <PlayCircle className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">
                    {course.title}
                  </h3>
                  <p className="text-slate-500 text-sm line-clamp-2 mb-6">
                    {course.description}
                  </p>
                  {/* <button className="w-full flex items-center justify-center gap-2 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-indigo-600 transition-colors">
                    Continue Learning <ArrowRight size={16} />
                  </button> */}
                  // Inside Dashboard.tsx
                  <Link
                    to={`/course/${course._id}`}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-indigo-600 transition-colors"
                  >
                    Continue Learning <ArrowRight size={16} />
                  </Link>
                </div>
              ))
            ) : (
              <div className="col-span-full border-4 border-dashed border-slate-100 rounded-3xl p-16 text-center">
                <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <BookOpen size={40} className="text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">
                  Your library is empty
                </h3>
                <p className="text-slate-500 mb-8 max-w-xs mx-auto">
                  Use your credits to unlock premium knowledge from the
                  community.
                </p>
                <button className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95">
                  Explore Courses
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            {/* Create New Course Trigger */}
            <Link
              to="/create-course"
              className="border-4 border-dashed border-indigo-100 rounded-2xl p-8 text-center flex flex-col items-center justify-center hover:bg-indigo-50/50 hover:border-indigo-300 transition-all group"
            >
              <button className="border-4 border-dashed border-indigo-100 rounded-2xl p-8 text-center flex flex-col items-center justify-center hover:bg-indigo-50/50 hover:border-indigo-300 transition-all group">
                <div className="bg-indigo-50 p-4 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                  <PlusCircle size={40} className="text-indigo-500" />
                </div>
                <p className="font-extrabold text-xl text-indigo-600">
                  Create Course
                </p>
                <p className="text-sm text-slate-400 mt-2">
                  Share your expertise and
                  <br />
                  earn{" "}
                  <span className="font-bold text-indigo-500">
                    2 Credits
                  </span>{" "}
                  per student.
                </p>
              </button>
            </Link>

            {/* Teaching Courses Map */}
            {teachingCourses.map((course) => (
              <div
                key={course._id}
                className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm"
              >
                <div className="flex justify-between items-center mb-4">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[10px] font-bold">
                      12+
                    </div>
                  </div>
                  <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
                    Active
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-1">
                  {course.title}
                </h3>
                <p className="text-xs text-slate-400 mb-4 tracking-tight">
                  Total Students Enrolled:{" "}
                  {course.enrolledStudents?.length || 0}
                </p>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-6">
                  <div className="h-full bg-indigo-500 w-2/3"></div>
                </div>
                <button className="text-sm font-bold text-indigo-600 hover:text-indigo-800">
                  Manage Course & Content →
                </button>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
