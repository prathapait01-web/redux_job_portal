import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeAppliedJob } from "../features/applied/appliedSlice";

function AppliedJobs() {
  const appliedJobs = useSelector(state => state.applied);
  const dispatch = useDispatch();

  const containerStyle = { padding: 20 };
  const jobCard = {
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 15,
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  };
  const buttonStyle = {
    marginLeft: 10,
    backgroundColor: "red",
    color: "white",
    border: "none",
    padding: "6px 12px",
    borderRadius: 5,
    cursor: "pointer"
  };

  return (
    <div style={containerStyle}>
      <h2>Applied Jobs</h2>
      {appliedJobs.length === 0 && <p>No applied jobs yet.</p>}
      {appliedJobs.map(job => (
        <div key={job.id} style={jobCard}>
          <b>{job.title}</b> at {job.company}
          <button style={buttonStyle} onClick={() => dispatch(removeAppliedJob(job.id))}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default AppliedJobs;
