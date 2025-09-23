// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./Auth.css";

// export default function Signup() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     companyName: "",
//     companyDescription: "",
//     category: "",
//     usp: "",
//     bniChapter: "",
//     product: "",
//     position: "Member",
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
//   e.preventDefault();

//   try {
//     const response = await fetch("http://localhost:5000/api/auth/signup", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(formData),
//     });

//     const data = await response.json();

//     if (response.ok) {
//       // ✅ Save user with _id in localStorage
//       if (data.user) {
//         localStorage.setItem("user", JSON.stringify(data.user));
//       }

//       alert(data.message || "User registered successfully");

//       navigate("/profile"); // Redirect to profile after signup
//     } else {
//       alert(data.message || "Signup failed");
//     }
//   } catch (error) {
//     console.error("Signup error:", error);
//     alert("Something went wrong. Please try again.");
//   }
// };


//   return (
//     <div className="auth-container">
//       <form className="auth-form" onSubmit={handleSubmit}>
//         <h2>Sign Up</h2>

//         {[
//           { label: "Name", name: "name", type: "text", placeholder: "Enter your name" },
//           { label: "Email", name: "email", type: "email", placeholder: "Enter your email" },
//           { label: "Company Name", name: "companyName", type: "text", placeholder: "Enter company name" },
//           { label: "Company Description", name: "companyDescription", type: "text", placeholder: "Describe your company" },
//           { label: "Category", name: "category", type: "text", placeholder: "Enter category" },
//           { label: "USP", name: "usp", type: "text", placeholder: "Enter USP" },
//           { label: "BNI Chapter", name: "bniChapter", type: "text", placeholder: "Enter BNI Chapter" },
//           { label: "Product", name: "product", type: "text", placeholder: "Enter product" },
//           { label: "Password", name: "password", type: "password", placeholder: "Enter password" },
//         ].map(({ label, name, type, placeholder }) => (
//           <div key={name}>
//             <label htmlFor={name}>{label}</label>
//             <input
//               id={name}
//               name={name}
//               type={type}
//               placeholder={placeholder}
//               value={formData[name]}
//               onChange={handleChange}
//               required
//             />
//           </div>
//         ))}

//         <label htmlFor="position">Position</label>
//         <select
//           id="position"
//           name="position"
//           value={formData.position}
//           onChange={handleChange}
//         >
//           <option value="Member">Member</option>
//           <option value="Guest">Guest</option>
//           <option value="Admin">Admin</option>
//         </select>

//         <button type="submit">Sign Up</button>
//         <p>
//           Already have an account? <Link to="/">Login</Link>
//         </p>
//       </form>
//     </div>
//   );
// }




// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./Auth.css";

// export default function Signup() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     companyName: "",
//     companyDescription: "",
//     category: "",
//     usp: "",
//     bniChapter: "",
//     product: "",
//     position: "Member",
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
//         ...formData,
//         email: formData.email.trim().toLowerCase(),
//         bniChapter: formData.bniChapter.trim(),
//       };

//       const response = await fetch("http://localhost:5000/api/auth/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         if (data.user) localStorage.setItem("user", JSON.stringify(data.user));
//         alert(data.message || "User registered successfully");
//         navigate("/login");
//       } else {
//         alert(data.message || "Signup failed");
//       }
//     } catch (error) {
//       console.error("Signup error:", error);
//       alert("Something went wrong. Please try again.");
//     }
//   };

//   return (
//     <div className="auth-container">
//       <form className="auth-form" onSubmit={handleSubmit}>
//         <h2>Sign Up</h2>

