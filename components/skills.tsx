'use client';

import React from 'react'
import {animate, motion} from 'framer-motion'
import SectionHeading from './section-heading'
import { useSectionInView } from '@/lib/hooks';
import { skillsData } from '@/lib/data';

const fadeInAnimationVariants = {
  initial:{opacity:0,y:100},
  animate: (index:number) => ({
    opacity:1,
    y:0,
    transition:{
      delay:0.05 * index,
    }
  }),
};
const bentoClassNameDiv = "rounded-xl flex flex-col  items-center justify-center shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] transition-transform hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(30,41,59,1)]";

export default function Skills() {
  const{ ref } = useSectionInView('Skills');
  return (
      <section ref={ref} className='mb-28 max-w-[53rem] text-center sm:mb-[10rem] scroll-mt-[9rem] md:max-w-[70rem] 2xl:max-w-[100rem] text-lg text-gray-800 '  id='skills'>
        <SectionHeading>My Skills</SectionHeading>
        <ul className='flex flex-wrap justify-center gap-3 mt-[6rem]'>
          {
            skillsData.map((skill,index)=>(
              <motion.li key={index} className='bg-white border border-black/[0.2] rounded-xl px-5 py-3 dark:bg-[#f5f0e8] font-medium  hover:shadow-[4px_4px_0px_0px_rgba(30,41,59,1)] dark:hover:shadow-[0px_0px_15px_5px_rgba(196,184,168,0.5)] cursor-pointer'
               variants={fadeInAnimationVariants }
               initial="initial"
               whileInView="animate"
               viewport={{
                once:true,
               }}
               custom={index}>{skill}</motion.li>
            ))
          }
        </ul>
      </section>
  )
}
