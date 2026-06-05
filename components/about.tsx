'use client'

import Image from "next/image";
import SectionHeading from "./section-heading";
import {motion, useScroll, useTransform} from 'framer-motion'
import ProfileImg from '@/public/inar3.jpg'
import { useSectionInView } from "@/lib/hooks";
import { useRef } from "react";


export default function About() {

  const{ ref } = useSectionInView('About');


  return (

        <motion.section ref={ref} className="mb-[10rem]  text-center  sm:mb-40 scroll-mt-[11rem] md:max-w-[70rem] 2xl:max-w-[100rem]"  id='about'>


          {/* heading */}
          <motion.div
       
            className="text-4xl font-bold mb-10 "
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 100 }}
          >
                  <SectionHeading>About Me</SectionHeading>
          </motion.div>


          <div className="block gap-16 -mt-8  md:flex md:gap-16 ">
            {/* image */}
            <motion.div className="w-[15rem]  md:w-[20rem] mx-auto "
            initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              >
            
                <Image src={ProfileImg} alt="Profile" className="w-full rounded-2xl " />
            </motion.div>



          <div className="max-w-[30rem] px-4 mx-auto text-justify leading-relaxed font-[Poppins] mt-8 md:px-0  2xl:max-w-[45rem] dark:text-[#c4b8a8]">
              <motion.p className="mb-5 text-[1.2rem] 2xl:text-2xl tracking-wide" 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}>

              I'm Intesar Islam (Arnab), a passionate <strong> AI</strong> & <strong>Full-Stack Developer</strong> from Dhaka, Bangladesh. With a strong foundation in both front-end and back-end web technologies, I specialize in building <strong>scalable,responsive, and user-friendly</strong> web applications.
                    
              </motion.p>
              <motion.p className="mb-5  text-[1.2rem] 2xl:text-2xl tracking-wide" 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}>

              Explore my portfolio to see my projects in action. I'm always open to connecting, collaborating, and discussing the next big idea. Thanks for visiting!
                    
              </motion.p>
            
            
          </div>

          <motion.div className="max-w-[30rem] px-4 mt-8 text-justify mb-8 md:px-0"  initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}>

              <h3 className="font-bold  leading-[3rem] text-3xl mb-4 text-gray-600 2xl:text-4xl dark:text-[#c4b8a8]">Education</h3>
              <p className="font-bold text-[1.1rem] 2xl:text-xl dark:text-[#c4b8a8]">2022-2026: Brac University</p>
              <p className="text-[1rem]  2xl:text-lg dark:text-[#c4b8a8]">Graduated with a B.Sc. in Computer Science & Engineering (CSE)</p>

          </motion.div>


          </div>



      
        </motion.section>
  )
}
