import React, { useState } from "react";
import "./Contact.css";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  CheckCircle,
  AlertCircle,
  Briefcase,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "zamzemmohamed610@gmail.com",
      href: "mailto:zamzemmohamed610@gmail.com",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+216 53 854 688",
      href: "tel:+21653854688",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Sousse, Tunisia",
      href: "https://maps.google.com/?q=Sousse,Tunisia",
      color: "from-purple-500 to-pink-500",
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/mohamedzamzam4",
      color: "hover:text-white",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/in/mohamed-zemzem",
      color: "hover:text-blue-500",
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:zamzemmohamed610@gmail.com",
      color: "hover:text-primary",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setStatus({
        type: "success",
        message: "Message sent successfully! I will reply soon.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({
        type: "error",
        message: "Failed to send the message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute w-96 h-96 bg-primary/30 rounded-full blur-3xl top-0 right-0" />
        <div className="absolute w-96 h-96 bg-primary/30 rounded-full blur-3xl bottom-0 left-0" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Contact <span className="text-primary">Me</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Let’s talk!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">Let’s Stay Connected</h3>
              <p className="text-gray-400 leading-relaxed mb-8">
                I am currently looking for an internship from February 1st to
                June 31st
                <span className="text-primary font-semibold">
                  (Final Year Project Internship – February to May 2026)
                </span>{" "}
                in Full Stack Web Development.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  className="group flex items-center gap-4 p-5 bg-gradient-to-br from-white/5 to-transparent rounded-xl border border-white/10 hover:border-primary/50 transition-all hover:scale-105"
                >
                  <div
                    className={`p-4 bg-gradient-to-br ${info.color} rounded-lg`}
                  >
                    <info.icon size={24} className="text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">{info.label}</div>
                    <div className="text-white font-semibold">{info.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Follow Me</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-white/5 border border-white/10 rounded-lg hover:border-primary/50 transition-all"
                  >
                    <social.icon size={24} />
                  </a>
                ))}
              </div>
            </div>

            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-primary/20 to-transparent border border-primary/30 rounded-full">
              <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
              <span className="text-primary font-semibold">
                Available for Final Year Internship
              </span>
            </div>
          </div>

          {/* Form */}
          <div className="bg-gradient-to-br from-white/5 to-transparent p-8 rounded-2xl border border-white/10">
            <h3 className="text-2xl font-bold mb-6">Send Me a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="input"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                className="input"
              />

              <input
                type="text"
                name="subject"
                placeholder="Internship Opportunity"
                value={formData.subject}
                onChange={handleChange}
                required
                className="input"
              />

              <textarea
                name="message"
                rows={5}
                placeholder="Tell me about your project or opportunity..."
                value={formData.message}
                onChange={handleChange}
                required
                className="input resize-none"
              />

              {status.message && (
                <div
                  className={`flex items-center gap-3 p-4 rounded-lg ${
                    status.type === "success"
                      ? "bg-green-500/10 text-green-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle size={20} />
                  ) : (
                    <AlertCircle size={20} />
                  )}
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-black font-semibold rounded-lg"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 text-center">
          <Briefcase className="w-16 h-16 text-primary mx-auto mb-6" />
          <h3 className="text-3xl font-bold mb-4">
            Looking for a{" "}
            <span className="text-primary">Final Year Internship</span>
          </h3>
          <p className="text-gray-400 mb-8">
            Actively seeking a Full Stack PFE internship from
            <span className="text-primary font-semibold">
              {" "}
              February to May 2026
            </span>
            .
          </p>

          <div className="flex justify-center gap-4">
            <a
              href="CvF.pdf"
              download="Mohamed_Zemzem_CV.pdf"
              className="btn-primary"
            >
              Download My CV
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <Linkedin size={20} /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
