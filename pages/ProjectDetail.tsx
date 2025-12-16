import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../constants';
import { useCursor } from '../components/CustomCursor';

export const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = PROJECTS.find(p => p.id === id);
  const { setCursorType } = useCursor();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) return <div className="h-screen flex items-center justify-center text-white">Project not found</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="bg-background min-h-screen text-white pt-32 pb-24"
    >
      <div className="px-6 max-w-7xl mx-auto">
        {/* Back Link */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 font-mono text-sm text-gray-400 hover:text-primary mb-12"
          onMouseEnter={() => setCursorType('hover')}
          onMouseLeave={() => setCursorType('default')}
        >
          <ArrowLeft size={16} /> BACK TO WORKS
        </Link>

        {/* Header */}
        <div className="mb-16">
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="font-sans text-6xl md:text-9xl font-bold uppercase tracking-tighter mb-8 leading-none"
          >
            {project.title}
          </motion.h1>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-white/10 py-6 font-mono text-xs">
            <div>
              <span className="text-gray-500 block mb-1">ROLE</span>
              <span>LEAD DESIGNER</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-1">YEAR</span>
              <span>{project.year}</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-1">CLIENT</span>
              <span>CONFIDENTIAL</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-1">URL</span>
              <span className="flex items-center gap-1 text-primary cursor-pointer hover:underline">VISIT SITE <ArrowUpRight size={10} /></span>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full aspect-video bg-gray-900 rounded-sm overflow-hidden mb-24"
        >
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        </motion.div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-32">
          <div className="md:col-span-1">
             <h3 className="font-mono text-primary text-sm mb-4 sticky top-32">/ THE_CHALLENGE</h3>
          </div>
          <div className="md:col-span-2">
            <h2 className="font-sans text-3xl md:text-4xl font-bold leading-tight mb-8">
              {project.challenge}
            </h2>
            <p className="font-mono text-sm text-gray-400 leading-loose">
              Users were struggling with navigation in the previous version. The bounce rate was high (65%), and conversion metrics were plummeting. Our goal was to reimagine the architecture from the ground up, prioritizing mobile-first interactions and accessibility.
            </p>
          </div>
        </div>

        {/* Full Width Image / Gallery */}
        <div className="grid grid-cols-2 gap-4 mb-32">
           <div className="bg-surface h-[400px] md:h-[600px] overflow-hidden">
             <img src={`https://picsum.photos/800/1000?random=${Math.random()}`} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"/>
           </div>
           <div className="bg-surface h-[400px] md:h-[600px] overflow-hidden translate-y-12">
             <img src={`https://picsum.photos/800/1000?random=${Math.random()}`} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"/>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-32">
          <div className="md:col-span-1">
             <h3 className="font-mono text-secondary text-sm mb-4 sticky top-32">/ THE_SOLUTION</h3>
          </div>
          <div className="md:col-span-2">
            <h2 className="font-sans text-3xl md:text-4xl font-bold leading-tight mb-8">
              {project.solution}
            </h2>
            <p className="font-mono text-sm text-gray-400 leading-loose mb-8">
              We stripped away the clutter. By implementing a strict design system based on atomic design principles, we ensured consistency across all 40+ screens. The introduction of dark mode increased user retention time by 25% during evening hours.
            </p>
            <ul className="grid grid-cols-2 gap-4">
              {['Design System', '40% Faster Load', 'Accessibility AA', 'Micro-interactions'].map((item, i) => (
                <li key={i} className="flex items-center gap-2 font-mono text-xs text-primary border border-white/10 p-3">
                  <span>✦</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Next Project Nav */}
        <div className="border-t border-white/10 pt-24 text-center">
          <p className="font-mono text-xs text-gray-500 mb-4">NEXT PROJECT</p>
          <Link 
            to="/" 
            className="font-sans text-5xl md:text-8xl font-bold hover:text-primary transition-colors inline-block"
            onMouseEnter={() => setCursorType('view')}
            onMouseLeave={() => setCursorType('default')}
          >
            NEXT CASE
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
