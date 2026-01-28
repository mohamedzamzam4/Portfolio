import React, { useState, useEffect } from "react";
import { ChevronDown, Github, Linkedin, Mail, Download } from "lucide-react";

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const [currentRole, setCurrentRole] = useState(0);

  const roles = [
    "Full Stack Developer",
    "React Developer",
    "Web Developer",
    "Problem Solver",
  ];

  useEffect(() => {
    let currentText = "";
    let charIndex = 0;
    let isDeleting = false;
    let roleIndex = 0;

    const typeEffect = () => {
      const currentRole = roles[roleIndex];

      if (!isDeleting) {
        currentText = currentRole.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentRole.length) {
          isDeleting = true;
          setTimeout(typeEffect, 2000);
          return;
        }
      } else {
        currentText = currentRole.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }

      setDisplayText(currentText);
      setTimeout(typeEffect, isDeleting ? 50 : 100);
    };

    typeEffect();
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/mohamedzamzam4",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/mohamed-zemzem-b64299349/",
      label: "LinkedIn",
    },
    { icon: Mail, href: "mailto:zamzemmohamed610@gmail.com", label: "Email" },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 pt-16 relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-primary/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse" />
        <div className="absolute w-96 h-96 bg-primary/5 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-1000" />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="mb-6 animate-fadeIn">
          <span className="inline-block px-6 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20">
            👋 Hello, I’m
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fadeIn delay-200">
          <span className="bg-gradient-to-r from-white via-primary to-white bg-clip-text text-transparent animate-gradient">
            Mohamed Zemzem
          </span>
        </h1>

        <div className="h-16 mb-8 animate-fadeIn delay-400">
          <p className="text-2xl md:text-3xl text-gray-400">
            I am a{" "}
            <span className="text-primary font-semibold">
              {displayText}
              <span className="animate-blink">|</span>
            </span>
          </p>
        </div>

        <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed animate-fadeIn delay-600">
          Computer Science student at{" "}
          <span className="text-white font-semibold">ISITCom Sousse</span>,
          passionate about modern web development. Specialized in{" "}
          <span className="text-white font-semibold">React</span>,{" "}
          <span className="text-white font-semibold">NestJS</span>, and{" "}
          <span className="text-white font-semibold">Full Stack</span>{" "}
          architectures.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fadeIn delay-800">
          <button
            onClick={() => scrollToSection("projects")}
            className="group px-8 py-4 bg-primary text-black font-semibold rounded-lg hover:bg-primary/90 transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-primary/20 flex items-center justify-center gap-2"
          >
            View My Projects
            <ChevronDown
              className="group-hover:translate-y-1 transition-transform"
              size={20}
            />
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <Mail size={20} />
            Contact Me
          </button>
          <a
            href="/CvF.pdf"
            download="cv_mohamed_zemzem.pdf"
            className="px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-lg hover:bg-white/5 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <Download size={20} />
            Download CV
          </a>
        </div>

        <div className="flex gap-4 justify-center animate-fadeIn delay-1000">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="p-4 border-2 border-white/10 rounded-lg hover:border-primary hover:bg-primary/10 transition-all transform hover:scale-110 hover:-translate-y-1 group"
            >
              <social.icon
                size={24}
                className="text-gray-400 group-hover:text-primary transition-colors"
              />
            </a>
          ))}
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-primary/50" />
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes blink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0;
          }
        }

        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
          opacity: 0;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-400 {
          animation-delay: 0.4s;
        }
        .delay-600 {
          animation-delay: 0.6s;
        }
        .delay-800 {
          animation-delay: 0.8s;
        }
        .delay-1000 {
          animation-delay: 1s;
        }

        .animate-blink {
          animation: blink 1s step-end infinite;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
