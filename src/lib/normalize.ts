import { Job } from "@/types/job";

export function parseYCJobs(markdown: string): Job[] {
  const jobs: Job[] = [];

  const jobRegex =
    /\[([^\]]+)\]\((https:\/\/www\.ycombinator\.com\/companies\/[^/]+\/jobs\/[^\)]+)\)/g;

  let match;
  while ((match = jobRegex.exec(markdown)) !== null) {
    const title = match[1].trim();
    const url = match[2];

    const context = markdown.slice(
      Math.max(0, match.index - 300),
      match.index + 300,
    );

    const companyMatch = context.match(/\[([^\]•(]+)\s*\([SW]\d+\)/);
    const company = companyMatch ? companyMatch[1].trim() : "Unknown";

    const locationMatch = context.match(
      /•\s*([\w\s,./()-]+(?:Remote|US|CA|NY|SF|London|UK|Remote)[^\n•]*)/i,
    );
    const location = locationMatch ? locationMatch[1].trim() : "Unknown";

    const salaryMatch = context.match(/\$([\d,K]+)\s*-\s*\$([\d,K]+)/);
    const salary = salaryMatch ? salaryMatch[0] : "";

    jobs.push({
      id: url.split("/").pop() || Math.random().toString(),
      title,
      company,
      location,
      url,
      postedAt: "",
      source: "ycombinator",
      tags: salary ? [salary] : [],
      saved: false,
    });
  }

  return jobs;
}

export function parseRemoteOK(markdown: string): Job[] {
  const jobs: Job[] = [];

  const jobRegex =
    /\[([^\]]+)\]\((https:\/\/remoteok\.com\/remote-jobs\/[^\)]+)\)/g;

  let match;
  while ((match = jobRegex.exec(markdown)) !== null) {
    const title = match[1].trim();
    const url = match[2];

    if (title.length < 5 || title.includes("🏝") || title.includes("RSS"))
      continue;

    const context = markdown.slice(
      Math.max(0, match.index - 200),
      match.index + 200,
    );

    const companyMatch = context.match(/\*\*([^*]+)\*\*/);
    const company = companyMatch ? companyMatch[1].trim() : "Unknown";

    jobs.push({
      id: url.split("/").pop() || Math.random().toString(),
      title,
      company,
      location: "Remote",
      url,
      postedAt: "",
      source: "remoteok",
      tags: [],
      saved: false,
    });
  }

  return jobs;
}

export function parseWWR(markdown: string): Job[] {
  const jobs: Job[] = [];

  const jobRegex =
    /\[([^\]]+)\]\((https:\/\/weworkremotely\.com\/remote-jobs\/[^\)]+)\)/g;

  let match;
  while ((match = jobRegex.exec(markdown)) !== null) {
    const title = match[1].trim();
    const url = match[2];

    if (title.length < 5) continue;

    const context = markdown.slice(
      Math.max(0, match.index - 200),
      match.index + 200,
    );

    const companyMatch = context.match(/\*\*([^*]+)\*\*/);
    const company = companyMatch ? companyMatch[1].trim() : "Unknown";

    jobs.push({
      id: url.split("/").pop() || Math.random().toString(),
      title,
      company,
      location: "Remote",
      url,
      postedAt: "",
      source: "weworkremotely",
      tags: [],
      saved: false,
    });
  }

  return jobs;
}
