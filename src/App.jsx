import { motion } from "framer-motion";

function App() {
  return (
    <div className="text-white bg-gradient-to-br from-black via-gray-900 to-blue-900 min-h-screen">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md p-4 flex justify-between items-center z-50">
        <h1 className="font-bold text-xl">Likhith  </h1>
        <div className="space-x-4">
          <a href="#about" className="hover:text-blue-400">About</a>
          <a href="#projects" className="hover:text-blue-400">Projects</a>
          <a href="#contact" className="hover:text-blue-400">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-4 relative">

      {/* Glow Background */}
      <div className="absolute w-72 h-72 bg-blue-500 rounded-full blur-3xl opacity-20"></div>

        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
        >
          Likhith P S Das
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 text-lg text-gray-400"
        >
          Frontend Developer | React | JavaScript
        </motion.p>

        <div className="mt-6 space-x-4">
          <a href="#projects" className="px-6 py-2 bg-blue-500 rounded-xl hover:bg-blue-600">
            View Projects
          </a>

          <a
            href="/resume.pdf"
            className="px-6 py-2 border border-white rounded-xl hover:bg-white hover:text-black"
          >
            Download Resume
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="p-10 text-center">
        <h2 className="text-3xl font-bold">About Me</h2>

        <motion.p
          whileInView={{ opacity: 1 }}
          initial={{ opacity: 0 }}
          className="mt-4 text-gray-400 max-w-xl mx-auto"
        >
          I am a passionate Frontend Developer who builds responsive and
          user-friendly web applications using React, JavaScript, and modern
          technologies. Currently learning Full Stack Development.
        </motion.p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="p-10">
        <h2 className="text-3xl font-bold text-center mb-8">Projects</h2>

        <div className="grid md:grid-cols-2 gap-6">

          <motion.div whileHover={{ scale: 1.05 }} className="bg-gray-900 p-6 rounded-2xl">
            <h3 className="text-xl font-bold">KisanVerse</h3>
            <p className="text-gray-400 mt-2">
              Platform connecting farmers directly with consumers.
            </p>
            <a href="https://github.com/Likhithpsdas17" className="text-blue-400 mt-2 block">
              View Code →
            </a>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="bg-gray-900 p-6 rounded-2xl">
            <h3 className="text-xl font-bold">Data TwinX</h3>
            <p className="text-gray-400 mt-2">
              Digital twin system to simulate real-world processes.
            </p>
            <a href="https://github.com/Likhithpsdas17" className="text-blue-400 mt-2 block">
              View Code →
            </a>
          </motion.div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="p-10 text-center">
        <h2 className="text-3xl font-bold">Contact</h2>

        <p className="mt-4 text-gray-400">
          Email: likhithdasps@gmail.com
        </p>

        <div className="mt-4 space-x-4">
          <a href="https://github.com/Likhithpsdas17" className="text-blue-400">
            GitHub
          </a>
          <a href="https://linkedin.com/in/likhithpsdas" className="text-blue-400">
            LinkedIn
          </a>
        </div>
      </section>

    </div>
  );
}

export default App;