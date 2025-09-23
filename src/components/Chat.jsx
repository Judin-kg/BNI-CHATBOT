

// import React, { useState, useRef, useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import "./Chat.css";

// export default function Chat() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   // User info from login OR localStorage
//   const userInfo =
//     location.state?.user || JSON.parse(localStorage.getItem("user") || "{}");
//   console.log(localStorage,"yyyyyyyyyyyy");
  


//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [recording, setRecording] = useState(false);
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [loading, setLoading] = useState(false);
//   const messagesEndRef = useRef(null);
//   const recognitionRef = useRef(null);

//   const questions = [
//     { title: "30-Second Weekly Presentation Builder" },
//     { title: "1-2-1 Meeting Assistant" },
//     { title: "Feature Presentation Coach" },
//     { title: "Referral Management & Coaching" },
//     { title: "Visitor Invitation & Tracking" },
//     { title: "Meeting Preparation & Role Support" },
//     { title: "Networking Tips & Best Practices" },
//     { title: "Goal Setting & Progress Tracker" },
//     { title: "Business Profile Enhancer" },
//     { title: "Event & Training Notifications" },
//     { title: "Peer Connection & Power Team Finder" },
//     { title: "Feedback & Improvement Mechanism" },
//   ];

//   // Initial greeting
//   useEffect(() => {
//     if (!userInfo || !userInfo.name) {
//       setMessages([
//         {
//           type: "bot",
//           text: "⚠️ No user profile found. Redirecting to login...",
//         },
//       ]);
//       setTimeout(() => navigate("/login"), 2500);
//       return;
//     }
// console.log("userInfo in Chat:", userInfo); // Debugging line

//     const greetMsgs = [
//       {
//         type: "bot",
//         text: `👋 Welcome ${userInfo.name}! I'm here to assist you with your business needs.`,
//       },
//       {
//         type: "bot",
//         text: `Here is your current business profile:\n
// Name: ${userInfo.name || "N/A"}\n
// Company Name: ${userInfo.companyName || "N/A"}\n
// Company Description: ${userInfo.companyDescription || "N/A"}\n
// Category: ${userInfo.category || "N/A"}\n
// USP: ${userInfo.usp || "N/A"}\n
// BNI Chapter: ${userInfo.bniChapter || "N/A"}\n
// Product: ${userInfo.product || "N/A"}\n
// Position: ${userInfo.position || "N/A"}`
//       }
//     ];

//     setMessages(greetMsgs);
//   }, [userInfo, navigate]);

//   // Auto scroll
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   // Build Gemini prompt
//   const buildPrompt = (msg) => {
//     return `Business-related query: ${msg}.
// Please answer professionally in a structured, point-wise format. Use my profile:
// Name: ${userInfo.name || "N/A"},
// Company: ${userInfo.companyName || "N/A"},
// Description: ${userInfo.companyDescription || "N/A"},
// Category: ${userInfo.category || "N/A"},
// USP: ${userInfo.usp || "N/A"},
// BNI Chapter: ${userInfo.bniChapter || "N/A"},
// Product: ${userInfo.product || "N/A"},
// Position: ${userInfo.position || "N/A"}.`;
//   };

//   // Format Gemini reply
//   const formatReply = (text) => {
//     if (!text) return "";
//     const lines = text
//       .replace(/##\s*/g, "")
//       .replace(/\*\*/g, "")
//       .split(/\n|•|-/)
//       .map((line) => line.trim())
//       .filter((line) => line.length > 0);

//     if (lines.length === 1) return <p>{lines[0]}</p>;
//     return (
//       <ul className="reply-list">
//         {lines.map((line, idx) => (
//           <li key={idx}>{line}</li>
//         ))}
//       </ul>
//     );
//   };

//   // Send message
//   const sendMessage = async (msg) => {
//     if (!msg.trim()) return;

//     setMessages((prev) => [...prev, { type: "user", text: msg }]);
//     setLoading(true);

//     try {
//       const token = localStorage.getItem("token");

//       const res = await fetch("http://localhost:5000/api/gemini/chat", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           ...(token && { Authorization: `Bearer ${token}` }),
//         },
//         body: JSON.stringify({ message: buildPrompt(msg) }),
//       });

