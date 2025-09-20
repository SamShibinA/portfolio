import React, { useState, useEffect } from 'react';
import { 
  Moon, Sun, Menu, X, ExternalLink, Github, Phone, Mail, 
  MapPin, Award, Code, Trophy, Star, Instagram, Linkedin,
  User, BookOpen, Target, Send, ChevronRight, Heart
} from 'lucide-react';

const PORTFOLIO_DATA = {
  name: "Alex Johnson",
  tagline: "Full Stack Developer & B.Tech Student",
  bio: "Passionate B.Tech Computer Science student with a love for creating innovative web applications. I enjoy solving complex problems and building user-friendly interfaces that make a difference.",
  profileImage: "https://drive.google.com/uc?export=view&id=1kJ8vY2mX9pQ4rN7sL3fG6hK8mP2qT5wE",
  contact: {
    phone: "+91 98765 43210",
    email: "alex.johnson@example.com",
    location: "Chennai, India"
  },
  skills: [
    "React.js", "Node.js", "Python", "JavaScript", "TypeScript", 
    "MongoDB", "MySQL", "Git", "AWS", "Docker", "Tailwind CSS", "Next.js"
  ],
  socialLinks: {
    instagram: "https://instagram.com/alexjohnson",
    linkedin: "https://linkedin.com/in/alexjohnson",
    github: "https://github.com/alexjohnson",
    leetcode: "https://leetcode.com/alexjohnson",
    hackerrank: "https://hackerrank.com/alexjohnson",
    codechef: "https://codechef.com/users/alexjohnson"
  },
  projects: [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution built with React, Node.js, and MongoDB. Features include user authentication, payment integration, and admin dashboard.",
      image: "https://drive.google.com/uc?export=view&id=1aB2cD3eF4gH5iJ6kL7mN8oP9qR0sT1uV",
      webLink: "https://ecommerce-demo.netlify.app",
      githubLink: "https://github.com/alexjohnson/ecommerce-platform"
    },
    {
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, built using React, Socket.io, and Express.js.",
      image: "https://drive.google.com/uc?export=view&id=2bC3dE4fG5hI6jK7lM8nO9pQ0rS1tU2vW",
      webLink: "https://taskmaster-app.vercel.app",
      githubLink: "https://github.com/alexjohnson/task-management"
    }
  ],
  achievements: [
    {
      title: "Google Summer of Code 2024",
      description: "Selected as GSoC contributor for TensorFlow project",
      icon: Award
    },
    {
      title: "Hackathon Winner",
      description: "1st Place at Chennai Tech Hackathon 2024",
      icon: Trophy
    }
  ]
};

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme) setDarkMode(JSON.parse(savedTheme));
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Message sent! Thank you for reaching out.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleInputChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* HEADER */}
      <header className={`fixed top-0 w-full z-50 backdrop-blur-md ${darkMode ? 'bg-gray-900/80 border-gray-800' : 'bg-white/80 border-gray-200'} border-b`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <div className={`w-8 h-8 rounded-full ${darkMode ? 'bg-blue-600' : 'bg-blue-500'} flex items-center justify-center text-white font-bold`}>
              {PORTFOLIO_DATA.name.charAt(0)}
            </div>
            <span className="text-xl font-bold">{PORTFOLIO_DATA.name}</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#about" className="hover:text-blue-500">About</a>
            <a href="#projects" className="hover:text-blue-500">Projects</a>
            <a href="#achievements" className="hover:text-blue-500">Achievements</a>
            <a href="#contact" className="hover:text-blue-500">Contact</a>
          </nav>
          <div className="flex items-center space-x-4">
            <button onClick={() => setDarkMode(!darkMode)} className={`p-2 rounded-lg ${darkMode ? 'bg-gray-800 text-yellow-400' : 'bg-gray-200 text-gray-600'}`}>
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800">
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="pt-24">
        {/* HERO */}
        <section className="text-center py-16">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">{PORTFOLIO_DATA.name}</h1>
          <p className="text-xl mt-4 text-gray-600 dark:text-gray-400">{PORTFOLIO_DATA.tagline}</p>
          <div className="flex justify-center mt-6 space-x-4">
            <a href="#projects" className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg flex items-center">
              View Projects <ChevronRight size={20} className="ml-2" />
            </a>
            <a href="#contact" className="px-6 py-3 border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white rounded-lg">
              Get In Touch
            </a>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-16 max-w-7xl mx-auto px-4">
          <SectionTitle title="About Me" icon={User} />
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative w-80 h-80 mx-auto lg:mx-0 rounded-full overflow-hidden shadow-2xl">
              <img src={PORTFOLIO_DATA.profileImage} alt={PORTFOLIO_DATA.name} className="object-cover w-full h-full" />
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                <Heart className="text-white animate-pulse" size={32} />
              </div>
            </div>
            <div>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">{PORTFOLIO_DATA.bio}</p>
              <h3 className="text-xl font-semibold mb-4">Skills & Technologies</h3>
              <div className="flex flex-wrap gap-3">
                {PORTFOLIO_DATA.skills.map((skill, i) => (
                  <span key={i} className={`${darkMode ? 'bg-gray-800 text-blue-400' : 'bg-blue-100 text-blue-800'} px-4 py-2 rounded-full text-sm`}>{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className={`${darkMode ? 'bg-gray-800/50' : 'bg-gray-100/50'} py-16`}>
          <div className="max-w-7xl mx-auto px-4">
            <SectionTitle title="Featured Projects" icon={BookOpen} />
            <div className="grid md:grid-cols-2 gap-8">
              {PORTFOLIO_DATA.projects.map((project, i) => (
                <ProjectCard key={i} project={project} darkMode={darkMode} />
              ))}
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section id="achievements" className="py-16 max-w-7xl mx-auto px-4">
          <SectionTitle title="Achievements & Recognition" icon={Target} />
          <div className="grid md:grid-cols-2 gap-6">
            {PORTFOLIO_DATA.achievements.map((ach, i) => (
              <AchievementCard key={i} achievement={ach} darkMode={darkMode} />
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className={`${darkMode ? 'bg-gray-800/50' : 'bg-gray-100/50'} py-16`}>
          <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
            <div>
              <SectionTitle title="Get In Touch" icon={Send} />
              <p className="text-gray-600 dark:text-gray-400 mb-6">I'm always interested in new opportunities and exciting projects.</p>
              <ContactInfo icon={Phone} text={PORTFOLIO_DATA.contact.phone} href={`tel:${PORTFOLIO_DATA.contact.phone}`} darkMode={darkMode} />
              <ContactInfo icon={Mail} text={PORTFOLIO_DATA.contact.email} href={`mailto:${PORTFOLIO_DATA.contact.email}`} darkMode={darkMode} />
              <ContactInfo icon={MapPin} text={PORTFOLIO_DATA.contact.location} darkMode={darkMode} />
            </div>
            <form onSubmit={handleSubmit} className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-8 rounded-2xl shadow-lg`}>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input name="name" value={formData.name} onChange={handleInputChange} className={`w-full px-4 py-3 rounded-lg mb-4 ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-300'} border`} />
              <label className="block text-sm font-medium mb-2">Email</label>
              <input name="email" value={formData.email} onChange={handleInputChange} className={`w-full px-4 py-3 rounded-lg mb-4 ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-300'} border`} />
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea name="message" value={formData.message} onChange={handleInputChange} rows="4" className={`w-full px-4 py-3 rounded-lg mb-4 ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-300'} border`} />
              <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg flex justify-center items-center">
                Send Message <Send size={18} className="ml-2" />
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className={`py-8 border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'} text-center`}>
        <p className="text-gray-600 dark:text-gray-400">© 2024 {PORTFOLIO_DATA.name}. Built with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
};

// Reusable
const SectionTitle = ({ title, icon: Icon }) => (
  <div className="text-center mb-8 flex items-center justify-center">
    <Icon size={28} className="text-blue-500 mr-3" />
    <h2 className="text-3xl font-bold">{title}</h2>
  </div>
);

const ProjectCard = ({ project, darkMode }) => (
  <div className={`rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-[1.02] transition ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
    <div className="relative">
      <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
      <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center space-x-4">
        <a href={project.webLink} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/20 rounded-full hover:bg-white/30"><ExternalLink size={20} className="text-white" /></a>
        <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/20 rounded-full hover:bg-white/30"><Github size={20} className="text-white" /></a>
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{project.description}</p>
    </div>
  </div>
);

const AchievementCard = ({ achievement, darkMode }) => (
  <div className={`p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition text-center ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
    <div className={`p-3 w-12 h-12 mx-auto rounded-full ${darkMode ? 'bg-blue-600' : 'bg-blue-100'} flex items-center justify-center mb-4`}>
      <achievement.icon size={28} className={darkMode ? 'text-white' : 'text-blue-600'} />
    </div>
    <h3 className="text-lg font-semibold">{achievement.title}</h3>
    <p className="text-gray-600 dark:text-gray-400 text-sm">{achievement.description}</p>
  </div>
);

const ContactInfo = ({ icon: Icon, text, href, darkMode }) => (
  <div className="flex items-center space-x-4 mb-4">
    <div className={`p-3 rounded-lg ${darkMode ? 'bg-gray-800 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>
      <Icon size={20} />
    </div>
    {href ? <a href={href} className="hover:text-blue-500">{text}</a> : <span>{text}</span>}
  </div>
);

export default Portfolio;
