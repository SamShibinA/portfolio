import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  ExternalLink, 
  Github, 
  ShoppingCart, 
  GraduationCap, 
  Shield,
  Zap,
  Sparkles,
  Star,
  Users,
  Clock,
  CreditCard,
  Calendar,
  TrendingUp,
  AlertTriangle,
  Monitor,
  BarChart3
} from 'lucide-react';

const Projects= () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projectData = [
    {
      title: "Bid-Battle",
      description: "A full-stack MERN platform that creates a competitive and engaging online auction experience. It allows users to buy, sell, and participate in auctions seamlessly.",
      mainIcon: ShoppingCart,
      gradient: "from-blue-400 via-cyan-400 to-indigo-400",
      bgGradient: "from-blue-600/30 to-cyan-600/20",
      accentColor: "blue-400",
      tech: ["MongoDB", "Express", "React", "Node.js", "WebSockets"],
      features: [
        { icon: Users, text: "User Authentication & Profiles" },
        { icon: Clock, text: "Live Bidding with Real-time Updates" },
        { icon: BarChart3, text: "Bid History & Analytics" },
        { icon: CreditCard, text: "Secure Payment Gateway" }
      ],
      novelty: "Unlike traditional e-commerce platforms, Bid-Battle focuses on competitive buying where price discovery happens dynamically through bidding.",
      githubUrl: "https://github.com/SamShibinA/Bidbattle",
      liveUrl: "https://bid-battle.vercel.app",
      status: "Completed"
    },
    {
      title: "Learning-Xchange",
      description: "A peer-to-peer education marketplace built with MERN stack. It enables anyone to become a tutor or learner, connecting people with similar knowledge interests.",
      mainIcon: GraduationCap,
      gradient: "from-blue-400 via-cyan-400 to-indigo-400",
      bgGradient: "from-blue-600/30 to-cyan-600/20",
      accentColor: "blue-400",
      tech: ["MongoDB", "Express", "React", "Node.js", "Rating System"],
      features: [
        { icon: Users, text: "Dual Tutor & Learner Roles" },
        { icon: Star, text: "Rating & Review System" },
        { icon: Calendar, text: "Scheduling System" },
        { icon: TrendingUp, text: "Monetization Based on Performance" }
      ],
      novelty: "This platform democratizes education by removing institutional barriers and allowing knowledge exchange at a community level.",
      githubUrl: "https://github.com/SamShibinA/Learning-Xchange",
      liveUrl: "https://learning-xchange.vercel.app",
      status: "Completed"
    },
    {
      title: "Reba",
      description: "A simple yet impactful workplace safety project that analyzes a worker's body posture in real time to determine if they are in a safe or unsafe position on construction sites.",
      mainIcon: Shield,
      gradient: "from-blue-400 via-cyan-400 to-indigo-400",
      bgGradient: "from-blue-600/30 to-cyan-600/20",
      accentColor: "blue-400",
      tech: ["HTML", "CSS", "JavaScript", "Computer Vision", "Web APIs"],
      features: [
        { icon: AlertTriangle, text: "Real-time Posture Detection" },
        { icon: Shield, text: "Safety Alert System" },
        { icon: Monitor, text: "Browser-Based Solution" },
        { icon: BarChart3, text: "Safety Event Logging" }
      ],
      novelty: "A purely web-based, cost-effective solution that makes safety monitoring accessible even to small construction companies.",
      githubUrl: "https://github.com/SamShibinA/REBA",
      liveUrl: "https://reba-safety.netlify.app",
      status: "Completed"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 100,
      scale: 0.8,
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
        duration: 0.8,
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

  // Floating background elements
  const floatingElements = Array.from({ length: 12 }, (_, i) => (
    <motion.div
      key={i}
      className={`absolute ${i % 3 === 0 ? 'w-4 h-4' : i % 2 === 0 ? 'w-3 h-3' : 'w-2 h-2'} ${
        i % 4 === 0 ? 'bg-blue-300/20' : i % 3 === 0 ? 'bg-cyan-300/15' : 'bg-indigo-300/10'
      } rounded-full`}
      animate={{
        x: [0, Math.sin(i) * 100, Math.cos(i) * 60, 0],
        y: [0, Math.cos(i) * 80, Math.sin(i) * 40, 0],
        opacity: [0, 0.6, 0.1, 0],
        scale: [0.3, 1.1, 0.5, 0.3],
      }}
      transition={{
        duration: 12 + i * 1.5,
        repeat: Infinity,
        delay: i * 0.4,
        ease: "easeInOut"
      }}
      style={{
        top: `${10 + (i * 8) % 80}%`,
        left: `${5 + (i * 10) % 90}%`,
      }}
    />
  ));

  return (
    <section id='projects' lassName="min-h-screen bg-gradient-to-br from-black via-slate-950 to-gray-950 relative overflow-hidden py-20">
      {/* Complex Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-black/60 to-indigo-950/30"></div>
        
        <motion.div 
          className="absolute inset-0 opacity-20"
          animate={{
            background: [
              "radial-gradient(circle at 25% 25%, #1e40af 0%, transparent 50%), radial-gradient(circle at 75% 75%, #0891b2 0%, transparent 50%)",
              "radial-gradient(circle at 75% 25%, #0891b2 0%, transparent 50%), radial-gradient(circle at 25% 75%, #6366f1 0%, transparent 50%)",
              "radial-gradient(circle at 50% 50%, #6366f1 0%, transparent 50%), radial-gradient(circle at 50% 50%, #1e40af 0%, transparent 50%)",
              "radial-gradient(circle at 25% 25%, #1e40af 0%, transparent 50%), radial-gradient(circle at 75% 75%, #0891b2 0%, transparent 50%)"
            ]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Floating particles */}
      {floatingElements}
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-16">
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
                scale: [1, 1.1, 0.9, 1.05, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-16 -left-16"
            >
              <Sparkles className="w-7 h-7 text-blue-300/50" fill="currentColor" />
            </motion.div>
            
            <motion.div
              animate={{
                rotate: [0, -10, 15, -8, 0],
                y: [0, -10, 5, -5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute -top-14 -right-16"
            >
              <Zap className="w-8 h-8 text-cyan-300/60" fill="currentColor" />
            </motion.div>
            
            <motion.h2 
              className="text-6xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-300 via-cyan-200 to-indigo-300 mb-8 tracking-tight relative px-8"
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
                filter: "drop-shadow(0 0 30px rgba(59, 130, 246, 0.4))"
              }}
            >
              Projects
            </motion.h2>
            
            {/* Enhanced animated underline */}
            <motion.div
              initial={{ width: 0, opacity: 0, scale: 0 }}
              animate={isInView ? { width: "100%", opacity: 1, scale: 1 } : { width: 0, opacity: 0, scale: 0 }}
              transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
              className="absolute -bottom-4 left-0 h-3 bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 rounded-full shadow-2xl"
              style={{
                filter: "drop-shadow(0 0 20px rgba(59, 130, 246, 0.6))"
              }}
            />
          </motion.div>
        </div>

        {/* Projects subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-center mb-12"
        >
          <motion.h3 
            className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-300 mb-4"
            animate={{
              backgroundPosition: ["0%", "100%", "0%"]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{ backgroundSize: "200%" }}
          >
            Featured Projects
          </motion.h3>
          <motion.div 
            className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full"
            animate={{
              scaleX: [1, 1.3, 1],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {projectData.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative"
              whileHover={{ 
                scale: 1.03,
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              <div               className="relative bg-black/80 backdrop-blur-3xl border border-slate-800/60 rounded-3xl p-8 overflow-hidden transition-all duration-1000 hover:border-blue-400/50 hover:shadow-2xl hover:shadow-blue-500/20 h-full flex flex-col">
                {/* Multi-layered background effects */}
                <motion.div 
                  className={`absolute inset-0 bg-gradient-to-br ${project.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-1000 rounded-3xl`}
                />
                
                {/* Status badge */}
                <motion.div 
                  className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-300 border border-green-400/30"
                  whileHover={{ scale: 1.05 }}
                  animate={{
                    boxShadow: [
                      "0 0 10px rgba(34, 197, 94, 0.3)",
                      "0 0 20px rgba(34, 197, 94, 0.5)",
                      "0 0 10px rgba(34, 197, 94, 0.3)"
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {project.status}
                </motion.div>
                
                <div className="relative z-10 flex flex-col h-full">
                  {/* Project Icon */}
                  <motion.div 
                    className={`w-16 h-16 bg-gradient-to-br ${project.bgGradient} rounded-2xl border-2 border-blue-300/30 flex items-center justify-center mb-6 relative overflow-hidden`}
                    whileHover={{
                      scale: 1.1,
                      rotate: 5,
                      transition: { duration: 0.3 }
                    }}
                    animate={{
                      boxShadow: [
                        "0 0 20px rgba(59, 130, 246, 0.3)",
                        "0 0 30px rgba(34, 211, 238, 0.5)",
                        "0 0 20px rgba(59, 130, 246, 0.3)"
                      ]
                    }}
                    transition={{
                      boxShadow: {
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }
                    }}
                  >
                    <project.mainIcon 
                      className="w-8 h-8 text-blue-200" 
                      strokeWidth={1.5}
                    />
                  </motion.div>
                  
                  {/* Project Title */}
                  <motion.h3 
                    className={`text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${project.gradient} mb-4 group-hover:scale-105 transition-transform duration-500`}
                    style={{
                      filter: "drop-shadow(0 0 8px rgba(59, 130, 246, 0.3))"
                    }}
                  >
                    {project.title}
                  </motion.h3>
                  
                  {/* Description */}
                  <p className="text-slate-300 group-hover:text-slate-100 transition-colors duration-500 leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-blue-300 mb-3">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          className="px-3 py-1 bg-blue-500/20 text-blue-200 rounded-full text-xs font-medium border border-blue-400/30"
                          whileHover={{ scale: 1.05 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Key Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-cyan-300 mb-3">Key Features</h4>
                    <div className="space-y-2">
                      {project.features.slice(0, 3).map((feature, featureIndex) => (
                        <motion.div 
                          key={featureIndex}
                          className="flex items-center text-slate-300 text-sm"
                          whileHover={{ x: 3 }}
                        >
                          <feature.icon className="w-4 h-4 mr-3 text-cyan-300 flex-shrink-0" />
                          <span>{feature.text}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Novelty */}
                  <div className="mb-6 p-3 bg-gradient-to-r from-yellow-500/10 to-amber-500/10 border border-yellow-400/20 rounded-xl">
                    <h4 className="text-sm font-semibold text-yellow-300 mb-2 flex items-center">
                      <Star className="w-4 h-4 mr-2" fill="currentColor" />
                      What Makes It Special
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {project.novelty}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-auto">
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center px-4 py-3 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-600/50 hover:border-slate-500/70 text-slate-200 hover:text-white rounded-xl transition-all duration-300 group/btn"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      <span className="text-sm font-medium">Code</span>
                    </motion.a>
                    
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center px-4 py-3 bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 hover:opacity-90 text-white rounded-xl transition-all duration-300 group/btn"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      <span className="text-sm font-medium">Live Demo</span>
                    </motion.a>
                  </div>
                </div>
                
                {/* Shine effect */}
                <motion.div 
                  className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-blue-300/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"
                  style={{ transform: "skewX(-25deg)" }}
                />
                
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-400/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="mt-20 text-center"
        >
          <motion.div 
            className="inline-flex items-center justify-center p-8 bg-gradient-to-br from-blue-500/20 to-cyan-500/15 rounded-3xl backdrop-blur-3xl border-2 border-blue-300/30"
            animate={{
              boxShadow: [
                "0 0 30px rgba(59, 130, 246, 0.3)",
                "0 0 50px rgba(34, 211, 238, 0.5)",
                "0 0 30px rgba(59, 130, 246, 0.3)"
              ]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="text-center">
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300 mb-3">
                Want to see more projects?
              </h3>
              <p className="text-slate-300 mb-6 max-w-md">
                These are just a few highlights from my portfolio. I'm always working on new and exciting projects!
              </p>
              <motion.a
                href="https://github.com/SamShibinA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="w-5 h-5 mr-2" />
                View All Projects
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;