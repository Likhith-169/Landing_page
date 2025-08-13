import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // ✅ Added useNavigate for redirect
import { auth } from "../firebase.config";
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth"; // ✅ Added Google login

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate(); // ✅ Hook for navigation after login

  const validate = () => {
    const newErrors = {};

    // Email format
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    // Password required
    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      try {
        const userCredential = await signInWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );
        console.log("User Logged In:", userCredential.user);
        alert("Login Successful!");
        navigate("/dashboard"); // ✅ Redirect after successful login
      } catch (error) {
        console.error(error.message);
        alert(error.message);
      }
    }
  };

  // ✅ Added Google Sign-in handler
  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      console.log("Google User:", result.user);
      navigate("/dashboard"); // Redirect after Google login
    } catch (error) {
      console.error(error.message);
      alert(error.message);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
        />
        {errors.email && <p style={styles.error}>{errors.email}</p>}

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
        />
        {errors.password && <p style={styles.error}>{errors.password}</p>}

        <button type="submit" style={styles.button}>
          Login
        </button>
      </form>

      <div style={styles.oauth}>
        <p>Or sign in with:</p>
        {/* ✅ Google login button now actually works */}
        <button style={styles.oauthButton} onClick={handleGoogleLogin}>
          Google
        </button>
        <button style={styles.oauthButton}>Facebook</button>
        <button style={styles.oauthButton}>Apple</button>
      </div>

      <p>
        Don't have an account? <Link to="/register">Register</Link>
      </p>
      
      <p>
        <Link to="/" style={styles.backLink}>← Back to Home</Link>
      </p>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    background: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    marginTop: "50px",
    marginBottom: "50px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    width: "100%"
  },
  input: {
    margin: "8px 0",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    width: "100%",
    maxWidth: "300px"
  },
  button: {
    padding: "12px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "10px",
    width: "100%",
    maxWidth: "300px",
    fontWeight: "600",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
  },
  error: {
    color: "red",
    fontSize: "0.9em",
    marginTop: "-5px",
  },
  oauth: {
    marginTop: "20px",
    textAlign: "center",
  },
  oauthButton: {
    padding: "8px",
    margin: "5px",
    border: "1px solid #ccc",
    background: "#f5f5f5",
    borderRadius: "4px",
    cursor: "pointer",
  },
  backLink: {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "bold"
  }
};
