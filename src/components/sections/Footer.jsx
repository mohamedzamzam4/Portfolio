import React from "react";
import { Github, Linkedin, Twitter, Mail, Heart, ArrowUp } from "lucide-react";


const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const quickLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/mohamedzamzam4",
      label: "GitHub",
      color: "hover:text-white",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/mohamed-zemzem-b64299349/",
      label: "LinkedIn",
      color: "hover:text-blue-500",
    },
    {
      icon: Mail,
      href: "mailto:zamzemmohamed610@gmail.com",
      label: "Email",
      color: "hover:text-primary",
    },
  ];

  const services = [
    "Web Development",
    "Data Analytics",
    "AI Solutions",
    "UI/UX Design",
    "Consulting",
  ];

  return (
    <footer className="relative bg-black border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="absolute w-96 h-96 bg-primary/30 rounded-full blur-3xl -bottom-48 -left-48" />
        <div className="absolute w-96 h-96 bg-primary/30 rounded-full blur-3xl -bottom-48 -right-48" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Main Footer Content */}
        <div className="py-12 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div
              className="text-2xl font-bold mb-4 group cursor-pointer"
              onClick={scrollToTop}
            >
              <span className="text-primary group-hover:text-white transition-colors">
                MZ
              </span>
              <span className="text-white group-hover:text-primary transition-colors">
                .
              </span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Full Stack Developer & Data Analyst passionate about building
              innovative solutions and transforming ideas into reality.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`p-3 bg-white/5 border border-white/10 rounded-lg transition-all transform hover:scale-110 hover:-translate-y-1 hover:border-primary/50 group ${social.color}`}
                >
                  <social.icon
                    size={20}
                    className="text-gray-400 group-hover:text-current transition-colors"
                  />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-primary group-hover:w-4 transition-all" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li
                  key={index}
                  className="text-gray-400 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Get In Touch</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:zamzemmohamed610@gmail.com"
                  className="text-gray-400 hover:text-primary transition-colors flex items-center gap-3 group"
                >
                  <Mail size={18} className="text-primary" />
                  <span className="group-hover:translate-x-1 transition-transform">
                    zamzemmohamed610@gmail.com
                  </span>
                </a>
              </li>
              <li className="text-gray-400 flex items-center gap-3">
                <span className="text-primary">📍</span>
                Sousse, Tunisia
              </li>
              <li className="text-gray-400 flex items-center gap-3">
                <span className="text-primary">💼</span>
                Open to Opportunities
              </li>
            </ul>
            <div className="mt-6">
              {/* OPTION 1: CV dans le dossier public/ (RECOMMANDÉ) */}
              <a
                href="/CvF.pdf"
                download="CvF.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 text-primary border border-primary/30 rounded-lg hover:bg-primary hover:text-black transition-all transform hover:scale-105 text-sm font-semibold"
              >
                📄 Download CV
              </a>

             
            </div>
          </div>
        </div>

        <div className="border-t border-white/10" />

        <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-sm text-center md:text-left">
            © {currentYear} Mohamed Zemzem. All rights reserved.
            <span className="hidden md:inline"> | </span>
            <br className="md:hidden" />
            <span className="inline-flex items-center gap-1">
              Made with{" "}
              <Heart size={14} className="text-red-500 fill-red-500" /> in
              Tunisia
            </span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => scrollToSection("about")}
              className="text-gray-400 hover:text-primary transition-colors text-sm"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-gray-400 hover:text-primary transition-colors text-sm"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-4 bg-primary text-black rounded-full shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all transform hover:scale-110 hover:-translate-y-1 z-50 group"
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} className="group-hover:animate-bounce" />
      </button>
    </footer>
  );
};

export default Footer;