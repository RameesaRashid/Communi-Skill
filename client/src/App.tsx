import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation, // Add this import
} from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Navbar from "./pages/Navbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Discovery from "./pages/Discovery";
import CreateCourse from "./pages/CreateCourse";
import Signup from "./pages/Signup";
import CourseDetail from "./pages/CourseDetail";
import Classroom from "./pages/Classroom"; // Import your new Classroom page

const AppLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-teal-600"></div>
  </div>
);

// 1. Create a sub-component to handle the location logic
function AppContent() {
  const { user } = useAuth();
  const location = useLocation(); // This now works because it's inside <Router>

  // Define paths where Navbar should be hidden
  const hideNavbarPaths = ['/login', '/signup'];
  const shouldHideNavbar = hideNavbarPaths.includes(location.pathname);

  return (
    <>
      {/* 2. Navbar will now react to route changes */}
      {!shouldHideNavbar && <Navbar />}
      
      <main className="mx-auto">
        <Routes>
          <Route path="/" element={<Discovery />} />
          <Route path="/course/:id" element={<CourseDetail />} />
          <Route path="/classroom/:id" element={user ? <Classroom /> : <Navigate to="/login" />} />

          <Route
            path="/login"
            element={!user ? <Login /> : <Navigate to="/dashboard" />}
          />
          <Route 
            path="/signup" 
            element={!user ? <Signup /> : <Navigate to="/dashboard" />} 
          />

          <Route
            path="/dashboard"
            element={user ? <Dashboard /> : <Navigate to="/login" />}
          />
          <Route
            path="/create-course"
            element={user ? <CreateCourse /> : <Navigate to="/login" />}
          />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}

// 3. Keep your main App component clean
function App() {
  const { loading } = useAuth();

  if (loading) return <AppLoader />;

  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;