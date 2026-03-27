import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaYoutube, FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#0f172a] text-gray-300 px-10 py-12 mt-10">

      {/* Grid */}
      <div className="grid md:grid-cols-4 gap-10">

        {/* Main */}
        <div>
          <h2 className="text-white font-semibold mb-4">Main</h2>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            <li><a href="#" className="hover:text-white">Work With Me</a></li>
            <li><a href="#" className="hover:text-white">My Projects</a></li>
          </ul>
        </div>

        {/* Learn */}
        <div>
          <h2 className="text-white font-semibold mb-4">Learn</h2>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">DSA</a></li>
            <li><a href="#" className="hover:text-white">Web Dev</a></li>
            <li><a href="#" className="hover:text-white">Projects</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h2 className="text-white font-semibold mb-4">Legal</h2>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Terms</a></li>
            <li><a href="#" className="hover:text-white">Privacy</a></li>
            <li><a href="#" className="hover:text-white">Policy</a></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h2 className="text-white font-semibold mb-4">Social</h2>
          <ul className="space-y-3">

            <li className="flex items-center gap-2 hover:text-white">
              <FaGithub />
              <a href="https://github.com/ShivAwashthi" target="_blank">GitHub</a>
            </li>

            <li className="flex items-center gap-2 hover:text-white">
              <FaXTwitter />
              <a href="#">Twitter (X)</a>
            </li>

            <li className="flex items-center gap-2 hover:text-white">
              <FaYoutube />
              <a href="#">YouTube</a>
            </li>

            <li className="flex items-center gap-2 hover:text-white">
              <FaFacebook />
              <a href="#">Facebook</a>
            </li>

          </ul>
        </div>

      </div>

      {/* Bottom Line */}
      <div className="text-center mt-10 border-t border-gray-700 pt-6">
        <p>
          Made with ❤️ and ☕ in India | © 2026 Shiv Awashthi
        </p>
      </div>

    </footer>
  );
};

export default Footer;