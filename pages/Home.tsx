import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Mail, ArrowUpRight } from 'lucide-react';
import { useCursor } from '../components/CustomCursor';
import { HeroCanvas } from '../components/HeroCanvas';
import { ProjectCard } from '../components/ProjectCard';
import { PROJECTS, SKILLS } from '../constants';

export const Home: React.FC = () => {
  const { setCursorType } = useCursor();

  return (
    <main className="bg-background min-h-screen w-full overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-screen w-full flex flex-col justify-center items-center px-6">
        <HeroCanvas />
        
        <div className="z-10 text-center mix-blend-difference">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-mono text-sm md:text-base text-primary mb-4 tracking-[0.2em]"
          >
            UI/UX DESIGNER & CREATIVE DEV
          </motion.h2>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-sans font-extrabold tracking-tighter leading-tight mb-8"
          >
            <span className="block text-6xl md:text-9xl mb-2">设计的温度</span>
            <span className="block text-4xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-500 hover:text-primary transition-colors duration-500">
              触手可及
            </span>
          </motion.h1>

          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.8 }}
          >
            <p className="font-mono text-xs md:text-sm max-w-md mx-auto text-gray-400">
              Crafting Digital Experiences
            </p>
          </motion.div>
        </div>

        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="font-mono text-[10px] tracking-widest">SCROLL</span>
            <ArrowDown size={16} />
          </div>
        </motion.div>
      </section>

      {/* 2. SELECTED WORKS */}
      <section className="relative py-32 px-6 max-w-7xl mx-auto z-10" id="work">
        <div className="mb-24 flex items-end justify-between border-b border-white/10 pb-8">
           <h2 className="font-sans text-5xl md:text-7xl font-bold">SELECTED <br/> WORKS</h2>
           <span className="font-mono text-primary hidden md:block">( 2022 - NOW )</span>
        </div>

        <div className="flex flex-col w-full">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </section>

      {/* 3. ABOUT & SKILLS */}
      <section className="relative py-32 bg-surface overflow-hidden" id="about">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Glitch Image */}
          <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0 w-full group">
             <div 
               className="w-full h-full bg-cover bg-center grayscale contrast-125 transition-all duration-300 group-hover:grayscale-0 glitch-wrapper"
               style={{ backgroundImage: 'url(https://picsum.photos/600/800?grayscale)' }}
               data-text="DESIGNER"
             />
             <div className="absolute -inset-4 border border-primary/30 z-[-1] group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300"></div>
          </div>

          {/* Bio */}
          <div>
            <h3 className="font-mono text-primary mb-6 text-sm tracking-widest">/ ABOUT_ME</h3>
            <p className="font-sans text-2xl md:text-4xl font-bold leading-tight mb-8">
              I BRIDGE THE GAP BETWEEN <span className="text-gray-500 line-through decoration-primary">FUNCTIONAL</span> AND <span className="text-secondary">EMOTIONAL</span> DESIGN.
            </p>
            <p className="font-mono text-sm text-gray-400 leading-relaxed mb-12 max-w-lg">
              With a background in computer science and fine arts, I create digital products that are not just usable, but memorable. My philosophy is rooted in "Invisible Tech" – technology that feels like magic.
            </p>

            <div className="border-t border-white/10 pt-8">
               <h4 className="font-mono text-xs mb-6 uppercase">Capabilities</h4>
               <div className="flex flex-wrap gap-3">
                 {SKILLS.slice(0, 6).map(skill => (
                   <span key={skill} className="px-3 py-1 border border-white/20 rounded-full font-mono text-xs hover:bg-white hover:text-black transition-colors cursor-default">
                     {skill}
                   </span>
                 ))}
               </div>
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="mt-32 w-full border-y border-white/10 py-6 overflow-hidden flex bg-black">
          <div className="animate-marquee whitespace-nowrap flex gap-16 items-center">
            {[...SKILLS, ...SKILLS].map((skill, i) => (
              <span key={i} className="text-4xl md:text-6xl font-sans font-bold text-transparent stroke-text opacity-50 hover:opacity-100 hover:text-primary transition-all duration-300" style={{ WebkitTextStroke: '1px #ffffff' }}>
                {skill} <span className="text-primary text-2xl align-middle mx-4">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FOOTER */}
      <section className="relative py-32 px-6 min-h-[80vh] flex flex-col justify-between bg-background" id="contact">
        <div className="max-w-7xl mx-auto w-full border-t border-white/10 pt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <span className="font-mono text-primary text-xs tracking-widest mb-4 block">GOT A PROJECT?</span>
              <h2 className="font-sans text-6xl md:text-8xl font-bold leading-none mb-8">
                LET'S <br/> TALK.
              </h2>
            </div>
            <div className="flex flex-col justify-end items-start md:items-end">
               <a 
                 href="mailto:hello@designer.com" 
                 className="font-sans text-2xl md:text-4xl border-b-2 border-primary hover:text-primary transition-colors pb-1 flex items-center gap-2"
                 onMouseEnter={() => setCursorType('hover')}
                 onMouseLeave={() => setCursorType('default')}
               >
                 HELLO@DESIGNER.COM <ArrowUpRight size={32}/>
               </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-end md:items-center mt-24">
           <div className="flex gap-8 mb-8 md:mb-0">
             {['TWITTER', 'LINKEDIN', 'GITHUB', 'INSTAGRAM'].map(social => (
               <a key={social} href="#" className="font-mono text-xs hover:text-primary transition-colors underline decoration-white/20 underline-offset-4">
                 {social}
               </a>
             ))}
           </div>
           <div className="text-right">
             <p className="font-mono text-[10px] text-gray-500">© 2024 NEON_FOLIO</p>
             <p className="font-mono text-[10px] text-gray-500">DEVELOPED BY [YOUR NAME]</p>
           </div>
        </div>
      </section>
    </main>
  );
};