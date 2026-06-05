'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { useScroll, motion, useTransform } from 'framer-motion';
import { projectsData } from '@/lib/data';
import {  ExternalLink } from 'lucide-react';
import { FaGitSquare } from 'react-icons/fa';

type ProjectProps = (typeof projectsData)[number] & {
  index?:number;
  githubUrl?:string;
  demoUrl?:string;
};

export default function Project({
  title,
  description,
  tags,
  imageUrl,
  index=0,
  githubUrl,
  demoUrl,
}: ProjectProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['0 1', '1.33 1'], //when bottom of the viewport-0 touches the top of target animation start and end when bottom of the viewport has gone beyong 33% of the end of the target
  });
  const scaleProgress = useTransform(scrollYProgress, [0, 0.5], [0.7, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 0.3], [0.4, 1]);

  const isEven = index % 2 === 0;
  return (
    <motion.section ref={ref} style={{scale:scaleProgress,opacity:opacityProgress}}
    className='relative w-full py-20  border-b border-white/50 '>

      <div className={`flex flex-col ${
          isEven ? 'md:flex-row' : 'md:flex-row-reverse'
        } gap-10 items-center`}>
        {/* Image */}
        <div className='relative w-full md:w-[55%] group flex-shrink-0'>
          <div className="relative overflow-hidden rounded-md transition-all duration-500  group-hover:border-[rgba(30,41,59,1)]
              group-hover:shadow-[0_0_40px_0px_rgba(0,245,160,0.12)] border-[3px] border-black drop-shadow-[0_25px_28px_rgba(0,0,0,0.5)] ">
            <div className="relative grayscale-[50%] brightness-100 transition-all duration-700 ease-out
                group-hover:grayscale-0 group-hover:brightness-100  
                ">
              <Image src={imageUrl}  quality={95} className='w-full h-auto object-contain' alt={title}/>
            </div>

     
          </div>
        </div>

       {/* ── Content ── */}
        <div className="flex flex-col gap-5 w-full md:w-[46%]">
          <div className="flex gap-2 dark:text-[#c4b8a8]">
            <p className='text-black text-[1.2rem] font-bold font-klaxon-crunchy text-md tracking-widest uppercase mb-2 dark:text-[#ff9e64]/70'>_0{index+1}</p>
            <h3 className="text-4xl 2xl:text-5xl font-bold font-klaxon-smooth leading-tight tracking-tight">
            {title}
            </h3>
          </div>
 
          {/* Description card */}
          <div className="  rounded-xl py-5 text-lg text-slate-900 leading-relaxed font-mono space-y-3 dark:text-[#9b8f80]">
            {typeof description === 'string' ? (
              <p>
                
                {description}
              </p>
            ) : (
              (description as string[]).map((line: string, i: number) => (
                <p key={i}>
                  <span className="text-[#00f5a0] mr-2">▶</span>
                  {line}
                </p>
              ))
            )}
          </div>
 
          {/* Tags */}
          <ul className="flex flex-wrap gap-3">
            {tags.map((tag) => (
              <li
                key={tag}
                className="text-slate-700 font-mono text-sm tracking-wider dark:text-[#9b8f80]"
              >
                <span className='text-xl'>.</span>{tag}
              </li>
            ))}
          </ul>
 
          {/* Links */}
          <div className="flex gap-4 mt-1 flex-wrap">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-2 pr-2 py-2.5 
                border rounded-md
                 text-sm font-mono tracking-wider
                 hover:text-[#c0564b]
                transition-all duration-300 dark:bg-[#c4b8a8]/80 dark:hover:bg-[#e5dec9]/80 dark:text-black dark:font-bold
              "
            >
              <FaGitSquare className='text-black text-[1.3rem]' />
              GitHub Repo
            </a>
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-2 px-5 py-2.5
                border border-[#1a1410] rounded-md
                 text-sm font-mono tracking-wider
                hover:border-[#c0564b] hover:text-[#ff9e64]
                transition-all duration-300 dark:text-[#c4b8a8] dark:border-[#c4b8a8]/30 dark:hover:border-[#ff9e64] dark:hover:text-[#ff9e64]
              "
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          </div>
        </div>

      </div>

    </motion.section>

  );
}
