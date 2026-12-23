import { useCallback, useState } from "react";
import { jobs } from "./data/jobs";
import type { Job } from "./data/jobs";

import JobSearchForm from "./Components/JobForm/JobSearchForm";
import JobList from "./Components/JobList/jobList";

import type { SearchValues } from "./types/SeacrhValues";

function App() {
  const [filteredJobs, setFilteredJobs] = useState<Job[]>(jobs);

  const handleSearch = useCallback((values: SearchValues) => {
    console.log("searching for :::", values);
    const result = jobs.filter((job) => {
      const minExperience = Number(job.exp.split("-")[0]);

      const maxSalary = Number(job.salary.split("-")[0]);

      const roleMatch = job.role
        .toLowerCase()
        .includes(values.role.toLowerCase().trim());

      const locationMatch = job.location
        .toLowerCase()
        .includes(values.location.toLowerCase().trim());

      const experienceMatch =
        values.exp === "" || minExperience <= Number(values.exp);

      const salaryMatch =
        values.salary === "" || maxSalary >= Number(values.salary);

      return roleMatch && locationMatch && experienceMatch && salaryMatch;
    });

    setFilteredJobs(result);
  }, []);

  return (
    <>
      <h1>Job Finder</h1>

      <JobSearchForm onSearch={handleSearch} />

      <h2>Available Jobs: {filteredJobs.length}</h2>

      <JobList jobs={filteredJobs} />
    </>
  );
}

export default App;
