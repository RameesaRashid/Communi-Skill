import { useEffect } from "react";
import { Award, Users, ShieldCheck, Zap, Quote } from "lucide-react";
import Footer from "../components/Footer";
import Profile from "../images/profile.jpg";
import { TypeAnimation } from "react-type-animation";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const stats = [
    { label: "Active Learners", value: "10k+", icon: Users },
    { label: "Skills Shared", value: "500+", icon: Zap },
    { label: "Satisfaction", value: "99%", icon: Award },
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-slate-900 text-white">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-teal-500/10 blur-[120px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="max-w-4xl" data-aos="fade-up">
            <h1 className="text-4xl md:text-7xl font-black tracking-tight mb-8 leading-tight h-[2.5em]">
              <TypeAnimation
                sequence={[
                  "Empowering the next generation of experts.",
                  2000,
                  "Empowering the next generation of builders.",
                  2000,
                  "Empowering the next generation of mentors.",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                cursor={true}
                className="inline-block"
              />
            </h1>
            
            <p className="text-xl text-slate-300 leading-relaxed mb-8 max-w-2xl" data-aos="fade-up" data-aos-delay="200">
              We believe skills shouldn't be gated behind massive paywalls. Our
              credit-based ecosystem connects hungry learners with verified
              mentors for a fair exchange of knowledge.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-teal-600">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <div 
                key={i} 
                className="flex items-center gap-4 text-white"
                data-aos="zoom-in"
                data-aos-delay={i * 100} // Staggered entrance
              >
                <div className="p-3 bg-white/10 rounded-2xl">
                  <stat.icon size={28} />
                </div>
                <div>
                  <p className="text-3xl font-black">{stat.value}</p>
                  <p className="text-sm font-bold text-teal-100 uppercase tracking-widest">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6" data-aos="fade-right">
            <h2 className="text-4xl font-black text-slate-900 leading-tight">
              A mission to make learning <br /> actually affordable.
            </h2>
            <p className="text-lg text-slate-600">
              Traditional education is slow. YouTube is scattered. We provide
              the middle ground: Curated modules from real professionals who are
              currently working in the field.
            </p>
            <ul className="space-y-4 pt-4">
              {[
                "Verified Industry Mentors",
                "Hands-on Practical Curriculum",
                "Credit-based Reward System",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 font-bold text-slate-800"
                  data-aos="fade-up"
                  data-aos-delay={400 + (i * 100)}
                >
                  <ShieldCheck className="text-teal-600" size={20} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="relative" data-aos="fade-left">
            <div className="aspect-square bg-slate-100 rounded-[40px] overflow-hidden border-8 border-slate-100">
              <img
                src="https://i.pinimg.com/1200x/96/7f/26/967f26555c624d087a437a98b2bddf7d.jpg"
                alt="Team working"
                className="w-full h-full object-cover"
              />
            </div>
            <div 
              className="absolute -bottom-6 -left-6 bg-white p-8 rounded-3xl shadow-lg border border-slate-300 max-w-xs"
              data-aos="zoom-in"
              data-aos-delay="600"
            >
              <p className="text-teal-600 font-black text-xs uppercase tracking-widest mb-2">
                Our Value
              </p>
              <p className="text-slate-800 font-bold italic">
                "We prioritize skill mastery over completion certificates."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 bg-slate-50 border-y border-slate-200/60 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-[48px] p-8 md:p-16 shadow-sm border border-slate-100 flex flex-col lg:flex-row gap-12 items-center" data-aos="fade-up">
            {/* Founder Image */}
            <div 
              className="w-48 h-48 md:w-64 md:h-64 rounded-[32px] overflow-hidden shrink-0 border-4 border-teal-500/20 shadow-2xl"
              data-aos="fade-right"
              data-aos-delay="200"
            >
              <img
                src={Profile}
                alt="CommuniSkill Founder"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Founder Text */}
            <div className="flex-grow" data-aos="fade-left" data-aos-delay="400">
              <Quote
                className="text-teal-500/20 mb-4"
                size={56}
                fill="currentColor"
              />
              <h3 className="text-3xl font-black text-slate-900 mb-2">
                A Note from the Founder
              </h3>
              <p className="text-teal-600 font-bold uppercase tracking-[0.2em] text-xs mb-6">
                Building the future of skill-sharing
              </p>

              <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
                <p>
                  "Hi, I'm <strong>Rameesa Rashid</strong>, the founder of <strong>CommuniSkill</strong>. I
                  started this platform because I saw a gap between expensive
                  bootcamps and low-quality free content. My vision was to
                  create a community where true experts could be rewarded for
                  their time, and students could learn without financial
                  stress."
                </p>
                <p>
                  By using a credit-based system, we ensure that every
                  interaction has value. We aren't just selling courses; we are
                  building a bridge between curiosity and mastery.
                </p>
              </div>

              <div className="mt-8">
                <p className="font-black text-slate-900 text-xl">
                  Rameesa Rashid
                </p>
                <p className="text-slate-400 font-medium">
                  Founder & Lead Architect, CommuniSkill
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;