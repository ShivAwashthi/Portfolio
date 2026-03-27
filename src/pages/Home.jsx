import React from 'react'

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center px-6">

      {/* Hero Section */}
      <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
        Hi, I'm Shiv Awashthi 👋
      </h1>

      <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mb-4">
        Aspiring Software Development Engineer with experience in 
        <span className="text-blue-400 font-semibold"> React.js</span>, 
        <span className="text-green-400 font-semibold"> Node.js</span>, and 
        <span className="text-yellow-400 font-semibold"> MongoDB</span>.
      </p>

      <p className="text-gray-400 max-w-xl mb-8">
        Solved 400+ DSA problems and passionate about building scalable, real-world web applications.
      </p>

      {/* Buttons */}
      <div className="flex gap-4 mb-12">
        <button className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded-lg font-semibold transition">
          View Projects
        </button>

        <button className="border border-gray-400 hover:bg-gray-800 px-6 py-2 rounded-lg transition">
          Contact Me
        </button>
      </div>

      {/* Skills Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">

        <div className="bg-gray-800 p-6 rounded-xl hover:scale-105 transition shadow-lg">
          <h2 className="text-xl font-semibold mb-2 text-blue-400">Frontend</h2>
          <p>React.js, HTML, CSS, Tailwind</p>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl hover:scale-105 transition shadow-lg">
          <h2 className="text-xl font-semibold mb-2 text-green-400">Backend</h2>
          <p>Node.js, Express.js, JWT</p>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl hover:scale-105 transition shadow-lg">
          <h2 className="text-xl font-semibold mb-2 text-yellow-400">Database</h2>
          <p>MongoDB, SQL</p>
        </div>

      </div>

    </div>
  )
}

export default Home