import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

import type { Job } from "../../data/jobs";
import "./jobCard.css"

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <Box sx={{ minWidth: 275 }}>
      <Card className="Card" variant="outlined">
        <CardContent>
          <Typography variant="h5" component="div">
            {job.role}
          </Typography>

          <Typography sx={{ color: "text.secondary", mb: 1 }}>
            {job.company}
          </Typography>

          <Typography variant="body2" sx={{ mb: 2 }}>
            {job.jd}
          </Typography>

          <Typography variant="body2">Experience: {job.exp}</Typography>

          <Typography variant="body2">Salary: {job.salary}</Typography>

          <Typography variant="body2">Location: {job.location}</Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
