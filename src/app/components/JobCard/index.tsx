import { Job } from "@/types/job";

type Props = {
  job: Job;
  onSave: (id: string) => void;
};

export default function JobCard({ job, onSave }: Props) {
  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-lg">{job.title}</h3>
          <p className="text-gray-600">{job.company}</p>
          <p className="text-sm text-gray-400">{job.location}</p>
        </div>
        <button
          onClick={() => onSave(job.id)}
          className={`text-sm px-3 py-1 rounded ${
            job.saved
              ? "bg-blue-100 text-blue-700"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          {job.saved ? "Saved ✓" : "Save"}
        </button>
      </div>

      <div className="flex gap-2 mt-3 flex-wrap">
        {job.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs bg-yellow-900 px-2 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center mt-3">
        <span className="text-xs text-gray-400">{job.source}</span>
        <a
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-blue-600 hover:underline"
        >
          Apply →
        </a>
      </div>
    </div>
  );
}
