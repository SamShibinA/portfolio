import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Calendar, Download, Linkedin, Github, Star, Zap } from 'lucide-react';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
function Sidebar() {
  const containerVariants = {
    hidden: { x: -300, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const profileVariants = {
    hidden: { scale: 0, opacity: 0, rotateY: -90 },
    visible: {
      scale: 1,
      opacity: 1,
      rotateY: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 25,
        delay: 0.3
      }
    }
  };

  const floatingAnimation = {
    y: [-3, 3, -3],
    rotate: [0, 2, -2, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const contactInfo = [
    { icon: Mail, label: "samshibin1125 @gmail.com", gradient: "from-blue-400 to-cyan-400" },
    { icon: Phone, label: "+91 7845787409", gradient: "from-cyan-400 to-blue-400" },
    { icon: MapPin, label: "Kallakurichi, Tamil Nadu", gradient: "from-blue-400 to-indigo-400" },
    { icon: Calendar, label: "November 11, 2005", gradient: "from-indigo-400 to-purple-400" }
  ];

  const socialLinks = [
    { icon: Linkedin, href: "https://www.linkedin.com/in/samshibina", color: "hover:text-blue-300", bg: "hover:bg-blue-500/20" },
    { icon: Github, href: "https://github.com/SamShibinA", color: "hover:text-cyan-300", bg: "hover:bg-cyan-500/20" },
    { icon: SiLeetcode, href: "https://leetcode.com/u/shibin_1125_/", color: "hover:text-indigo-300", bg: "hover:bg-indigo-500/20", symbol: "LC" },
    { icon: SiHackerrank, href: "https://www.hackerrank.com/profile/samshibin1125", color: "hover:text-purple-300", bg: "hover:bg-purple-500/20", symbol: "HR" }
  ];

  // Floating particles for sidebar
  const floatingElements = Array.from({ length: 8 }, (_, i) => (
    <motion.div
      key={i}
      className={`absolute ${i % 2 === 0 ? 'w-2 h-2' : 'w-1 h-1'} ${
        i % 3 === 0 ? 'bg-blue-300/30' : 'bg-cyan-300/20'
      } rounded-full`}
      animate={{
        x: [0, Math.sin(i) * 30, 0],
        y: [0, Math.cos(i) * 40, 0],
        opacity: [0, 0.6, 0],
        scale: [0.5, 1, 0.5],
      }}
      transition={{
        duration: 8 + i * 1.2,
        repeat: Infinity,
        delay: i * 0.5,
        ease: "easeInOut"
      }}
      style={{
        top: `${20 + (i * 10) % 60}%`,
        right: `${5 + (i * 8) % 20}%`,
      }}
    />
  ));

  return (
    <motion.aside
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="hidden xl:flex fixed top-0 left-0 h-screen w-72 2xl:w-80 flex-col items-center bg-gradient-to-br from-black via-slate-950 to-gray-950 shadow-2xl p-4 2xl:p-6 border-r border-slate-800/60 backdrop-blur-3xl relative overflow-hidden z-40"
      style={{ position: 'fixed' }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/30 via-transparent to-cyan-950/20"></div>
      </div>

      {/* Floating particles */}
      {floatingElements}

      {/* Glowing orbs */}
      <motion.div 
        className="absolute top-1/6 right-0 w-24 h-24 2xl:w-32 2xl:h-32 bg-blue-500/15 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 0.8, 1],
          opacity: [0.3, 0.5, 0.2, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-1/4 left-0 w-20 h-20 2xl:w-24 2xl:h-24 bg-cyan-500/10 rounded-full blur-2xl"
        animate={{
          scale: [0.8, 1, 1.2, 0.8],
          opacity: [0.2, 0.4, 0.1, 0.2],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />

      {/* Decorative elements around profile */}
      <motion.div
        animate={{
          rotate: [0, 5, -5, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-12 2xl:top-16 right-12 2xl:right-16 z-5"
      >
        <Star className="w-3 h-3 2xl:w-4 2xl:h-4 text-blue-300/40" fill="currentColor" />
      </motion.div>
      
      <motion.div
        animate={{
          rotate: [0, -8, 8, 0],
          y: [0, -5, 5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        className="absolute top-24 2xl:top-32 left-6 2xl:left-8 z-5"
      >
        <Zap className="w-2.5 h-2.5 2xl:w-3 2xl:h-3 text-cyan-300/50" fill="currentColor" />
      </motion.div>
      
      {/* Top spacer for navbar */}
      <div className="h-12 2xl:h-16 w-full"></div>

      {/* Profile Image */}
      <motion.div 
        variants={profileVariants}
        className="relative mb-4 2xl:mb-6 z-10"
      >
        <motion.div
          className="w-24 h-24 2xl:w-32 2xl:h-32 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 p-1 shadow-2xl shadow-blue-500/30"
          animate={floatingAnimation}
        >
          <div className="w-full h-full rounded-full bg-slate-800 overflow-hidden border-2 border-slate-700/50">
            <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
              <span className="text-2xl 2xl:text-3xl font-bold text-blue-300">SS</span>
            </div>
          </div>
        </motion.div>
        
        {/* Online status indicator */}
        <motion.div 
          className="absolute bottom-1 right-1 2xl:bottom-2 2xl:right-2 w-4 h-4 2xl:w-5 2xl:h-5 bg-green-400 rounded-full border-2 border-slate-900"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Name and Role */}
      <motion.div variants={itemVariants} className="text-center mb-6 2xl:mb-8 z-10 px-2">
        <motion.h2 
          className="text-xl 2xl:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-200 to-indigo-300 mb-1 2xl:mb-2 tracking-tight"
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            backgroundSize: "200% 200%",
            filter: "drop-shadow(0 0 15px rgba(59, 130, 246, 0.3))"
          }}
        >
          Sam Shibin
        </motion.h2>
        <p className="text-slate-200 text-base 2xl:text-lg font-semibold mb-1">Full Stack Developer</p>
        <p className="text-slate-400 text-xs 2xl:text-sm font-light">B.Tech IT Student</p>
      </motion.div>

      {/* Contact Info */}
      <motion.div variants={itemVariants} className="w-full mb-4 2xl:mb-6 space-y-3 2xl:space-y-4 px-2">
        {contactInfo.map((item, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ 
              scale: 1.02,
              y: -3,
              transition: { duration: 0.3 }
            }}
            className="group relative"
          >
            <div className="flex items-center gap-3 2xl:gap-4 p-3 2xl:p-4 rounded-xl 2xl:rounded-2xl bg-slate-900/60 backdrop-blur-2xl border border-slate-700/50 hover:border-blue-500/60 hover:bg-slate-800/60 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/20 relative overflow-hidden">
              <motion.div 
                className={`absolute inset-0 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                animate={{ x: ["-100%", "100%"] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "linear"
                }}
              />
              <motion.div 
                className={`w-8 h-8 2xl:w-10 2xl:h-10 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg 2xl:rounded-xl flex items-center justify-center border border-blue-400/30 relative`}
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0 10px 25px rgba(59, 130, 246, 0.3)"
                }}
              >
                <motion.div
                  animate={{ y: [-1, 1, -1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.2
                  }}
                >
                  <item.icon className={"w-4 h-4 2xl:w-5 2xl:h-5 text-blue-400"} strokeWidth={1.5} />
                </motion.div>
              </motion.div>
              
              <span className="text-slate-300 group-hover:text-slate-100 text-xs 2xl:text-sm font-medium transition-colors duration-300 relative z-10 leading-tight">
                {item.label}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Social Links */}
      <motion.div variants={itemVariants} className="flex gap-2 2xl:gap-3 mb-6 2xl:mb-8 px-2">
        {socialLinks.map((social, index) => (
          <motion.a
            key={index}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            variants={itemVariants}
            whileHover={{ 
              scale: 1.15, 
              y: -4,
              transition: { duration: 0.3 }
            }}
            whileTap={{ scale: 0.95 }}
            className={`group relative p-3 2xl:p-4 rounded-lg 2xl:rounded-xl bg-slate-900/60 backdrop-blur-2xl border border-slate-700/50 text-slate-400 ${social.color} hover:border-blue-500/60 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-500 ${social.bg}`}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/5 rounded-lg 2xl:rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              whileHover={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 0.5 }}
              className="relative z-10"
            >
              {social.icon ? (
                <social.icon className="w-4 h-4 2xl:w-5 2xl:h-5 transition-all duration-300" />
              ) : (
                <span className="text-xs 2xl:text-sm font-bold">{social.symbol}</span>
              )}
            </motion.div>
          </motion.a>
        ))}
      </motion.div>
              
      <motion.a
        variants={itemVariants}
        whileHover={{ 
          y: -4,
          scale: 1.03,
          transition: { duration: 0.3 }
        }}
        whileTap={{ scale: 0.98 }}
        href="https://drive.google.com/uc?export=download&id=1EFJy5voOf0uPm5Z5R3iKQ2NzS2sIBf-p"
        target="_blank"
        rel="noopener noreferrer"
        download
        className="relative group w-full py-4 2xl:py-5 px-6 2xl:px-8 rounded-xl 2xl:rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-bold text-center transition-all duration-500 hover:from-blue-400 hover:to-cyan-300 hover:shadow-2xl hover:shadow-blue-500/40 flex items-center justify-center gap-2 2xl:gap-3 border border-blue-400/40 overflow-hidden mb-6 2xl:mb-8 mx-2"
      >
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-cyan-400/30 blur-xl group-hover:blur-2xl transition-all duration-500"
          animate={{ opacity: [0.5, 0.8, 0.5] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          whileHover={{ rotate: [0, -10, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 0.6 }}
        >
          <Download className="w-5 h-5 2xl:w-6 2xl:h-6 relative z-10" />
        </motion.div>
        <span className="relative z-10 tracking-wide text-base 2xl:text-lg">Download Resume</span>
        <motion.div 
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-800 ease-in-out"
          style={{ transform: "skewX(-20deg)" }}
        />
        <motion.div
          className="absolute inset-0 rounded-xl 2xl:rounded-2xl border-2 border-transparent"
          animate={{
            borderColor: [
              "rgba(59, 130, 246, 0.3)",
              "rgba(34, 211, 238, 0.5)",
              "rgba(59, 130, 246, 0.3)"
            ]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.a>

      {/* Bottom Decoration */}
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-1 2xl:h-2 bg-gradient-to-r from-transparent via-blue-400 to-transparent"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        animate={{
          opacity: [0.3, 0.7, 0.3],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-4 2xl:bottom-6 left-1/2 transform -translate-x-1/2 w-10 h-10 2xl:w-12 2xl:h-12 bg-gradient-to-r from-blue-500/30 to-cyan-400/30 rounded-full blur-lg"
      />
    </motion.aside>
  );
}

export default Sidebar;