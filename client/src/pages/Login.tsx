import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axiosInstance";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  Facebook,
  ArrowRight,
} from "lucide-react";
import { GoogleLogin } from "@react-oauth/google";
import FacebookLogin from "react-facebook-login/dist/facebook-login-render-props";
import toast from "react-hot-toast";
import logo from "../assets/logo.png"

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      login(res.data.token, res.data.user);
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (err) {
      toast.error("Invalid email or password");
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
      toast.success("Successfully logged in with Google");
      navigate("/dashboard");
    } catch {
      toast.error("Google Login failed");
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
        toast.success("Successfully logged in with Facebook");
        navigate("/dashboard");
      } catch {
        toast.error("Facebook Login failed");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-[1100px] bg-white rounded-[32px] shadow-2xl shadow-slate-200/50 overflow-hidden flex flex-col md:flex-row min-h-[700px]">
        
        {/* LEFT ILLUSTRATION - Hidden on Mobile */}
        <div className="hidden md:flex md:w-1/2 bg-slate-700 relative p-12 flex-col justify-between overflow-hidden">
          {/* Decorative Gradient Blob */}
          <div className="absolute top-[-10%] right-[-10%] w-80 h-80 bg-teal-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-5%] left-[-5%] w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
          
          <img
            src="https://i.pinimg.com/736x/04/53/75/045375283ac971d1b1f20a0eeb471e9f.jpg"
            alt="Learning"
            className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          
          <div className="relative z-10">
            <Link to="/" className="text-2xl font-black text-white tracking-tighter flex items-center gap-2">
              CommuniSkill<span className="text-2xl text-teal-400">.</span>
            </Link>
          </div>

          <div className="relative z-10">
            <h1 className="text-5xl font-black text-white tracking-tight mb-4">
              Unlock Your <br />
              <span className="text-teal-500">Potential.</span>
            </h1>
            <p className="text-white text-sm max-w-xs tracking-tight">
              Join thousands of learners exchanging skills and growing their careers through community power.
            </p>
          </div>
          
          <div className="relative z-10 flex gap-2">
             <div className="h-1.5 w-12 bg-teal-500 rounded-full"></div>
             <div className="h-1.5 w-2 bg-slate-300 rounded-full"></div>
             <div className="h-1.5 w-2 bg-slate-300 rounded-full"></div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-white">
          <div className="mb-10">
            <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">
              Welcome Back
            </h2>
            <p className="text-slate-500 font-medium">
              Please enter your details to sign in.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                Email Address
              </label>
              <div className="relative group border border-slate-200 rounded-xl">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-500 transition-colors" size={18} />
                <input
                  type="email"
                  disabled={loading}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-teal-500/20 focus:bg-white transition-all font-medium text-slate-900"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">
                  Password
                </label>
                <button type="button" className="text-xs font-bold text-teal-600 hover:text-teal-700 transition-colors">
                  Forgot?
                </button>
              </div>
              <div className="relative group  border border-slate-200 rounded-xl">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-500 transition-colors" size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  disabled={loading}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-12 focus:ring-2 focus:ring-teal-500/20 focus:bg-white transition-all font-medium text-slate-900"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-70 disabled:active:scale-100"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>Sign In <ArrowRight size={18} /></>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-100"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold text-slate-400">
              <span className="bg-white px-4">Or continue with</span>
            </div>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex justify-center overflow-hidden rounded-xl border border-slate-100 hover:border-teal-500/30 transition-colors">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => toast.error("Google Login Failed")}
                theme="filled_blue"
                shape="pill"
                text="signin_with"
                width="200"
              />
            </div>

            <FacebookLogin
              appId="YOUR_FACEBOOK_APP_ID"
              callback={responseFacebook}
              render={(renderProps) => (
                <button
                  onClick={renderProps.onClick}
                  disabled={loading}
                  className="flex items-center justify-center gap-3 border border-slate-100 py-3 rounded-xl hover:bg-slate-50 transition-all font-bold text-slate-600 text-sm active:scale-[0.98]"
                >
                  <Facebook className="text-[#1877F2]" size={20} fill="#1877F2" />
                  Facebook
                </button>
              )}
            />
          </div>

          <p className="text-center text-sm text-slate-500 mt-10">
            New to CommuniSkill?{" "}
            <Link
              to="/signup"
              className="text-teal-600 font-black hover:text-teal-700 transition-colors underline-offset-4 hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;