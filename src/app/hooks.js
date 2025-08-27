import React from "react";
import { useAppSelector, useAppDispatch } from "../app/hooks";
import { applyJob } from "../features/applied/appliedSlice";

function Jobs() {
  const jobs = useAppSelector(state => state.jobs);
  const dispatch = useAppDispatch();

  return (
    <div>
      {jobs.map(job => (
        <div key={job.id}>
          {job.title} at {job.company}
          <button onClick={() => dispatch(applyJob(job))}>Apply</button>
        </div>
      ))}
    </div>
  );
}

export default Jobs;
