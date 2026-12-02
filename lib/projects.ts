import projectsData from "@/data/projects.json";

export type Project = {
  id: string;
  title: string;
  status: string;
  tagline: string;
  liveUrl: string;
  githubUrl: string;
  problemSolved: string;
  designIntent: string;
  keyFeatures: string[];
  techStack: string[];
  competencies: string[];
  recruiterTestGuide: string[];
};

export const projects: Project[] = projectsData;
