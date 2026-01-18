import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axiosInstance";
import {
  Mail,
  Lock,
  Eye,
  Loader2,
  Facebook,
} from "lucide-react";
import { GoogleLogin } from "@react-oauth/google";
import FacebookLogin from "react-facebook-login/dist/facebook-login-render-props";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      login(res.data.token, res.data.user);
      navigate("/dashboard");
    } catch {
      alert("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    setLoading(true);
    try {
      const res = await api.post("/auth/google-login", {
        token: credentialResponse.credential,
      });
      login(res.data.token, res.data.user);
      navigate("/dashboard");
    } catch {
      alert("Google Login failed");
    } finally {
      setLoading(false);
    }
  };

  const responseFacebook = async (response: any) => {
    if (response.accessToken) {
      setLoading(true);
      try {
        const res = await api.post("/auth/facebook-login", {
          accessToken: response.accessToken,
          userID: response.userID,
        });
        login(res.data.token, res.data.user);
        navigate("/dashboard");
      } catch {
        alert("Facebook Login failed");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="flex items-center justify-center m-10">
      <div className="w-full max-w-6xl bg-white rounded-xl shadow-xl overflow-hidden flex">
        
        {/* LEFT ILLUSTRATION */}
        <div className="hidden md:flex w-1/2 bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-800 relative">
          <img
            src="https://i.pinimg.com/736x/04/53/75/045375283ac971d1b1f20a0eeb471e9f.jpg"
            alt="Learning"
            className="absolute inset-0 w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-black/20"></div>

          <div className="relative z-10 text-white">
            <h1 className="text-5xl font-extrabold pl-10 pt-10">
              CommuniSkill
            </h1>
            <p className="text-lg font-extralight opacity-90 pl-10">
              Learn together. Grow together.
            </p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="w-full md:w-1/2 px-8 md:px-14 py-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Login
          </h2>
          <p className="text-gray-500 mb-8">
            Welcome back to CommuniSkill
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Email
              </label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  disabled={loading}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="randy@email.com"
                  className="w-full border border-gray-300 rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-teal-400"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="password"
                  disabled={loading}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-gray-300 rounded-lg py-3 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-teal-400"
                  required
                />
                <Eye className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              </div>

              <div className="text-right mt-2">
                <button
                  type="button"
                  className="text-sm text-teal-600 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                "Log In"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="px-4 text-sm text-gray-400">or</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Social Login */}
          <div className="space-y-4">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => console.log("Google Login Failed")}
              theme="outline"
              size="large"
              width="300"
            
            />

            <FacebookLogin
              appId="YOUR_FACEBOOK_APP_ID"
              callback={responseFacebook}
              render={(renderProps) => (
                <button
                  onClick={renderProps.onClick}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 transition font-medium"
                >
                  <Facebook className="text-[#1877F2]" size={20} />
                  Continue with Facebook
                </button>
              )}
            />
          </div>

          <p className="text-center text-sm text-gray-500 mt-8">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-teal-600 font-semibold hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
