import "../styles/About.css";
import {
  FaShieldAlt,
  FaRobot,
  FaChartLine,
  FaWhatsapp,
  FaHospital,
  FaUpload,
  FaUserMd,
  FaBullseye,
} from "react-icons/fa";

function About() {
  const features = [
    { icon: <FaRobot />, title: "AI Recommendation Engine", text: "Predicts which patients are likely to miss follow-ups before revenue is lost." },
    { icon: <FaHospital />, title: "Patient Recovery Intelligence", text: "Prioritizes high-risk patients so hospital staff can intervene earlier." },
    { icon: <FaChartLine />, title: "Recovery Analytics", text: "Tracks recovered revenue, recovery rates and hospital performance in real time." },
    { icon: <FaWhatsapp />, title: "WhatsApp Follow-up Automation", text: "Sends automatic reminders and high-risk alerts directly to patients." },
    { icon: <FaUpload />, title: "Bulk Patient Upload", text: "Import thousands of patient records securely using Excel or CSV." },
    { icon: <FaUserMd />, title: "Doctor Performance Insights", text: "Compares recovery speed and outcomes across doctors and departments." },
    { icon: <FaShieldAlt />, title: "Works Alongside Your HMS", text: "Layers on top of your existing Hospital Management System — no rip and replace." },
    { icon: <FaBullseye />, title: "Executive Reporting", text: "Gives hospital leadership a clear, real-time view of recovery and revenue." },
  ];

  return (
    <>
      <section className="about-hero" data-aos="fade-up">
        <span>ABOUT MEDYFLOW AI</span>
        <h1>Recovery Intelligence, Built For Hospitals</h1>
        <p>
          MedYFlow AI is an AI-powered Healthcare Recovery Intelligence Platform
          that works alongside your existing Hospital Management System to help
          hospitals recover more patients, reduce missed follow-ups, and protect
          revenue that would otherwise be lost.
        </p>
      </section>

      <section className="about-mission" data-aos="fade-up">
        <div className="mission-card">
          <span>OUR MISSION</span>
          <p>
            To help hospitals improve patient recovery, reduce missed
            follow-ups, increase revenue, and deliver better patient outcomes
            through AI-powered Recovery Intelligence.
          </p>
        </div>

        <div className="mission-card">
          <span>OUR VISION</span>
          <p>
            To become the world's leading Patient Recovery Intelligence
            Platform — helping every hospital recover more patients while
            improving operational efficiency.
          </p>
        </div>
      </section>

      <section className="about-features" data-aos="fade-up">
        <div className="section-title">
          <span>WHAT WE DO</span>
          <h2>A Complete Recovery Intelligence Platform</h2>
          <p>
            MedYFlow AI combines intelligent automation, analytics and patient
            recovery workflows into one platform built specifically for
            hospitals.
          </p>
        </div>

        <div className="about-feature-grid">
          {features.map((item, index) => (
            <div className="about-feature-card" key={index} data-aos="zoom-in" data-aos-delay={index * 60}>
              <div className="about-feature-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-security" data-aos="fade-up">
        <div className="section-title">
          <span>SECURITY & TRUST</span>
          <h2>Built On Secure Foundations</h2>
        </div>

        <div className="security-grid">
          <div className="security-item">Secure authentication for every user</div>
          <div className="security-item">Role-based access control</div>
          <div className="security-item">Hospital-wise data isolation</div>
          <div className="security-item">Encrypted data storage</div>
          <div className="security-item">Regular automated backups</div>
          <div className="security-item">Modern, monitored cloud infrastructure</div>
        </div>
      </section>

      <section className="about-founder" data-aos="fade-up">
        <div className="founder-card">
          <span>FOUNDER</span>
          <h2>Yousaf Shaik</h2>
          <p className="founder-role">Founder &amp; Chief Executive Officer, MedYFlow AI</p>
          <p>
            MedYFlow AI was built to close a gap most hospitals live with
            every day: patients who fall through the cracks after a missed
            appointment, and the revenue that quietly disappears with them.
            The platform is designed to sit alongside the systems hospitals
            already use, not replace them.
          </p>
        </div>
      </section>

      <section className="about-cta" data-aos="zoom-in">
        <h2>See MedYFlow AI In Your Hospital</h2>
        <p>Book a Hospital Executive Assessment and we'll walk you through it.</p>
        <a href="/#contact" className="primary-btn">Book Executive Assessment</a>
      </section>
    </>
  );
}

export default About;