//       const data = await res.json();

//       setMessages((prev) => [
//         ...prev,
//         { type: "bot", text: data.reply || "⚠️ No reply received." },
//       ]);
//     } catch (err) {
//       console.error("Chat error:", err);
//       setMessages((prev) => [
//         ...prev,
//         {
//           type: "bot",
//           text: "⚠️ Server error: Could not connect to chatbot.",
//         },
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSend = () => {
//     if (!input.trim()) return;
//     sendMessage(input);
//     setInput("");
//   };

//   // Voice recognition
//   const handleVoiceStart = () => {
//     if (!("webkitSpeechRecognition" in window)) {
//       alert("Voice recognition not supported in this browser.");
//       return;
//     }

//     const recognition = new window.webkitSpeechRecognition();
//     recognition.lang = "en-US";
//     recognition.continuous = false;
//     recognition.interimResults = true;

//     recognition.onresult = (event) => {
//       let transcript = "";
//       for (let i = event.resultIndex; i < event.results.length; i++) {
//         transcript += event.results[i][0].transcript;
//       }
//       setInput((prev) => prev + " " + transcript);
//     };

//     recognition.onerror = (event) => {
//       console.error("Voice recognition error:", event.error);
//       setRecording(false);
//     };

//     recognition.onend = () => {
//       setRecording(false);
//       recognitionRef.current = null;
//     };

//     recognition.start();
//     recognitionRef.current = recognition;
//     setRecording(true);
//   };

//   const handleVoiceStop = () => {
//     if (recognitionRef.current) {
//       recognitionRef.current.stop();
//       recognitionRef.current = null;
//       setRecording(false);
//     }
//   };

//  return (
//   <div className="chat-wrapper">
//     <nav className="chat-navbar">
//       <h1>BNI Business Chatbot</h1>
//       <div className="nav-right">
//         <span className="user-name">👤 {userInfo.name || "User"}</span>
//        <button
//   className="profile-btn"
//   onClick={() => navigate("/profile")}
// >
//   Profile
// </button>

        
//       </div>
//     </nav>

//     <div className="chat-container">
//       {/* Sidebar */}
//       <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
//         <h3>Predefined Questions</h3>
//         <ul>
//           {questions.map((q, idx) => (
//             <li
//               key={idx}
//               onClick={() => sendMessage(q.title)}
//               className="sidebar-item"
//             >
//               {q.title}
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Chat area */}
//       <div className="chat-area">
//         <div className="messages">
//           {messages.map((msg, idx) => (
//             <div
//               key={idx}
//               className={`message ${
//                 msg.type === "user" ? "user-msg" : "bot-msg"
//               }`}
//             >
//               {msg.type === "bot" ? formatReply(msg.text) : msg.text}
//             </div>
//           ))}
//           {loading && <div className="message bot-msg">💬 Typing...</div>}
//           <div ref={messagesEndRef} />
//         </div>

//         {/* Input */}
//         <div className="input-area">
//           <input
//             type="text"
//             placeholder="Type your business query..."
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && handleSend()}
//             disabled={loading}
//           />
//           <button onClick={handleSend} disabled={loading || !input.trim()}>
//             {loading ? "Sending..." : "Send"}
//           </button>
//           {!recording ? (
//             <button className="voice-btn" onClick={handleVoiceStart}>
//               🎤
//             </button>
//           ) : (
//             <button className="voice-btn stop" onClick={handleVoiceStop}>
//               ⏹
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   </div>
// );

// }

import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Chat.css";

