import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, MessageSquare, User, Send, Sparkles, Star, Zap, Phone, MapPin } from 'lucide-react';
import emailjs from 'emailjs-com';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [focusedField, setFocusedField] = useState(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  // send email via EmailJS
  emailjs.send(
    'service_p8arloj',           // your Service ID
    'template_5ncftw7',          // your Template ID
    {
      name: formData.name,  // must match variables in template
      email: formData.email,
      message: formData.message,
    },
    'UUhqreK9q0EqZMjsd'          // your Public Key
  )
  .then((result) => {
    console.log('Message sent!', result.text);
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
  })
  .catch((error) => {
    console.error('Error:', error.text);
    alert('Something went wrong. Please try again.');
  });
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 60,
      scale: 0.8,
      filter: "blur(10px)"
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  // Floating elements similar to other sections
  const floatingElements = Array.from({ length: 12 }, (_, i) => (
    <motion.div
      key={i}
      className={`absolute ${i % 3 === 0 ? 'w-3 h-3' : i % 2 === 0 ? 'w-2 h-2' : 'w-1 h-1'} ${
        i % 4 === 0 ? 'bg-blue-300/40' : i % 3 === 0 ? 'bg-purple-300/30' : 'bg-indigo-300/25'
      } rounded-full`}
      animate={{
        x: [0, Math.sin(i) * 100, Math.cos(i) * 70, 0],
        y: [0, Math.cos(i) * 80, Math.sin(i) * 50, 0],
        opacity: [0, 0.8, 0.2, 0],
        scale: [0.5, 1.2, 0.7, 0.5],
      }}
      transition={{
        duration: 12 + i * 1,
        repeat: Infinity,
        delay: i * 0.7,
        ease: "easeInOut"
      }}
      style={{
        top: `${15 + (i * 7) % 70}%`,
        left: `${5 + (i * 11) % 90}%`,
      }}
    />
  ));

  const starElements = Array.from({ length: 18 }, (_, i) => (
    <motion.div
      key={`star-${i}`}
      className="absolute text-purple-300/20"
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
    <section id="contact" className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-gray-950 relative overflow-hidden">
      {/* Complex Animated Background */}
      <div className="absolute inset-0">
        {/* Base gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950/40 via-black/60 to-indigo-950/30"></div>
        
        {/* Moving mesh gradient */}
        <motion.div 
          className="absolute inset-0 opacity-20"
          animate={{
            background: [
              "radial-gradient(circle at 30% 40%, #7c3aed 0%, transparent 40%), radial-gradient(circle at 70% 60%, #3b82f6 0%, transparent 40%)",
              "radial-gradient(circle at 60% 30%, #3b82f6 0%, transparent 40%), radial-gradient(circle at 40% 70%, #7c3aed 0%, transparent 40%)",
              "radial-gradient(circle at 50% 50%, #6366f1 0%, transparent 40%), radial-gradient(circle at 80% 20%, #3b82f6 0%, transparent 40%)",
              "radial-gradient(circle at 30% 40%, #7c3aed 0%, transparent 40%), radial-gradient(circle at 70% 60%, #3b82f6 0%, transparent 40%)"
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
            backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 2px, #7c3aed 2px, #7c3aed 4px)"
          }}
        />
      </div>

      {/* Enhanced floating particles */}
      {floatingElements}
      {starElements}
      
      {/* Multiple glowing orbs */}
      <motion.div 
        className="absolute top-1/5 right-1/12 w-96 h-96 bg-gradient-to-r from-purple-500/15 to-indigo-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.4, 0.9, 1.2, 1],
          opacity: [0.3, 0.6, 0.2, 0.5, 0.3],
          x: [0, -50, 30, -20, 0],
          y: [0, 40, -30, 20, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div 
        className="absolute bottom-1/4 left-1/8 w-80 h-80 bg-gradient-to-l from-blue-500/12 to-purple-500/8 rounded-full blur-3xl"
        animate={{
          scale: [0.8, 1.1, 1.5, 0.9, 0.8],
          opacity: [0.2, 0.5, 0.1, 0.4, 0.2],
          x: [0, 40, -60, 20, 0],
          y: [0, -30, 50, -40, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3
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
                rotate: [0, 10, -10, 5, -5, 0],
                scale: [1, 1.1, 0.9, 1.05, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-12 -left-8"
            >
              <Mail className="w-6 h-6 text-purple-300/50" fill="currentColor" />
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
              className="absolute -top-10 -right-10"
            >
              <Zap className="w-8 h-8 text-indigo-300/60" fill="currentColor" />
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
              className="absolute -bottom-8 -right-6"
            >
              <Sparkles className="w-7 h-7 text-blue-300/50" fill="currentColor" />
            </motion.div>
            
            <motion.h2 
              className="text-7xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-br from-purple-300 via-indigo-200 to-blue-300 mb-10 tracking-tight relative"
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
                filter: "drop-shadow(0 0 30px rgba(124, 58, 237, 0.3))"
              }}
            >
              Contact Me
            </motion.h2>
            
            {/* Enhanced animated underline */}
            <motion.div
              initial={{ width: 0, opacity: 0, scale: 0 }}
              animate={isInView ? { width: "100%", opacity: 1, scale: 1 } : { width: 0, opacity: 0, scale: 0 }}
              transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
              className="absolute -bottom-4 left-0 h-3 bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400 rounded-full shadow-2xl"
              style={{
                filter: "drop-shadow(0 0 20px rgba(124, 58, 237, 0.6))"
              }}
            >
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 30px rgba(124, 58, 237, 0.6)",
                    "0 0 60px rgba(99, 102, 241, 0.9)",
                    "0 0 40px rgba(59, 130, 246, 0.7)",
                    "0 0 30px rgba(124, 58, 237, 0.6)"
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

        {/* Subtitle */}
        <motion.p
          variants={titleVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-2xl md:text-3xl lg:text-4xl text-slate-200 max-w-6xl mx-auto leading-relaxed font-light mb-24 text-center"
        >
          Let's{' '}
          <motion.span 
            className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-indigo-300 font-bold relative"
            whileHover={{ scale: 1.1, y: -2 }}
            transition={{ duration: 0.3 }}
          >
            collaborate
            <motion.div
              className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-purple-400 to-indigo-400"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.span>{' '}
          and bring your ideas to life. Reach out for exciting{' '}
          <motion.span 
            className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-blue-300 font-bold relative"
            whileHover={{ scale: 1.1, y: -2 }}
            transition={{ duration: 0.3 }}
          >
            opportunities
            <motion.div
              className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-indigo-400 to-blue-400"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.span>.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-8"
          >
            <motion.div variants={itemVariants}>
              <motion.h3 
                className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-indigo-300 mb-8"
                style={{
                  filter: "drop-shadow(0 0 10px rgba(124, 58, 237, 0.3))"
                }}
              >
                Get In Touch
              </motion.h3>
              <p className="text-slate-300 text-lg leading-relaxed mb-10">
                Ready to turn your vision into reality? I'm here to help you create amazing digital experiences. Let's discuss your next project!
              </p>
            </motion.div>

            {/* Contact Cards */}
            <motion.div variants={itemVariants} className="space-y-6">
              {[
                { icon: Mail, title: "Email", info: "samshibin1125@gmail.com", gradient: "from-purple-400 to-indigo-400" },
                { icon: Phone, title: "Phone", info: "+91 7845787409", gradient: "from-indigo-400 to-blue-400" },
                { icon: MapPin, title: "Location", info: "Kallakurichi, Tamil Nadu, IN", gradient: "from-blue-400 to-purple-400" }
              ].map((contact, index) => (
                <motion.div
                  key={index}
                  className="group flex items-center space-x-6 p-6 bg-black/60 backdrop-blur-2xl border border-slate-800/60 rounded-2xl hover:border-purple-400/50 transition-all duration-500"
                  whileHover={{
                    scale: 1.02,
                    y: -4,
                    boxShadow: "0 20px 40px rgba(124, 58, 237, 0.2)"
                  }}
                >
                  <motion.div
                    className={`w-16 h-16 bg-gradient-to-r ${contact.gradient} rounded-2xl flex items-center justify-center group-hover:shadow-lg transition-all duration-500`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <contact.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <div>
                    <h4 className="text-lg font-semibold text-slate-200 mb-1">{contact.title}</h4>
                    <p className="text-slate-400 group-hover:text-slate-300 transition-colors">{contact.info}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative"
          >
            <motion.form 
              onSubmit={handleSubmit}
              className="relative bg-black/80 backdrop-blur-3xl border border-slate-800/60 rounded-3xl p-10 overflow-hidden group hover:border-purple-400/50 transition-all duration-1000"
              whileHover={{
                scale: 1.01,
                boxShadow: "0 25px 50px rgba(124, 58, 237, 0.2)"
              }}
            >
              {/* Background effects */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 rounded-3xl"
              />
              
              {/* Pulsing border */}
              <motion.div
                className="absolute inset-0 rounded-3xl border-2 border-transparent"
                animate={{
                  borderColor: [
                    "rgba(124, 58, 237, 0)",
                    "rgba(124, 58, 237, 0.3)",
                    "rgba(99, 102, 241, 0.4)",
                    "rgba(59, 130, 246, 0.3)",
                    "rgba(124, 58, 237, 0)"
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              <div className="relative z-10 space-y-8">
                <motion.h3 
                  className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-indigo-300 text-center mb-8"
                  style={{
                    filter: "drop-shadow(0 0 10px rgba(124, 58, 237, 0.3))"
                  }}
                >
                  Send Message
                </motion.h3>

                {/* Form Fields */}
                {[
                  { name: 'name', placeholder: 'Your Name', icon: User, type: 'text' },
                  { name: 'email', placeholder: 'Your Email', icon: Mail, type: 'email' }
                ].map((field, index) => (
                  <motion.div 
                    key={field.name}
                    className="relative"
                    variants={itemVariants}
                  >
                    <motion.div
                      className={`absolute left-4 top-1/4 transform -translate-y-1/2 transition-all duration-300 ${
                        focusedField === field.name || formData[field.name] 
                          ? 'text-purple-400' 
                          : 'text-slate-500'
                      }`}
                      animate={{
                        scale: focusedField === field.name ? 1.1 : 1,
                      }}
                    >
                      <field.icon className="w-5 h-5" />
                    </motion.div>
                    <motion.input
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      value={formData[field.name]}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField(field.name)}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full pl-14 pr-6 py-4 bg-slate-900/50 border-2 rounded-2xl text-slate-200 placeholder-slate-500 transition-all duration-300 focus:outline-none backdrop-blur-sm ${
                        focusedField === field.name 
                          ? 'border-purple-400 shadow-lg shadow-purple-500/20' 
                          : 'border-slate-700 hover:border-slate-600'
                      }`}
                      whileFocus={{
                        scale: 1.02,
                        boxShadow: "0 0 20px rgba(124, 58, 237, 0.3)"
                      }}
                    />
                  </motion.div>
                ))}

                {/* Message Field */}
                <motion.div 
                  className="relative"
                  variants={itemVariants}
                >
                  <motion.div
                    className={`absolute left-4 top-6 transition-all duration-300 ${
                      focusedField === 'message' || formData.message 
                        ? 'text-purple-400' 
                        : 'text-slate-500'
                    }`}
                    animate={{
                      scale: focusedField === 'message' ? 1.1 : 1,
                    }}
                  >
                    <MessageSquare className="w-5 h-5" />
                  </motion.div>
                  <motion.textarea
                    name="message"
                    placeholder="Your Message"
                    rows="6"
                    value={formData.message}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full pl-14 pr-6 py-4 bg-slate-900/50 border-2 rounded-2xl text-slate-200 placeholder-slate-500 transition-all duration-300 focus:outline-none backdrop-blur-sm resize-none ${
                      focusedField === 'message' 
                        ? 'border-purple-400 shadow-lg shadow-purple-500/20' 
                        : 'border-slate-700 hover:border-slate-600'
                    }`}
                    whileFocus={{
                      scale: 1.01,
                      boxShadow: "0 0 20px rgba(124, 58, 237, 0.3)"
                    }}
                  />
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className="group w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold py-4 px-8 rounded-2xl relative overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/30"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 20px 40px rgba(124, 58, 237, 0.4)"
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  
                  <motion.div className="relative flex items-center justify-center space-x-3">
                    <span className="text-lg">Send Message</span>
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
                      <Send className="w-5 h-5" />
                    </motion.div>
                  </motion.div>

                  {/* Shine effect */}
                  <motion.div 
                    className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"
                    style={{ transform: "skewX(-25deg)" }}
                  />
                </motion.button>
              </div>

              {/* Corner accents */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-400/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-indigo-400/15 to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </motion.form>
          </motion.div>
        </div>

        {/* Decorative central element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.3 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.3 }}
          transition={{ duration: 1.5, delay: 2, ease: "easeOut" }}
          className="mt-32 text-center"
        >
          <motion.div 
            className="inline-flex items-center justify-center w-28 h-28 bg-gradient-to-br from-purple-500/40 to-indigo-500/30 rounded-full backdrop-blur-3xl border-2 border-purple-300/40 relative overflow-hidden"
            animate={{
              rotate: 360,
              scale: [1, 1.15, 1],
              boxShadow: [
                "0 0 30px rgba(124, 58, 237, 0.4)",
                "0 0 60px rgba(99, 102, 241, 0.6)",
                "0 0 30px rgba(124, 58, 237, 0.4)"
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
              className="w-14 h-14 bg-gradient-to-br from-purple-400 to-indigo-300 rounded-full relative"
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
            
            {/* Orbiting particles */}
            {Array.from({ length: 4 }, (_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-purple-300/60 rounded-full"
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
                  transformOrigin: `${20 + i * 5}px center`,
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;