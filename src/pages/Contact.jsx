import React from 'react'

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-gray-900 text-white">

      {/* Heading */}
      <h1 className="text-4xl font-extrabold mb-8 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
        Contact Me 📬
      </h1>

      {/* Contact Card */}
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-2xl">

        <div className="space-y-4 text-lg">

          <p>
            📞 <span className="text-gray-400">Phone:</span> 7905662347
          </p>

          <p>
            📧 <span className="text-gray-400">Email:</span>{" "}
            <a
              href="mailto:awasthishiv2002@gmail.com"
              className="text-blue-400 hover:underline"
            >
              awasthishiv2002@gmail.com
            </a>
          </p>

          <p>
            💻 <span className="text-gray-400">GitHub:</span>{" "}
            <a
              href="https://github.com/ShivAwashthi"
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 hover:underline"
            >
              ShivAwashthi
            </a>
          </p>

          <p>
            💼 <span className="text-gray-400">LinkedIn:</span>{" "}
            <a
              href="https://www.linkedin.com/in/shiv-awashthi-ba87a327b"
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 hover:underline"
            >
              Shiv Awashthi
            </a>
          </p>

          <p>
            🧠 <span className="text-gray-400">LeetCode:</span>{" "}
            <a
              href="https://leetcode.com/u/shiv_awashthi_12/"
              target="_blank"
              rel="noreferrer"
              className="text-yellow-400 hover:underline"
            >
              shiv_awashthi_12
            </a>
          </p>

          <p>
            🏆 <span className="text-gray-400">HackerRank:</span>{" "}
            <a
              href="https://www.hackerrank.com/profile/CSAIML1530162"
              target="_blank"
              rel="noreferrer"
              className="text-green-400 hover:underline"
            >
              CSAIML1530162
            </a>
          </p>

          <p>
            📸 <span className="text-gray-400">Instagram:</span>{" "}
            <a
              href="https://instagram.com/shiv_awasthi_12"
              target="_blank"
              rel="noreferrer"
              className="text-pink-400 hover:underline"
            >
              @shiv_awasthi_12
            </a>
          </p>

        </div>

      </div>

    </div>
  )
}

export default Contact