export default function Chat() {
  const location = useLocation();
  const navigate = useNavigate();

  // User info from login OR localStorage
  const userInfo =
    location.state?.user || JSON.parse(localStorage.getItem("user") || "{}");

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [recording, setRecording] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  const [csvData, setCsvData] = useState([]); // stored internally

  // Speech state
  const [speakingIndex, setSpeakingIndex] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  const questions = [
    { title: "30-Second Weekly Presentation Builder" },
    { title: "1-2-1 Meeting Assistant" },
    { title: "Feature Presentation Coach" },
    { title: "Referral Management & Coaching" },
    { title: "Visitor Invitation & Tracking" },
    { title: "Meeting Preparation & Role Support" },
    { title: "Networking Tips & Best Practices" },
    { title: "Goal Setting & Progress Tracker" },
    { title: "Business Profile Enhancer" },
    { title: "Event & Training Notifications" },
    { title: "Peer Connection & Power Team Finder" },
    { title: "Feedback & Improvement Mechanism" },
  ];

  // Initial greeting
  useEffect(() => {
    if (!userInfo || !userInfo.name) {
      setMessages([
        {
          type: "bot",
          text: "⚠️ No user profile found. Redirecting to login...",
        },
      ]);
      setTimeout(() => navigate("/login"), 2500);
      return;
    }

    const greetMsgs = [
      {
        type: "bot",
        text: `👋 Welcome ${userInfo.name}! I'm here to assist you with your business needs.`,
      },
      {
        type: "bot",
        text: `Here is your current business profile:\n
Name: ${userInfo.name || "N/A"}\n
Company Name: ${userInfo.companyName || "N/A"}\n
Company Description: ${userInfo.companyDescription || "N/A"}\n
Category: ${userInfo.category || "N/A"}\n
USP: ${userInfo.usp || "N/A"}\n
BNI Chapter: ${userInfo.bniChapter || "N/A"}\n
Product: ${userInfo.product || "N/A"}\n
Position: ${userInfo.position || "N/A"}`,
      },
    ];

    setMessages(greetMsgs);
  }, [userInfo, navigate]);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Fetch CSV data internally (no sidebar)
  const fetchCsvData = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/csv"); // backend route
      const data = await res.json();
      setCsvData(data);
    } catch (err) {
      console.error("CSV fetch error:", err);
    }
  };

  useEffect(() => {
    fetchCsvData();
  }, []);

  // Build Gemini prompt (includes CSV internally if needed)
  const buildPrompt = (msg) => {
    let csvText = "";
    if (csvData.length > 0 && /csv|data|records|business/i.test(msg)) {
      csvText = `\n\nCSV Data:\n${csvData.map(row => Object.values(row).join(", ")).join("\n")}`;
    }

    return `Business-related query: ${msg}.
Please answer professionally in a structured, point-wise format. Use my profile:
Name: ${userInfo.name || "N/A"},
Company: ${userInfo.companyName || "N/A"},
Description: ${userInfo.companyDescription || "N/A"},
Category: ${userInfo.category || "N/A"},
USP: ${userInfo.usp || "N/A"},
BNI Chapter: ${userInfo.bniChapter || "N/A"},
Product: ${userInfo.product || "N/A"},
Position: ${userInfo.position || "N/A"}${csvText}`;
  };

  // --- SPEECH FUNCTIONS ---
  const handleSpeak = (text, idx, lang = "en-US") => {
    const synth = window.speechSynthesis;
    if (synth.speaking) synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.onend = () => {
      setSpeakingIndex(null);
      setIsPaused(false);
    };

    setSpeakingIndex(idx);
    setIsPaused(false);
    synth.speak(utterance);
  };

  const handlePause = () => {
    const synth = window.speechSynthesis;
    if (synth.speaking && !synth.paused) {
      synth.pause();
      setIsPaused(true);
    } else if (synth.paused) {
      synth.resume();
      setIsPaused(false);
    }
  };

  const handleStopSpeak = () => {
    window.speechSynthesis.cancel();
    setSpeakingIndex(null);
    setIsPaused(false);
  };

  // --- TRANSLATION TO MALAYALAM ---
  const translateToMalayalam = async (text) => {
    const chunks = text.match(/.{1,400}/g) || [text];
    const results = [];

    for (const chunk of chunks) {
      try {
        const res = await fetch(
          `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
            chunk
          )}&langpair=en|ml`
        );
        const data = await res.json();
        results.push(data?.responseData?.translatedText || chunk);
      } catch (err) {
        console.error("Translation error:", err);
        results.push(chunk);
      }
    }

    return results.join(" ");
  };

  const handleTranslate = async (text, idx) => {
    const translated = await translateToMalayalam(text);
    setMessages((prev) =>
      prev.map((msg, i) =>
        i === idx ? { ...msg, translated: translated } : msg
      )
    );
  };

  // Format Gemini reply with clickable links
  const formatReply = (msg, idx) => {
    const original = msg.text || "";
    const translated = msg.translated;

    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const makeClickable = (text) =>
      text.split(urlRegex).map((part, i) =>
        urlRegex.test(part) ? (
          <a key={i} href={part} target="_blank" rel="noopener noreferrer">
            {part}
          </a>
        ) : (
          part
        )
      );

    const lines = original
      .replace(/##\s*/g, "")
      .replace(/\*\*/g, "")
      .split(/\n|•|-/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    return (
      <div className="bot-reply">
        {lines.length === 1 ? (
          <p>{makeClickable(lines[0])}</p>
        ) : (
          <ul className="reply-list">
            {lines.map((line, i) => (
              <li key={i}>{makeClickable(line)}</li>
            ))}
          </ul>
        )}

        {translated && (
          <div className="translated">
            <strong>🌐 Malayalam:</strong>
            <p>{makeClickable(translated)}</p>
          </div>
        )}

        <div className="reply-actions">
          {speakingIndex === idx ? (
            <>
              <button onClick={handlePause} className="icon-btn pause">
                {isPaused ? "▶ Resume" : "⏸ Pause"}
              </button>
              <button onClick={handleStopSpeak} className="icon-btn stop">
                ⏹ Stop
              </button>
            </>
          ) : (
            <button
              onClick={() =>
                handleSpeak(translated || original, idx, translated ? "ml-IN" : "en-US")
              }
              className="icon-btn"
            >
              🔊 Speak
            </button>
          )}
          <button onClick={() => handleTranslate(original, idx)} className="icon-btn">
            🌐 Translate
          </button>
        </div>
      </div>
    );
  };

  // Send message
  const sendMessage = async (msg) => {
    if (!msg.trim()) return;

    setMessages((prev) => [...prev, { type: "user", text: msg }]);
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/gemini/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({ message: buildPrompt(msg) }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { type: "bot", text: data.reply || "⚠️ No reply received." },
      ]);
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text: "⚠️ Server error: Could not connect to chatbot.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input);
    setInput("");
  };

  // Voice recognition
  const handleVoiceStart = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Voice recognition not supported in this browser.");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setInput((prev) => prev + " " + transcript);
    };

    recognition.onerror = (event) => {
      console.error("Voice recognition error:", event.error);
      setRecording(false);
    };

    recognition.onend = () => {
      setRecording(false);
      recognitionRef.current = null;
    };

    recognition.start();
    recognitionRef.current = recognition;
    setRecording(true);
  };

  const handleVoiceStop = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
      setRecording(false);
    }
  };

  return (
    <div className="chat-wrapper">
      <nav className="chat-navbar">
        <h1>BNI Business Chatbot</h1>
        <div className="nav-right">
          <span className="user-name">👤 {userInfo.name || "User"}</span>
          <button className="profile-btn" onClick={() => navigate("/profile")}>
            Profile
          </button>
        </div>
      </nav>

      <div className="chat-container">
        {/* Sidebar */}
        <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
          <h3>Predefined Questions</h3>
          <ul>
            {questions.map((q, idx) => (
              <li
                key={idx}
                onClick={() => sendMessage(q.title)}
                className="sidebar-item"
              >
                {q.title}
              </li>
            ))}
          </ul>
        </div>

        {/* Chat area */}
        <div className="chat-area">
          <div className="messages">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`message ${msg.type === "user" ? "user-msg" : "bot-msg"}`}
              >
                {msg.type === "bot" ? formatReply(msg, idx) : msg.text}
              </div>
            ))}
            {loading && <div className="message bot-msg">💬 Typing...</div>}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="input-area">
            <input
              type="text"
              placeholder="Type your business query..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              disabled={loading}
            />
            <button onClick={handleSend} disabled={loading || !input.trim()}>
              {loading ? "Sending..." : "Send"}
            </button>
            {!recording ? (
              <button className="voice-btn" onClick={handleVoiceStart}>
                🎤
              </button>
            ) : (
              <button className="voice-btn stop" onClick={handleVoiceStop}>
                ⏹
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
