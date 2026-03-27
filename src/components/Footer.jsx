import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaYoutube, FaFacebook, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#0f172a] to-black text-gray-300 px-10 py-12 mt-16">

      {/* Grid */}
      <div className="grid md:grid-cols-4 gap-10 max-w-7xl mx-auto">

        {/* Main */}
        <div>
          <h2 className="text-white font-semibold mb-4">Main</h2>
          <ul className="space-y-2">

            <li>
              <Link to="/" className="hover:text-white transition">
                Home
              </Link>
            </li>

            <li>
              <Link to="/contact" className="hover:text-white transition">
                Contact
              </Link>
            </li>

            <li>
              <Link to="/product" className="hover:text-white transition">
                My Projects
              </Link>
            </li>

            <li>
              <a
                href="mailto:awasthishiv2002@gmail.com"
                className="hover:text-white transition"
              >
                Work With Me
              </a>
            </li>

          </ul>
        </div>

        {/* Learn */}
        <div>
          <h2 className="text-white font-semibold mb-4">Learn</h2>
          <ul className="space-y-2">
            <li className="hover:text-white transition cursor-pointer">DSA</li>
            <li className="hover:text-white transition cursor-pointer">Web Dev</li>
            <li className="hover:text-white transition cursor-pointer">Projects</li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h2 className="text-white font-semibold mb-4">Legal</h2>
          <ul className="space-y-2">
            <li className="hover:text-white transition cursor-pointer">Terms</li>
            <li className="hover:text-white transition cursor-pointer">Privacy</li>
            <li className="hover:text-white transition cursor-pointer">Policy</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h2 className="text-white font-semibold mb-4">Social</h2>
          <ul className="space-y-4">

            <li className="flex items-center gap-3 hover:text-white hover:translate-x-1 transition">
              <FaGithub />
              <a href="https://github.com/ShivAwashthi" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>

            <li className="flex items-center gap-3 hover:text-white hover:translate-x-1 transition">
              <FaLinkedin />
              <a href="https://www.linkedin.com/in/shiv-awashthi-ba87a327b" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>

            <li className="flex items-center gap-3 hover:text-white hover:translate-x-1 transition">
              <FaXTwitter />
              <a href="#">Twitter (X)</a>
            </li>

            <li className="flex items-center gap-3 hover:text-white hover:translate-x-1 transition">
              <FaYoutube />
              <a href="#">YouTube</a>
            </li>

            <li className="flex items-center gap-3 hover:text-white hover:translate-x-1 transition">
              <FaFacebook />
              <a href="#">Facebook</a>
            </li>

          </ul>
        </div>

      </div>

      {/* Bottom Line */}
      <div className="text-center mt-12 border-t border-gray-700 pt-6">
        <p className="text-sm text-gray-400">
          Made with ❤️ and ☕ in India | © 2026 Shiv Awashthi
        </p>
      </div>

    </footer>
  );
};

export default Footer;