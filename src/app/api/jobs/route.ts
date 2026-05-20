import { NextResponse } from "next/server";
import firecrawl from "@/lib/firecrawl";
import { parseYCJobs } from "@/lib/normalize";

export async function GET() {
  const result = await firecrawl.scrape("https://www.ycombinator.com/jobs", {
    formats: ["markdown"],
  });

  const jobs = parseYCJobs(result.markdown || "");
  console.log("Jobs parsed:", jobs.length);

  return NextResponse.json({ jobs });
}
