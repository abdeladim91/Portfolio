import React from "react";
import { motion } from "framer-motion";
import { FaFileAlt } from "react-icons/fa";

const ProfileSection: React.FC = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center text-center relative overflow-hidden select-none p-6 md:p-10 pt-16 md:pt-20"
    >
      <div className="absolute inset-0 bg-black opacity-30 pointer-events-none" />

      <motion.img
        src="/Portfolio/me.jpg"
        alt="BOUITA Abdeladim"
        className="w-28 sm:w-36 md:w-48 rounded-xl border-4 border-cyan-500 mb-4 object-cover shadow-xl z-10"
        style={{ objectPosition: 'center 90%' }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      />

      <motion.h1
        className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 text-white z-10 select-none leading-tight"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        Abdeladim BOUITA
      </motion.h1>

      <motion.div
        className="flex flex-wrap items-center gap-2 mb-4 z-10 justify-center max-w-xl"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.45 }}
      >
        <span className="inline-block bg-cyan-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
        Software Engineer
        </span>
        <span className="inline-block bg-cyan-700 text-white px-3 py-1 rounded-full text-sm font-semibold">
          Cybersecurity Engineer
        </span>
        <span className="inline-block bg-cyan-800 text-white px-3 py-1 rounded-full text-sm font-semibold">
          Open to opportunities
        </span>
      </motion.div>

      <motion.p
        className="text-base md:text-lg text-gray-200 max-w-3xl mx-auto mt-2 px-4 sm:px-6 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        <strong className="text-cyan-500">Software and Cybersecurity Engineer</strong> with experience in <strong>Web Developement and systems supporting</strong>. Capable of managing the complete lifecycle of modern software systems, from infrastructure design and automation to CI/CD, deployment, monitoring, and production operations, and enterprise IT systems supporting scalable applications.
      </motion.p>

      {/* Resume Downloads */}
      <div className="mt-6 z-10 w-full max-w-md flex flex-col sm:flex-row gap-3 justify-center items-center">
        <motion.a
          href="/Portfolio/Abdeladim Bouita-CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          download
          aria-label="Download Resume (French)"
          className="w-full sm:w-auto inline-flex justify-center items-center gap-3 px-6 py-3 rounded-lg bg-cyan-600 text-white font-semibold shadow-md hover:bg-cyan-800 active:scale-95 transform transition-all border-2 border-cyan-500"
          initial={{ scale: 0.98, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <FaFileAlt className="w-5 h-5" />
          <span>CV</span>
        </motion.a>
      </div>
    </section>
  );
};

export default ProfileSection;
