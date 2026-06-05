'use client';

import React from 'react'
import SectionHeading from './section-heading'
import { useSectionInView } from '@/lib/hooks';
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';

import 'react-vertical-timeline-component/style.min.css';
import { experiencesData } from '@/lib/data';

export default function Experience() {
  const{ ref } = useSectionInView('Experience',0.65);

  return (
    <section ref={ref} id='experience' className='scroll-mt-28 mb-28  md:max-w-[70rem] 2xl:max-w-[100rem] '>
        <SectionHeading>My Experience</SectionHeading>
        <VerticalTimeline lineColor=''>
            {experiencesData.map((item,index)=>(
                <React.Fragment key={index}>
                    <VerticalTimelineElement 
                    contentStyle={{
                        background:'#f3f4f6',
                        boxShadow:'0 10px 30px rgba(0, 0, 0, 0.15)',
                        border:'1px solid rgba(0,0,0,0.05)',
                        textAlign:'left',
                        padding:'1.3rem 2rem'

                    }}
                    contentArrowStyle={{
                        borderRight:'0.4rem solid #9ca3af'
           
                    }}
                    date={item.date}
                    icon={item.icon}
                    iconStyle={{
                        background:'white',
                        fontSize:'1.5rem',
                    }}
                    >
                        <h3 className='font-bold text-lg capitalize'>{item.title}</h3>
                        <p className='font-semibold !mt-0'>{item.location}</p>
                        <p className='!mt-1 !font-normal '>{item.description}</p>
                    </VerticalTimelineElement>

                </React.Fragment>
            ))}
        </VerticalTimeline>
    </section>
  )
}
