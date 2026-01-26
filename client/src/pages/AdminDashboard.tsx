import { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext"; // Import your Auth context
import {
  Users,
  BookOpen,
  Coins,
  ShieldCheck,
  Search,
  X,
  Plus,
  Minus,
  Trash2,
  Edit3,
  ShieldAlert,
  ClipboardList, // New icon for logs
} from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const { user: currentUser } = useAuth(); // Access the logged-in user
  const [activeTab, setActiveTab] = useState<"users" | "courses" | "logs">(
    "users",
  );
  const [users, setUsers] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]); // New state for Audit Logs
  const [searchQuery, setSearchQuery] = useState("");
  const [stats, setStats] = useState({
    users: 0,
    courses: 0,
    circulatingCredits: 0,
  });
  const [loading, setLoading] = useState(true);

  // Modal State for Credits
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [adjustmentAmount, setAdjustmentAmount] = useState(0);
  const [reason, setReason] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Modal State for Role Management
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [newRole, setNewRole] = useState("");

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      const [usersRes, statsRes, coursesRes] = await Promise.all([
        api.get("/admin/users"),
        api.get("/admin/stats"),
        api.get("/courses/all"),
      ]);
      setUsers(usersRes.data);
      setStats(statsRes.data);
      setCourses(coursesRes.data);
    } catch (err) {
      toast.error("Unauthorized access or server error");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // --- NEW: Fetch logs for Superadmin ---
  const fetchLogs = async () => {
    if (currentUser?.role !== "superadmin") return;
    try {
      const res = await api.get("/admin/logs");
      setLogs(res.data);
    } catch {
      toast.error("Failed to fetch audit logs");
    }
  };

  const openRoleModal = (user: any) => {
    setSelectedUser(user);
    setNewRole(user.role);
    setIsRoleModalOpen(true);
  };

  const handleUpdateRole = async () => {
    try {
      setIsSubmitting(true);
      await api.patch("/admin/update-role", {
        userId: selectedUser._id,
        newRole: newRole,
      });
      toast.success(`Role updated for ${selectedUser.name}`);
      setIsRoleModalOpen(false);
      fetchAdminData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Role update failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteCourse = async (courseId: string) => {
    console.log("Attempting to delete ID:", courseId);
    if (
      window.confirm(
        "Are you sure you want to delete this course? This action is logged.",
      )
    ) {
      try {
        
        await api.delete(`/admin/delete-course/${courseId}`);
        toast.success("Course deleted successfully");
        setCourses((prevCourses) => prevCourses.filter((c) => c._id !== courseId));
        fetchAdminData(); // Refresh the list
      } catch (error) {
        console.error("Delete error:", error);
        toast.error("Failed to delete course");
      }
    }
  };

  const navigate = useNavigate();

  const handleEditCourse = (course: any) => {
    navigate(`/edit-course/${course._id}`);
  };

  const openAdjustmentModal = (user: any) => {
    setSelectedUser(user);
    setAdjustmentAmount(0);
    setReason("");
    setIsModalOpen(true);
  };

  const handleAdjustCredits = async () => {
    if (adjustmentAmount === 0) return toast.error("Amount cannot be zero");
    if (!reason.trim()) return toast.error("Please provide a reason");

    try {
      setIsSubmitting(true);
      await api.patch("/admin/adjust-credits", {
        userId: selectedUser._id,
        amount: adjustmentAmount,
        reason: reason,
      });

      toast.success(`Credits updated for ${selectedUser.name}`);
      setIsModalOpen(false);
      fetchAdminData();
    } catch {
      toast.error("Adjustment failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filtering Logic (Exclude Superadmins from management list for safety)
  const filteredUsers = (users || [])
    .filter((u) => u.role !== "superadmin")
    .filter(
      (u) =>
        u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email?.toLowerCase().includes(searchQuery.toLowerCase()),
    );

  const filteredCourses = (courses || []).filter(
    (c) =>
      c.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.instructor?.name?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-pulse flex flex-col items-center">
          <ShieldCheck className="text-slate-300 mb-4" size={48} />
          <p className="font-bold text-slate-400">Loading Admin Console...</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3">
              <ShieldCheck className="text-teal-600" size={26} />
              Admin Control Center
            </h1>
            <p className="text-slate-900 font-light">
              Manage users, credits, and platform health.
            </p>
          </div>

          <div className="flex bg-slate-200 p-1 rounded-xl">
            <button
              onClick={() => {
                setActiveTab("users");
                setSearchQuery("");
              }}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === "users" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              Users
            </button>
            <button
              onClick={() => {
                setActiveTab("courses");
                setSearchQuery("");
              }}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === "courses" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              Courses
            </button>
            {/* SUPERADMIN ONLY TAB */}
            {currentUser?.role === "superadmin" && (
              <button
                onClick={() => {
                  setActiveTab("logs");
                  fetchLogs();
                }}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === "logs" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
              >
                Audit Logs
              </button>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatCard
            icon={Users}
            label="Manageable Users"
            value={filteredUsers.length}
            color="bg-blue-500"
          />
          <StatCard
            icon={BookOpen}
            label="Total Courses"
            value={stats.courses}
            color="bg-purple-500"
          />
          <StatCard
            icon={Coins}
            label="Credits in System"
            value={stats.circulatingCredits}
            color="bg-teal-500"
          />
        </div>

        <div className="bg-white rounded-sm border border-slate-300 overflow-hidden shadow-sm">
          {activeTab !== "logs" && (
            <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
              <h2 className="font-bold text-slate-800 text-lg">
                {activeTab === "users" ? "User Directory" : "Course Catalog"}
              </h2>
              <div className="relative w-full md:w-72">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
                <input
                  type="text"
                  placeholder={
                    activeTab === "users"
                      ? "Search users..."
                      : "Search courses..."
                  }
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 rounded-xl text-sm outline-none border border-slate-200 focus:border-teal-200 transition-all"
                />
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            {activeTab === "users" ? (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-widest font-black border-y border-slate-200">
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Credits</th>
                    <th className="px-6 py-4">Joined</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.map((u: any) => (
                    <tr
                      key={u._id}
                      className="hover:bg-slate-50/30 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-900">{u.name}</div>
                        <div className="text-xs text-slate-400">{u.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`uppercase text-[10px] font-black px-2 py-1 rounded ${u.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-slate-100 text-slate-600"}`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold">{u.credits}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right flex justify-end items-center gap-4">
                        {currentUser?.role === "superadmin" && (
                          <button
                            onClick={() => openRoleModal(u)}
                            className="text-purple-600 hover:text-purple-800 flex items-center gap-1 text-xs font-bold"
                          >
                            <ShieldAlert size={14} /> Role
                          </button>
                        )}
                        <button
                          onClick={() => openAdjustmentModal(u)}
                          className="text-teal-600 font-bold text-xs underline underline-offset-4"
                        >
                          Manage Credits
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : activeTab === "courses" ? (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-widest font-black border-y border-slate-200">
                    <th className="px-6 py-4">Course Title</th>
                    <th className="px-6 py-4">Instructor</th>
                    <th className="px-6 py-4">Students</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredCourses.map((c: any) => (
                    <tr
                      key={c._id}
                      className="hover:bg-slate-50/30 transition-colors"
                    >
                      <td className="px-6 py-4 font-bold text-slate-900">
                        {c.title}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {c.instructor?.name || "Unknown"}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {c.enrolledStudents?.length || 0} enrolled
                      </td>
                      <td className="px-6 py-4 text-right flex justify-end gap-3">
                        <button
                          onClick={() => handleEditCourse(c)}
                          className="text-slate-400 hover:text-blue-600"
                        >
                          <Edit3 size={18} />
                        </button>
                        <button
                          onClick={() => handleDeleteCourse(c._id)}
                          className="text-slate-400 hover:text-red-600"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              // --- AUDIT LOGS UI ---
              <div className="p-6">
                <div className="flex items-center gap-2 mb-6 text-slate-400">
                  <ClipboardList size={18} />
                  <span className="text-sm font-bold uppercase tracking-wider">
                    System Activity Log
                  </span>
                </div>
                <div className="space-y-4">
                  {logs.length === 0 ? (
                    <p className="text-center py-10 text-slate-400 text-sm">
                      No activity logs found.
                    </p>
                  ) : (
                    logs.map((log) => (
                      <div
                        key={log._id}
                        className="flex justify-between items-center p-4 bg-slate-50 rounded-lg border border-slate-200"
                      >
                        <div>
                          <p className="text-sm font-bold text-slate-900">
                            {log.adminId?.name || "Unknown Admin"}{" "}
                            <span className="font-normal text-slate-500 italic">
                              performed
                            </span>{" "}
                            <span className="text-teal-700">{log.action}</span>
                          </p>
                          <p className="text-xs text-slate-600 mt-1">
                            {log.details}
                          </p>
                        </div>
                        <p className="text-[10px] text-slate-400 font-mono bg-white px-2 py-1 rounded border border-slate-100">
                          {new Date(log.createdAt).toLocaleString()}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Credit Adjustment Modal */}
      {isModalOpen && selectedUser && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="relative bg-white w-full max-w-md rounded-[10px] p-8">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
            >
              <X size={20} />
            </button>
            <h2 className="text-2xl font-black text-slate-900 mb-2">
              Adjust Credits
            </h2>
            <p className="text-slate-500 text-sm mb-6">
              Modifying balance for{" "}
              <span className="font-bold">{selectedUser.name}</span>
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-2xl border border-slate-100">
                <button
                  onClick={() => setAdjustmentAmount((prev) => prev - 1)}
                  className="p-2 bg-white rounded-full hover:text-red-500 shadow-sm"
                >
                  <Minus size={16} />
                </button>
                <input
                  type="number"
                  value={adjustmentAmount}
                  onChange={(e) =>
                    setAdjustmentAmount(parseInt(e.target.value) || 0)
                  }
                  className="flex-1 bg-transparent text-center font-black text-xl outline-none"
                />
                <button
                  onClick={() => setAdjustmentAmount((prev) => prev + 1)}
                  className="p-2 bg-white rounded-full hover:text-teal-500 shadow-sm"
                >
                  <Plus size={16} />
                </button>
              </div>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Reason for audit log..."
                className="w-full bg-slate-50 rounded-xl p-4 text-sm h-24 border border-slate-200 outline-none focus:border-teal-500"
              />
              <button
                onClick={handleAdjustCredits}
                disabled={isSubmitting}
                className="w-full bg-slate-900 hover:bg-teal-600 text-white py-4 rounded-2xl font-black transition-all disabled:opacity-50"
              >
                {isSubmitting ? "Processing..." : "Confirm Adjustment"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Role Management Modal */}
      {isRoleModalOpen && selectedUser && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setIsRoleModalOpen(false)}
          ></div>
          <div className="relative bg-white w-full max-w-md rounded-[10px] p-8">
            <h2 className="text-2xl font-black text-slate-900 mb-2">
              Change User Role
            </h2>
            <p className="text-slate-500 text-sm mb-6">
              Updating permissions for{" "}
              <span className="font-bold">{selectedUser.name}</span>
            </p>
            <div className="space-y-4">
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-normal text-slate-700 text-sm outline-none focus:border-purple-500"
              >
                <option value="user">User (Student/Mentor)</option>
                <option value="admin">Admin</option>
              </select>
              <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 text-rose-700 text-xs">
                <strong>Warning:</strong> Promoting a user to Admin gives them
                permission to delete platform courses and adjust credits.
              </div>
              <button
                onClick={handleUpdateRole}
                disabled={isSubmitting}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white text-sm py-4 rounded-4xl font-extrabold transition-all disabled:opacity-50"
              >
                {isSubmitting ? "Updating..." : "Confirm New Role"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// StatCard Component
const StatCard = ({ icon: Icon, label, value, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-300 flex items-center gap-5 shadow-sm">
    <div className={`${color} p-4 rounded-full text-white shadow-lg`}>
      <Icon size={16} />
    </div>
    <div>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
        {label}
      </p>
      <p className="text-2xl font-black text-slate-900">{value}</p>
    </div>
  </div>
);

export default AdminDashboard;
