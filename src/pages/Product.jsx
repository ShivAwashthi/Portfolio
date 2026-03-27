import React from 'react'

const Product = () => {
  const projects = [
    {
      title: "Face Recognition System",
      description:
        "Developed using OpenCV and Deep Learning to identify and verify individuals in real-time with high accuracy.",
      tech: ["Python", "OpenCV", "Deep Learning"],
    },
    {
      title: "Blogify",
      description:
        "Full-stack blogging platform with secure authentication, image uploads, and CRUD operations using MERN stack.",
      tech: ["React", "Node.js", "MongoDB", "JWT"],
    },
    {
      title: "AgriPredict (Crop Recommendation System)",
      description:
        "Machine learning-based system that suggests optimal crops based on soil nutrients, weather conditions, and environmental factors.",
      tech: ["Python", "Machine Learning", "Pandas", "Scikit-learn"],
    },
    {
      title: "Fitness App (Full Stack Java)",
      description:
        "Developed a fitness tracking application with user authentication, workout plans, and progress tracking using Spring Boot and MySQL.",
      tech: ["Java", "Spring Boot", "MySQL", "REST API"],
    },
  ]

  return (
    <div className="min-h-screen px-6 py-10 bg-gray-900 text-white">

      {/* Heading */}
      <h1 className="text-4xl font-extrabold text-center mb-10 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
        My Projects 🚀
      </h1>

      {/* Project Grid */}
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">

        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300"
          >
            {/* Title */}
            <h2 className="text-2xl font-semibold mb-3 text-blue-400">
              {project.title}
            </h2>

            {/* Description */}
            <p className="text-gray-300 mb-4">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="bg-gray-700 px-3 py-1 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg text-sm">
                GitHub
              </button>

              <button className="border border-gray-400 hover:bg-gray-700 px-4 py-2 rounded-lg text-sm">
                Live Demo
              </button>
            </div>
          </div>
        ))}

      </div>

    </div>
  )
}

export default Product