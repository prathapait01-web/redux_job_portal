import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { applyJob } from "../features/applied/appliedSlice";

function Jobs() {
  const jobs = useSelector(state => state.jobs);
  const appliedJobs = useSelector(state => state.applied);
  const dispatch = useDispatch();

  const container = { padding: 20, display: "grid", gap: 20 };
  const card = {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 20,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: 10
  };
  const titleRow = { display: "flex", justifyContent: "space-between", alignItems: "center" };
  const companyInfo = { display: "flex", alignItems: "center", gap: 10, color: "#555" };
  const tags = { display: "flex", gap: 10, flexWrap: "wrap" };
  const tag = { backgroundColor: "#f0f0f0", borderRadius: 4, padding: "2px 6px", fontSize: 12 };
  const buttonRow = { display: "flex", gap: 10, marginTop: 10 };
  const applyButton = (isApplied) => ({
    padding: "8px 16px",
    borderRadius: 5,
    border: "none",
    cursor: isApplied ? "not-allowed" : "pointer",
    backgroundColor: isApplied ? "#9e9e9e" : "#007bff",
    color: "white"
  });
  const saveButton = {
    padding: "8px 16px",
    borderRadius: 5,
    border: "1px solid #007bff",
    backgroundColor: "white",
    cursor: "pointer"
  };

  return (
    <div style={container}>
      {jobs.map(job => {
        const isApplied = appliedJobs.some(j => j.id === job.id);
        return (
          <div key={job.id} style={card}>
            <div style={titleRow}>
              <h3>{job.title}</h3>
              <span style={{ fontSize: 12, color: "#007bff", border: "1px solid #007bff", borderRadius: 4, padding: "2px 6px" }}>
                {job.type || "Full-time"}
              </span>
            </div>
            <div style={companyInfo}>
              <span>{job.company}</span>
              <span>{job.location}</span>
            </div>
            <div style={{ color: "#555" }}>
              Salary: {job.salary || "$100k - $120k"} • Posted: {job.posted || "Today"}
            </div>
            <div style={{ fontSize: 14, color: "#333" }}>
              {job.description || "Lorem ipsum dolor sit amet, consectetur adipiscing elit..."}
            </div>
            <div style={tags}>
              {job.skills?.map((s, i) => <span key={i} style={tag}>{s}</span>)}
            </div>
            <div style={buttonRow}>
              <button style={applyButton(isApplied)} disabled={isApplied} onClick={() => !isApplied && dispatch(applyJob(job))}>
                {isApplied ? "Applied" : "Apply Now"}
              </button>
              <button style={saveButton}>Save Job</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Jobs;
