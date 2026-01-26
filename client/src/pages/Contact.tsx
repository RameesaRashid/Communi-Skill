import React, { useState, useEffect } from "react";
import { Mail, MessageSquare, MapPin, Send, Loader2 } from "lucide-react";
import Footer from "../components/Footer";
import toast from "react-hot-toast";
import AOS from "aos";
import "aos/dist/aos.css";
import { TypeAnimation } from "react-type-animation";

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Support",
    message: "",
  });

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API Call
    setTimeout(() => {
      toast.success("Message sent! We'll get back to you within 24 hours.");
      setFormData({ name: "", email: "", subject: "Support", message: "" });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left: Info */}
          <div className="lg:col-span-5 space-y-12" data-aos="fade-right">
            <div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-teal-700 mb-6 tracking-tight min-h-[1.2em]">
                <TypeAnimation
                  sequence={[
                    "Let's",
                    2000,
                    "Let's Talk",
                    2000,
                    "Let's Talk",
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  cursor={true}
                />
              </h1>
              <p className="text-lg text-slate-500 leading-relaxed">
                Have questions about credits, mentor applications, or technical
                issues? Our team is standing by to help you grow.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  icon: Mail,
                  label: "Email us",
                  val: "rameesarashid77@gmail.com",
                },
                {
                  icon: MessageSquare,
                  label: "Live Chat",
                  val: "Available Mon-Fri",
                },
                {
                  icon: MapPin,
                  label: "Headquarters",
                  val: "Remote / Pakistan, Faisalabad",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 group"
                  data-aos="fade-up"
                  data-aos-delay={200 + i * 100}
                >
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-teal-600 shadow-sm group-hover:bg-teal-600 group-hover:text-white transition-all duration-300">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">
                      {item.label}
                    </p>
                    <p className="text-slate-900 font-bold">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div
            className="lg:col-span-7"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            <div className="bg-white rounded-[32px] p-8 md:p-12 border border-slate-200 shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="John Doe"
                      className="w-full bg-slate-50 border border-transparent rounded-2xl py-4 px-6 focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all font-medium outline-none"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="john@example.com"
                      className="w-full bg-slate-50 border border-transparent rounded-2xl py-4 px-6 focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all font-medium outline-none"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                    Subject
                  </label>
                  <select
                    className="w-full bg-slate-50 border border-transparent rounded-2xl py-4 px-6 focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all font-medium appearance-none outline-none cursor-pointer"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                  >
                    <option>General Support</option>
                    <option>Mentor Application</option>
                    <option>Billing / Credits</option>
                    <option>Bug Report</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="How can we help you?"
                    className="w-full bg-slate-50 border border-transparent rounded-2xl py-4 px-6 focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all font-medium resize-none outline-none"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                </div>

                <button
                  disabled={loading}
                  type="submit"
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-xl shadow-teal-500/20 flex items-center justify-center gap-3 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <>
                      <Send size={18} /> Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
