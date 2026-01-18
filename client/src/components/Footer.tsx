import { Github, Twitter, Linkedin, Mail, Globe } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-200 pt-18 pb-10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
                <Globe className="text-white" size={18} />
              </div>
              <span className="text-xl font-bold text-slate-800 tracking-tight">CommuniSkill</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Empowering experts to share knowledge through a unique credit-based skill exchange ecosystem.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-800 font-bold mb-6">Platform</h4>
            <ul className="space-y-4">
              <li><Link to="/discovery" className="text-slate-500 hover:text-teal-600 text-sm transition-colors">Explore Skills</Link></li>
              <li><Link to="/dashboard" className="text-slate-500 hover:text-teal-600 text-sm transition-colors">Your Dashboard</Link></li>
              <li><Link to="/create-course" className="text-slate-500 hover:text-teal-600 text-sm transition-colors">Start Teaching</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-slate-800 font-bold mb-6">Support</h4>
            <ul className="space-y-4">
              <li><Link to="/help" className="text-slate-500 hover:text-teal-600 text-sm transition-colors">Help Center</Link></li>
              <li><Link to="/terms" className="text-slate-500 hover:text-teal-600 text-sm transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-slate-500 hover:text-teal-600 text-sm transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Newsletter/Social */}
          <div>
            <h4 className="text-slate-800 font-bold mb-6">Stay Connected</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-teal-50 hover:text-teal-600 transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-teal-50 hover:text-teal-600 transition-all">
                <Github size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-teal-50 hover:text-teal-600 transition-all">
                <Linkedin size={18} />
              </a>
            </div>
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <Mail size={16} />
              <span>support@communiskill.com</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-xs">
            © {currentYear} CommuniSKill Corporation. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-xs text-slate-400">Made with <span className="text-red-600">♡</span> for Learners</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;