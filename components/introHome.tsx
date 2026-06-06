'use client';
import Image from 'next/image';
import ProfileImg from '@/public/IMG_20230401_174352-fotor-bg-remover-2025102392437.png';
import { AnimatePresence, motion } from 'framer-motion';
import Typewriter from 'typewriter-effect';
import Link from 'next/link';
import { BsArrowRight, BsLinkedin } from 'react-icons/bs';
import { HiDownload } from 'react-icons/hi';
import { FaGitSquare } from 'react-icons/fa';
import { useSectionInView } from '@/lib/hooks';
import { useActiveSectionContext } from '@/context/active-section-context';
import ParallaxBackground from './parallaxBackground';

export default function IntroHome() {
  const { ref } = useSectionInView('Home', 0.65);

  const { SetActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  return (
    <section
      ref={ref}
      className="relative w-full h-screen overflow-hidden text-center  z-[10] scroll-mt-[1000rem]  inset-0   bg-[linear-gradient(to_right,#d9d2c7_0.5px,transparent_0.6px),linear-gradient(to_bottom,#d9d2c7_1px,transparent_0.6px)] bg-[size:6rem_4rem]  
    dark:bg-[linear-gradient(to_right,rgba(245,240,232,0.04)_0.5px,transparent_0.5px),linear-gradient(to_bottom,rgba(245,240,232,0.04)_0.5px,transparent_0.5px)]"
      id="home"
    >
   

      <div
        className="absolute 
                  top-[50%] 
                  left-[42%] 
                  -translate-x-1/2 
                  -translate-y-[30%]
                  
                  md:left-[5%] 
                  md:-translate-x-0 
                  md:-translate-y-[40%] 
                  max-w-[70rem] 
                  z-10 
                  text-left
                  rounded-3xl 
                  bg-clip-text 
                  text-neutral-200"
      >
        <div className="flex-col md:flex ">
          <motion.h1
            className="mb-2 mt-8 px-4 text-2xl font-medium !leading-[2.2]  2xl:text-4xl"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <span className="font-black text-[clamp(4rem,7vw,11rem)]  leading-[0.85]
                tracking-tight  uppercase text-[#1a1410]  inline-block whitespace-nowrap break-keep 2xl:block font-Oughter md:block dark:text-[#ebe5db]" >
              Intesar
            </span >
            <span className="font-bold  uppercase font-Oughter  text-[clamp(4rem,7vw,14rem)]
                leading-[0.85]  tracking-tight     text-transparent [-webkit-text-stroke:2px_#1a1410]  dark:[-webkit-text-stroke:1px_#ebe5db]"  style={{
             
            }}>
              Islam
            </span>

            {/* line2 */}
            <span className="mt-2 text-black  font-medium font-mono  block md:block text-[1.2rem] md:text-[1.7rem]  dark:text-[#ebe5db] " >
              I'm a{' '}
              <span className=" font-bold inline-block  dark:text-[#ff9e64]">
                <Typewriter
                  options={{
                    strings: [
                      'Frontend Developer',
                      'Full-stack Developer',
                      'AI Engineer',
                    ],
                    autoStart: true,
                    loop: true,
                    delay: 75, // Typing speed (ms/char) - adjust for faster/slower
                    deleteSpeed: 60, // Deleting speed
                    wrapperClassName: 'inline', // Optional Tailwind classes here
                    cursor: '|', // Blinking cursor char
                    cursorClassName: 'text-black animate-pulse', // Style the cursor
                  }}
                  onInit={(typewriter) => {
                    typewriter
                      .pauseFor(1000) // ✅ CORRECT: Pause 2s AFTER typing
                      .deleteAll(50) // Delete everything
                      .start(); // Start next loop
                  }}
                />
              </span>
            </span>
            <span className="block mt-0 font-mono max-w-[40rem] 2xl:max-w-[60rem]">


              <p className=" text-black dark:text-[#c4b8a8] text-[1.3rem] md:text-xl leading-8 mt-[1rem]">
                Explore my portfolio and feel free to reach out for
                collaboration.
              </p>
            </span>
          </motion.h1>
        </div>


        <motion.div
          className="flex  mt-[2rem]  items-center  gap-4 text-lg font-medium 2xl:mb-8 pl-[1rem]"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            delay: 0.1,
          }}
        >
          
          <Link
            href="#contact"
            className="bg-gray-950 text-white p-3 flex items-center gap-2 rounded-md outline-none focus:scale-110 hover:scale-x-1100 active:scale-105 transition group uppercas dark:bg-[#ff9e64] dark:text-[#1a1410] dark:hover:opacity-90 text-sm md:px-7 md:text-lg"
            onClick={() => {
              SetActiveSection('Contact');
              setTimeOfLastClick(Date.now());
            }}
          >
            Reach out{' '}
            <BsArrowRight className="opacity-70 group-hover:translate-x-2 group-hover:scale-145  group-hover:opacity-100 transition" />
          </Link>

          <a
            className=" backdrop-blur-[4px] p-3 flex items-center gap-2 rounded-md shadow-lg shadow-black/5 outline-none focus:scale-100 hover:scale-110 active:scale-105 transition group cursor-pointer border text-gray-900 border-black/20 dark:text-[#ebe5db] text-sm md:px-7 md:text-lg"
            href="/Md_Intesar_Islam_CV.pdf"
            download
          >
            Download CV{' '}
            <HiDownload className="opacity-70  group-hover:scale-145 group-hover:translate-y-1  group-hover:opacity-100 transition dark:text-white" />
          </a>


        </motion.div>
      </div>
    </section>
  );
}
