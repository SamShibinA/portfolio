import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import About from "./sections/About";
import Resume from "./sections/Resume";
import Projects from "./sections/Projects";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";

function App() {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 min-h-screen text-gray-900 dark:text-gray-100">
      <div className="flex">
        {/* Sidebar (hidden on mobile) */}
        <Sidebar />
        
        {/* Main Content */}
        <div className="flex-1 p-6 md:ml-64">
          <Navbar />
          <About />
          <Resume />
          <Projects />
          <Achievements />
          <Contact />
        </div>
      </div>
    </div>
  );
}

export default App;
