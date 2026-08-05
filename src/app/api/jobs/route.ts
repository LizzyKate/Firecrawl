import { NextResponse } from "next/server";
import firecrawl from "@/lib/firecrawl";
import { parseYCJobs, parseRemoteOK, parseWWR } from "@/lib/normalize";

export async function GET() {
  const [ycResult, remoteOKResult, wwrResult] = await Promise.allSettled([
    firecrawl.scrape("https://www.ycombinator.com/jobs", {
      formats: ["markdown"],
    }),
    firecrawl.scrape("https://remoteok.com", {
      formats: ["markdown"],
      waitFor: 3000,
    }),
    firecrawl.scrape("https://weworkremotely.com/remote-jobs", {
      formats: ["markdown"],
    }),
  ]);

  console.log("Scraping results:");

  console.log("YC:", ycResult.status);
  console.log("RemoteOK:", remoteOKResult.status);
  console.log("WWR:", wwrResult.status);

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

  // Deduplicate by title + company
  const seen = new Set();
  const deduped = jobs.filter((job) => {
    const key = `${job.title}-${job.company}`.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  console.log("Total jobs:", deduped.length);
  return NextResponse.json({ jobs: deduped });
}
