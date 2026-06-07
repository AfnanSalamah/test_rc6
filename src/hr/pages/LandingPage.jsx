import {
  ArrowRight,
  Mail,
  Target,
  GitBranch,
  BarChart2,
  LogIn,
  UserPlus,
  FileText,
  Briefcase,
  Users,
  Zap,
  Award,
} from "lucide-react";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { COLORS } from "../styles/colors";
import logo from "../assets/logo.png";
import meetingImg from "../assets/meeting.png";
import "./LandingPage.css";

export default function LandingPage() {
  const navigate = useNavigate();
  const onOpenLogin  = () => navigate("/login");
  const onOpenSignup = () => navigate("/register");
  return (
    <div className="landing-page">
      <nav className="landing-nav">
        <div className="landing-logo">
          <img src={logo} alt="TalentFlow Logo" className="logo-img" />
        </div>

        <div className="nav-links">
          {[
            { label: "About Us", targetId: "about-us" },
            { label: "Contact", targetId: "contact-footer" },
          ].map(({ label, targetId }) => (
            <a
              key={label}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById(targetId)
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="nav-link"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button onClick={onOpenLogin} className="nav-login-btn">
  <LogIn size={18} />
  Login
</button>

<button onClick={onOpenSignup} className="nav-register-btn">
  <UserPlus size={18} />
  Register
</button>
        </div>
      </nav>

      <section className="hero-section">
<div className="hero-orb orb-one"></div>
<div className="hero-orb orb-two"></div>
<div className="hero-orb orb-three"></div>

 <div className="hero-content">
          <div className="hero-badge">✦ AI-Assisted Hiring Platform</div>

          <h1 className="hero-title">
            Hire Smarter.
            <br />
            Manage Talent Better.
          </h1>

          <p className="hero-description">
            TalentFlow helps HR teams screen resumes, rank candidates, and
            manage hiring pipelines in one intelligent workspace.
          </p>

          <div className="hero-buttons">
            <button onClick={onOpenSignup} className="primary-btn">
              Get Started <ArrowRight size={18} />
            </button>
            <button onClick={onOpenLogin} className="secondary-btn">
              Watch Demo
            </button>
          </div>
        </div>

          
      </section>

      <section className="meeting-strip">
        <img src={meetingImg} alt="Team Meeting" />
        <div>
          <h2>Built for modern hiring teams</h2>
          <p>
            Bring HR, recruiters, and hiring managers into one clear workflow.
          </p>
        </div>
      </section>

      <div id="about-us">
        <div className="feature-section">
          <h2>Everything you need to hire at scale</h2>

          <div className="feature-grid">
            {[
              {
                icon: Target,
                title: "AI Job Matching",
                desc: "Automatically match candidates to open roles with smart scoring.",
              },
              {
                icon: GitBranch,
                title: "Hiring Pipeline",
                desc: "Track every candidate from screening to offer in real time.",
              },
              {
                icon: BarChart2,
                title: "Analytics & Reports",
                desc: "Understand hiring velocity, source quality, and performance.",
              },
              {
                icon: FileText,
                title: "Resume Parser",
                desc: "Extract skills, experience, and education from resumes quickly.",
              },
            ].map((feature, index) => (
              <div className="feature-card" key={index}>
                <div className="feature-icon">
                  <feature.icon size={22} color={COLORS.deepBlue} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

       <div className="stats-section">
  <div className="stats-track">
    {[
      { value: "276", label: "Active Jobs", icon: Briefcase },
      { value: "31.3K", label: "Candidates", icon: Users },
      { value: "60%", label: "Faster Screening", icon: Zap },
      { value: "98%", label: "Client Satisfaction", icon: Award },

      { value: "276", label: "Active Jobs", icon: Briefcase },
      { value: "31.3K", label: "Candidates", icon: Users },
      { value: "60%", label: "Faster Screening", icon: Zap },
      { value: "98%", label: "Client Satisfaction", icon: Award },
    ].map((item, index) => (
      <div className="stat-box" key={`${item.label}-${index}`}>
        <div className="stat-icon">
          <item.icon size={24} />
        </div>

        <strong>{item.value}</strong>
        <span>{item.label}</span>
      </div>
    ))}
  </div>
</div>
      </div>

      <div className="cta-section">
        <h2>Ready to transform your hiring?</h2>
        <p>Join companies already using TalentFlow to hire smarter.</p>
        <button onClick={onOpenSignup}>Start for Free</button>
      </div>

      <footer id="contact-footer" className="contact-footer">
        <div>
          <div className="footer-logo">
            <img src={logo} alt="TalentFlow Logo" />
          </div>
          <p>AI-Assisted Hiring Platform</p>
          <div className="footer-email">
            <Mail size={20} color={COLORS.deepBlue} />
            talentflow@gmail.com
          </div>
            <div className="footer-social-icons">
  <a href="#" onClick={(e) => e.preventDefault()}>
    <FaInstagram />
    <span>@talentflow</span>
  </a>

  <a href="#" onClick={(e) => e.preventDefault()}>
    <FaLinkedin />
    <span>TalentFlow</span>
  </a>
</div>
        </div>

      
      </footer>
    </div>
  );
}