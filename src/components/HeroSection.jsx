import { section } from 'framer-motion/client'
import { motion } from 'framer-motion'
import Spline from '@splinetool/react-spline';

const HeroSection = () => {
  return (
    <section 
    className='h-screen bg-gradient-to-b from-lime-900 to-black flex xl:flex-row flex-col-reverse items-center justify-between relative overflow-hidden lg:px-24 px-10  '>

    {/*left section */}

    <div className='z-40 xl:mb-0 mb-[20%]'>
        <motion.h1
        initial={{opacity:0, y:80}}
        animate={{opacity:1, y:0}}
        transition={{
            type:"spring",
            stiffness:40,
            damping:25,
            delay:1.2,
            duration:1.5

        }}

         className='text-5xl md:text-7xl lg:text-8xl font-bold z-10 mb-6'>Building Fast <br/>Reliable
        Results.
        
        </motion.h1>

        <motion.p 
        initial={{opacity:0, y:80}}
        animate={{opacity:1, y:0}}
        transition={{
            type:"spring",
            stiffness:40,
            damping:25,
            delay:1.5,
            duration:1.5
        }}

        
        
        className='text-xl md:text-1xl lg:2xl text-lime-200 max-w-2xl'>
            I'm a passionate web developer specializing in creating dynamic, user-centric digital experiences that blend creativity with cutting-edge technology. With expertise in modern frameworks and a keen eye for design, I transform complex problems into elegant, scalable solutions. Whether building responsive web applications, crafting intuitive interfaces, or optimizing performance, I'm driven by the challenge of turning innovative ideas into reality. Let's collaborate to bring your vision to life and create something extraordinary together.

        
        </motion.p>
    </div>

    {/*right section */}

    <Spline className='absolute xl:right-[-28%] right-0 top-[-20%] lg:top-0' 
    
    scene="https://prod.spline.design/JDrEn5QQ80GInj0Y/scene.splinecode" />
  


    
    
    
    
    
    </section>
  )
}  

export default HeroSection