//         {[
//           { label: "Name", name: "name", type: "text" },
//           { label: "Email", name: "email", type: "email" },
//           { label: "Company Name", name: "companyName", type: "text" },
//           { label: "Company Description", name: "companyDescription", type: "text" },
//           { label: "Category", name: "category", type: "text" },
//           { label: "USP", name: "usp", type: "text" },
//           { label: "BNI Chapter", name: "bniChapter", type: "text" },
//           { label: "Product", name: "product", type: "text" },
//           { label: "Password", name: "password", type: "password" },
//         ].map(({ label, name, type }) => (
//           <div key={name}>
//             <label htmlFor={name}>{label}</label>
//             <input
//               id={name}
//               name={name}
//               type={type}
//               placeholder={`Enter ${label}`}
//               value={formData[name]}
//               onChange={handleChange}
//               required
//             />
//           </div>
//         ))}

//         <label htmlFor="position">Position</label>
//         <select
//           id="position"
//           name="position"
//           value={formData.position}
//           onChange={handleChange}
//         >
//           <option value="Member">Member</option>
//           <option value="Guest">Guest</option>
//           <option value="Admin">Admin</option>
//         </select>

//         <button type="submit">Sign Up</button>
//         <p>
//           Already have an account? <Link to="/login">Login</Link>
//         </p>
//       </form>
//     </div>
//   );
// }





// src/components/SignUp.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    companyName: "",
    companyDescription: "",
    category: "",
    usp: "",
    bniChapter: "",
    product: "",
    position: "Member",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrorMsg("");
  };

  const validate = () => {
    if (!form.name.trim()) return "Please enter Name.";
    if (!form.email.trim()) return "Please enter Email.";
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(form.email)) return "Enter a valid email address.";
    if (!form.companyName.trim()) return "Please enter Company Name.";
    if (!form.category.trim()) return "Please enter Category.";
    if (!form.usp.trim()) return "Please enter USP.";
    if (!form.bniChapter.trim()) return "Please enter BNI Chapter.";
    if (!form.product.trim()) return "Please enter Product.";
    if (!form.password || form.password.length < 6)
      return "Password must be at least 6 characters.";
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
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.message || "Signup failed. Try again.");
        setLoading(false);
        return;
      }

      setLoading(false);
      navigate("/login");
    } catch (err) {
      console.error(err);
      setErrorMsg("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <h2 className="auth-title">Sign Up</h2>

        {errorMsg && <div className="auth-error">{errorMsg}</div>}

        <label className="auth-label">Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={onChange}
          className="auth-input"
        />

        <label className="auth-label">Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={onChange}
          className="auth-input"
        />

        <label className="auth-label">Company Name</label>
        <input
          type="text"
          name="companyName"
          placeholder="Enter Company Name"
          value={form.companyName}
          onChange={onChange}
          className="auth-input"
        />

        <label className="auth-label">Company Description</label>
        <input
          type="text"
          name="companyDescription"
          placeholder="Enter Company Description"
          value={form.companyDescription}
          onChange={onChange}
          className="auth-input"
        />

        <label className="auth-label">Category</label>
        <input
          type="text"
          name="category"
          placeholder="Enter Category"
          value={form.category}
          onChange={onChange}
          className="auth-input"
        />

        <label className="auth-label">USP</label>
        <input
          type="text"
          name="usp"
          placeholder="Enter USP"
          value={form.usp}
          onChange={onChange}
          className="auth-input"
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

        <label className="auth-label">Product</label>
        <input
          type="text"
          name="product"
          placeholder="Enter Product"
          value={form.product}
          onChange={onChange}
          className="auth-input"
        />

        <label className="auth-label">Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={form.password}
          onChange={onChange}
          className="auth-input"
        />

        <label className="auth-label">Position</label>
        <select
          name="position"
          value={form.position}
          onChange={onChange}
          className="auth-input"
        >
          <option value="Member">Member</option>
          <option value="Leader">Leader</option>
        </select>

        <button className="auth-btn" type="submit" disabled={loading}>
          {loading ? "Signing Up..." : "Sign Up"}
        </button>

        <p className="auth-footer">
          Already have an account?{" "}
          <span className="auth-link" onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
