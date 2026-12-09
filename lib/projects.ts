import projectsData from "@/data/projects.json";

export type Project = {
  id: string;
  title: string;
  status: string;
  tagline: string;
  liveUrl: string;
  /** Optional link to a recorded product demo (e.g. a narrated walkthrough video). */
  demoUrl?: string;
  /** True for this site itself: render a static snapshot instead of an iframe of itself. */
  isSelfHosted?: boolean;
  githubUrl: string;
  problemSolved: string;
  designIntent: string;
  keyFeatures: string[];
  techStack: string[];
  competencies: string[];
  recruiterTestGuide: string[];
  /** Workflow overview shown instead of a hands-on guide when visitors can't try the app directly. */
  howItWorks?: string[];
};

export const projects: Project[] = projectsData;
