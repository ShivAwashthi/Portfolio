import React from "react";

const About = () => {
  return (
    <div className="min-h-screen px-6 py-12 bg-gradient-to-br from-gray-900 to-black text-white">

      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-extrabold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
        About Me
      </h1>

      {/* Profile Section */}
      <div className="flex flex-col items-center mb-12">
        <img
          src="https://via.placeholder.com/150"
          alt="profile"
          className="w-36 h-36 rounded-full border-4 border-blue-500 shadow-lg hover:scale-110 transition"
        />
        <h2 className="mt-4 text-2xl font-semibold">Shiv Awashthi</h2>
        <p className="text-gray-400">Full Stack Developer 🚀</p>
      </div>

      {/* Grid Layout */}
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">

        {/* Education Card */}
        <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:scale-105 hover:shadow-blue-500/20 transition duration-300">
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
        <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:scale-105 hover:shadow-green-500/20 transition duration-300">
          <h2 className="text-2xl font-semibold mb-4 text-green-400">💻 Skills</h2>

          <div className="flex flex-wrap gap-3">

            <span className="bg-blue-500 px-3 py-1 rounded-full text-sm hover:scale-110 transition">Java</span>
            <span className="bg-blue-500 px-3 py-1 rounded-full text-sm hover:scale-110 transition">C++</span>
            <span className="bg-yellow-500 px-3 py-1 rounded-full text-sm hover:scale-110 transition">JavaScript</span>

            <span className="bg-purple-500 px-3 py-1 rounded-full text-sm hover:scale-110 transition">React</span>
            <span className="bg-pink-500 px-3 py-1 rounded-full text-sm hover:scale-110 transition">HTML</span>
            <span className="bg-indigo-500 px-3 py-1 rounded-full text-sm hover:scale-110 transition">CSS</span>

            <span className="bg-green-500 px-3 py-1 rounded-full text-sm hover:scale-110 transition">Node.js</span>
            <span className="bg-green-700 px-3 py-1 rounded-full text-sm hover:scale-110 transition">Express</span>

            <span className="bg-gray-600 px-3 py-1 rounded-full text-sm hover:scale-110 transition">MongoDB</span>

          </div>
        </div>

      </div>

      {/* Extra Section */}
      <div className="mt-14 max-w-4xl mx-auto text-center">
        <p className="text-gray-400 leading-relaxed text-lg">
          I am a passionate developer who enjoys solving complex problems and building scalable applications.
          With strong knowledge of Data Structures & Algorithms and full-stack development,
          I aim to contribute to impactful and innovative software solutions.
        </p>
      </div>

    </div>
  );
};

export default About;