export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  url: string;
  postedAt: string;
  source: "ycombinator" | "remoteok" | "weworkremotely";
  tags: string[];
  saved: boolean;
};
