import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, X, Star, Zap, Sparkles, ChevronRight } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  const backgroundOpacity = useTransform(scrollY, [0, 100], [0.7, 0.95]);
  const blurAmount = useTransform(scrollY, [0, 100], [12, 20]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'About', href: '#about', icon: '✦' },
    { name: 'Resume', href: '#resume', icon: '◆' },
    { name: 'Projects', href:'#projects', icon: '▲' },
    { name: 'Achievements', href: '#achievements', icon: '★' },
    { name: 'Contact', href: '#contact', icon: '◉' }
  ];

  const logoVariants = {
    initial: { opacity: 0, x: -50, scale: 0.8 },
    animate: { 
      opacity: 1, 
      x: 0, 
      scale: 1,
      transition: { 
        duration: 1.2, 
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.2 
      }
    }
  };

  const navItemVariants = {
    initial: { opacity: 0, y: -30, scale: 0.8 },
    animate: (i) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.5 + (i * 0.1)
      }
    })
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      scale: 0.8,
      y: -20,
      transition: {
        duration: 0.3,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    open: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94],
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const mobileItemVariants = {
    closed: { opacity: 0, x: -20, y: -10 },
    open: { opacity: 1, x: 0, y: 0 }
  };

  // Floating particles for background
  const particles = Array.from({ length: 8 }, (_, i) => (
    <motion.div
      key={i}
      className={`absolute ${i % 3 === 0 ? 'w-2 h-2' : 'w-1 h-1'} ${
        i % 4 === 0 ? 'bg-blue-300/30' : i % 3 === 0 ? 'bg-cyan-300/20' : 'bg-indigo-300/15'
      } rounded-full pointer-events-none`}
      animate={{
        x: [0, Math.sin(i) * 30, Math.cos(i) * 20, 0],
        y: [0, Math.cos(i) * 25, Math.sin(i) * 15, 0],
        opacity: [0, 0.6, 0.2, 0],
        scale: [0.5, 1, 0.7, 0.5],
      }}
      transition={{
        duration: 8 + i * 1.2,
        repeat: Infinity,
        delay: i * 0.5,
        ease: "easeInOut"
      }}
      style={{
        top: `${20 + (i * 10) % 60}%`,
        left: `${10 + (i * 15) % 80}%`,
      }}
    />
  ));

  return (
    <>
      {/* Background Overlay */}
      <motion.div
        className="fixed inset-0 pointer-events-none z-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
        {particles}
      </motion.div>

      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 px-2 sm:px-4 lg:px-8 py-2 sm:py-3 lg:py-4"
        initial="initial"
        animate="animate"
      >
        {/* Main Navbar Container */}
        <motion.div
          className="relative max-w-7xl mx-auto"
          style={{
            backdropFilter: `blur(${blurAmount}px)`,
          }}
        >
          {/* Dynamic Background */}
          <motion.div
            className="absolute inset-0 rounded-2xl sm:rounded-3xl border border-slate-700/50 overflow-hidden"
            style={{ opacity: backgroundOpacity }}
          >
            {/* Base background */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-slate-950/85 to-black/80" />
            
            {/* Animated mesh gradient */}
            <motion.div
              className="absolute inset-0 opacity-40"
              animate={{
                background: [
                  "radial-gradient(circle at 20% 50%, #1e40af 0%, transparent 50%), radial-gradient(circle at 80% 50%, #0891b2 0%, transparent 50%)",
                  "radial-gradient(circle at 50% 20%, #0891b2 0%, transparent 50%), radial-gradient(circle at 50% 80%, #6366f1 0%, transparent 50%)",
                  "radial-gradient(circle at 80% 50%, #6366f1 0%, transparent 50%), radial-gradient(circle at 20% 50%, #1e40af 0%, transparent 50%)",
                  "radial-gradient(circle at 20% 50%, #1e40af 0%, transparent 50%), radial-gradient(circle at 80% 50%, #0891b2 0%, transparent 50%)"
                ]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Pulsing border effect */}
            <motion.div
              className="absolute inset-0 rounded-2xl sm:rounded-3xl"
              animate={{
                boxShadow: [
                  "0 0 30px rgba(59, 130, 246, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
                  "0 0 50px rgba(34, 211, 238, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)",
                  "0 0 40px rgba(99, 102, 241, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
                  "0 0 30px rgba(59, 130, 246, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)"
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>

          {/* Content Container */}
          <div className="relative flex justify-between items-center px-3 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4">
            {/* Logo Section */}
            <motion.div
              variants={logoVariants}
              className="flex items-center space-x-2 sm:space-x-3 lg:space-x-4"
            >
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                {/* Logo background with gradient */}
                <motion.div
                  className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-blue-500/40 to-cyan-500/30 rounded-xl sm:rounded-2xl flex items-center justify-center border-2 border-blue-400/30 relative overflow-hidden backdrop-blur-xl"
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(59, 130, 246, 0.4)",
                      "0 0 30px rgba(34, 211, 238, 0.5)",
                      "0 0 20px rgba(59, 130, 246, 0.4)"
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {/* Animated background pattern */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-cyan-400/10 rounded-xl sm:rounded-2xl"
                    animate={{
                      rotate: 360,
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                      scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                    }}
                  />
                  
                  <motion.span
                    className="text-lg sm:text-xl lg:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-blue-300 to-cyan-300 relative z-10"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    style={{
                      backgroundSize: "200% 200%",
                      filter: "drop-shadow(0 0 10px rgba(59, 130, 246, 0.5))"
                    }}
                  >
                    P
                  </motion.span>

                  {/* Orbiting dots */}
                  {Array.from({ length: 3 }, (_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 sm:w-1.5 sm:h-1.5 bg-blue-300/60 rounded-full"
                      animate={{
                        rotate: 360,
                        opacity: [0.4, 1, 0.4],
                      }}
                      transition={{
                        rotate: { duration: 3 + i, repeat: Infinity, ease: "linear" },
                        opacity: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
                      }}
                      style={{
                        transformOrigin: `${15 + i * 2}px center`,
                      }}
                    />
                  ))}
                </motion.div>

                {/* Floating decorative elements */}
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.2, 0.8, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2"
                >
                  <Star className="w-3 h-3 sm:w-4 sm:h-4 text-blue-300/50" fill="currentColor" />
                </motion.div>
              </motion.div>

              <motion.div className="hidden xs:block">
                <motion.h1 
                  className="text-xl sm:text-2xl lg:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-200 to-indigo-300 tracking-tight"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={{
                    backgroundSize: "200% 200%",
                    filter: "drop-shadow(0 0 15px rgba(59, 130, 246, 0.3))"
                  }}
                >
                  Portfolio
                </motion.h1>
                <motion.div
                  className="h-0.5 sm:h-1 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full mt-0.5 sm:mt-1"
                  animate={{
                    scaleX: [0.3, 1, 0.3],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Desktop Navigation */}
            <motion.div className="hidden lg:flex xl:flex items-center space-x-1 xl:space-x-2">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  variants={navItemVariants}
                  custom={index}
                  className="relative group"
                >
                  <motion.a
                    href={item.href}
                    className="relative px-4 xl:px-6 py-2 xl:py-3 text-sm xl:text-base text-slate-200 font-medium transition-all duration-300 flex items-center space-x-1 xl:space-x-2 rounded-xl xl:rounded-2xl overflow-hidden"
                    whileHover={{ 
                      scale: 1.05,
                      y: -2,
                      transition: { duration: 0.3 }
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Hover background effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl xl:rounded-2xl"
                      whileHover={{
                        boxShadow: "0 0 30px rgba(59, 130, 246, 0.3)"
                      }}
                    />

                    {/* Animated border */}
                    <motion.div
                      className="absolute inset-0 border-2 border-transparent rounded-xl xl:rounded-2xl"
                      whileHover={{
                        borderColor: "rgba(59, 130, 246, 0.4)"
                      }}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Icon */}
                    <motion.span
                      className="text-sm xl:text-base text-blue-300/70 group-hover:text-blue-300 transition-colors duration-300 relative z-10"
                      animate={{
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      {item.icon}
                    </motion.span>

                    {/* Text */}
                    <motion.span
                      className="group-hover:text-blue-200 transition-colors duration-300 relative z-10"
                      whileHover={{
                        textShadow: "0 0 20px rgba(59, 130, 246, 0.5)"
                      }}
                    >
                      {item.name}
                    </motion.span>

                    {/* Shine effect */}
                    <motion.div
                      className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-blue-300/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"
                      style={{ transform: "skewX(-25deg)" }}
                    />

                    {/* Arrow indicator */}
                    <motion.div
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 relative z-10"
                      initial={{ x: -10 }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronRight className="w-3 h-3 xl:w-4 xl:h-4 text-cyan-300" />
                    </motion.div>
                  </motion.a>
                </motion.div>
              ))}
            </motion.div>

            {/* Tablet Navigation (md screens) */}
            <motion.div className="hidden md:flex lg:hidden items-center space-x-1">
              {navItems.slice(0, 3).map((item, index) => (
                <motion.div
                  key={item.name}
                  variants={navItemVariants}
                  custom={index}
                  className="relative group"
                >
                  <motion.a
                    href={item.href}
                    className="relative px-3 py-2 text-sm text-slate-200 font-medium transition-all duration-300 flex items-center space-x-1 rounded-xl overflow-hidden"
                    whileHover={{ 
                      scale: 1.05,
                      y: -2,
                      transition: { duration: 0.3 }
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Hover background effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
                    />

                    {/* Icon */}
                    <motion.span
                      className="text-sm text-blue-300/70 group-hover:text-blue-300 transition-colors duration-300 relative z-10"
                    >
                      {item.icon}
                    </motion.span>

                    {/* Text */}
                    <motion.span
                      className="group-hover:text-blue-200 transition-colors duration-300 relative z-10"
                    >
                      {item.name}
                    </motion.span>
                  </motion.a>
                </motion.div>
              ))}
              
              {/* More button for remaining items */}
              <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="relative w-10 h-10 bg-gradient-to-br from-blue-500/40 to-cyan-500/30 rounded-xl flex items-center justify-center border-2 border-blue-400/30 backdrop-blur-xl overflow-hidden"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Menu className="w-5 h-5 text-blue-300" />
              </motion.button>
            </motion.div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden relative w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500/40 to-cyan-500/30 rounded-xl sm:rounded-2xl flex items-center justify-center border-2 border-blue-400/30 backdrop-blur-xl overflow-hidden"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              animate={{
                boxShadow: [
                  "0 0 20px rgba(59, 130, 246, 0.4)",
                  "0 0 30px rgba(34, 211, 238, 0.5)",
                  "0 0 20px rgba(59, 130, 246, 0.4)"
                ]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-cyan-400/10 rounded-xl sm:rounded-2xl"
                animate={{
                  rotate: isOpen ? 180 : 0,
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  rotate: { duration: 0.3 },
                  scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }}
              />
              
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
              >
                {isOpen ? (
                  <X className="w-5 h-5 sm:w-6 sm:h-6 text-blue-300" />
                ) : (
                  <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-blue-300" />
                )}
              </motion.div>
            </motion.button>
          </div>
        </motion.div>

        {/* Mobile Menu */}
        <motion.div
          variants={mobileMenuVariants}
          initial="closed"
          animate={isOpen ? "open" : "closed"}
          className="md:hidden lg:block xl:hidden mt-2 sm:mt-4 max-w-7xl mx-auto px-2 sm:px-4"
        >
          <motion.div
            className="bg-black/90 backdrop-blur-3xl border border-slate-700/50 rounded-2xl sm:rounded-3xl p-4 sm:p-6 overflow-hidden relative"
            style={{
              boxShadow: "0 0 50px rgba(59, 130, 246, 0.2)"
            }}
          >
            {/* Mobile menu background effects */}
            <motion.div
              className="absolute inset-0 opacity-20"
              animate={{
                background: [
                  "radial-gradient(circle at 30% 40%, #1e40af 0%, transparent 50%)",
                  "radial-gradient(circle at 70% 60%, #0891b2 0%, transparent 50%)",
                  "radial-gradient(circle at 30% 40%, #1e40af 0%, transparent 50%)"
                ]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            <div className="space-y-2 sm:space-y-4 relative z-10">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  variants={mobileItemVariants}
                  className="relative group"
                >
                  <motion.a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 text-slate-200 text-base sm:text-xl font-medium transition-all duration-300 rounded-xl sm:rounded-2xl relative overflow-hidden"
                    whileHover={{ 
                      x: 8,
                      scale: 1.02,
                      transition: { duration: 0.2 }
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Hover background */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl sm:rounded-2xl"
                    />

                    {/* Icon */}
                    <motion.span
                      className="text-xl sm:text-2xl text-blue-300/70 group-hover:text-blue-300 transition-colors duration-300 relative z-10"
                      whileHover={{
                        scale: 1.2,
                        rotate: 10
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.icon}
                    </motion.span>

                    {/* Text */}
                    <motion.span
                      className="group-hover:text-blue-200 transition-colors duration-300 relative z-10"
                    >
                      {item.name}
                    </motion.span>

                    {/* Arrow */}
                    <motion.div
                      className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300 relative z-10"
                      initial={{ x: -10 }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300" />
                    </motion.div>

                    {/* Shine effect */}
                    <motion.div
                      className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-blue-300/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-in-out"
                      style={{ transform: "skewX(-25deg)" }}
                    />
                  </motion.a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Tablet More Menu (for md screens) */}
        <motion.div
          variants={mobileMenuVariants}
          initial="closed"
          animate={isOpen ? "open" : "closed"}
          className="hidden md:block lg:hidden mt-4 max-w-7xl mx-auto px-4"
        >
          <motion.div
            className="bg-black/90 backdrop-blur-3xl border border-slate-700/50 rounded-3xl p-6 overflow-hidden relative"
            style={{
              boxShadow: "0 0 50px rgba(59, 130, 246, 0.2)"
            }}
          >
            <div className="grid grid-cols-2 gap-4 relative z-10">
              {navItems.slice(3).map((item, index) => (
                <motion.div
                  key={item.name}
                  variants={mobileItemVariants}
                  className="relative group"
                >
                  <motion.a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-3 p-4 text-slate-200 font-medium transition-all duration-300 rounded-2xl relative overflow-hidden"
                    whileHover={{ 
                      x: 4,
                      scale: 1.02,
                      transition: { duration: 0.2 }
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Hover background */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                    />

                    {/* Icon */}
                    <motion.span
                      className="text-lg text-blue-300/70 group-hover:text-blue-300 transition-colors duration-300 relative z-10"
                    >
                      {item.icon}
                    </motion.span>

                    {/* Text */}
                    <motion.span
                      className="group-hover:text-blue-200 transition-colors duration-300 relative z-10"
                    >
                      {item.name}
                    </motion.span>
                  </motion.a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.nav>
    </>
  );
};

export default Navbar;