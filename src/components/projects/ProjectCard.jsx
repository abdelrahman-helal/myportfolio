import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{
        y: -6,
        boxShadow: "0 0 30px rgba(0,255,136,0.1)",
      }}
      className="bg-terminalLight rounded-2xl p-6 border border-terminalBorder hover:border-neonGreen/40 transition-colors flex flex-col"
    >
      <h3 className="text-xl font-semibold text-brightText mb-3">
        {project.title}
      </h3>
      <p className="text-dimText text-sm leading-relaxed flex-1 mb-4">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 text-xs font-mono font-medium rounded bg-terminal text-neonGreen border border-terminalBorder"
          >
            [{tag}]
          </span>
        ))}
      </div>
      <Link
        to={`/projects/${project.id}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-neonGreen hover:text-neonBlue transition-colors"
      >
        View Details <FiArrowRight size={14} />
      </Link>
    </motion.div>
  );
}
