import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Jobs from "./pages/Jobs";
import AppliedJobs from "./pages/AppliedJobs";
import Login from "./pages/Login";

function App() {
  const navStyle = {
    backgroundColor: "#1e90ff",
    padding: 10,
    display: "flex",
    gap: 15
  };
  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold"
  };

  return (
    <Router>
      <nav style={navStyle}>
        <Link to="/jobs" style={linkStyle}>Jobs</Link>
        <Link to="/applied" style={linkStyle}>Applied Jobs</Link>
        <Link to="/login" style={linkStyle}>Login</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Jobs />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/applied" element={<AppliedJobs />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
