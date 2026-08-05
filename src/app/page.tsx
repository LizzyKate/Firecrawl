"use client";

import { useEffect, useState } from "react";
import { Job } from "@/types/job";
import JobCard from "./components/JobCard";
import Filters from "./components/Filters";
import SearchBar from "./components/SearchBar";

const JOBS_PER_PAGE = 10;

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeSource, setActiveSource] = useState("all");
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetch("/api/jobs")
      .then((res) => res.json())
      .then((data) => {
        const savedIds = JSON.parse(localStorage.getItem("savedJobs") || "[]");
        const jobs = (data.jobs || []).map((job: Job) => ({
          ...job,
          saved: savedIds.includes(job.id),
        }));
        setJobs(jobs);
        setLoading(false);
      });
  }, []);

  const handleSave = (id: string) => {
    setJobs((prev) => {
      const updated = prev.map((job) =>
        job.id === id ? { ...job, saved: !job.saved } : job,
      );
      const savedIds = updated.filter((j) => j.saved).map((j) => j.id);
      localStorage.setItem("savedJobs", JSON.stringify(savedIds));
      return updated;
    });
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleSourceChange = (source: string) => {
    setActiveSource(source);
    setCurrentPage(1);
  };

  const handleSavedToggle = () => {
    setShowSavedOnly((prev) => !prev);
    setCurrentPage(1);
  };

  const filtered = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());
    const matchesSource = activeSource === "all" || job.source === activeSource;
    const matchesSaved = !showSavedOnly || job.saved;
    return matchesSearch && matchesSource && matchesSaved;
  });

  const totalPages = Math.ceil(filtered.length / JOBS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * JOBS_PER_PAGE,
    currentPage * JOBS_PER_PAGE,
  );

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-paper">
        <p className="font-mono text-sm uppercase tracking-widest text-muted animate-pulse">
          Fetching departures…
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-paper">
      <div className="max-w-3xl mx-auto px-4 sm:px-8 py-10">
        <div className="mb-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber mb-1">
            Remote Departures
          </p>
          <h1 className="text-3xl font-bold text-ink">Job Aggregator</h1>
        </div>

        <div className="flex flex-col gap-4 mb-6">
          <SearchBar value={search} onChange={handleSearchChange} />
          <Filters
            activeSource={activeSource}
            onSourceChange={handleSourceChange}
            showSavedOnly={showSavedOnly}
            onSavedToggle={handleSavedToggle}
          />
        </div>

        <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
          {filtered.length} {filtered.length === 1 ? "listing" : "listings"}{" "}
          found
        </p>

        <div className="border border-line rounded-sm overflow-hidden bg-panel">
          {paginated.length === 0 ? (
            <p className="text-sm text-muted text-center py-12">
              No jobs match right now — try a different search or filter.
            </p>
          ) : (
            paginated.map((job) => (
              <JobCard key={job.id} job={job} onSave={handleSave} />
            ))
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="font-mono text-xs uppercase tracking-wide px-4 py-2 border border-line rounded-sm disabled:opacity-30 hover:bg-panel transition-colors"
            >
              Previous
            </button>
            <span className="font-mono text-xs text-muted">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="font-mono text-xs uppercase tracking-wide px-4 py-2 border border-line rounded-sm disabled:opacity-30 hover:bg-panel transition-colors"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
