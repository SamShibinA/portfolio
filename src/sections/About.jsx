import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code, Palette, Smartphone, Monitor, Sparkles, ArrowRight, Star, Zap } from 'lucide-react';
import profileImg from '../assets/IMG_20240123_220913_884.jpg';
import {
  SiC,
  SiCplusplus,
  SiPython,
  // SiJava,
  SiMysql,
  SiMongodb,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiGit,
  SiGithub,
  // SiVisualstudiocode,
  SiHtml5,
  SiCss3,
  SiJavascript,
  // SiMicrosoftoffice,
  SiFigma,
  SiVercel,
  SiRender,
  SiFirebase,
  SiLinux
} from 'react-icons/si';
import { FaNetworkWired } from 'react-icons/fa'; // Cisco Packet Tracer substitute

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    { icon: SiC, title: 'C', description: 'Programming language C', accentColor: 'blue-400' },
    { icon: SiCplusplus, title: 'C++', description: 'Object-oriented programming in C++', accentColor: 'blue-400' },
    { icon: SiPython, title: 'Python', description: 'Versatile high-level programming', accentColor: 'yellow-400' },
    // { icon: SiJava, title: 'Java', description: 'Enterprise-grade application development', accentColor: 'red-400' },
    { icon: SiMysql, title: 'SQL', description: 'Structured Query Language for databases', accentColor: 'cyan-400' },
    { icon: SiMongodb, title: 'MongoDB', description: 'NoSQL document database', accentColor: 'green-400' },
    { icon: SiReact, title: 'React', description: 'Frontend JavaScript library', accentColor: 'cyan-400' },
    { icon: SiNodedotjs, title: 'Node.js', description: 'JavaScript runtime environment', accentColor: 'green-400' },
    { icon: SiExpress, title: 'Express.js', description: 'Fast web framework for Node', accentColor: 'gray-400' },
    { icon: SiGit, title: 'Git', description: 'Version control system', accentColor: 'orange-400' },
    { icon: SiGithub, title: 'GitHub', description: 'Code hosting platform', accentColor: 'gray-400' },
    // { icon: SiVisualstudiocode, title: 'VSCode', description: 'Code editor', accentColor: 'blue-400' },
    { icon: SiHtml5, title: 'HTML', description: 'Markup language for web', accentColor: 'orange-400' },
    { icon: SiCss3, title: 'CSS', description: 'Styling web pages', accentColor: 'blue-400' },
    { icon: SiJavascript, title: 'JavaScript', description: 'Scripting language for the web', accentColor: 'yellow-400' },
    // { icon: SiMicrosoftoffice, title: 'Microsoft Office', description: 'Office productivity suite', accentColor: 'red-400' },
    { icon: SiFigma, title: 'Figma', description: 'Collaborative UI design tool', accentColor: 'pink-400' },
    { icon: SiVercel, title: 'Vercel', description: 'Frontend cloud platform', accentColor: 'gray-400' },
    { icon: SiRender, title: 'Render', description: 'Cloud application hosting', accentColor: 'purple-400' },
    { icon: SiFirebase, title: 'Firebase', description: 'Backend services platform', accentColor: 'yellow-400' },
    { icon: FaNetworkWired, title: 'Cisco Packet Tracer', description: 'Network simulation tool', accentColor: 'green-400' },
    { icon: SiLinux, title: 'Linux', description: 'Open-source operating system', accentColor: 'green-400' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 80,
      scale: 0.7,
      rotateX: -20,
      filter: "blur(10px)"
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      rotateX: 0,
      filter: "blur(0px)",
      transition: {
        duration: 1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.8 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { 
        duration: 1.2, 
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.1
      }
    }
  };

  const floatingElements = Array.from({ length: 12 }, (_, i) => (
    <motion.div
      key={i}
      className={`absolute ${i % 3 === 0 ? 'w-3 h-3' : i % 2 === 0 ? 'w-2 h-2' : 'w-1 h-1'} ${
        i % 4 === 0 ? 'bg-blue-300/40' : i % 3 === 0 ? 'bg-cyan-300/30' : 'bg-indigo-300/25'
      } rounded-full`}
      animate={{
        x: [0, Math.sin(i) * 150, Math.cos(i) * 100, 0],
        y: [0, Math.cos(i) * 120, Math.sin(i) * 80, 0],
        opacity: [0, 0.8, 0.3, 0],
        scale: [0.5, 1.2, 0.8, 0.5],
      }}
      transition={{
        duration: 12 + i * 1.5,
        repeat: Infinity,
        delay: i * 0.8,
        ease: "easeInOut"
      }}
      style={{
        top: `${15 + (i * 8) % 70}%`,
        left: `${5 + (i * 12) % 90}%`,
      }}
    />
  ));

  const starElements = Array.from({ length: 20 }, (_, i) => (
    <motion.div
      key={`star-${i}`}
      className="absolute text-blue-300/20"
      animate={{
        opacity: [0, 1, 0],
        scale: [0, 1, 0],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration: 4 + i * 0.3,
        repeat: Infinity,
        delay: i * 0.5,
        ease: "easeInOut"
      }}
      style={{
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        fontSize: `${8 + Math.random() * 8}px`
      }}
    >
      ✦
    </motion.div>
  ));

  return (
    <section id='about' className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-gray-950 relative overflow-hidden">
      {/* Complex Animated Background */}
      <div className="absolute inset-0">
        {/* Base gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-black/60 to-indigo-950/30"></div>
        
        {/* Moving mesh gradient */}
        <motion.div 
          className="absolute inset-0 opacity-20"
          animate={{
            background: [
              "radial-gradient(circle at 20% 30%, #1e40af 0%, transparent 40%), radial-gradient(circle at 80% 70%, #0891b2 0%, transparent 40%)",
              "radial-gradient(circle at 70% 20%, #0891b2 0%, transparent 40%), radial-gradient(circle at 30% 80%, #1e40af 0%, transparent 40%)",
              "radial-gradient(circle at 50% 50%, #6366f1 0%, transparent 40%), radial-gradient(circle at 90% 10%, #0891b2 0%, transparent 40%)",
              "radial-gradient(circle at 20% 30%, #1e40af 0%, transparent 40%), radial-gradient(circle at 80% 70%, #0891b2 0%, transparent 40%)"
            ]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Diagonal stripes effect */}
        <motion.div
          className="absolute inset-0 opacity-5"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear"
          }}
          style={{
            backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 2px, #3b82f6 2px, #3b82f6 4px)"
          }}
        />
      </div>

      {/* Enhanced floating particles */}
      {floatingElements}
      {starElements}
      
      {/* Multiple glowing orbs with different behaviors */}
      <motion.div 
        className="absolute top-1/5 left-1/12 w-48 md:w-64 lg:w-96 h-48 md:h-64 lg:h-96 bg-gradient-to-r from-blue-500/15 to-cyan-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.4, 0.9, 1.2, 1],
          opacity: [0.3, 0.6, 0.2, 0.5, 0.3],
          x: [0, 50, -30, 20, 0],
          y: [0, -40, 30, -20, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div 
        className="absolute bottom-1/4 right-1/8 w-40 md:w-64 lg:w-80 h-40 md:h-64 lg:h-80 bg-gradient-to-l from-indigo-500/12 to-purple-500/8 rounded-full blur-3xl"
        animate={{
          scale: [0.8, 1.1, 1.5, 0.9, 0.8],
          opacity: [0.2, 0.5, 0.1, 0.4, 0.2],
          x: [0, -40, 60, -20, 0],
          y: [0, 30, -50, 40, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3
        }}
      />
      
      <motion.div 
        className="absolute top-1/2 left-1/2 w-32 md:w-48 lg:w-64 h-32 md:h-48 lg:h-64 bg-gradient-to-br from-cyan-400/8 to-blue-400/12 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 0.7, 1.3, 1, 1.2],
          opacity: [0.1, 0.3, 0.6, 0.2, 0.1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div ref={ref} className="text-center mb-12 md:mb-16 lg:mb-20">
          <motion.div
            variants={titleVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative inline-block"
          >
            {/* Floating decorative elements around title */}
            <motion.div
              animate={{
                rotate: [0, 10, -10, 5, -5, 0],
                scale: [1, 1.1, 0.9, 1.05, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-8 md:-top-10 lg:-top-12 -left-6 md:-left-8 lg:-left-8"
            >
              <Star className="w-5 h-5 md:w-6 md:h-6 lg:w-6 lg:h-6 text-blue-300/50" fill="currentColor" />
            </motion.div>
            
            <motion.div
              animate={{
                rotate: [0, -8, 12, -6, 0],
                y: [0, -10, 5, -5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute -top-6 md:-top-8 lg:-top-10 -right-8 md:-right-10 lg:-right-10"
            >
              <Zap className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-cyan-300/60" fill="currentColor" />
            </motion.div>
            
            <motion.div
              animate={{
                rotate: [0, 15, -15, 8, 0],
                scale: [1, 0.8, 1.2, 1],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
              className="absolute -bottom-6 md:-bottom-8 lg:-bottom-8 -right-4 md:-right-6 lg:-right-6"
            >
              <Sparkles className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-indigo-300/50" fill="currentColor" />
            </motion.div>
            
            <motion.h2 
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-300 via-cyan-200 to-indigo-300 mb-6 md:mb-8 lg:mb-10 tracking-tight relative"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{
                backgroundSize: "200% 200%",
                filter: "drop-shadow(0 0 30px rgba(59, 130, 246, 0.3))"
              }}
            >
              About Me
            </motion.h2>
            
            {/* Enhanced animated underline */}
            <motion.div
              initial={{ width: 0, opacity: 0, scale: 0 }}
              animate={isInView ? { width: "100%", opacity: 1, scale: 1 } : { width: 0, opacity: 0, scale: 0 }}
              transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
              className="absolute -bottom-2 md:-bottom-3 lg:-bottom-4 left-0 h-2 md:h-2.5 lg:h-3 bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 rounded-full shadow-2xl"
              style={{
                filter: "drop-shadow(0 0 20px rgba(59, 130, 246, 0.6))"
              }}
            >
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 30px rgba(59, 130, 246, 0.6)",
                    "0 0 60px rgba(34, 211, 238, 0.9)",
                    "0 0 40px rgba(99, 102, 241, 0.7)",
                    "0 0 30px rgba(59, 130, 246, 0.6)"
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-full h-full rounded-full"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Profile Image Section - Moved above the text and made bigger */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.5, y: 50 }}
          transition={{ duration: 1.2, delay: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex justify-center mb-10 md:mb-14 lg:mb-16"
        >
          <motion.div 
            className="relative"
            animate={{
              y: [-5, 5, -5],
              rotate: [0, 1, -1, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {/* Outer glowing ring */}
            <motion.div
              className="absolute -inset-6 md:-inset-8 lg:-inset-10 rounded-full"
              animate={{
                background: [
                  "linear-gradient(0deg, rgba(59, 130, 246, 0.3), rgba(34, 211, 238, 0.3))",
                  "linear-gradient(120deg, rgba(34, 211, 238, 0.4), rgba(99, 102, 241, 0.3))",
                  "linear-gradient(240deg, rgba(99, 102, 241, 0.3), rgba(59, 130, 246, 0.4))",
                  "linear-gradient(360deg, rgba(59, 130, 246, 0.3), rgba(34, 211, 238, 0.3))"
                ],
                boxShadow: [
                  "0 0 40px rgba(59, 130, 246, 0.4)",
                  "0 0 60px rgba(34, 211, 238, 0.6)",
                  "0 0 50px rgba(99, 102, 241, 0.5)",
                  "0 0 40px rgba(59, 130, 246, 0.4)"
                ]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{
                filter: "blur(20px)"
              }}
            />
            
            {/* Main profile container - Made bigger */}
            <motion.div
              className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full p-1.5 sm:p-2 md:p-2 lg:p-2 bg-gradient-to-br from-blue-400 via-cyan-300 to-indigo-400"
              whileHover={{
                scale: 1.05,
                rotate: 5,
                transition: { duration: 0.4 }
              }}
            >
              {/* Inner glow effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/30 to-cyan-500/20"
                animate={{
                  opacity: [0.5, 0.8, 0.5],
                  scale: [1, 1.02, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              {/* Profile image */}
              <div className="relative w-full h-full rounded-full overflow-hidden bg-black border-2 border-blue-400/30">
                <motion.img
                  src={profileImg}
                  alt="Profile"
                  className="w-full h-full object-cover"
                  whileHover={{
                    scale: 1.1,
                    transition: { duration: 0.6 }
                  }}
                />
                
                {/* Overlay gradient on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 via-transparent to-cyan-500/20 opacity-0"
                  whileHover={{
                    opacity: 1,
                    transition: { duration: 0.4 }
                  }}
                />
              </div>
              
              {/* Orbiting particles */}
              {Array.from({ length: 6 }, (_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 md:w-2.5 md:h-2.5 lg:w-3 lg:h-3 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"
                  animate={{
                    rotate: 360,
                    scale: [0.8, 1.2, 0.8],
                    opacity: [0.6, 1, 0.6],
                  }}
                  transition={{
                    rotate: {
                      duration: 8 + i * 2,
                      repeat: Infinity,
                      ease: "linear"
                    },
                    scale: {
                      duration: 2 + i * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    },
                    opacity: {
                      duration: 1.5 + i * 0.2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }}
                  style={{
                    transformOrigin: `${80 + i * 10}px center`,
                    top: "50%",
                    left: "50%",
                    marginTop: "-4px",
                    marginLeft: "-4px",
                  }}
                />
              ))}
              
              {/* Rotating ring effect */}
              <motion.div
                className="absolute -inset-3 md:-inset-3.5 lg:-inset-4 rounded-full border-2 border-dashed border-blue-400/40"
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              
              {/* Counter-rotating inner ring */}
              <motion.div
                className="absolute -inset-1.5 md:-inset-2 lg:-inset-2 rounded-full border border-cyan-400/30"
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            </motion.div>
            
            {/* Floating decorative elements */}
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.2, 0.8, 1],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-2 md:-top-3 lg:-top-4 -right-2 md:-right-3 lg:-right-4"
            >
              <Star className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-blue-300/60" fill="currentColor" />
            </motion.div>
            
            <motion.div
              animate={{
                rotate: [0, -15, 15, 0],
                y: [0, -5, 5, 0],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute -bottom-2 md:-bottom-3 lg:-bottom-4 -left-2 md:-left-3 lg:-left-4"
            >
              <Sparkles className="w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 text-cyan-300/50" fill="currentColor" />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Passionate developer text section - Moved below the profile image */}
        <motion.p
          variants={titleVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-slate-200 max-w-4xl mx-auto leading-relaxed font-light mb-16 md:mb-20 lg:mb-24 px-4"
        >
          Passionate developer and designer crafting digital experiences that blend{' '}
          <motion.span 
            className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300 font-bold relative"
            whileHover={{ scale: 1.1, y: -2 }}
            transition={{ duration: 0.3 }}
          >
            innovation
            <motion.div
              className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.span>{' '}
          with{' '}
          <motion.span 
            className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-indigo-300 font-bold relative"
            whileHover={{ scale: 1.1, y: -2 }}
            transition={{ duration: 0.3 }}
          >
            functionality
            <motion.div
              className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 to-indigo-400"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.span>. 
          I bring ideas to life through clean code and thoughtful design.
        </motion.p>
        
        {/* Modern heading */}
        <motion.div
          className="text-center mb-8 md:mb-10 lg:mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400">
            Skills
          </h2>
          <p className="mt-3 md:mt-4 text-gray-400 max-w-2xl mx-auto px-4 text-sm md:text-base">
            A blend of technologies and practices I use to design and build great
            experiences.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10 px-4"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02,
                y: -8,
                rotateY: 2,
                rotateX: 1,
                transition: { 
                  duration: 0.4, 
                  ease: [0.25, 0.46, 0.45, 0.94]
                }
              }}
              className="group relative perspective-1000"
            >
              <div className="relative bg-black/80 backdrop-blur-3xl border border-slate-800/60 rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-10 h-full overflow-hidden transition-all duration-1000 hover:border-blue-400/70 hover:shadow-2xl hover:shadow-blue-500/30">
                {/* Multi-layered background effects */}
                <motion.div 
                  className={`absolute inset-0 bg-gradient-to-br ${skill.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-1000 rounded-2xl md:rounded-3xl`}
                  animate={{
                    background: [
                      `linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(34, 211, 238, 0.08))`,
                      `linear-gradient(225deg, rgba(34, 211, 238, 0.20), rgba(99, 102, 241, 0.12))`,
                      `linear-gradient(315deg, rgba(99, 102, 241, 0.15), rgba(59, 130, 246, 0.08))`,
                      `linear-gradient(45deg, rgba(34, 211, 238, 0.12), rgba(139, 92, 246, 0.10))`
                    ]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Mesh gradient overlay with animation */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-1000">
                  <motion.div 
                    className={`w-full h-full bg-gradient-to-br ${skill.bgGradient} blur-2xl`}
                    animate={{
                      scale: [1, 1.2, 0.9, 1.1, 1],
                      rotate: [0, 90, 180, 270, 360],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>
                
                {/* Pulsing border effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl md:rounded-3xl border-2 border-transparent"
                  animate={{
                    borderColor: [
                      "rgba(59, 130, 246, 0)",
                      "rgba(59, 130, 246, 0.3)",
                      "rgba(34, 211, 238, 0.4)",
                      "rgba(99, 102, 241, 0.3)",
                      "rgba(59, 130, 246, 0)"
                    ]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                <div className="relative z-10">
                  <motion.div 
                    className="mb-6 md:mb-8 lg:mb-10"
                    whileHover={{ 
                      scale: 1.05,
                      transition: { duration: 0.3 }
                    }}
                  >
                    <motion.div 
                      className={`w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-gradient-to-br ${skill.bgGradient} rounded-2xl md:rounded-3xl flex items-center justify-center group-hover:shadow-2xl transition-all duration-700 border-2 border-blue-400/30 relative overflow-hidden`}
                      whileHover={{
                        boxShadow: "0 25px 50px rgba(59, 130, 246, 0.4)",
                        borderColor: "rgba(59, 130, 246, 0.6)"
                      }}
                      animate={{
                        boxShadow: [
                          "0 10px 25px rgba(59, 130, 246, 0.2)",
                          "0 15px 35px rgba(34, 211, 238, 0.3)",
                          "0 10px 25px rgba(59, 130, 246, 0.2)"
                        ]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      {/* Icon glow effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-cyan-400/10 rounded-2xl md:rounded-3xl"
                        animate={{
                          opacity: [0.3, 0.7, 0.3],
                          scale: [1, 1.05, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                      
                      <motion.div
                        whileHover={{
                          y: [-2, 2, -2],
                          transition: { duration: 0.6, repeat: Infinity }
                        }}
                      >
                        <skill.icon 
                          className={`w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-blue-300`}
                          strokeWidth={1.5}
                          style={{
                            filter: "drop-shadow(0 0 15px rgba(59, 130, 246, 0.6))"
                          }}
                        />
                      </motion.div>
                    </motion.div>
                  </motion.div>
                  
                  <motion.h3 
                    className={`text-xl md:text-2xl lg:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${skill.gradient} mb-4 md:mb-6 lg:mb-8 group-hover:scale-110 transition-transform duration-500 relative`}
                    style={{
                      filter: "drop-shadow(0 0 10px rgba(59, 130, 246, 0.3))"
                    }}
                  >
                    {skill.title}
                  </motion.h3>
                  
                  <p className="text-slate-300 group-hover:text-slate-100 transition-colors duration-500 leading-relaxed text-sm md:text-base mb-6 md:mb-8 font-light">
                    {skill.description}
                  </p>

                  <motion.div
                    className="flex items-center text-blue-300 opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:translate-x-2"
                    whileHover={{ x: 8, scale: 1.05 }}
                  >
                    <span className="text-sm md:text-base font-semibold mr-2 md:mr-3">Explore</span>
                    <motion.div
                      animate={{
                        x: [0, 5, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                    </motion.div>
                  </motion.div>
                </div>
                
                {/* Multiple shine effects */}
                <motion.div 
                  className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-blue-300/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1200 ease-in-out"
                  style={{
                    transform: "skewX(-25deg)"
                  }}
                />
                
                <motion.div 
                  className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-transparent via-cyan-300/10 to-transparent translate-x-full group-hover:-translate-x-full transition-transform duration-1500 ease-in-out delay-200"
                  style={{
                    transform: "skewX(25deg)"
                  }}
                />
                
                {/* Enhanced corner accents */}
                <div className="absolute top-0 right-0 w-20 h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 bg-gradient-to-bl from-blue-400/25 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-gradient-to-tr from-cyan-400/20 to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced decorative elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0.3 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.3 }}
          transition={{ duration: 1.5, delay: 2, ease: "easeOut" }}
          className="mt-20 md:mt-24 lg:mt-32 text-center"
        >
          <motion.div 
            className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 bg-gradient-to-br from-blue-500/40 to-cyan-500/30 rounded-full backdrop-blur-3xl border-2 border-blue-300/40 relative overflow-hidden"
            animate={{
              rotate: 360,
              scale: [1, 1.15, 1],
              boxShadow: [
                "0 0 30px rgba(59, 130, 246, 0.4)",
                "0 0 60px rgba(34, 211, 238, 0.6)",
                "0 0 30px rgba(59, 130, 246, 0.4)"
              ]
            }}
            transition={{
              rotate: {
                duration: 12,
                repeat: Infinity,
                ease: "linear"
              },
              scale: {
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              },
              boxShadow: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            <motion.div 
              className="w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-blue-400 to-cyan-300 rounded-full relative"
              animate={{
                scale: [1, 0.9, 1.1, 1],
                rotate: [-360, 0],
              }}
              transition={{
                scale: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                rotate: {
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }
              }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent rounded-full"
                animate={{
                  opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
            
            {/* Orbiting particles around the central element */}
            {Array.from({ length: 4 }, (_, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 md:w-2 md:h-2 bg-blue-300/60 rounded-full"
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 3 + i,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.5
                }}
                style={{
                  transformOrigin: `${15 + i * 5}px center`,
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;