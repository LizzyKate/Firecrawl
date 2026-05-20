"use client";
import { useEffect, useState } from "react";
import { Job } from "@/types/job";
import JobCard from "./components/JobCard";

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/jobs")
      .then((res) => res.json())
      .then((data) => {
        setJobs(data.jobs || []);
        setLoading(false);
      });
  }, []);

  const handleSave = (id: string) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === id ? { ...job, saved: !job.saved } : job)),
    );
  };

  if (loading) return <p className="p-8">Scraping jobs...</p>;

  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">Job Aggregator</h1>
      <p className="text-sm text-gray-400 mb-4">{jobs.length} jobs found</p>
      <div className="flex flex-col gap-4">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} onSave={handleSave} />
        ))}
      </div>
    </main>
  );
}
