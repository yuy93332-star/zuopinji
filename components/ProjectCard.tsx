import React from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';
import { useCursor } from './CustomCursor';
import { Link } from 'react-router-dom';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const { setCursorType } = useCursor();

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`w-full md:w-[80%] mx-auto mb-32 group relative ${index % 2 !== 0 ? 'md:ml-[20%]' : 'md:mr-[20%]'}`}
    >
      <Link to={`/project/${project.id}`} className="block">
        <div 
          className="relative overflow-hidden aspect-video cursor-none"
          onMouseEnter={() => setCursorType('view')}
          onMouseLeave={() => setCursorType('default')}
        >
          {/* Image */}
          <div className="w-full h-full overflow-hidden">
             <motion.img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105"
            />
          </div>
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
        </div>

        {/* Info */}
        <div className="flex justify-between items-start mt-6 border-t border-white/10 pt-4">
          <div>
            <h3 className="font-sans text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-2 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <div className="flex gap-4">
               {project.tags.map((tag, i) => (
                 <span key={i} className="font-mono text-xs text-muted uppercase">[{tag}]</span>
               ))}
            </div>
          </div>
          <div className="text-right">
             <span className="font-mono text-sm text-primary block mb-1">{project.category}</span>
             <span className="font-mono text-xs text-muted">{project.year}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};