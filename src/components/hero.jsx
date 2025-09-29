import { motion } from "framer-motion";
import ProfileImage from '../assets/Jonathan Tristan Aditya.png';
import 'remixicon/fonts/remixicon.css';

const Hero = () => {
  return (
    <motion.div
      className="hero p-10"
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 2 }}
    >
        
   <div className="hero py-15 pb-120" >
         <div className=" flex items-center gap-50 mt-60">
           <div className="">
             <h1 className="bg-gradient-to-r from-[#1bdec0] to-[#06947f] bg-clip-text text-transparent text-6xl animate-pulse">
               <i class="ri-arrow-right-double-line"></i> Jonathan Tristan Aditya
             </h1>
 
             <h2 className="  ml-2 mt-5 text-[#ffffff] bg-clip-text text-[27px]">
             Exploring the world of software engineering with a focus on
             fullstack development</h2>
             <div className="mt-5 ml-2 flex items-center gap-6">
                <a href="#projects" className="bg-[#6c7472] p-4 rounded-2xl text-xl hover:bg-[#1b9d89]">
                    Go to Projects</a>
                <a href="/Jonathan Tristan Aditya_CV_Academy2026.pdf"download className="bg-[#1bdec0] p-4 rounded-2xl text-xl hover:bg-[#1b9d89]">
                    Download CV <i className="ri-download-2-line"></i></a>
             </div>
           </div>
           <img src={ProfileImage} alt="Jonathan Tristan Aditya" className='w-100 h-100' />
         </div>
       </div>
       
    </motion.div>
    

  );
};

export default Hero;
