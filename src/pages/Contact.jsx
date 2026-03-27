import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-gradient-to-br from-gray-900 to-black text-white">

      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-extrabold mb-10 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
        Contact Me 📬
      </h1>

      {/* Card */}
      <div className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl shadow-lg w-full max-w-3xl hover:shadow-blue-500/20 transition duration-300">

        <div className="grid md:grid-cols-2 gap-6">

          {/* Left Side */}
          <div className="space-y-4 text-lg">

            <p className="hover:text-blue-400 transition">
              📞 <span className="text-gray-400">Phone:</span> 7905662347
            </p>

            <p>
              📧{" "}
              <a
                href="mailto:awasthishiv2002@gmail.com"
                className="text-blue-400 hover:underline"
              >
                awasthishiv2002@gmail.com
              </a>
            </p>

            <p>
              💻{" "}
              <a
                href="https://github.com/ShivAwashthi"
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:underline"
              >
                GitHub
              </a>
            </p>

            <p>
              💼{" "}
              <a
                href="https://www.linkedin.com/in/shiv-awashthi-ba87a327b"
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:underline"
              >
                LinkedIn
              </a>
            </p>

          </div>

          {/* Right Side */}
          <div className="space-y-4 text-lg">

            <p>
              🧠{" "}
              <a
                href="https://leetcode.com/u/shiv_awashthi_12/"
                target="_blank"
                rel="noreferrer"
                className="text-yellow-400 hover:underline"
              >
                LeetCode
              </a>
            </p>

            <p>
              🏆{" "}
              <a
                href="https://www.hackerrank.com/profile/CSAIML1530162"
                target="_blank"
                rel="noreferrer"
                className="text-green-400 hover:underline"
              >
                HackerRank
              </a>
            </p>

            <p>
              📸{" "}
              <a
                href="https://instagram.com/shiv_awasthi_12"
                target="_blank"
                rel="noreferrer"
                className="text-pink-400 hover:underline"
              >
                Instagram
              </a>
            </p>

          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-6"></div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">

          <a
            href="mailto:awasthishiv2002@gmail.com"
            className="bg-blue-500 px-6 py-2 rounded-full hover:bg-blue-600 transition"
          >
            📧 Email Me
          </a>

          <a
            href="https://www.linkedin.com/in/shiv-awashthi-ba87a327b"
            target="_blank"
            rel="noreferrer"
            className="bg-blue-700 px-6 py-2 rounded-full hover:bg-blue-800 transition"
          >
            💼 Connect
          </a>

        </div>

      </div>
    </div>
  );
};

export default Contact;