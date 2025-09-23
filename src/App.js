// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";

import Chat from "./components/Chat"; // your Chat.jsx
import "./components/Auth.css";
import Profile from "./components/Profile";

function App() {
  return (
    <Router basename={process.env.PUBLIC_URL}>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/chat" element={<Chat />} />
                <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}

export default App;

