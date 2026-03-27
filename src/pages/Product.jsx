import React from "react";

const Product = () => {
  const projects = [
    {
      title: "Face Recognition System",
      description:
        "Developed using OpenCV and Deep Learning to identify and verify individuals in real-time with high accuracy.",
      tech: ["Python", "OpenCV", "Deep Learning"],
      github: "#",
      live: "#",
      image: "https://via.placeholder.com/400x250",
    },
    {
      title: "Blogify",
      description:
        "Full-stack blogging platform with secure authentication, image uploads, and CRUD operations using MERN stack.",
      tech: ["React", "Node.js", "MongoDB", "JWT"],
      github: "#",
      live: "#",
      image: "https://via.placeholder.com/400x250",
    },
    {
      title: "AgriPredict",
      description:
        "ML-based system recommending crops using soil & weather data.",
      tech: ["Python", "ML", "Pandas", "Sklearn"],
      github: "#",
      live: "#",
      image: "https://via.placeholder.com/400x250",
    },
    {
      title: "Fitness App",
      description:
        "Full-stack Java app with authentication, workout tracking, and progress monitoring.",
      tech: ["Java", "Spring Boot", "MySQL"],
      github: "#",
      live: "#",
      image: "https://via.placeholder.com/400x250",
    },
  ];

  return (
    <div className="min-h-screen px-6 py-12 bg-gradient-to-br from-gray-900 to-black text-white">

      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
        My Projects 🚀
      </h1>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden shadow-lg hover:scale-105 hover:shadow-blue-500/20 transition duration-300"
          >

            {/* Image */}
            <div className="relative group">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-52 object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/70 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-blue-500 px-4 py-2 rounded-lg text-sm hover:bg-blue-600"
                >
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-green-500 px-4 py-2 rounded-lg text-sm hover:bg-green-600"
                >
                  Live
                </a>

              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-2 text-blue-400">
                {project.title}
              </h2>

              <p className="text-gray-300 mb-4">
                {project.description}
              </p>

              {/* Tech */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-gray-700 px-3 py-1 rounded-full text-sm hover:scale-110 transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Product;