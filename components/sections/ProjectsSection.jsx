"use client";

import ProjectStack from "@/components/projects/ProjectStack";
import projects from "@/data/projects.js";

export default function Projects() {
  return <ProjectStack projects={projects} />;
}
