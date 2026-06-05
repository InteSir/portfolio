'use client'
import {motion} from 'framer-motion'
export default function sectionDivider() {
  return (
    <motion.div className='flex bg-cyan-400 my-16 h-16 w-1 rounded-full  sm-block ' initial={{opacity:0,y:100}}
    animate={{opacity:1,y:0}}
    transition={{delay:0.125}} >

    </motion.div>
  )
}
