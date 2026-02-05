import React from "react";
import { motion } from "framer-motion";

const EducationSection: React.FC = () => {
  return (
    <motion.section
      className="min-h-screen flex flex-col items-center justify-center text-center relative overflow-hidden select-none p-6 md:p-12 pt-24 md:pt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 1 }}
    >
      <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
        <span className="text-cyan-500">Education</span>
      </h2>
      <motion.div
        className="w-full max-w-4xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <a
          href="https://ensa.uit.ac.ma/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gray-800 border-2 border-cyan-600/30 p-6 md:p-8 rounded-xl shadow-lg mb-6 hover:border-cyan-500 transition-all cursor-pointer block text-left"
        >
          <div className="flex items-start gap-4 mb-4">
            <img
              src="/Portfolio/ensakenitra.png"
              alt="ENSAK logo"
              className="w-16 h-16 md:w-20 md:h-20 object-contain rounded-md shadow-sm bg-white p-2 flex-shrink-0"
            />
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl font-semibold text-cyan-500 mb-1">
              Information Systems Security Master Degree
              </h3>
              <p className="text-gray-300 text-base md:text-lg mb-2">
                Kenitra, Morocco
              </p>
              <p className="text-cyan-400 text-sm md:text-base font-semibold mb-4">
                2020 -- 2022
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <h4 className="text-cyan-500 font-semibold text-lg mb-2">Skills learned:</h4>
              <div className="text-gray-300 text-sm md:text-base space-y-1">
                <p>- Secure coding practices</p>
                <p>- cryptography basics and Data Protection</p>
                <p>- Network and Infrastructure Security (IDS/IPS, IAM, PAM, NGFW, VPN, IPv4/IPv6, OSPF, subnetting, DNS/DHCP)</p>
                <p>- Operating Systems and System Security</p>
                <p>- Cloud Computing</p>
                <p>- DevOps Practices (Docker, CI/CD)</p>
                <p>- System Architecture and Design Patterns</p>
                <p>- Practical Projects and Professional Skills</p>
                <p>- Risk Management and Security Auditing</p>
                <p>- Web and Application Security</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-cyan-600/30">
              <h4 className="text-cyan-500 font-semibold text-lg mb-2">Hands-on Projects:</h4>
              <div className="text-gray-300 text-sm md:text-base space-y-1">
                <p>- Secure Network Architecture Design</p>
                <p>- Web Application Security Assessment</p>
                <p>- Cryptography Implementation Project</p>
                <p>- Penetration Testing Lab</p>
                <p>- Database design and optimization</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-cyan-600/30">
              <h4 className="text-cyan-500 font-semibold text-lg mb-2">Final Year Project (PFE):</h4>
              <p className="text-gray-300 text-sm md:text-base">
              Proposed and developed a <strong className="text-cyan-400">Secure Authentication in Vehicular Ad-hoc Networks (VANET)</strong> by Implementing encryption and digital signatures to enhance data integrity and confidentiality.</p>
            </div>
          </div>
        </a>
      </motion.div>
      <motion.div
        className="w-full max-w-4xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <a
          href="https://www.est.umi.ac.ma/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gray-800 border-2 border-cyan-600/30 p-6 md:p-8 rounded-xl shadow-lg mb-6 hover:border-cyan-500 transition-all cursor-pointer block text-left"
        >
          <div className="flex items-start gap-4 mb-4">
            <img
              src="/Portfolio/est-meknes.png"
              alt="ENSAK logo"
              className="w-16 h-16 md:w-20 md:h-20 object-contain rounded-md shadow-sm bg-white p-2 flex-shrink-0"
            />
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl font-semibold text-cyan-500 mb-1">
              Information and communication Systems developpement Bachelor.
              </h3>
              <p className="text-gray-300 text-base md:text-lg mb-2">
                Meknes, Morocco
              </p>
              <p className="text-cyan-400 text-sm md:text-base font-semibold mb-4">
                2019 -- 2020
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <h4 className="text-cyan-500 font-semibold text-lg mb-2">Skills learned:</h4>
              <div className="text-gray-300 text-sm md:text-base space-y-1">
                <p>- Programming languages (JavaScript, PHP, Java,Python)</p>
                <p>- Frontend Development (React.js, HTML5, CSS3, Tailwind CSS, Bootstrap, WordPress)</p>
                <p>- Backend Development(Node.js, Spring Boot, Laravel)</p>
                <p>- Databases(MySQL, MongoDB, PL/SQL)</p>
                <p>- Advanced Network Configuration (IPv4, IPv6, Routing - OSPF, Subnetting, DNS & DHCP Services)</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-cyan-600/30">
              <h4 className="text-cyan-500 font-semibold text-lg mb-2">Hands-on Projects:</h4>
              <div className="text-gray-300 text-sm md:text-base space-y-1">
                <p>- Web-Based Information System</p>
                <p>- Network Monitoring Application</p>
                <p>- Desktop Application for Business Management</p>
                <p>- Web Application with REST API</p>
                <p>- Chat Application (Client–Server)</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-cyan-600/30">
              <h4 className="text-cyan-500 font-semibold text-lg mb-2">Final Year Project (PFE):</h4>
              <p className="text-gray-300 text-sm md:text-base">
              Developed an <strong className="text-cyan-400">E-learning Platform</strong> WordPress based online learning platform with custom PHP modules. With Integrated course management, quizzes, and role-based access.</p>
            </div>
          </div>
        </a>
      </motion.div>
      <motion.div
        className="w-full max-w-4xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <a
          href="https://www.est.umi.ac.ma/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gray-800 border-2 border-cyan-600/30 p-6 md:p-8 rounded-xl shadow-lg mb-6 hover:border-cyan-500 transition-all cursor-pointer block text-left"
        >
          <div className="flex items-start gap-4 mb-4">
            <img
              src="/Portfolio/est-meknes.png"
              alt="ENSAK logo"
              className="w-16 h-16 md:w-20 md:h-20 object-contain rounded-md shadow-sm bg-white p-2 flex-shrink-0"
            />
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl font-semibold text-cyan-500 mb-1">
              Software Engineering University Diploma of Technology.
              </h3>
              <p className="text-gray-300 text-base md:text-lg mb-2">
                Meknes, Morocco
              </p>
              <p className="text-cyan-400 text-sm md:text-base font-semibold mb-4">
                2017 -- 2019
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <h4 className="text-cyan-500 font-semibold text-lg mb-2">Skills learned:</h4>
              <div className="text-gray-300 text-sm md:text-base space-y-1">
                <p>- Programming languages (C, PHP, Java, JS, JEE)</p>
                <p>- Frontend Development (HTML5, CSS3, Bootstrap)</p>
                <p>- Backend Development(Laravel)</p>
                <p>- Databases(MySQL, PL/SQL)</p>
                <p>- Advanced Network Configuration (IPv4, Routing, Subnetting, DNS & DHCP basics)</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-cyan-600/30">
              <h4 className="text-cyan-500 font-semibold text-lg mb-2">Hands-on Projects:</h4>
              <div className="text-gray-300 text-sm md:text-base space-y-1">
                <p>- Web-Based Information System</p>
                <p>- Web Application</p>
                <p>- Desktop Application</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-cyan-600/30">
              <h4 className="text-cyan-500 font-semibold text-lg mb-2">Final Year Project (PFE):</h4>
              <p className="text-gray-300 text-sm md:text-base">
              Developed a <strong className="text-cyan-400">CRUD Desktop Application</strong> Using Java 8.</p>
            </div>
          </div>
        </a>
      </motion.div>
    </motion.section>
  );
};

export default EducationSection;