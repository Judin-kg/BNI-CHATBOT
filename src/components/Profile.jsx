// import React, { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";

// export default function Profile() {
//   const location = useLocation();

//   // Get user info from navigation OR localStorage
//   const userInfo =
//     location.state?.user || JSON.parse(localStorage.getItem("user") || "{}");

//   const [user, setUser] = useState(userInfo);

//   useEffect(() => {
//     if (!user._id) {
//       console.log("No user found, redirect to login if needed");
//     }
//   }, [user]);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Profile</h2>
//       {user._id ? (
//         <div>
//           <p><strong>Name:</strong> {user.name}</p>
//           <p><strong>Email:</strong> {user.email}</p>
//           <p><strong>Company Name:</strong> {user.companyName}</p>
//           <p><strong>Company Description:</strong> {user.companyDescription}</p>
//           <p><strong>Category:</strong> {user.category}</p>
//           <p><strong>USP:</strong> {user.usp}</p>
//           <p><strong>BNI Chapter:</strong> {user.bniChapter}</p>
//           <p><strong>Product:</strong> {user.product}</p>
//           <p><strong>Position:</strong> {user.position}</p>
//         </div>
//       ) : (
//         <p>No profile data available.</p>
//       )}
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";

// export default function Profile() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   // Get user info from navigation OR localStorage
//   const userInfo =
//     location.state?.user || JSON.parse(localStorage.getItem("user") || "{}");
    
// console.log('====================================');
// console.log(localStorage,"zzzzzzzzzzzzzzzz");
// console.log('====================================');

//     console.log('====================================');
//     console.log(userInfo._id,"lllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllll");
//     console.log('====================================');

//   const [user, setUser] = useState(userInfo);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!userInfo._id) {
//       console.log("No user found, redirecting to login...");
//       navigate("/profile"); // ✅ redirect to login, not profile
//       return;
//     }

//     // ✅ Fetch user profile from backend
//     fetch(`http://localhost:5000/api/auth/users/${userInfo._id}`)
//       .then((res) => res.json())
//       .then((data) => {
//         setUser(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Profile fetch error:", err);
//         setLoading(false);
//       });
//   }, [userInfo._id, navigate]);

//   if (loading) return <p>Loading profile...</p>;

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Profile</h2>
//       {user && user._id ? (
//         <div>
//           <p><strong>Name:</strong> {user.name}</p>
//           <p><strong>Email:</strong> {user.email}</p>
//           <p><strong>Company Name:</strong> {user.companyName}</p>
//           <p><strong>Company Description:</strong> {user.companyDescription}</p>
//           <p><strong>Category:</strong> {user.category}</p>
//           <p><strong>USP:</strong> {user.usp}</p>
//           <p><strong>BNI Chapter:</strong> {user.bniChapter}</p>
//           <p><strong>Product:</strong> {user.product}</p>
//           <p><strong>Position:</strong> {user.position}</p>
//         </div>
//       ) : (
//         <p>No profile data available.</p>
//       )}
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./Profile.css";

export default function Profile() {
  const location = useLocation();
  const userInfo =
    location.state?.user || JSON.parse(localStorage.getItem("user") || "{}");

  const [user, setUser] = useState(userInfo);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState(userInfo);

  useEffect(() => {
    setFormData(user);
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/auth/update/${user._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
        localStorage.setItem("user", JSON.stringify(data.user)); // ✅ keep updated user
        setEditMode(false);
        alert("Profile updated successfully!");
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="profile">
      <h2>Profile</h2>

      {editMode ? (
        <div>
          <input
            type="text"
            name="name"
            value={formData.name || ""}
            onChange={handleChange}
            placeholder="Name"
          />
          <input
            type="text"
            name="companyName"
            value={formData.companyName || ""}
            onChange={handleChange}
            placeholder="Company Name"
          />
          <input
            type="text"
            name="companyDescription"
            value={formData.companyDescription || ""}
            onChange={handleChange}
            placeholder="Company Description"
          />
          <input
            type="text"
            name="category"
            value={formData.category || ""}
            onChange={handleChange}
            placeholder="Category"
          />
          <input
            type="text"
            name="usp"
            value={formData.usp || ""}
            onChange={handleChange}
            placeholder="USP"
          />
          <input
            type="text"
            name="product"
            value={formData.product || ""}
            onChange={handleChange}
            placeholder="Product"
          />
          <input
            type="text"
            name="bniChapter"
            value={formData.bniChapter || ""}
            onChange={handleChange}
            placeholder="BNI Chapter"
          />

          <button onClick={handleUpdate}>Save</button>
          <button onClick={() => setEditMode(false)}>Cancel</button>
        </div>
      ) : (
        <div>
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Company:</b> {user.companyName}</p>
          <p><b>Description:</b> {user.companyDescription}</p>
          <p><b>Category:</b> {user.category}</p>
          <p><b>USP:</b> {user.usp}</p>
          <p><b>Product:</b> {user.product}</p>
          <p><b>BNI Chapter:</b> {user.bniChapter}</p>

          <button onClick={() => setEditMode(true)}>Edit Profile</button>
        </div>
      )}
    </div>
  );
}
