// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./Auth.css";

// export default function Login() {
//   const [formData, setFormData] = useState({
//     email: "",
//     bniChapter: "",
//     password: "",
//   });

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await fetch("http://localhost:5000/api/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       });

//       const data = await response.json();

//       if (response.ok) {
//   alert(data.message); // "Login successful"
//   localStorage.setItem("user", JSON.stringify(data.user));
//   localStorage.setItem("token", data.token);

//   // ✅ Pass user info to Chat via state
//   navigate("/chat", { state: { user: data.user } });
// } else {
//         alert(data.message || "Login failed");
//       }
//     } catch (error) {
//       console.error("Login error:", error);
//       alert("Something went wrong. Please try again.");
//     }
//   };

//   return (
//     <div className="auth-container">
//       <form className="auth-form" onSubmit={handleSubmit}>
//         <h2>Login</h2>

//         <label htmlFor="email">Email</label>
//         <input
//           type="email"
//           id="email"
//           name="email"
//           placeholder="Enter your email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />

//         <label htmlFor="bniChapter">BNI Chapter</label>
//         <input
//           type="text"
//           id="bniChapter"
//           name="bniChapter"
//           placeholder="Enter BNI Chapter"
//           value={formData.bniChapter}
//           onChange={handleChange}
//           required
//         />

//         <label htmlFor="password">Password</label>
//         <input
//           type="password"
//           id="password"
//           name="password"
//           placeholder="Enter password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//         />

//         <button type="submit">Login</button>
//         <p>
//           Don't have an account? <Link to="/signup">Sign Up</Link>
//         </p>
//       </form>
//     </div>
//   );
// }






// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./Auth.css";

// export default function Login() {
//   const [formData, setFormData] = useState({
//     email: "",
//     bniChapter: "",
//     password: "",
//   });

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const payload = {
//         email: formData.email.trim().toLowerCase(),
//         bniChapter: formData.bniChapter.trim(),
//         password: formData.password,
//       };

//       const response = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         localStorage.setItem("user", JSON.stringify(data.user));
//         localStorage.setItem("token", data.token);
//         alert(data.message || "Login successful");
//         navigate("/chat", { state: { user: data.user } });
//       } else {
//         alert(data.message || "Login failed");
//       }
//     } catch (error) {
//       console.error("Login error:", error);
//       alert("Something went wrong. Please try again.");
//     }
//   };

//   return (
//     <div className="auth-container">
//       <form className="auth-form" onSubmit={handleSubmit}>
//         <h2>Login</h2>

//         <label htmlFor="email">Email</label>
//         <input
//           type="email"
//           id="email"
//           name="email"
//           placeholder="Enter your email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />

//         <label htmlFor="bniChapter">BNI Chapter</label>
//         <input
//           type="text"
//           id="bniChapter"
//           name="bniChapter"
//           placeholder="Enter BNI Chapter"
//           value={formData.bniChapter}
//           onChange={handleChange}
//           required
//         />

//         <label htmlFor="password">Password</label>
//         <input
//           type="password"
//           id="password"
//           name="password"
//           placeholder="Enter password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//         />

//         <button type="submit">Login</button>
//         <p>
//           Don't have an account? <Link to="/signup">Sign Up</Link>
//         </p>
//       </form>
//     </div>
//   );
// }







// src/components/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    bniChapter: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrorMsg("");
  };

  const validate = () => {
    if (!form.email.trim()) return "Please enter email.";
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(form.email)) return "Enter a valid email address.";
    if (!form.bniChapter.trim()) return "Please enter BNI Chapter.";
    if (!form.password) return "Please enter password.";
    if (form.password.length < 6) return "Password must be at least 6 characters.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.message || "Login failed. Check credentials.");
        setLoading(false);
        return;
      }

      // Store token and user if backend provides
      if (data.token) localStorage.setItem("token", data.token);
      if (data.user) localStorage.setItem("user", JSON.stringify(data.user));

      setLoading(false);
      navigate("/chat", { state: { user: data.user } });
    } catch (err) {
      console.error(err);
      setErrorMsg("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <h2 className="auth-title">Login</h2>

        {errorMsg && <div className="auth-error">{errorMsg}</div>}

        <label className="auth-label">Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={onChange}
          className="auth-input"
          autoComplete="email"
        />

        <label className="auth-label">BNI Chapter</label>
        <input
          type="text"
          name="bniChapter"
          placeholder="Enter BNI Chapter"
          value={form.bniChapter}
          onChange={onChange}
          className="auth-input"
        />

        <label className="auth-label">Password</label>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter password"
            value={form.password}
            onChange={onChange}
            className="auth-input"
            autoComplete="current-password"
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="auth-btn"
            style={{
              width: "auto",
              padding: "6px 12px",
              background: "#f1f5f9",
              color: "#0f172a",
              fontSize: "13px",
              fontWeight: "500",
            }}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <button className="auth-btn" type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="auth-footer">
          Don't have an account?{" "}
          <span className="auth-link" onClick={() => navigate("/signup")}>
            Sign Up
          </span>
        </p>
      </form>
    </div>
  );
}
