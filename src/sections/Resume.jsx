import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, BookOpen, Award, Star, Sparkles, Zap, ChevronRight } from 'lucide-react';

const Resume = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const educationData = [
    {
      level: "UG - B.Tech Information Technology",
      institution: "Bannari Amman Institute of Technology",
      location: "Sathyamangalam, Erode",
      year: "2023-2027",
      performance: "CGPA: 8.29",
      status: "Current",
      icon: GraduationCap,
      gradient: "from-blue-400 via-cyan-400 to-indigo-400",
      bgGradient: "from-blue-600/30 to-cyan-600/20",
      accentColor: "blue-400",
      description: "Pursuing Bachelor's degree in Information Technology with focus on modern software development and emerging technologies."
    },
    {
      level: "XII Standard (Higher Secondary)",
      institution: "St. Joseph Academy Matric Higher Secondary School",
      location: "Sankarapuram, Kallakurichi",
      year: "2022-2023",
      performance: "Percentage: 93.5%",
      status: "Completed",
      icon: BookOpen,
      gradient: "from-cyan-400 via-blue-400 to-purple-400",
      bgGradient: "from-cyan-600/30 to-blue-600/20",
      accentColor: "cyan-400",
      description: "Successfully completed higher secondary education with strong foundation in science and mathematics."
    },
    {
      level: "X Standard (Secondary)",
      institution: "St. Joseph Academy Matric Higher Secondary School",
      location: "Sankarapuram, Kallakurichi",
      year: "2020-2021",
      performance: "Percentage: 100%",
      status: "Completed",
      icon: Award,
      gradient: "from-indigo-400 via-purple-400 to-blue-400",
      bgGradient: "from-indigo-600/30 to-purple-600/20",
      accentColor: "purple-400",
      description: "Completed secondary education with excellent academic performance and strong fundamentals."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      x: -100,
      scale: 0.8,
      rotateY: -20,
      filter: "blur(10px)"
    },
    visible: { 
      opacity: 1, 
      x: 0,
      scale: 1,
      rotateY: 0,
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

  // Responsive floating background elements
  const floatingElements = Array.from({ length: 15 }, (_, i) => (
    <motion.div
      key={i}
      className={`absolute ${i % 3 === 0 ? 'w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4' : i % 2 === 0 ? 'w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3' : 'w-1 h-1 sm:w-1.5 sm:h-1.5 md:w-2 md:h-2'} ${
        i % 4 === 0 ? 'bg-blue-300/30' : i % 3 === 0 ? 'bg-cyan-300/25' : 'bg-indigo-300/20'
      } rounded-full`}
      animate={{
        x: [0, Math.sin(i) * (window.innerWidth < 768 ? 60 : 120), Math.cos(i) * (window.innerWidth < 768 ? 40 : 80), 0],
        y: [0, Math.cos(i) * (window.innerWidth < 768 ? 50 : 100), Math.sin(i) * (window.innerWidth < 768 ? 30 : 60), 0],
        opacity: [0, 0.7, 0.2, 0],
        scale: [0.5, 1.3, 0.7, 0.5],
      }}
      transition={{
        duration: 15 + i * 2,
        repeat: Infinity,
        delay: i * 0.6,
        ease: "easeInOut"
      }}
      style={{
        top: `${10 + (i * 6) % 80}%`,
        left: `${5 + (i * 8) % 90}%`,
      }}
    />
  ));

  const starElements = Array.from({ length: 25 }, (_, i) => (
    <motion.div
      key={`star-${i}`}
      className="absolute text-blue-300/15"
      animate={{
        opacity: [0, 1, 0],
        scale: [0, 1.2, 0],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration: 6 + i * 0.2,
        repeat: Infinity,
        delay: i * 0.3,
        ease: "easeInOut"
      }}
      style={{
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        fontSize: `${window.innerWidth < 768 ? 4 + Math.random() * 6 : 6 + Math.random() * 10}px`
      }}
    >
      ✦
    </motion.div>
  ));

  return (
    <section id='resume' className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-gray-950 relative overflow-hidden">
      {/* Complex Animated Background */}
      <div className="absolute inset-0">
        {/* Base gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-black/60 to-indigo-950/30"></div>
        
        {/* Moving mesh gradient */}
        <motion.div 
          className="absolute inset-0 opacity-20 md:opacity-25"
          animate={{
            background: [
              "radial-gradient(circle at 30% 20%, #1e40af 0%, transparent 50%), radial-gradient(circle at 70% 80%, #0891b2 0%, transparent 50%)",
              "radial-gradient(circle at 80% 30%, #0891b2 0%, transparent 50%), radial-gradient(circle at 20% 70%, #6366f1 0%, transparent 50%)",
              "radial-gradient(circle at 60% 60%, #6366f1 0%, transparent 50%), radial-gradient(circle at 40% 40%, #1e40af 0%, transparent 50%)",
              "radial-gradient(circle at 30% 20%, #1e40af 0%, transparent 50%), radial-gradient(circle at 70% 80%, #0891b2 0%, transparent 50%)"
            ]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Animated grid pattern - Responsive */}
        <motion.div
          className="absolute inset-0 opacity-5 md:opacity-10"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear"
          }}
          style={{
            backgroundImage: "linear-gradient(90deg, transparent 98%, #3b82f6 2%), linear-gradient(180deg, transparent 98%, #3b82f6 2%)",
            backgroundSize: window.innerWidth < 768 ? "25px 25px" : "50px 50px"
          }}
        />
      </div>

      {/* Enhanced floating particles */}
      {floatingElements}
      {starElements}
      
      {/* Multiple animated orbs - Responsive sizing */}
      <motion.div 
        className="absolute top-1/4 left-1/8 w-40 h-40 sm:w-60 sm:h-60 md:w-80 md:h-80 bg-gradient-to-r from-blue-500/20 to-cyan-500/15 rounded-full blur-2xl md:blur-3xl"
        animate={{
          scale: [1, 1.3, 0.8, 1.1, 1],
          opacity: [0.4, 0.7, 0.2, 0.6, 0.4],
          x: [0, 20, -10, 15, 0],
          y: [0, -15, 20, -5, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div 
        className="absolute bottom-1/3 right-1/6 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-gradient-to-l from-indigo-500/15 to-purple-500/10 rounded-full blur-2xl md:blur-3xl"
        animate={{
          scale: [0.9, 1.2, 1.4, 0.7, 0.9],
          opacity: [0.3, 0.6, 0.1, 0.5, 0.3],
          x: [0, -25, 35, -15, 0],
          y: [0, 20, -30, 25, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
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
            {/* Floating decorative elements around title - Responsive */}
            <motion.div
              animate={{
                rotate: [0, 15, -15, 8, -8, 0],
                scale: [1, 1.2, 0.8, 1.1, 1],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-8 -left-8 sm:-top-12 sm:-left-12 md:-top-16 md:-left-16 lg:-top-20 lg:-left-20"
            >
              <GraduationCap className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 text-blue-300/60" strokeWidth={1.5} />
            </motion.div>
            
            <motion.div
              animate={{
                rotate: [0, -12, 18, -10, 0],
                y: [0, -15, 8, -8, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute -top-8 -right-8 sm:-top-12 sm:-right-12 md:-top-16 md:-right-16 lg:-top-18 lg:-right-20"
            >
              <Zap className="w-5 h-5 sm:w-7 sm:h-7 md:w-10 md:h-10 text-cyan-300/70" fill="currentColor" />
            </motion.div>
            
            <motion.div
              animate={{
                rotate: [0, 20, -20, 12, 0],
                scale: [1, 0.7, 1.3, 1],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 3
              }}
              className="absolute -bottom-6 -right-6 sm:-bottom-10 sm:-right-10 md:-bottom-12 md:-right-12 lg:-bottom-16 lg:-right-16"
            >
              <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 md:w-9 md:h-9 text-indigo-300/60" fill="currentColor" />
            </motion.div>
            
            <motion.h2 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-300 via-cyan-200 to-indigo-300 mb-6 md:mb-8 lg:mb-10 tracking-tight relative px-4 md:px-8 lg:px-12"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{
                backgroundSize: "200% 200%",
                filter: "drop-shadow(0 0 20px rgba(59, 130, 246, 0.4)) drop-shadow(0 0 40px rgba(59, 130, 246, 0.4))"
              }}
            >
              Resume
            </motion.h2>
            
            {/* Enhanced animated underline - Responsive */}
            <motion.div
              initial={{ width: 0, opacity: 0, scale: 0 }}
              animate={isInView ? { width: "100%", opacity: 1, scale: 1 } : { width: 0, opacity: 0, scale: 0 }}
              transition={{ duration: 1.8, delay: 1, ease: "easeInOut" }}
              className="absolute -bottom-2 sm:-bottom-3 md:-bottom-4 lg:-bottom-6 left-0 h-2 sm:h-3 md:h-4 bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 rounded-full shadow-2xl"
              style={{
                filter: "drop-shadow(0 0 15px rgba(59, 130, 246, 0.7)) drop-shadow(0 0 25px rgba(59, 130, 246, 0.7))"
              }}
            >
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(59, 130, 246, 0.7)",
                    "0 0 40px rgba(34, 211, 238, 1)",
                    "0 0 30px rgba(99, 102, 241, 0.8)",
                    "0 0 20px rgba(59, 130, 246, 0.7)"
                  ]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-full h-full rounded-full"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Education Journey subtitle - Responsive */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.h3 
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-300 mb-4 md:mb-6"
            animate={{
              backgroundPosition: ["0%", "100%", "0%"]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{ backgroundSize: "200%" }}
          >
            Educational Journey
          </motion.h3>
          <motion.div 
            className="w-24 sm:w-32 h-0.5 sm:h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full"
            animate={{
              scaleX: [1, 1.5, 1],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Education Timeline - Responsive */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          {/* Timeline line - Responsive positioning */}
          <motion.div 
            className="absolute left-4 sm:left-6 md:left-8 lg:left-1/2 lg:transform lg:-translate-x-1/2 w-0.5 sm:w-1 bg-gradient-to-b from-blue-400 via-cyan-400 to-indigo-400 rounded-full"
            initial={{ height: 0, opacity: 0 }}
            animate={isInView ? { height: "calc(100% - 50px)", opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{ duration: 2, delay: 1, ease: "easeInOut" }}
            style={{
              filter: "drop-shadow(0 0 10px rgba(59, 130, 246, 0.6))",
              top: "25px"
            }}
          >
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 15px rgba(59, 130, 246, 0.6)",
                  "0 0 30px rgba(34, 211, 238, 0.8)",
                  "0 0 15px rgba(59, 130, 246, 0.6)"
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

          <div className="space-y-12 sm:space-y-16 md:space-y-20">
            {educationData.map((edu, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } flex-col lg:space-x-0 space-y-6 lg:space-y-0`}
              >
                {/* Timeline dot - Responsive positioning and sizing */}
                <motion.div 
                  className="absolute left-4 sm:left-6 md:left-8 lg:left-1/2 lg:transform lg:-translate-x-1/2 -translate-y-1/2 z-20"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                  transition={{ duration: 0.8, delay: 1.5 + index * 0.3 }}
                  whileHover={{
                    scale: 1.3,
                    transition: { duration: 0.3 }
                  }}
                  style={{ 
                    top: "50%",
                    zIndex: 30
                  }}
                >
                  <motion.div 
                    className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-gradient-to-br ${edu.bgGradient} rounded-full border-2 sm:border-4 border-blue-300/50 flex items-center justify-center backdrop-blur-sm relative overflow-hidden`}
                    animate={{
                      boxShadow: [
                        "0 0 20px rgba(59, 130, 246, 0.5)",
                        "0 0 35px rgba(34, 211, 238, 0.7)",
                        "0 0 20px rgba(59, 130, 246, 0.5)"
                      ],
                      borderColor: [
                        "rgba(147, 197, 253, 0.5)",
                        "rgba(34, 211, 238, 0.8)",
                        "rgba(147, 197, 253, 0.5)"
                      ]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-blue-400/30 to-cyan-400/20 rounded-full"
                      animate={{
                        opacity: [0.3, 0.8, 0.3],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    <edu.icon 
                      className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-8 lg:h-8 text-blue-200 relative z-10" 
                      strokeWidth={1.5}
                      style={{
                        filter: "drop-shadow(0 0 8px rgba(59, 130, 246, 0.6))"
                      }}
                    />
                  </motion.div>
                </motion.div>

                {/* Content Card - Responsive layout and spacing */}
                <motion.div 
                  className={`w-full lg:w-5/12 ${
                    index % 2 === 0 ? 'lg:mr-auto lg:pr-20' : 'lg:ml-auto lg:pl-20'
                  } ml-12 sm:ml-16 md:ml-20 lg:ml-0 pr-4 sm:pr-6 md:pr-8 lg:pr-0`}
                  whileHover={{ 
                    scale: 1.02,
                    y: -5,
                    transition: { duration: 0.3 }
                  }}
                >
                  <div className="group relative bg-black/80 backdrop-blur-3xl border border-slate-800/60 rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 overflow-hidden transition-all duration-1000 hover:border-blue-400/70 hover:shadow-2xl hover:shadow-blue-500/30">
                    {/* Multi-layered background effects */}
                    <motion.div 
                      className={`absolute inset-0 bg-gradient-to-br ${edu.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-1000 rounded-2xl md:rounded-3xl`}
                      animate={{
                        background: [
                          `linear-gradient(135deg, rgba(59, 130, 246, 0.12), rgba(34, 211, 238, 0.06))`,
                          `linear-gradient(225deg, rgba(34, 211, 238, 0.18), rgba(99, 102, 241, 0.10))`,
                          `linear-gradient(315deg, rgba(99, 102, 241, 0.12), rgba(59, 130, 246, 0.06))`,
                          `linear-gradient(45deg, rgba(34, 211, 238, 0.10), rgba(139, 92, 246, 0.08))`
                        ]
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    
                    {/* Status badge - Responsive */}
                    <motion.div 
                      className={`absolute top-3 right-3 sm:top-4 sm:right-4 px-2 py-1 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold ${
                        edu.status === 'Current' 
                          ? 'bg-green-500/20 text-green-300 border border-green-400/30' 
                          : 'bg-blue-500/20 text-blue-300 border border-blue-400/30'
                      }`}
                      whileHover={{ scale: 1.1 }}
                      animate={{
                        boxShadow: [
                          edu.status === 'Current' 
                            ? "0 0 10px rgba(34, 197, 94, 0.3)"
                            : "0 0 10px rgba(59, 130, 246, 0.3)",
                          edu.status === 'Current'
                            ? "0 0 20px rgba(34, 197, 94, 0.5)"
                            : "0 0 20px rgba(59, 130, 246, 0.5)",
                          edu.status === 'Current'
                            ? "0 0 10px rgba(34, 197, 94, 0.3)"
                            : "0 0 10px rgba(59, 130, 246, 0.3)"
                        ]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      {edu.status}
                    </motion.div>
                    
                    <div className="relative z-10">
                      {/* Year with calendar icon - Responsive */}
                      <motion.div 
                        className="flex items-center mb-3 sm:mb-4 text-blue-300"
                        whileHover={{ x: 5 }}
                      >
                        <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 flex-shrink-0" />
                        <span className="text-base sm:text-lg font-semibold">{edu.year}</span>
                      </motion.div>
                      
                      {/* Education Level - Responsive */}
                      <motion.h3 
                        className={`text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${edu.gradient} mb-3 sm:mb-4 group-hover:scale-105 transition-transform duration-500 leading-tight`}
                        style={{
                          filter: "drop-shadow(0 0 10px rgba(59, 130, 246, 0.3))"
                        }}
                      >
                        {edu.level}
                      </motion.h3>
                      
                      {/* Academic Performance - Responsive */}
                      <motion.div 
                        className="mb-3 sm:mb-4 p-2 sm:p-3 bg-gradient-to-r from-yellow-500/10 to-amber-500/10 border border-yellow-400/20 rounded-xl"
                        whileHover={{ scale: 1.02 }}
                      >
                        <motion.div 
                          className="flex items-center"
                          animate={{
                            scale: [1, 1.05, 1],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          <Star className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-yellow-400" fill="currentColor" />
                          <span className="text-lg sm:text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-300">
                            {edu.performance}
                          </span>
                        </motion.div>
                      </motion.div>
                      
                      {/* Institution - Responsive */}
                      <motion.h4 
                        className="text-lg sm:text-xl font-semibold text-slate-200 mb-2 sm:mb-3 group-hover:text-white transition-colors duration-500"
                        whileHover={{ x: 3 }}
                      >
                        {edu.institution}
                      </motion.h4>
                      
                      {/* Location - Responsive */}
                      <motion.div 
                        className="flex items-center mb-3 sm:mb-4 text-slate-400 group-hover:text-slate-300"
                        whileHover={{ x: 5 }}
                      >
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
                        <span className="text-sm sm:text-base">{edu.location}</span>
                      </motion.div>
                      
                      {/* Description - Responsive */}
                      <p className="text-slate-300 group-hover:text-slate-100 transition-colors duration-500 leading-relaxed mb-4 sm:mb-6 font-light text-sm sm:text-base">
                        {edu.description}
                      </p>

                      {/* Learn more button - Responsive */}
                      <motion.div
                        className="flex items-center text-blue-300 opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:translate-x-2 cursor-pointer"
                        whileHover={{ x: 8, scale: 1.05 }}
                      >
                        <span className="text-xs sm:text-sm font-semibold mr-1 sm:mr-2">View Details</span>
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
                          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
                        </motion.div>
                      </motion.div>
                    </div>
                    
                    {/* Shine effects */}
                    <motion.div 
                      className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-blue-300/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1200 ease-in-out"
                      style={{
                        transform: "skewX(-25deg)"
                      }}
                    />
                    
                    {/* Corner accent - Responsive */}
                    <div className="absolute top-0 right-0 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 bg-gradient-to-bl from-blue-400/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom decorative element - Responsive */}
        <motion.div
          initial={{ opacity: 0, scale: 0.3 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.3 }}
          transition={{ duration: 1.5, delay: 3, ease: "easeOut" }}
          className="mt-20 md:mt-24 lg:mt-32 text-center"
        >
          <motion.div 
            className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 bg-gradient-to-br from-blue-500/40 to-cyan-500/30 rounded-full backdrop-blur-3xl border-2 border-blue-300/40 relative overflow-hidden"
            animate={{
              rotate: 360,
              scale: [1, 1.1, 1],
              boxShadow: [
                "0 0 20px rgba(59, 130, 246, 0.4)",
                "0 0 40px rgba(34, 211, 238, 0.6)",
                "0 0 20px rgba(59, 130, 246, 0.4)"
              ]
            }}
            transition={{
              rotate: {
                duration: 15,
                repeat: Infinity,
                ease: "linear"
              },
              scale: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              },
              boxShadow: {
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            <motion.div 
              className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-16 lg:h-16 bg-gradient-to-br from-blue-400 to-cyan-300 rounded-full flex items-center justify-center relative"
              animate={{
                scale: [1, 0.9, 1.1, 1],
                rotate: [-360, 0],
              }}
              transition={{
                scale: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                rotate: {
                  duration: 10,
                  repeat: Infinity,
                  ease: "linear"
                }
              }}
            >
              <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-8 lg:h-8 text-white" strokeWidth={1.5} />
            </motion.div>
            
            {/* Orbiting elements - Responsive */}
            {Array.from({ length: 6 }, (_, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3 bg-blue-300/70 rounded-full"
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.5
                }}
                style={{
                  transformOrigin: `${15 + i * 3}px center`,
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;