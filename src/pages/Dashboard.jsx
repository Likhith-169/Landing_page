import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase.config";
import { signOut, onAuthStateChanged } from "firebase/auth";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Function to extract and format username from email
  const getUserName = (email) => {
    if (!email) return "User";
    
    // Get the part before @ symbol
    const username = email.split('@')[0];
    
    // Remove numbers and special characters, keep only letters
    const cleanName = username.replace(/[0-9._-]/g, '');
    
    // If clean name is empty or too short, use the original username
    if (cleanName.length < 2) {
      return username.charAt(0).toUpperCase() + username.slice(1);
    }
    
    // Capitalize first letter and return
    return cleanName.charAt(0).toUpperCase() + cleanName.slice(1);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        // If no user is logged in, redirect to login page
        navigate("/login");
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        console.log("User signed out");
        navigate("/");
      })
      .catch((error) => {
        console.error("Error signing out: ", error);
      });
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.loadingText}>Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect to login
  }

  return (
    <div style={styles.page}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.logo}>
          <span style={styles.logoText}>Hyrily Dashboard</span>
        </div>
        <div style={styles.userInfo}>
          <span style={styles.userEmail}>{user.email}</span>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </header>

      {/* Welcome Section */}
      <section style={styles.welcomeSection}>
        <div style={styles.welcomeContent}>
          <h1 style={styles.welcomeTitle}>
            Welcome back, <span style={styles.highlight}>{getUserName(user.email)}</span>!
          </h1>
          <p style={styles.welcomeSubtitle}>
            Ready to continue your career journey? Explore our tools below.
          </p>
        </div>
      </section>

      {/* Dashboard Tools */}
      <section style={styles.toolsSection}>
        <h2 style={styles.sectionTitle}>Your Career Tools</h2>
        <div style={styles.toolsGrid}>
          <div style={styles.toolCard}>
            <div style={styles.toolIcon}>📊</div>
            <h3 style={styles.toolTitle}>Resume Analytics</h3>
            <p style={styles.toolDesc}>Analyze and optimize your resume with AI insights.</p>
            <button style={styles.toolButton}>Get Started</button>
          </div>
          
          <div style={styles.toolCard}>
            <div style={styles.toolIcon}>🧠</div>
            <h3 style={styles.toolTitle}>Aptitude Testing</h3>
            <p style={styles.toolDesc}>Test your skills with interactive assessments.</p>
            <button style={styles.toolButton}>Take Test</button>
          </div>
          
          <div style={styles.toolCard}>
            <div style={styles.toolIcon}>🎯</div>
            <h3 style={styles.toolTitle}>Mock Interviews</h3>
            <p style={styles.toolDesc}>Practice with AI-powered interview simulations.</p>
            <button style={styles.toolButton}>Start Practice</button>
          </div>
          
          <div style={styles.toolCard}>
            <div style={styles.toolIcon}>💻</div>
            <h3 style={styles.toolTitle}>Code Evaluator</h3>
            <p style={styles.toolDesc}>Test your coding skills in a safe environment.</p>
            <button style={styles.toolButton}>Code Now</button>
          </div>
          
          <div style={styles.toolCard}>
            <div style={styles.toolIcon}>📈</div>
            <h3 style={styles.toolTitle}>Performance Dashboard</h3>
            <p style={styles.toolDesc}>Track your progress and improvement areas.</p>
            <button style={styles.toolButton}>View Progress</button>
          </div>
          
          <div style={styles.toolCard}>
            <div style={styles.toolIcon}>🤝</div>
            <h3 style={styles.toolTitle}>Practice & Connect</h3>
            <p style={styles.toolDesc}>Connect with mentors and practice together.</p>
            <button style={styles.toolButton}>Connect</button>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section style={styles.statsSection}>
        <h2 style={styles.sectionTitle}>Your Progress</h2>
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>0</div>
            <div style={styles.statLabel}>Tests Completed</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>0</div>
            <div style={styles.statLabel}>Interviews Practiced</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>0</div>
            <div style={styles.statLabel}>Skills Assessed</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>0%</div>
            <div style={styles.statLabel}>Profile Complete</div>
          </div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "#333",
  },
  loadingContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    fontSize: "1.5rem",
  },
  loadingText: {
    fontWeight: "600",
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
  userInfo: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  userEmail: {
    color: "#667eea",
    fontWeight: "600",
  },
  logoutBtn: {
    padding: "10px 20px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
  welcomeSection: {
    padding: "60px 40px",
    textAlign: "center",
    color: "white",
  },
  welcomeContent: {
    maxWidth: "800px",
    margin: "0 auto",
  },
  welcomeTitle: {
    fontSize: "3rem",
    fontWeight: "700",
    marginBottom: "20px",
    lineHeight: "1.2",
  },
  highlight: {
    background: "linear-gradient(45deg, #ffd700, #ffed4e)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  welcomeSubtitle: {
    fontSize: "1.3rem",
    opacity: "0.9",
    lineHeight: "1.6",
  },
  toolsSection: {
    padding: "60px 40px",
    background: "white",
  },
  sectionTitle: {
    textAlign: "center",
    fontSize: "2.5rem",
    fontWeight: "700",
    marginBottom: "50px",
    color: "#333",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  toolsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "30px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  toolCard: {
    background: "white",
    padding: "30px",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
    transition: "all 0.3s ease",
    border: "1px solid rgba(102, 126, 234, 0.1)",
  },
  toolIcon: {
    fontSize: "3rem",
    marginBottom: "20px",
  },
  toolTitle: {
    fontSize: "1.4rem",
    fontWeight: "600",
    marginBottom: "15px",
    color: "#333",
  },
  toolDesc: {
    fontSize: "1rem",
    color: "#666",
    lineHeight: "1.6",
    marginBottom: "20px",
  },
  toolButton: {
    padding: "12px 24px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
  statsSection: {
    padding: "60px 40px",
    background: "rgba(255, 255, 255, 0.1)",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "30px",
    maxWidth: "800px",
    margin: "0 auto",
  },
  statCard: {
    background: "rgba(255, 255, 255, 0.9)",
    padding: "30px",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
  },
  statNumber: {
    fontSize: "2.5rem",
    fontWeight: "700",
    color: "#667eea",
    marginBottom: "10px",
  },
  statLabel: {
    fontSize: "1rem",
    color: "#666",
    fontWeight: "600",
  },
};