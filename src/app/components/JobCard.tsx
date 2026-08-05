import { Job } from "@/types/job";
import { companyCode } from "@/utils/CompanyCode";

type Props = {
  job: Job;
  onSave: (id: string) => void;
};

export default function JobCard({ job, onSave }: Props) {
  return (
    <div className="group flex items-stretch gap-0 bg-panel border-b border-line last:border-b-0 hover:bg-paper/60 transition-colors">
      {/* Signature element: airport-code block */}
      <div className="hidden sm:flex flex-col items-center justify-center w-20 shrink-0 bg-ink text-paper py-4">
        <span className="font-mono text-xl font-bold tracking-wider text-amber">
          {companyCode(job.company)}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-paper/50 mt-1">
          {job.source}
        </span>
      </div>

      <div className="flex-1 min-w-0 px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="sm:hidden font-mono text-[10px] uppercase tracking-widest text-amber">
              {companyCode(job.company)} · {job.source}
            </span>
          </div>
          <h3 className="font-semibold text-base text-ink leading-snug">
            {job.title}
          </h3>
          <p className="text-sm text-ink/80 mt-0.5">{job.company}</p>
          <p className="text-xs text-muted mt-0.5 truncate">{job.location}</p>

          {job.tags.length > 0 && (
            <div className="flex gap-2 mt-2 flex-wrap">
              {job.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] tracking-wide uppercase border border-line text-ink/70 px-2 py-0.5 rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 sm:gap-2 shrink-0">
          <button
            onClick={() => onSave(job.id)}
            className={`font-mono text-xs uppercase tracking-wide px-3 py-1.5 rounded-sm border transition-colors ${
              job.saved
                ? "bg-teal/10 border-teal text-teal"
                : "bg-ink border-ink text-paper hover:bg-ink/90"
            }`}
          >
            {job.saved ? "Saved" : "Save"}
          </button>
          <a
            href={job.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-wide text-amber hover:underline whitespace-nowrap"
          >
            Apply →
          </a>
        </div>
      </div>
    </div>
  );
}
