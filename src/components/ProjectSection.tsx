import React from "react";
import { motion } from "framer-motion";
import {
  FaGitAlt,
} from "react-icons/fa";
import {
  
  SiJavascript,
  SiFastapi,
  SiTailwindcss,
  SiPhp,
  SiMysql,
  SiBootstrap,
  SiHtml5,
  SiCss3,
} from "react-icons/si";

const ProjectSection: React.FC = () => {
  return (
    <motion.section
      className="min-h-[85vh] flex flex-col items-center justify-center text-center relative overflow-hidden select-none p-6 md:p-12 pt-24 md:pt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 1 }}
    >
      <div className="w-full max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white text-center">
          <span className="text-cyan-500">Projects</span>
        </h2>

        {/* Experience Cards in Grid */}
        <motion.div
          className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-5 md:gap-6 items-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {/* SSMC Landing Page */}
          <a 
            href="https://github.com/abdeladim91/ssmc-landing" 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative bg-gray-800 border-2 border-cyan-600/30 p-5 md:p-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-cyan-500/20 hover:border-cyan-500 flex flex-col cursor-pointer block text-left xl:col-span-6"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg md:text-xl font-semibold text-cyan-500">
              Healthcare Landing Page
              </h3>
            </div>
            <p className="text-gray-300 mt-1 text-sm md:text-base mb-2">
            A responsive healthcare landing page with modern layout, carousel, and sections for doctors, departments, and news. Built using Bootstrap 5 and custom CSS to ensure cross-device compatibility.
            </p>
             <div className="aspect-video overflow-hidden">
                <img src="/Portfolio/ssmc.PNG" alt="Healthcare Landing Page" className="w-full h-full object-cover group-hover:scale-[1.02] transition"/>
            </div>
            <div className="mt-3 pt-2 border-t border-cyan-600/30">
              <div className="flex flex-wrap gap-2 justify-start text-cyan-500">
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="HTML5"
                >
                  <SiHtml5 size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Bootstrap"
                >
                  <SiBootstrap size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Git"
                >
                  <FaGitAlt size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Php"
                >
                  <SiPhp size={16} />
                </span>
              </div>
            </div>
          </a>

          {/* Perfection Shop */}
          <a 
            href="https://github.com/abdeladim91/PerfectionShop" 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative bg-gray-800 border-2 border-cyan-600/30 p-5 md:p-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-cyan-500/20 hover:border-cyan-500 flex flex-col cursor-pointer block text-left xl:col-span-6"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg md:text-xl font-semibold text-cyan-500">
                Perfection Shop
              </h3>
            </div>
            <p className="text-gray-300 mt-1 text-sm md:text-base mb-2">
                Responsive clothes e-commerce demo with HTML, Tailwind & vanilla JS: product search/filter, category links, slide-out cart (localStorage), GSAP animations, and a testimonials carousel.
            </p>
            
            <div className="aspect-video overflow-hidden">
                <img src="/Portfolio/PerfectionShop.PNG" alt="Healthcare Landing Page" className="w-full h-full object-cover group-hover:scale-[1.02] transition"/>
            </div>
            <div className="mt-3 pt-2 border-t border-cyan-600/30">
              <div className="flex flex-wrap gap-2 justify-start text-cyan-500">
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="HTML5"
                >
                  <SiHtml5 size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Tailwind"
                >
                  <SiTailwindcss size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Git"
                >
                  <FaGitAlt size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Php"
                >
                  <SiPhp size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="JavaScript"
                >
                  <SiJavascript size={16} />
                </span>
              </div>
            </div>
          </a>

          {/* Weather App website */}
          <a 
            href="https://abdeladim91.github.io/Weather-Website/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative bg-gray-800 border-2 border-cyan-600/30 p-5 md:p-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-cyan-500/20 hover:border-cyan-500 flex flex-col cursor-pointer block text-left xl:col-span-6"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg md:text-xl font-semibold text-cyan-500">
                Weather Website
              </h3>
            </div>
            <p className="text-gray-300 mt-1 text-sm md:text-base mb-2">
                A real-time weather application that fetches data from an external API. Includes search by city, current conditions, and a 6-day forecast. Built with HTML, TailwindCSS, and JavaScript. 
            </p>
            
            <div className="aspect-video overflow-hidden">
                <img src="/Portfolio/weather-app.PNG" alt="Healthcare Landing Page" className="w-full h-full object-cover group-hover:scale-[1.02] transition"/>
            </div>
            <div className="mt-3 pt-2 border-t border-cyan-600/30">
              <div className="flex flex-wrap gap-2 justify-start text-cyan-500">
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="HTML5"
                >
                  <SiHtml5 size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Tailwind"
                >
                  <SiTailwindcss size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Git"
                >
                  <FaGitAlt size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Api"
                >
                  <SiFastapi size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="JavaScript"
                >
                  <SiJavascript size={16} />
                </span>
              </div>
            </div>
          </a>

          {/* Events Management website */}
          <a 
            href="https://jbmoments.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative bg-gray-800 border-2 border-cyan-600/30 p-5 md:p-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-cyan-500/20 hover:border-cyan-500 flex flex-col cursor-pointer block text-left xl:col-span-6"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg md:text-xl font-semibold text-cyan-500">
                Event Management Website
              </h3>
            </div>
            <p className="text-gray-300 mt-1 text-sm md:text-base mb-2">
                A responsive bilingual event services website with English and Arabic versions, featuring clean UI design, RTL support, and a custom PHP contact form with language-aware routing.
            </p>
            
            <div className="aspect-video overflow-hidden">
                <img src="/Portfolio/jbmoments.png" alt="Healthcare Landing Page" className="w-full h-full object-cover group-hover:scale-[1.02] transition"/>
            </div>
            <div className="mt-3 pt-2 border-t border-cyan-600/30">
              <div className="flex flex-wrap gap-2 justify-start text-cyan-500">
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Html5"
                >
                  <SiHtml5 size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Tailwind"
                >
                  <SiTailwindcss size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="JavaScript"
                >
                  <SiJavascript size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Php"
                >
                  <SiPhp size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="MySQL"
                >
                  <SiMysql size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="CSS3"
                >
                  <SiCss3 size={16} />
                </span>
              </div>
            </div>
          </a>


        </motion.div>
      </div>
    </motion.section>
  );
};

export default ProjectSection;
