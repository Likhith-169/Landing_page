import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase.config";
import { signOut, onAuthStateChanged } from "firebase/auth";
import "../App.css";

export default function LandingPage() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      // If user is logged in, redirect to dashboard
      if (currentUser) {
        navigate("/dashboard");
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        console.log("User signed out");
      })
      .catch((error) => {
        console.error("Error signing out: ", error);
      });
  };

  const services = [
    { title: "Resume Analytics", desc: "AI-powered resume analysis with skill extraction and job matching insights.", icon: "📊" },
    { title: "Aptitude Testing", desc: "Interactive assessments for problem-solving and logical reasoning skills.", icon: "🧠" },
    { title: "Mock Interviews", desc: "Realistic 3D avatar interviews with instant feedback on communication.", icon: "🎯" },
    { title: "Code Evaluator", desc: "Safe coding environment with instant feedback and testing capabilities.", icon: "💻" },
    { title: "Performance Dashboard", desc: "Track progress and identify improvement areas with detailed analytics.", icon: "📈" },
    { title: "Practice & Connect", desc: "Learn with mentors and build confidence through collaborative practice.", icon: "🤝" },
  ];

  return (
    <div style={styles.page}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.logo}>
          <span style={styles.logoText}>Hyrily</span>
        </div>
        <div style={styles.nav}>
          {user ? (
            <button onClick={handleLogout} style={styles.signInBtn}>Logout</button>
          ) : (
            <>
              <Link to="/login" style={styles.navLink}>
                <button style={styles.signInBtn}>Sign In</button>
              </Link>
              <Link to="/register" style={styles.navLink}>
                <button style={styles.registerBtn}>Get Started</button>
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>
            Your Shortcut to 
            <span style={styles.highlight}> Success..</span>
          </h1>
          
          <div style={styles.heroButtons}>
            
            
          </div>
        </div>
      </section>

      {/* Services */}
      <section style={styles.servicesSection}>
        <h2 style={styles.sectionTitle}>Everything You Need to Succeed</h2>
        <div style={styles.services}>
          {services.map((service, i) => (
            <div key={i} style={styles.card}>
              <div style={styles.cardIcon}>{service.icon}</div>
              <h3 style={styles.cardTitle}>{service.title}</h3>
              <p style={styles.cardDesc}>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <p style={styles.footerText}>
          Ready to accelerate your career? 
          <Link to="/register" style={styles.footerLink}> Join thousands of professionals today.</Link>
        </p>
      </footer>
    </div>
  );
}

// styles object remains the same from your original code
const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "#333",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 2px 20px rgba(0, 0, 0, 0.1)",
  },
  logo: {
    display: "flex",
    alignItems: "center",
  },
  logoText: {
    fontWeight: "700",
    fontSize: "24px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  nav: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  navLink: {
    textDecoration: "none",
  },
  signInBtn: {
    padding: "10px 20px",
    background: "transparent",
    color: "#667eea",
    border: "2px solid #667eea",
    borderRadius: "25px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
  registerBtn: {
    padding: "12px 24px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
  },
  hero: {
    padding: "80px 40px",
    textAlign: "center",
    color: "white",
  },
  heroContent: {
    maxWidth: "800px",
    margin: "0 auto",
  },
  heroTitle: {
    fontSize: "4rem",
    fontWeight: "800",
    marginBottom: "20px",
    lineHeight: "1.1",
    textShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
  },
  highlight: {
    background: "linear-gradient(45deg, #ffd700, #ffed4e)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    textShadow: "none",
  },
  heroSubtitle: {
    fontSize: "1.4rem",
    marginBottom: "40px",
    opacity: "0.95",
    lineHeight: "1.6",
    fontWeight: "400",
  },
  heroButtons: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  servicesSection: {
    padding: "100px 40px",
    background: "white",
  },
  sectionTitle: {
    textAlign: "center",
    fontSize: "3rem",
    fontWeight: "800",
    marginBottom: "80px",
    color: "#333",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  services: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "40px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  card: {
    background: "white",
    padding: "40px 30px",
    borderRadius: "25px",
    textAlign: "center",
    boxShadow: "0 15px 35px rgba(0, 0, 0, 0.1)",
    transition: "all 0.4s ease",
    border: "1px solid rgba(102, 126, 234, 0.1)",
    position: "relative",
    overflow: "hidden",
  },
  cardIcon: {
    fontSize: "4rem",
    marginBottom: "25px",
    display: "block",
  },
  cardTitle: {
    fontSize: "1.6rem",
    fontWeight: "700",
    marginBottom: "20px",
    color: "#333",
  },
  cardDesc: {
    fontSize: "1.1rem",
    color: "#666",
    lineHeight: "1.7",
    fontWeight: "400",
  },
  footer: {
    padding: "60px 40px",
    textAlign: "center",
    background: "rgba(255, 255, 255, 0.1)",
    color: "white",
  },
  footerText: {
    fontSize: "1.3rem",
    opacity: "0.95",
    fontWeight: "500",
  },
  footerLink: {
    color: "#ffd700",
    textDecoration: "none",
    fontWeight: "700",
    textShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
  },
};
