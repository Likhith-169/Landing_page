import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase.config"; // ✅ import at top
import { createUserWithEmailAndPassword } from "firebase/auth";

export default function Register() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone must be 10 digits";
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
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );
        console.log("User Registered:", userCredential.user);
        alert("Registration Successful!");
        navigate("/dashboard");
      } catch (error) {
        console.error(error.message);
        alert(error.message);
      }
    }
  };

  return (
    <div style={styles.container}>
      <h2>Register</h2>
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

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          style={styles.input}
        />
        {errors.confirmPassword && (
          <p style={styles.error}>{errors.confirmPassword}</p>
        )}

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          style={styles.input}
        />
        {errors.phone && <p style={styles.error}>{errors.phone}</p>}

        <button type="submit" style={styles.button}>
          Register
        </button>
      </form>

      <div style={styles.oauth}>
        <p>Or sign up with:</p>
        <button style={styles.oauthButton} onClick={() => alert("Google sign-in not yet connected")}>
          Google
        </button>
        <button style={styles.oauthButton}>Facebook</button>
        <button style={styles.oauthButton}>Apple</button>
      </div>

      <p>
        Already have an account? <Link to="/login">Login</Link>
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
    textAlign: "center",
    marginTop: "50px",
    marginBottom: "50px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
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
    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)"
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
