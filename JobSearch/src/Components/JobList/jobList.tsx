import JobCard from "../JobCard/jobCard";
import type { Job } from "../../data/jobs";
import "./jobList.css"

interface JobListProps {
  jobs: Job[];
}

export default function JobList({ jobs }: JobListProps) {
  return (
    <>
    <div className="List">
          {jobs.map((job) => (
        
        <JobCard key={job.id} job={job} />
      ))}
    </div>
    
    </>
  );
}
