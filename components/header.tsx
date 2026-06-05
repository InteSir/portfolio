'use client'

import {AnimatePresence, motion} from 'framer-motion';
import Link from 'next/link';
import {links} from '@/lib/data'

import { useState,useEffect } from 'react';
import clsx from 'clsx'
import { useActiveSectionContext} from '@/context/active-section-context';
import Image from 'next/image';
import Toggle from '@/public/menu.svg';
import { Menu, X } from 'lucide-react';

export default function header() {

  const {activeSection,SetActiveSection,setTimeOfLastClick} = useActiveSectionContext()
  const [width, setWidth] = useState(0);
  const [isOpen,setIsOpen] = useState(false);
 

  // Track screen width
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Responsive link slicing logic
  const leftLinks = width > 870 ? links.slice(0, 3)
                    : width > 520 ? links.slice(2, 3)
                    : [];
  const rightLinks = width > 870 ? links.slice(3)
                     : width > 520 ? links.slice(-1)
                     : [];

  return (
    <header className='z-[999] relative' >


      <motion.nav className="bg-transparent text-[aliceblue] w-[100%]  items-center   fixed top-0 left-1/2  sm:flex h-[3.5rem] overflow-visible sm:w-[90%] sm:h-[5rem]  nav-before 2xl:w-[85%]"  
         initial={{y:-100, x:'-50%',opacity:0}}
         animate={{y:0,x:'-50%',opacity:1}}
        >
        <ul className='flex z-[1] flex-wrap mb-4 justify-center items-center px-2 list-none m-0 w-full font-medium  sm:flex-nowrap '>

          {/* left side */}
          {leftLinks.map(link => (
             <motion.li
              key={link.hash}
              className="w-[100px] flex items-center justify-center sm:w-[163px] md:w-[220px]"
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <Link className={clsx("flex w-full items-center justify-center px-3 py-3 text-[1rem] sm:text-[1.1rem]  hover:text-[#ff9e64] transition",
              {
                "text-[#ff9e64]" : activeSection === link.name,
              }
              )}
              href={link.hash}
              onClick={()=>{
                SetActiveSection(link.name);
                setTimeOfLastClick(Date.now());

              }}
              >
                {link.name}
              </Link>


            </motion.li>
          ))}
          <div className="bg-black px-4  flex items-center justify-center relative h-[3rem] logo-after sm:w-[200px] sm-h-[3.25rem] ">

              <span className="font-bold block font-Oughter text-[2rem] translate-y-[8px] text-center z-[1000] sm:text-[3rem] sm:translate-y-[20px]">in<span className='text-[2.5rem] font-klaxon-smooth sm:text-[3.5rem]'>A</span>r</span>
          </div>
          
          {/* RIGHT SIDE */}
          {rightLinks.map((link) => (
            <motion.li
              key={link.hash}
             className="w-[100px] flex items-center justify-center sm:w-[163px] md:w-[220px]"
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
             <Link className={clsx("flex w-full items-center justify-center px-3 py-3 text-[1rem] sm:text-[1.1rem]  hover:text-[#ff9e64] transition",
              {
                "text-[#ff9e64]" : activeSection === link.name,
              }
              )}
              href={link.hash}
              onClick={()=>{
                SetActiveSection(link.name);
                setTimeOfLastClick(Date.now());

              }}
              >
                {link.name}


            </Link>  

            </motion.li>
          ))}

        </ul>
        <button onClick={()=>setIsOpen(true)} className='z-[2] fixed top-3 right-3  sm:hidden'><Menu size={24} /></button>


      </motion.nav>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
          <motion.div className='fixed inset-0 z-[1000] bg-black/30 blackdrop-blur-sm sm:hidden'
          initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsOpen(false)}>
               {/* Drawer */}
               <motion.div className='fixed top-0 right-0 h-screen w-full bg-[#ebe5db] dark:bg-[#0d0b09]
          z-[1001] sm:hidden
          flex flex-col'  initial={{ y: "-100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{
          type: "spring",
          damping: 23,
          stiffness: 100,
        }}>
        
                 
                 <X size={24} className='absolute top-4  text-[#141414]
            dark:text-[#ebe5db] right-5
            text-4xl'/>

                 <div className="flex-1 flex flex-col justify-center items-center gap-8">
                  {links.map((link, index) => (
                    <motion.div
                      key={link.hash}
                      initial={{ opacity: 0, y: 25 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: index * 0.08,
                      }}
                    >
                      <Link
                        href={link.hash}
                        onClick={() => {
                          SetActiveSection(link.name);
                          setTimeOfLastClick(Date.now());
                          setIsOpen(false);
                        }}
                        className={clsx(
                          "text-3xl  transition my- uppercase font-extrabold tracking-wider",
                          activeSection === link.name
                            ? "text-[#ff9e64]"
                            : "text-[#141414] dark:text-[#ebe5db]"
                        )}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>

               </motion.div>


          </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  
  
  )
}
