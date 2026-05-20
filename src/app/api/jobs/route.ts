import { NextResponse } from "next/server";
import firecrawl from "@/lib/firecrawl";

export async function GET() {
  const result = await firecrawl.scrape("https://www.ycombinator.com/jobs", {
    formats: ["markdown"],
  });

  return NextResponse.json(result);
}
