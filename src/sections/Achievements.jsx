import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code, Trophy, Star, Zap, ArrowRight, Sparkles } from 'lucide-react';

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const achievements = [
    {
      icon: Code,
      title: "LeetCode Champion",
      stat: "650+",
      description: "Problems solved across various difficulty levels, showcasing strong algorithmic thinking and problem-solving skills.",
      gradient: "from-orange-300 via-orange-400 to-red-400",
      bgGradient: "from-orange-600/30 to-red-600/20",
      accentColor: "orange-400",
      platformIcon: "leetcode", // Will use imported image
      statColor: "from-orange-300 to-red-300"
    },
    {
      icon: Star,
      title: "HackerRank Expert",
      stat: "5★",
      description: "Java programming expertise with 5-star rating, demonstrating mastery in object-oriented programming and data structures.",
      gradient: "from-green-300 via-green-400 to-emerald-400",
      bgGradient: "from-green-600/30 to-emerald-600/20",
      accentColor: "green-400",
      platformIcon: "hackerrank", // Will use HackerRank styling
      statColor: "from-green-300 to-emerald-300"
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
      y: 100,
      scale: 0.6,
      rotateX: -25,
      filter: "blur(15px)"
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      rotateX: 0,
      filter: "blur(0px)",
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 80, scale: 0.7 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { 
        duration: 1.4, 
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.1
      }
    }
  };

  // Floating elements similar to About section
  const floatingElements = Array.from({ length: 15 }, (_, i) => (
    <motion.div
      key={i}
      className={`absolute ${i % 3 === 0 ? 'w-3 h-3' : i % 2 === 0 ? 'w-2 h-2' : 'w-1 h-1'} ${
        i % 4 === 0 ? 'bg-blue-300/40' : i % 3 === 0 ? 'bg-cyan-300/30' : 'bg-indigo-300/25'
      } rounded-full`}
      animate={{
        x: [0, Math.sin(i) * 120, Math.cos(i) * 80, 0],
        y: [0, Math.cos(i) * 100, Math.sin(i) * 60, 0],
        opacity: [0, 0.9, 0.2, 0],
        scale: [0.4, 1.3, 0.7, 0.4],
      }}
      transition={{
        duration: 14 + i * 1.2,
        repeat: Infinity,
        delay: i * 0.6,
        ease: "easeInOut"
      }}
      style={{
        top: `${10 + (i * 6) % 80}%`,
        left: `${3 + (i * 11) % 94}%`,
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
        duration: 5 + i * 0.2,
        repeat: Infinity,
        delay: i * 0.4,
        ease: "easeInOut"
      }}
      style={{
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        fontSize: `${6 + Math.random() * 10}px`
      }}
    >
      ✦
    </motion.div>
  ));

  return (
    <section id="achievements" className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-gray-950 relative overflow-hidden">
      {/* Complex Animated Background - Same as About section */}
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
      
      {/* Multiple glowing orbs */}
      <motion.div 
        className="absolute top-1/4 left-1/12 w-96 h-96 bg-gradient-to-r from-orange-500/15 to-red-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 0.8, 1.1, 1],
          opacity: [0.3, 0.7, 0.2, 0.5, 0.3],
          x: [0, 40, -25, 15, 0],
          y: [0, -35, 25, -15, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div 
        className="absolute bottom-1/3 right-1/10 w-80 h-80 bg-gradient-to-l from-green-500/12 to-emerald-500/8 rounded-full blur-3xl"
        animate={{
          scale: [0.9, 1.2, 1.4, 0.8, 0.9],
          opacity: [0.2, 0.6, 0.1, 0.4, 0.2],
          x: [0, -35, 55, -18, 0],
          y: [0, 28, -45, 35, 0],
        }}
        transition={{
          duration: 19,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div ref={ref} className="text-center mb-20">
          <motion.div
            variants={titleVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative inline-block"
          >
            {/* Floating decorative elements around title */}
            <motion.div
              animate={{
                rotate: [0, 12, -12, 6, -6, 0],
                scale: [1, 1.15, 0.85, 1.08, 1],
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-14 -left-10"
            >
              <Trophy className="w-8 h-8 text-orange-300/60" fill="currentColor" />
            </motion.div>
            
            <motion.div
              animate={{
                rotate: [0, -10, 15, -8, 0],
                y: [0, -12, 8, -6, 0],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.5
              }}
              className="absolute -top-12 -right-12"
            >
              <Zap className="w-9 h-9 text-green-300/70" fill="currentColor" />
            </motion.div>
            
            <motion.div
              animate={{
                rotate: [0, 18, -18, 10, 0],
                scale: [1, 0.8, 1.3, 1],
              }}
              transition={{
                duration: 11,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 3
              }}
              className="absolute -bottom-10 -right-8"
            >
              <Sparkles className="w-8 h-8 text-cyan-300/50" fill="currentColor" />
            </motion.div>
            
            <motion.h2 
              className="text-7xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-300 via-cyan-200 to-indigo-300 mb-10 tracking-tight relative"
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
              Achievements
            </motion.h2>
            
            {/* Enhanced animated underline */}
            <motion.div
              initial={{ width: 0, opacity: 0, scale: 0 }}
              animate={isInView ? { width: "100%", opacity: 1, scale: 1 } : { width: 0, opacity: 0, scale: 0 }}
              transition={{ duration: 1.6, delay: 1, ease: "easeInOut" }}
              className="absolute -bottom-4 left-0 h-3 bg-gradient-to-r from-orange-400 via-red-300 to-green-400 rounded-full shadow-2xl"
              style={{
                filter: "drop-shadow(0 0 20px rgba(249, 115, 22, 0.6))"
              }}
            >
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 30px rgba(249, 115, 22, 0.6)",
                    "0 0 60px rgba(34, 197, 94, 0.9)",
                    "0 0 40px rgba(239, 68, 68, 0.7)",
                    "0 0 30px rgba(249, 115, 22, 0.6)"
                  ]
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-full h-full rounded-full"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Achievements subtitle */}
        <motion.p
          variants={titleVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-2xl md:text-3xl lg:text-4xl text-slate-200 max-w-6xl mx-auto leading-relaxed font-light mb-24 text-center"
        >
          Milestones that showcase my{' '}
          <motion.span 
            className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-red-300 font-bold relative"
            whileHover={{ scale: 1.1, y: -2 }}
            transition={{ duration: 0.3 }}
          >
            dedication
            <motion.div
              className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-orange-400 to-red-400"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.span>{' '}
          to{' '}
          <motion.span 
            className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-emerald-300 font-bold relative"
            whileHover={{ scale: 1.1, y: -2 }}
            transition={{ duration: 0.3 }}
          >
            excellence
            <motion.div
              className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-green-400 to-emerald-400"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.span>{' '}
          in competitive programming and software development.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03,
                y: -12,
                rotateY: 3,
                rotateX: 2,
                transition: { 
                  duration: 0.5, 
                  ease: [0.25, 0.46, 0.45, 0.94]
                }
              }}
              className="group relative perspective-1000"
            >
              <div className="relative bg-black/80 backdrop-blur-3xl border border-slate-800/60 rounded-3xl p-12 h-full overflow-hidden transition-all duration-1000 hover:border-blue-400/70 hover:shadow-2xl hover:shadow-blue-500/30">
                {/* Multi-layered background effects */}
                <motion.div 
                  className={`absolute inset-0 bg-gradient-to-br ${achievement.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-1000 rounded-3xl`}
                  animate={{
                    background: [
                      index === 0 
                        ? `linear-gradient(135deg, rgba(249, 115, 22, 0.15), rgba(239, 68, 68, 0.08))`
                        : `linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(16, 185, 129, 0.08))`,
                      index === 0 
                        ? `linear-gradient(225deg, rgba(239, 68, 68, 0.20), rgba(220, 38, 38, 0.12))`
                        : `linear-gradient(225deg, rgba(16, 185, 129, 0.20), rgba(5, 150, 105, 0.12))`,
                      index === 0 
                        ? `linear-gradient(315deg, rgba(220, 38, 38, 0.15), rgba(249, 115, 22, 0.08))`
                        : `linear-gradient(315deg, rgba(5, 150, 105, 0.15), rgba(34, 197, 94, 0.08))`,
                    ]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Pulsing border effect */}
                <motion.div
                  className="absolute inset-0 rounded-3xl border-2 border-transparent"
                  animate={{
                    borderColor: index === 0 
                      ? [
                          "rgba(249, 115, 22, 0)",
                          "rgba(249, 115, 22, 0.3)",
                          "rgba(239, 68, 68, 0.4)",
                          "rgba(220, 38, 38, 0.3)",
                          "rgba(249, 115, 22, 0)"
                        ]
                      : [
                          "rgba(34, 197, 94, 0)",
                          "rgba(34, 197, 94, 0.3)",
                          "rgba(16, 185, 129, 0.4)",
                          "rgba(5, 150, 105, 0.3)",
                          "rgba(34, 197, 94, 0)"
                        ]
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                <div className="relative z-10">
                  {/* Platform icon with stat display */}
                  <motion.div 
                    className="mb-10 flex items-center justify-between"
                    whileHover={{ 
                      scale: 1.02,
                      transition: { duration: 0.3 }
                    }}
                  >
                    {/* Icon container */}
                    <motion.div 
                      className={`w-28 h-28 bg-gradient-to-br ${achievement.bgGradient} rounded-3xl flex items-center justify-center group-hover:shadow-2xl transition-all duration-700 border-2 border-${achievement.accentColor}/30 relative overflow-hidden`}
                      whileHover={{
                        boxShadow: index === 0 
                          ? "0 25px 50px rgba(249, 115, 22, 0.4)"
                          : "0 25px 50px rgba(34, 197, 94, 0.4)",
                        borderColor: index === 0 
                          ? "rgba(249, 115, 22, 0.6)"
                          : "rgba(34, 197, 94, 0.6)"
                      }}
                      animate={{
                        boxShadow: index === 0 
                          ? [
                              "0 10px 25px rgba(249, 115, 22, 0.2)",
                              "0 15px 35px rgba(239, 68, 68, 0.3)",
                              "0 10px 25px rgba(249, 115, 22, 0.2)"
                            ]
                          : [
                              "0 10px 25px rgba(34, 197, 94, 0.2)",
                              "0 15px 35px rgba(16, 185, 129, 0.3)",
                              "0 10px 25px rgba(34, 197, 94, 0.2)"
                            ]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <motion.div
                        whileHover={{
                          y: [-3, 3, -3],
                          transition: { duration: 0.8, repeat: Infinity }
                        }}
                      >
                        <achievement.icon 
                          // className={`w-14 h-14 text-transparent bg-clip-text bg-gradient-to-br ${achievement.gradient} transition-all duration-700 relative z-10`}
                           className={`w-14 h-14 ${index === 0 ? 'text-orange-400' : 'text-green-400'} transition-all duration-700 relative z-10`}
                          strokeWidth={1.5}
                          style={{
                            filter: index === 0 
                              ? "drop-shadow(0 0 15px rgba(249, 115, 22, 0.6))"
                              : "drop-shadow(0 0 15px rgba(34, 197, 94, 0.6))"
                          }}
                        />
                      </motion.div>
                    </motion.div>

                    {/* Stat display */}
                    <motion.div 
                      className="text-right"
                      animate={{
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <motion.div 
                        className={`text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r ${achievement.statColor}`}
                        style={{
                          filter: index === 0 
                            ? "drop-shadow(0 0 20px rgba(249, 115, 22, 0.4))"
                            : "drop-shadow(0 0 20px rgba(34, 197, 94, 0.4))"
                        }}
                      >
                        {achievement.stat}
                      </motion.div>
                      <div className="text-slate-400 text-sm font-medium uppercase tracking-wider">
                        {index === 0 ? "Problems" : "Rating"}
                      </div>
                    </motion.div>
                  </motion.div>
                  
                  <motion.h3 
                    className={`text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${achievement.gradient} mb-8 group-hover:scale-105 transition-transform duration-500 relative`}
                    style={{
                      filter: index === 0 
                        ? "drop-shadow(0 0 10px rgba(249, 115, 22, 0.3))"
                        : "drop-shadow(0 0 10px rgba(34, 197, 94, 0.3))"
                    }}
                  >
                    {achievement.title}
                  </motion.h3>
                  
                  <p className="text-slate-300 group-hover:text-slate-100 transition-colors duration-500 leading-relaxed text-lg mb-10 font-light">
                    {achievement.description}
                  </p>

                  <motion.div
                    className={`flex items-center ${index === 0 ? 'text-orange-300' : 'text-green-300'} opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:translate-x-2`}
                    whileHover={{ x: 12, scale: 1.05 }}
                  >
                    <span className="text-lg font-semibold mr-4">View Profile</span>
                    <motion.div
                      animate={{
                        x: [0, 6, 0],
                      }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <ArrowRight className="w-6 h-6" />
                    </motion.div>
                  </motion.div>
                </div>
                
                {/* Multiple shine effects */}
                <motion.div 
                  className={`absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent ${index === 0 ? 'via-orange-300/15' : 'via-green-300/15'} to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1200 ease-in-out`}
                  style={{
                    transform: "skewX(-25deg)"
                  }}
                />
                
                {/* Enhanced corner accents */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${index === 0 ? 'from-orange-400/25' : 'from-green-400/25'} to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                <div className={`absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr ${index === 0 ? 'from-red-400/20' : 'from-emerald-400/20'} to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced decorative elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0.2 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.2 }}
          transition={{ duration: 1.8, delay: 2.5, ease: "easeOut" }}
          className="mt-32 text-center"
        >
          <motion.div 
            className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-blue-500/40 to-purple-500/30 rounded-full backdrop-blur-3xl border-2 border-blue-300/40 relative overflow-hidden"
            animate={{
              rotate: 360,
              scale: [1, 1.2, 1],
              boxShadow: [
                "0 0 40px rgba(59, 130, 246, 0.4)",
                "0 0 80px rgba(147, 51, 234, 0.6)",
                "0 0 40px rgba(59, 130, 246, 0.4)"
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
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            <motion.div 
              className="w-16 h-16 bg-gradient-to-br from-orange-400 via-red-400 to-green-400 rounded-full relative"
              animate={{
                scale: [1, 0.8, 1.2, 1],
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
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent rounded-full"
                animate={{
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
            
            {/* Orbiting particles */}
            {Array.from({ length: 6 }, (_, i) => (
              <motion.div
                key={i}
                className={`absolute w-2 h-2 ${i % 2 === 0 ? 'bg-orange-300/70' : 'bg-green-300/70'} rounded-full`}
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.3
                }}
                style={{
                  transformOrigin: `${25 + i * 4}px center`,
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;