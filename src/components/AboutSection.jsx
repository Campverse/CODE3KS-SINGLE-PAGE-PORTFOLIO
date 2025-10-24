import {useRef, useEffect} from 'react';
import {gsap} from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const AboutSection = () => {

    const sectionRef=useRef(null)
    const titleRef=useRef(null)
    const introRef=useRef(null)


    useEffect(()=>{
        gsap.registerPlugin(ScrollTrigger)

        

        gsap.fromTo(
            titleRef.current,
            
            {
                y:100,
                opacity:0},

            {
                y:-300,
                opacity:1,
                duration:0.8,
                scrollTrigger:{
                    trigger:sectionRef.current,
                    start:"top 40%",
                    toggleActions:"play none none reversal",

                }
            }
        )

        //intro animation
        gsap.fromTo(
            introRef.current,
            {y:100, opacity:0, filter:"blur(10px)"},
            {
                y:-250,
                opacity:1,
                filter:"blur(0px)",
                duration:1.5,
                scrollTrigger:{
                    trigger:sectionRef.current,
                    start:"top 40%",
                    toggleActions:"play none none reversal",
                }
            }
        )


    })
  return (
    <section ref={sectionRef} 
    
    className='h-screen relative overflow-hidden 
    sm:mb-20  text bg-gradient-to-b from-black to-lime-300'>
        <div className='container mx-auto px-4 h-full
      flex flex-col items-center justify-center'>
        <h1 ref={titleRef} 
        className='text-4xl md:text-6xl font-bold sm:mb-20 text-center text-white'>
            About Me
        </h1>

      </div>

      <div ref={introRef} className='absolute lg:bottom-[-20rem]  md:bottom-[-10rem] sm:mb-16 bottom-[-20rem]  left-0 w-full  flex lg:px-24 px-5 md:flex-row flex-col justify-between items-center opacity-0'>
        <h3 className='text-sm md:text-2xl font-bold lg:max-w-[45rem] max-w-[27rem] z-50 md:mt-20 sm:mt-[-40rem] mt-[-32rem] tracking-wide text-lime-200 '>
            Hey, I'm Code3ks! I'm a web developer passionate about creating digital experiences 
             that feel alive. Whether it's smooth animations with GSAP, interactive UI with React, 
             or eye-catching 3D visuals using Spline, I love pushing the boundaries of what's 
            possible on the web. Let's build something amazing together.
        </h3>
        <img  className='lg:h-[40rem] md:-[25rem] h-[20] mix-blend-lighten'
        src="images/person.png" alt="profile-imgs" />
      </div>
      
    </section>
  )
}

export default AboutSection
