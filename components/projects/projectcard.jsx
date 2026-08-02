"use client";

import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

const ProjectCard = ({ project }) => {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/projects/${project.id}`)}
      className="group relative cursor-pointer rounded-3xl overflow-hidden border border-white/10 hover:border-white/25 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      {/* Thumbnail */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.thumbnail}
          alt={`${project.name} project thumbnail - ${project.tagline}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content — glass panel, matches About/Contact cards */}
      <div className="relative p-5 text-center backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/0 border-t border-white/10">
        <h3 className="text-lg font-semibold text-white group-hover:text-gray-200 transition-colors duration-300">
          {project.name}
        </h3>
        <p className="text-sm text-gray-400 text-center line-clamp-2 mt-1">
          {project.tagline}
        </p>

        <ArrowUpRight className="absolute top-4 right-4 w-4 h-4 text-gray-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
      </div>
    </div>
  );
};

export default ProjectCard;