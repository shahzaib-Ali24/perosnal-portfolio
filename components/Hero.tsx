import { Spotlight } from './ui/spotlight'
import { cn } from '@/utils/cn'
import { TextGenerateEffect } from './ui/TextGenerateEffect'
import MagicButton from './ui/MagicButton';
import { FaLocationArrow } from "react-icons/fa6"
const Hero = () => {
  return (
    <div className="pb-20 pt-36 flex justify-center w-screen"> 
    <div>
        <Spotlight className='-top-40 -left-10 md:-left-32
        md:-top-20 h-screen' fill='white' />
        <Spotlight className='top-10 left-full 
        h-[80vh] w-[50vw]' fill='purple' />
        <Spotlight className='top-28 left-80 
        h-[80vh] w-[50vw]' fill='blue' />

    </div>

  
      <div
        className="h-screen w-full dark:bg-black-100
         dark:bg-grid-white/[0.03] bg-grid-black-100/[0.2]
       absolute top-0 left-0 flex items-center justify-center"
      >
        <div
          className="absolute pointer-events-none inset-0 flex items-center 
          justify-center
           dark:bg-black-100 
           mask-[radial-gradient(ellipse_at_center,transparent_20%,black)]"
        />

      </div>

      <div className="flex justify-center  relative my-20 z-10">
        <div className="max-w-[89vw] md:max-w-2xl 
        lg:max-w-[60vw] flex flex-col items-center 
        justify-center mx-auto">
          <p className="uppercase tracking-widest 
          text-xs text-center text-blue-100 max-w-80">
            Developing modern web interfaces with a focus on performance and usability
          </p>

           <TextGenerateEffect
            words="Hi! I&apos;m Shahzaib Ali, a Front-End Web 
            Developer crafting modern, responsive, and 
            high-performance websites. "
            className="text-center text-[40px] 
            md:text-5xl lg:text-6xl"
          />

          <p className="text-center mt-5 md:tracking-wider
           mb-4 text-sm md:text-lg lg:text-2xl">
            Building dynamic, scalable web applications.
          </p>

          <a href="#about">
            <MagicButton
              title="Show my work"
              icon={<FaLocationArrow />}
              position="right"
           />
            </a>
</div>

</div>

</div>

    
    
    
    
  )
}

export default Hero