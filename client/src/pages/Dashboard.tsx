import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axiosInstance";
import AnimatedCreditCount from "../components/AnimatedCreditCount";
import {
  BookOpen,
  Award,
  PlusCircle,
  Layout,
  PlayCircle,
  Play,
  CheckCircle,
  Zap,
} from "lucide-react";
import type { Course } from "../types";
import { Link } from "react-router-dom";
import confetti from "canvas-confetti";

const Dashboard = () => {
  const { user } = useAuth();
  // 1. Updated Tab State to include 'finished'
  const [activeTab, setActiveTab] = useState<"learner" | "mentor" | "finished">(
    "learner"
  );
  const [myCourses, setMyCourses] = useState<Course[]>([]);
  const [teachingCourses, setTeachingCourses] = useState<Course[]>([]);
  const [finishedCourses, setFinishedCourses] = useState<Course[]>([]); // New state
  const [loading, setLoading] = useState(true);
  const [prevCredits, setPrevCredits] = useState(user?.credits || 0);

  useEffect(() => {
    // If credits increased, throw confetti!
    if (user?.credits && user.credits > prevCredits) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#0d9488", "#14b8a6", "#5eead4"], // Teal palette
      });
    }
    setPrevCredits(user?.credits || 0);
  }, [user?.credits]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const res = await api.get("/users/dashboard-stats");
        // 2. Mapping the three arrays from the backend
        setMyCourses(res.data.enrolled || []);
        setTeachingCourses(res.data.teaching || []);
        setFinishedCourses(res.data.completed || []); // New Finished Courses data
      } catch (err) {
        console.error("Failed to fetch dashboard data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  // 3. Reusable Course Card Component with Conditional Button Logic
  const CourseCard = ({
    course,
    isFinished,
  }: {
    course: Course;
    isFinished?: boolean;
  }) => (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <span className="bg-teal-50 text-teal-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">
          {course.category}
        </span>
        {isFinished ? (
          <CheckCircle className="text-teal-500" size={20} />
        ) : (
          <PlayCircle className="text-gray-300 hover:text-teal-500 transition" />
        )}
      </div>

      <h3 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h3>
      <p className="text-gray-500 text-sm line-clamp-2 mb-6">
        {course.description}
      </p>

      {!isFinished ? (
        <Link
          to={`/classroom/${course._id}`}
          className="w-full bg-[#1E293B] hover:bg-slate-800 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
        >
          Continue Learning <Play size={16} />
        </Link>
      ) : (
        <div className="w-full bg-teal-50 text-teal-600 py-3 rounded-xl font-bold flex items-center justify-center gap-2 border border-teal-100">
          Course Completed <Award size={18} />
        </div>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
        <p className="text-gray-500 font-medium">
          Loading your learning space...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 animate-in fade-in duration-500">
      {/* HEADER */}
      <header className="mb-12 flex flex-col md:flex-row justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">
            Welcome back, <span className="text-teal-600">{user?.name}</span>
          </h1>
          <p className="text-gray-500 mt-2 text-lg">
            Manage your learning and teaching in one place.
          </p>
        </div>

        {/* CREDITS */}
        <div className="flex items-center gap-3">
          <div className="bg-teal-100 p-4 rounded-full">
            <Award size={16} className="text-teal-600" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
              Available Credits
            </p>
            <p className="text-xl font-bold text-gray-800">
              <AnimatedCreditCount value={user?.credits || 0} />
               <span className="text-teal-600"> Credits</span>
            </p>
          </div>
        </div>
      </header>

      <Zap className="absolute -right-10 -bottom-10 text-white/5 w-64 h-64 rotate-12" />

      {/* TABS - Updated with Finished Lessons */}
      <div className="flex gap-10 border-b border-gray-200 mb-10 overflow-x-auto">
        <button
          onClick={() => setActiveTab("learner")}
          className={`cursor-pointer flex items-center gap-2 pb-4 font-semibold uppercase tracking-wide text-sm whitespace-nowrap relative ${
            activeTab === "learner"
              ? "text-teal-600"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          <BookOpen size={18} /> My Learning
          {activeTab === "learner" && (
            <span className="absolute bottom-0 left-0 w-full h-[3px] bg-teal-500 rounded-full" />
          )}
        </button>

        <button
          onClick={() => setActiveTab("finished")}
          className={`cursor-pointer flex items-center gap-2 pb-4 font-semibold uppercase tracking-wide text-sm whitespace-nowrap relative ${
            activeTab === "finished"
              ? "text-teal-600"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          <Award size={18} /> Finished Lessons
          {activeTab === "finished" && (
            <span className="absolute bottom-0 left-0 w-full h-[3px] bg-teal-500 rounded-full" />
          )}
        </button>

        <button
          onClick={() => setActiveTab("mentor")}
          className={`cursor-pointer flex items-center gap-2 pb-4 font-semibold uppercase tracking-wide text-sm whitespace-nowrap relative ${
            activeTab === "mentor"
              ? "text-teal-600"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          <Layout size={18} /> Mentor Studio
          {activeTab === "mentor" && (
            <span className="absolute bottom-0 left-0 w-full h-[3px] bg-teal-500 rounded-full" />
          )}
        </button>
      </div>

      {/* CONTENT GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {activeTab === "learner" &&
          (myCourses.length > 0 ? (
            myCourses.map((course) => (
              <CourseCard key={course._id} course={course} />
            ))
          ) : (
            <EmptyState
              message="No active courses"
              icon={<BookOpen size={36} />}
            />
          ))}

        {activeTab === "finished" &&
          (finishedCourses.length > 0 ? (
            finishedCourses.map((course) => (
              <CourseCard key={course._id} course={course} isFinished={true} />
            ))
          ) : (
            <EmptyState
              message="No finished lessons yet"
              icon={<Award size={36} />}
            />
          ))}

        {activeTab === "mentor" && (
          <>
            <Link
              to="/create-course"
              className="border-1 border-dashed border-teal-300 rounded-2xl p-8 text-center flex flex-col items-center justify-center hover:bg-teal-50 transition"
            >
              <div className="bg-teal-100 p-4 rounded-2xl mb-4">
                <PlusCircle size={30} className="text-teal-600" />
              </div>
              <p className="font-extrabold text-xl text-teal-600">
                Create Course
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Share knowledge & earn{" "}
                <span className="font-bold text-teal-600">credits</span>
              </p>
            </Link>

            {teachingCourses.map((course) => (
              <div
                key={course._id}
                className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
                    Active
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-1">
                  {course.title}
                </h3>
                <p className="text-xs text-gray-400 mb-4">
                  Students Enrolled: {course.enrolledStudents?.length || 0}
                </p>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden mb-6">
                  <div className="h-full bg-teal-500 w-2/3"></div>
                </div>
                <Link
                  to={`/edit-course/${course._id}`}
                  className="text-sm font-bold text-teal-600 hover:text-teal-800"
                >
                  Manage & Edit Course →
                </Link>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

// Helper Empty State Component
const EmptyState = ({
  message,
  icon,
}: {
  message: string;
  icon: React.ReactNode;
}) => (
  <div className="col-span-full border-2 border-dashed border-gray-300 rounded-3xl p-16 text-center">
    <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
      <div className="text-gray-400">{icon}</div>
    </div>
    <h3 className="text-xl font-bold text-gray-800 mb-2">{message}</h3>
    <p className="text-gray-500 mb-8 max-w-xs mx-auto">
      Build your skills to see courses here.
    </p>
    <Link
      to="/"
      className="bg-teal-500 text-white px-8 py-3 rounded-full font-bold hover:bg-teal-600 transition inline-block"
    >
      Explore Courses
    </Link>
  </div>
);

export default Dashboard;
