// src/components/Footer.tsx
import React from "react";
import { FaGithub, FaFacebook, FaLinkedin } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white p-4 text-center">
      <p className="mb-2">Connect with me:</p>
      <div className="flex justify-center gap-6 text-2xl">
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="hover:text-gray-400 transition"
        >
          <FaGithub />
        </a>
        <a
          href="https://facebook.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="hover:text-blue-500 transition"
        >
          <FaFacebook />
        </a>
        <a
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="hover:text-blue-400 transition"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://tiktok.com/@yourusername"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="TikTok"
          className="hover:text-pink-500 transition"
        >
          <SiTiktok />
        </a>
      </div>
    </footer>
  );
};

export default Footer;


