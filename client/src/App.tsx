import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Navbar from "./pages/NavBar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Discovery from "./pages/Discovery";
import CreateCourse from "./pages/CreateCourse";
import Signup from "./pages/Signup";

const AppLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-600"></div>
  </div>
);

function App() {
  // This now works because the Provider is sitting in main.tsx!
  const { loading, user } = useAuth();

  if (loading) return <AppLoader />;

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        {user && <Navbar />}

        <main className="container mx-auto px-4 py-6">
          <Routes>
            <Route
              path="/login"
              element={!user ? <Login /> : <Navigate to="/dashboard" />}
            />
            <Route
              path="/dashboard"
              element={user ? <Dashboard /> : <Navigate to="/login" />}
            />
            <Route
              path="/discovery"
              element={user ? <Discovery /> : <Navigate to="/login" />}
            />
            <Route
              path="/"
              element={<Navigate to={user ? "/dashboard" : "/login"} />}
            />
            <Route path="*" element={<Navigate to="/" />} />
            
            <Route
              path="/create-course"
              element={user ? <CreateCourse /> : <Navigate to="/login" />}
            />
            <Route path="/signup" element={<Signup />} />
          </Routes>
          
        </main>
      </div>
    </Router>
  );
}

export default App;
