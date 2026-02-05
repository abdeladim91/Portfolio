import React from "react";
import { motion } from "framer-motion";
import {
  FaReact,
  FaGitAlt,
} from "react-icons/fa";
import {
  
  SiMongodb,
  SiJavascript,
  SiFastapi,
  SiTailwindcss,
  SiPhp,
  SiMysql,
  SiGit,
  SiLaravel,
  SiHtml5,
  SiCss3,
} from "react-icons/si";
import { MdSupportAgent } from "react-icons/md";

const ExperienceSection: React.FC = () => {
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
          <span className="text-cyan-500">Professional</span> Experience
        </h2>
        <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto mb-8 md:mb-12 text-center">
          Leveraging expertise in IT Support engineering, and full-stack development to deliver innovative solutions.
        </p>

        {/* Experience Cards in Grid */}
        <motion.div
          className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-5 md:gap-6 items-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
            {/* Web Developer Card */}
          <a 
            href="https://9yardsglobal.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative bg-gray-800 border-2 border-cyan-600/30 p-5 md:p-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-cyan-500/20 hover:border-cyan-500 flex flex-col cursor-pointer block text-left xl:col-span-6"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg md:text-xl font-semibold text-cyan-500">
                Web Developer
              </h3>
              <img
                src="/Portfolio/9yards.jpg"
                alt="9yards"
                className="w-10 h-10 object-contain rounded-md bg-white p-1 shadow-sm flex-shrink-0"
              />
            </div>
            <p className="text-gray-300 mt-1 text-sm md:text-base mb-2">
              <span className="text-cyan-400 font-semibold">Oct 2025 -- Feb 2026</span> | 9Yards Communication -- Abu Dhabi, UAE
            </p>
            <div className="mt-4 text-sm text-gray-300 space-y-1.5">
              <div>- Design, develop, and maintain responsive websites and landing pages to meet client objectives.</div>
              <div>- Collaborate with the design and marketing teams to implement creative digital solutions and optimize user experience.</div>
              <div>- Manage website performance, troubleshoot issues, and ensure cross-browser and mobile compatibility.</div>
              <div>- Develop and integrate front-end and back-end functionalities using modern web technologies.</div>
              <div>- Optimize websites for SEO and loading speed to enhance online visibility and user engagement.</div>
              <div>- Maintain and update website content, plugins, and security features to ensure smooth functionality.</div>
            </div>
            <div className="mt-3 pt-2 border-t border-cyan-600/30">
              <div className="flex flex-wrap gap-2 justify-start text-cyan-500">
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="React.js"
                >
                  <FaReact size={16} />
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
              </div>
            </div>
          </a>

          {/* IT Support Engineer Card */}
          <a 
            href="https://www.sofrecom.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative bg-gray-800 border-2 border-cyan-600/30 p-5 md:p-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-cyan-500/20 hover:border-cyan-500 flex flex-col cursor-pointer block text-left xl:col-span-6"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg md:text-xl font-semibold text-cyan-500">
              IT Support Engineer
              </h3>
              <img
                src="/Portfolio/sofrecom.png"
                alt="SOFRECOM"
                className="w-10 h-10 object-contain rounded-md bg-white p-1 shadow-sm flex-shrink-0"
              />
            </div>
            <p className="text-gray-300 mt-1 text-sm md:text-base mb-2">
              <span className="text-cyan-400 font-semibold">Feb 2025 -- Aug 2025</span> | SOFRECOM -- Rabat, Morocco
            </p>
            
            <div className="mt-4 text-sm text-gray-300 space-y-1.5">
              <div>- Provided technical support and troubleshooting for hardware, software, and network issues.</div>
              <div>- Assisted development teams with environment setup, software deployment & database connectivity.</div>
              <div>- Supported and managed Citrix virtual environments, ensuring smooth remote access.</div>
              <div>- Monitored systems, optimized performance,and ensured secure compliant operations.</div>
              <div>- Improve workflows and documentation to support efficient software delivery.</div>
            </div>
            <div className="mt-3 pt-2 border-t border-cyan-600/30">
              <div className="flex flex-wrap gap-2 justify-start text-cyan-500">
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="MySQL"
                >
                  <SiMysql size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Php"
                >
                  <SiPhp size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="MongoDB"
                >
                  <SiMongodb size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="JavaScript"
                >
                  <SiJavascript size={16} />
                </span>
              
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Git"
                >
                  <SiGit size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="FastAPI"
                >
                  <SiFastapi size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Support Engineering"
                >
                  <MdSupportAgent size={16} />
                </span>
              </div>
            </div>
          </a>

          {/* IT Support Engineer Card */}
          <a 
            href="https://www.sofrecom.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative bg-gray-800 border-2 border-cyan-600/30 p-5 md:p-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-cyan-500/20 hover:border-cyan-500 flex flex-col cursor-pointer block text-left xl:col-span-4"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg md:text-xl font-semibold text-cyan-500">
              IT Support Engineer Intern
              </h3>
              <img
                src="/Portfolio/sofrecom.png"
                alt="SOFRECOM"
                className="w-10 h-10 object-contain rounded-md bg-white p-1 shadow-sm flex-shrink-0"
              />
            </div>
            <p className="text-gray-300 mt-1 text-sm md:text-base mb-2">
              <span className="text-cyan-400 font-semibold">Jul 2024 -- Aug 2024</span> | SOFRECOM -- Rabat, Morocco
            </p>
            
            <div className="mt-4 text-sm text-gray-300 space-y-1.5">
              <div>- Assisted in troubleshooting hardware, software, and network issues.</div>
              <div>- Supported development teams with environment setup and software deployment.</div>
              <div>- Participated in UI/UX enhancements for existing applications.</div>
            </div>
            <div className="mt-3 pt-2 border-t border-cyan-600/30">
              <div className="flex flex-wrap gap-2 justify-start text-cyan-500">
                 <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="MySQL"
                >
                  <SiMysql size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Php"
                >
                  <SiPhp size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="MongoDB"
                >
                  <SiMongodb size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="JavaScript"
                >
                  <SiJavascript size={16} />
                </span>
              
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Git"
                >
                  <SiGit size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="FastAPI"
                >
                  <SiFastapi size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Support Engineering"
                >
                  <MdSupportAgent size={16} />
                </span>
              </div>
            </div>
          </a>

          {/* Web Developer Card */}
          <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative bg-gray-800 border-2 border-cyan-600/30 p-5 md:p-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-cyan-500/20 hover:border-cyan-500 flex flex-col cursor-pointer block text-left xl:col-span-4"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg md:text-xl font-semibold text-cyan-500">
                Web Developer
              </h3>
              <img
                src=""
                alt=""
                className="w-10 h-10 object-contain rounded-md bg-white p-1 shadow-sm flex-shrink-0"
              />
            </div>
            <p className="text-gray-300 mt-1 text-sm md:text-base mb-2">
              <span className="text-cyan-400 font-semibold">Jul 2023 -- Aug 2023</span> | DevPani -- Rabat, Morocco
            </p>
            
            <div className="mt-4 text-sm text-gray-300 space-y-1.5">
              <div>- Developed dynamic websites using Laravel with full database integration.</div>
              <div>- Implemented secure authentication, CRUD functionality and responsive user interfaces.</div>
              <div>- Optimized performance and ensured cross-browser compatibility.</div>
              <div>- Collaborated on application architecture and followed best coding practices.</div>
              </div>
            <div className="mt-3 pt-2 border-t border-cyan-600/30">
              <div className="flex flex-wrap gap-2 justify-start text-cyan-500">
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Git"
                >
                  <FaGitAlt size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="MySQL"
                >
                  <SiMysql size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="Laravel"
                >
                  <SiLaravel size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="CSS3"
                >
                  <SiCss3 size={16} />
                </span>
                <span
                  className="p-1 rounded bg-gray-700 hover:bg-cyan-600/20 border border-cyan-600/30"
                  title="HTML5"
                >
                  <SiHtml5 size={16} />
                </span>
              </div>
            </div>
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ExperienceSection;
