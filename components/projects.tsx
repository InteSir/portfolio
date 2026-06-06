'use client';

import React, { useEffect, useRef } from 'react'
import SectionHeading from './section-heading'
import { projectsData } from '@/lib/data'
import Project from './projectItem'
import { useSectionInView } from '@/lib/hooks';

export default function Projects() {
  const{ ref } = useSectionInView('Projects',0.25);
  return (
    <section ref={ref} className='scroll-mt-[8rem] mb-28 max-w-[22rem] md:max-w-[53rem] lg:max-w-[68rem] 2xl:max-w-[100rem]' id='Projects'>
        <SectionHeading >My Projects</SectionHeading>

        <div className=" w-full -mt-[5rem] ">
            {projectsData.map((project,index)=>(
                <React.Fragment key={index}>
                    <Project {...project} index={index}/>
                </React.Fragment>

            ))}
        </div>
    </section>
  )
}

