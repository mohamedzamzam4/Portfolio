import React, { useState } from "react";
import {
  ExternalLink,
  Github,
  Filter,
  TrendingUp,
  Clock,
  Users,
} from "lucide-react";
import proj4 from "../../assets/p1.png";
import proj1 from "../../assets/p2.png";
import proj3 from "../../assets/p3.png";
import proj2 from "../../assets/p4.png";
import proj5 from "../../assets/p5.png";

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Loazzne Project",
      description:
        "Full-stack web application developed during internship at Digital Market. Modular frontend/backend architecture with modern UI/UX principles and agile teamwork.",
      image: proj1,
      category: "Full Stack Development",
      technologies: [
        "React.js",
        "NestJS",
        "PostgreSQL",
        "Bootstrap",
        "Git",
        "Agile",
      ],
      metrics: {
        completion: "100%",
        duration: "2 months",
        impact: "Modular architecture",
        users: "Internal team",
      },
      demoUrl: "#",
      githubUrl: "https://github.com/mohamedzamzam4/LoazzneProject",
    },
    {
      id: 2,
      title: "MovieHub",
      description:
        "Full-stack movie management application with secure REST API, JWT authentication, and integrated AI chatbot for personalized movie recommendations based on user preferences.",
      image: proj2,
      category: "Full Stack Development",
      technologies: [
        "React.js",
        "Express.js",
        "PostgreSQL",
        "JWT",
        "AI Chatbot",
        "Bootstrap",
      ],
      metrics: {
        completion: "100%",
        duration: "3 months",
        impact: "AI recommendations",
        users: "Demo users",
      },
      demoUrl: "#",
      githubUrl: "https://github.com/mohamedzamzam4/moviehub-app",
    },
    {
      id: 3,
      title: "MAKELTI – Recipe Application",
      description:
        "Smart recipe search application that helps users find meals based on available ingredients using external APIs and React Router navigation.",
      image: proj3,
      category: "Frontend Development",
      technologies: [
        "React.js",
        "API Integration",
        "React Router",
        "Bootstrap",
      ],
      metrics: {
        completion: "100%",
        duration: "1.5 months",
        impact: "Smart search UX",
        users: "Public demo",
      },
      demoUrl: "https://final-project-eight-lake.vercel.app/",
      githubUrl: "https://github.com/mohamedzamzam4/Application-de-recettes--MAKELTI-",
    },
    {
      id: 4,
      title: "Tomato – Food Ordering App",
      description:
        "Online food ordering web application with user authentication, shopping cart management, order workflow, and payment simulation with modern responsive interface.",
      image: proj4,
      category: "Web Application",
      technologies: [
        "React.js",
        "Express.js",
        "MySQL",
        "Bootstrap",
        "React Router",
      ],
      metrics: {
        completion: "100%",
        duration: "2 months",
        impact: "Complete workflow",
        users: "Demo users",
      },
      demoUrl: "https://gentle-cactus-62ae93.netlify.app/",
      githubUrl: "https://github.com/mohamedzamzam4/Food-delivery",
    },
    {
      id: 5,
      title: "ComptaApp – Gestion Comptable",
      description:
        "Web-based accounting management application for handling clients, invoices, and financial records. Built with a Spring Boot REST API and a React frontend.",
      image: proj5,
      category: "Full Stack Development",
      technologies: [
        "React.js",
        "Spring Boot",
        "MySQL",
        "REST API",
        "JWT Authentication",
      ],
      metrics: {
        completion: "90%",
        duration: "2 months",
        impact: "Simplified accounting",
        users: "Small businesses",
      },
      demoUrl: "#",
      githubUrl: "https://github.com/mohamedzamzam4/GestionComptable-App",
    },
  ];

  const categories = ["All", ...new Set(projects.map((p) => p.category))];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="py-20 px-4 bg-gradient-to-b from-black to-[#0a0a0a] relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute w-96 h-96 bg-primary/30 rounded-full blur-3xl top-20 left-20" />
        <div className="absolute w-96 h-96 bg-primary/30 rounded-full blur-3xl bottom-20 right-20" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Real-world solutions that make an impact. Here are some of my recent
            projects.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          <div className="flex items-center gap-2 text-gray-400 mr-4">
            <Filter size={20} />
            <span className="font-medium">Filter:</span>
          </div>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all transform hover:scale-105 ${
                selectedCategory === category
                  ? "bg-primary text-black shadow-lg shadow-primary/20"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Count */}
        <div className="text-center mb-8">
          <p className="text-gray-400">
            Showing{" "}
            <span className="text-primary font-semibold">
              {filteredProjects.length}
            </span>{" "}
            project{filteredProjects.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group bg-[#0a0a0a] rounded-2xl overflow-hidden border border-white/10 hover:border-primary/50 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary/10"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity ${
                    hoveredProject === project.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                    <a
                      href={project.demoUrl}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-black rounded-lg hover:bg-primary/90 transition-colors text-sm font-semibold"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={16} />
                      Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github size={16} />
                    </a>
                  </div>
                </div>

                {/* Completion Badge */}
                <div className="absolute top-4 right-4 bg-primary text-black px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                  {project.metrics.completion}
                </div>
              </div>

              <div className="p-6">
                <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-3 border border-primary/20">
                  {project.category}
                </div>

                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-4 text-sm line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs bg-white/5 text-gray-300 px-3 py-1 rounded-full border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="text-xs text-primary px-2 py-1 rounded-full">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10">
                  <div className="text-center">
                    <Clock size={16} className="text-primary mx-auto mb-1" />
                    <div className="text-xs text-gray-400">
                      {project.metrics.duration}
                    </div>
                  </div>
                  <div className="text-center">
                    <TrendingUp
                      size={16}
                      className="text-primary mx-auto mb-1"
                    />
                    <div className="text-xs text-gray-400">
                      {project.metrics.impact}
                    </div>
                  </div>
                  <div className="text-center">
                    <Users size={16} className="text-primary mx-auto mb-1" />
                    <div className="text-xs text-gray-400">
                      {project.metrics.users}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/mohamedzamzam4"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary/10 text-primary border-2 border-primary rounded-lg hover:bg-primary hover:text-black transition-all transform hover:scale-105 font-semibold"
          >
            <Github size={20} />
            View More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
