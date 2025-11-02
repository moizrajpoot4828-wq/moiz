"use client";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    description: "A modern portfolio built with Next.js, TypeScript, and Tailwind CSS.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    link: "#",
  },
  {
    id: 2,
    title: "E-Commerce App",
    description: "Full-stack e-commerce with Stripe payments and admin dashboard.",
    tech: ["Next.js", "Prisma", "Stripe"],
    link: "#",
  },
  {
    id: 3,
    title: "Blog Platform",
    description: "Dynamic blogging platform using Next.js and Markdown.",
    tech: ["Next.js", "MDX", "Tailwind"],
    link: "#",
  },
  {
    id: 4,
    title: "Chat App",
    description: "Real-time chat app with Socket.io and Next.js 15.",
    tech: ["Next.js", "Socket.io", "Tailwind"],
    link: "#",
  },
  {
    id: 5,
    title: "Weather App",
    description: "Weather forecast web app using OpenWeather API.",
    tech: ["Next.js", "API", "TypeScript"],
    link: "#",
  },
  {
    id: 6,
    title: "Fitness Tracker",
    description: "Track workouts and goals using charts and analytics.",
    tech: ["Next.js", "Recharts", "Tailwind"],
    link: "#",
  },
  {
    id: 7,
    title: "Portfolio CMS",
    description: "A CMS built for managing portfolio content easily.",
    tech: ["Next.js", "Sanity.io", "TypeScript"],
    link: "#",
  },
  {
    id: 8,
    title: "Travel UI",
    description: "Modern travel booking UI with Framer Motion animations.",
    tech: ["Next.js", "Framer Motion", "Tailwind"],
    link: "#",
  },
  {
    id: 9,
    title: "Restaurant App",
    description: "Interactive restaurant menu and ordering system.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    link: "#",
  },
  {
    id: 10,
    title: "Crypto Dashboard",
    description: "Track crypto prices and stats with live API data.",
    tech: ["Next.js", "API", "Tailwind"],
    link: "#",
  },
];

export default function ProjectsPage() {
  return (
    <section className="min-h-screen bg-gray-950 text-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4 text-blue-500">My Projects</h1>
        <p className="text-gray-400 mb-12 text-lg">
          A collection of projects showcasing my work with Next.js, TypeScript, and modern web technologies.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gray-900 p-6 rounded-2xl shadow-md border border-gray-800 hover:border-blue-500 transition-all duration-300"
            >
              <h2 className="text-xl font-semibold text-blue-400 mb-2">{project.title}</h2>
              <p className="text-gray-400 mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, index) => (
                  <span
                    key={index}
                    className="bg-gray-800 text-xs px-3 py-1 rounded-full text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline text-sm font-medium"
              >
                View Project →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

