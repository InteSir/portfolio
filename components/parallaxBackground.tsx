import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import React from 'react';

export default function ParallaxBackground() {
  const { scrollYProgress } = useScroll();
  const x= useSpring(scrollYProgress,{damping:50})
  const mountain3Y = useTransform(x, [0, 0.5], ['0%', '70%']);
  const mountain2Y = useTransform(x, [0, 0.5], ['0%', '30%']);
  const mountainY = useTransform(x, [0, 0.5], ['0%', '0%']);
  const planetsX = useTransform(x, [0, 0.5], ['0%', '-20%']);


  return (
    <section className="absolute inset-0 bg-black/40">
      <div className="relative h-screen overflow-y-hidden">
        {/* BackgroundSky */}
        <motion.div
          className="absolute inset-0 w-full h-screen -z-50"
          style={{
            backgroundImage: 'url(/sky.jpg)',
            backgroundPosition: 'bottom',
            backgroundSize: 'cover',
          }}
        />
        {/* MountairLayer3 */}
        <motion.div
          className="absolute inset-0 -z-40 transition"
          style={{
            backgroundImage: 'url(/mountain-3.png)',
            backgroundPosition: 'bottom',
            backgroundSize: 'cover',
            y: mountain3Y,
          }}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1.5, ease: [0.42, 0, 0.58, 1] }}
        />
        {/* Planets */}
        <motion.div
          className="absolute inset-0 -z-30"
          style={{
            backgroundImage: 'url(/planets.png)',
            backgroundPosition: 'bottom',
            backgroundSize: 'cover',
            x: planetsX,
          }}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            delay: 1.6,
            duration: 2,
            ease: [0.42, 0, 0.58, 1] as any,
          }}
        />
        {/* Mountain2 */}
        <motion.div
          className="absolute inset-0 -z-20"
          style={{
            backgroundImage: 'url(/mountain-2.png)',
            backgroundPosition: 'bottom',
            backgroundSize: 'cover',
            y: mountain2Y,
          }}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1,
            duration: 2,
            ease: [0.42, 0, 0.58, 1] as any,
          }}
        />
        {/* Mountain3 */}
        <motion.div
          className="absolute inset-0 w-full h-screen -z-10"
          style={{
            backgroundImage: 'url(/mountain-1.png)',
            backgroundPosition: 'bottom',
            backgroundSize: 'cover',
            y: mountainY,
          }}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.3,
            duration: 2,
            ease: [0.42, 0, 0.58, 1] as any,
          }}
        />
      </div>
    </section>
  );
}
