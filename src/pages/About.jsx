import React from 'react'

const About = () => {
  return (
    <div className="min-h-screen px-6 py-10 bg-gray-900 text-white">

      {/* Heading */}
      <h1 className="text-4xl font-extrabold mb-10 text-center bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
        About Me
      </h1>

      {/* Grid Layout */}
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">

        {/* Education Card */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition">
          <h2 className="text-2xl font-semibold mb-4 text-blue-400">🎓 Education</h2>

          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <p className="font-semibold">B.Tech CSE</p>
              <p className="text-gray-400">PSIT Kanpur (2022–2026)</p>
            </div>

            <div className="border-l-4 border-blue-500 pl-4">
              <p className="font-semibold">12th - 94%</p>
              <p className="text-gray-400">CBSE Board</p>
            </div>

            <div className="border-l-4 border-blue-500 pl-4">
              <p className="font-semibold">10th - 79.5%</p>
              <p className="text-gray-400">CBSE Board</p>
            </div>
          </div>
        </div>

        {/* Skills Card */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition">
          <h2 className="text-2xl font-semibold mb-4 text-green-400">💻 Skills</h2>

          {/* Skill Tags */}
          <div className="flex flex-wrap gap-3">

            <span className="bg-blue-500 px-3 py-1 rounded-full text-sm">Java</span>
            <span className="bg-blue-500 px-3 py-1 rounded-full text-sm">C++</span>
            <span className="bg-yellow-500 px-3 py-1 rounded-full text-sm">JavaScript</span>

            <span className="bg-purple-500 px-3 py-1 rounded-full text-sm">React</span>
            <span className="bg-pink-500 px-3 py-1 rounded-full text-sm">HTML</span>
            <span className="bg-indigo-500 px-3 py-1 rounded-full text-sm">CSS</span>

            <span className="bg-green-500 px-3 py-1 rounded-full text-sm">Node.js</span>
            <span className="bg-green-700 px-3 py-1 rounded-full text-sm">Express</span>

            <span className="bg-gray-600 px-3 py-1 rounded-full text-sm">MongoDB</span>

          </div>
        </div>

      </div>

      {/* Extra Section */}
      <div className="mt-12 max-w-4xl mx-auto text-center">
        <p className="text-gray-400 leading-relaxed">
          I am a passionate developer who enjoys solving complex problems and building scalable applications.
          With strong knowledge of Data Structures & Algorithms and full-stack development,
          I aim to contribute to impactful and innovative software solutions.
        </p>
      </div>

    </div>
  )
}

export default About