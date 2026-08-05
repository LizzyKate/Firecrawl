import { NextResponse } from "next/server";
import firecrawl from "@/lib/firecrawl";
import { parseYCJobs, parseRemoteOK, parseWWR } from "@/lib/normalize";
import { getCached, setCached } from "@/lib/cache";

export async function GET() {
  // Return cached result if available
  const cached = getCached("jobs");
  if (cached) {
    return NextResponse.json({ jobs: cached, cached: true });
  }

  const [ycResult, remoteOKResult, wwrResult] = await Promise.allSettled([
    firecrawl.scrape("https://www.ycombinator.com/jobs", {
      formats: ["markdown"],
    }),
    firecrawl.scrape("https://remoteok.com", { formats: ["markdown"] }),
    firecrawl.scrape("https://weworkremotely.com/remote-jobs", {
      formats: ["markdown"],
    }),
  ]);

  const jobs = [
    ...(ycResult.status === "fulfilled"
      ? parseYCJobs(ycResult.value.markdown || "")
      : []),
    ...(remoteOKResult.status === "fulfilled"
      ? parseRemoteOK(remoteOKResult.value.markdown || "")
      : []),
    ...(wwrResult.status === "fulfilled"
      ? parseWWR(wwrResult.value.markdown || "")
      : []),
  ];

  const seen = new Set();
  const deduped = jobs.filter((job) => {
    const key = `${job.title}-${job.company}`.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  setCached("jobs", deduped);

  return NextResponse.json({
    jobs: deduped,
    cached: false,
    lastUpdated: new Date().toISOString(),
  });
}
