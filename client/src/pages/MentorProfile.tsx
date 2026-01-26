import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axiosInstance";
import type { User, Course } from "../types";
import {
  Mail,
  BookOpen,
  Award,
  User as UserIcon,
  Loader2,
  Zap,
  CheckCircle2,
  Calendar,
  ChevronRight,
} from "lucide-react";

const MentorProfile = () => {
  const { id } = useParams();
  const [mentor, setMentor] = useState<User | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMentorData = async () => {
      try {
        const [userRes, coursesRes] = await Promise.all([
          api.get(`/users/${id}`),
          api.get(`/courses/instructor/${id}`),
        ]);
        setMentor(userRes.data);
        setCourses(coursesRes.data);
      } catch (err) {
        console.error("Error fetching mentor profile:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMentorData();
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-teal-600 mb-4" size={48} />
        <p className="text-slate-500 font-medium animate-pulse">
          Loading expert profile...
        </p>
      </div>
    );

  if (!mentor)
    return (
      <div className="text-center py-20 bg-slate-50 min-h-screen">
        <div className="bg-white p-8 rounded-3xl shadow-sm inline-block">
          <p className="text-slate-900 text-xl font-bold">Mentor not found.</p>
          <Link
            to="/discovery"
            className="text-teal-600 mt-4 inline-block font-semibold underline"
          >
            Back to Discovery
          </Link>
        </div>
      </div>
    );

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* Hero Header */}
      <div className="relative">
        <div className="h-56 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 w-full" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative -mt-32">
            <div className="bg-white/80 backdrop-blur-xl rounded-sm border border-slate-200 p-8">
              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                {/* Avatar */}
                <div cla  ssName="relative group">
                  <div className="w-26 h-26 bg-gradient-to-br from-teal-100 to-emerald-50 rounded-[2rem] flex items-center justify-center text-teal-600 shadow-inner border-2 border-white">
                    <UserIcon size={50} strokeWidth={1.5} />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-full shadow-lg border border-slate-100">
                    <CheckCircle2
                      className="text-emerald-500"
                      size={24}
                      fill="currentColor"
                      fillOpacity={0.1}
                    />
                  </div>
                </div>

                {/* Info */}
                <div className="flex-grow space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                      {mentor.name}
                    </h1>
                  </div>

                  <div className="flex flex-wrap gap-5 text-slate-500">
                    <a
                      href={`mailto:${mentor.email}`}
                      className="flex items-center gap-2 hover:text-teal-600 transition-colors font-medium"
                    >
                      <div className="p-1.5 bg-slate-100 rounded-lg border border-slate-300">
                        <Mail size={14} />
                      </div>
                      {mentor.email}
                    </a>
                    <div className="flex items-center gap-2 font-medium">
                      <div className="p-1.5 bg-slate-100 rounded-lg border border-slate-300">
                        <Calendar size={14} />
                      </div>
                      Member since 2024
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="flex gap-4 w-full md:w-auto">
                  <div className="bg-slate-900 text-white px-3 py-4 rounded-sm flex-grow md:flex-grow-0 min-w-[80px] text-center shadow-xl shadow-slate-900/20">
                    <p className="text-xl font-black">{courses.length}</p>
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter">
                      Courses
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6 border-r-1 border-gray-200 pr-6">
            {/* Expertise Section */}
            <section className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-full -mr-16 -mt-16 opacity-50" />
              <h2 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3 border-b-1 border-gray-200 pb-4">
                <div className="p-2 bg-teal-500 rounded-xl text-white">
                  <Award size={16} />
                </div>
                Mastered Skills
              </h2>
              <div className="space-y-6">
                {mentor.skillsToTeach?.map((skill, idx) => (
                  <div key={idx} className="group">
                    <div className="flex justify-between items-end mb-2">
                      <p className="font-bold text-slate-800 group-hover:text-teal-600 transition-colors">
                        {skill.skillName}
                      </p>
                      <span className="text-[10px] font-black uppercase text-teal-600 bg-teal-50 px-2 py-0.5 rounded-md">
                        {skill.proficiency}
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-1000"
                        style={{
                          width:
                            skill.proficiency === "Expert"
                              ? "100%"
                              : skill.proficiency === "Intermediate"
                                ? "70%"
                                : "40%",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Learning Goals Section */}
            <section className="bg-slate-900 p-8 rounded-sm text-white shadow-2xl relative overflow-hidden">
              <Zap
                className="absolute -bottom-4 -right-4 text-white/5"
                size={120}
              />
              <h2 className="text-xl font-black mb-6 flex items-center gap-3">
                Currently Learning
              </h2>
              <div className="flex flex-wrap gap-2">
                {mentor.skillsToLearn?.map((skill, idx) => (
                  <span
                    key={idx}
                    className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl text-sm font-medium hover:bg-white/20 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8 space-y-10">
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-black text-slate-900 flex items-center gap-4">
                  Instructor Courses
                </h2>
                <div className="h-px flex-grow mx-8 bg-slate-200 hidden md:block" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {courses.map((course) => (
                  <div
                    key={course._id}
                    className="group bg-white rounded-[2rem] border border-slate-300 overflow-hidden hover:border-teal-500/50 hover:shadow-2xl hover:shadow-teal-900/5 transition-all duration-500 flex flex-col"
                  >
                    <div className="aspect-[16/10] relative overflow-hidden">
                      <img
                        src={
                          course.thumbnail ||
                          "https://images.unsplash.com/photo-1516321318423-f860131573f2?q=80&w=800&auto=format&fit=crop"
                        }
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-900 shadow-sm">
                        {course.category}
                      </div>
                    </div>

                    <div className="p-8 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors line-clamp-2">
                        {course.title}
                      </h3>
                      <p className="text-slate-500 text-sm line-clamp-2 mb-6 flex-grow leading-relaxed">
                        {course.description}
                      </p>

                      <Link
                        to={`/course/${course._id}`}
                        className="flex items-center justify-between group/btn w-full p-4 border border-slate-200 bg-slate-50 text-slate-900 rounded-2xl font-bold text-sm hover:bg-teal-600 hover:text-white transition-all duration-300"
                      >
                        Explore Course
                        <div className="bg-white text-slate-900 p-1 rounded-lg shadow-sm group-hover/btn:translate-x-1 transition-transform">
                          <ChevronRight size={16} />
                        </div>
                      </Link>
                    </div>
                  </div>
                ))}

                {courses.length === 0 && (
                  <div className="col-span-full py-20 bg-white rounded-[3rem] border-4 border-dashed border-slate-100 text-center">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                      <BookOpen size={40} />
                    </div>
                    <p className="text-slate-500 text-lg font-bold">
                      This mentor hasn't published any courses yet.
                    </p>
                    <p className="text-slate-400 text-sm mt-1 uppercase tracking-widest font-black">
                      Coming Soon
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorProfile;
