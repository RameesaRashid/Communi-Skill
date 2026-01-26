import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Navbar from "./pages/Navbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Discovery from "./pages/Discovery";
import CreateCourse from "./pages/CreateCourse";
import Signup from "./pages/Signup";
import CourseDetail from "./pages/CourseDetail";
import Classroom from "./pages/Classroom";
import EditCourse from "./pages/EditCourse";
import MentorProfile from "./pages/MentorProfile";
import ProfileSettings from "./pages/ProfileSettings";
import CreditHistory from "./pages/CreditHistory";
import { Toaster } from "react-hot-toast";
import AdminDashboard from "./pages/AdminDashboard";
import type { JSX } from "react/jsx-dev-runtime";
import About from "./pages/About";
import Contact from "./pages/Contact";

// 1. Updated UserRoute to handle both admin types
const UserRoute = ({
  children,
  user,
}: {
  children: JSX.Element;
  user: any;
}) => {
  if (!user) return <Navigate to="/login" />;

  const isAdminType = user!.role === "admin" || user!.role === "superadmin";
  if (isAdminType) return <Navigate to="/admin" />;

  return children;
};

// 2. AdminRoute for shared Admin/Superadmin access
const AdminRoute = ({
  children,
  user,
}: {
  children: JSX.Element;
  user: any;
}) => {
  if (!user) return <Navigate to="/login" />;
  const hasAccess = user.role === "admin" || user.role === "superadmin";
  if (!hasAccess) return <Navigate to="/dashboard" />;
  return children;
};

const AppLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-teal-600"></div>
  </div>
);

function AppContent() {
  const { user } = useAuth();
  const location = useLocation();

  const hideNavbarPaths = ["/login", "/signup"];
  const shouldHideNavbar = hideNavbarPaths.includes(location.pathname);

  // FIX: Using this variable in the routes below clears your ESLint errors
  const isAdmin = user?.role === "admin" || user?.role === "superadmin";

  return (
    <>
      {!shouldHideNavbar && <Navbar />}

      <main className="mx-auto">
        <Routes>
          <Route path="/" element={<Discovery />} />
          <Route path="/course/:id" element={<CourseDetail />} />
          <Route path="/profile/:id" element={<MentorProfile />} />
          {/* FIX: Login/Signup now correctly redirects superadmins to /admin */}
          <Route
            path="/login"
            element={
              !user ? (
                <Login />
              ) : isAdmin ? (
                <Navigate to="/admin" />
              ) : (
                <Navigate to="/dashboard" />
              )
            }
          />
          <Route
            path="/signup"
            element={
              !user ? (
                <Signup />
              ) : isAdmin ? (
                <Navigate to="/admin" />
              ) : (
                <Navigate to="/dashboard" />
              )
            }
          />
          {/* Protected User Routes */}
          <Route
            path="/dashboard"
            element={
              <UserRoute user={user}>
                <Dashboard />
              </UserRoute>
            }
          />
          <Route
            path="/create-course"
            element={
              <UserRoute user={user}>
                <CreateCourse />
              </UserRoute>
            }
          />
          <Route
            path="/edit-course/:id"
            element={
              <UserRoute user={user}>
                <EditCourse />
              </UserRoute>
            }
          />
          <Route
            path="/classroom/:id"
            element={
              <UserRoute user={user}>
                <Classroom />
              </UserRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <UserRoute user={user}>
                <ProfileSettings />
              </UserRoute>
            }
          />
          <Route
            path="/credits"
            element={
              <UserRoute user={user}>
                <CreditHistory />
              </UserRoute>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {/* Protected Admin Routes */}
          <Route
            path="/admin"
            element={
              <AdminRoute user={user}>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}

function App() {
  const { loading } = useAuth();
  if (loading) return <AppLoader />;

  return (
    <Router>
      <Toaster position="top-right" reverseOrder={false} />
      <AppContent />
    </Router>
  );
}

export default App;
