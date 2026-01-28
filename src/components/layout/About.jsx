import React from 'react';
import { Code, Database, Brain, Rocket, Award, Users, BookOpen, Trophy } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Code, label: 'Completed Projects', value: '8+' },
    { icon: Award, label: 'Years of Study', value: '4+' },
    { icon: Users, label: 'Scout Experience', value: '5+' },
    { icon: Trophy, label: 'Certifications', value: '1' }
  ];

  const highlights = [
    {
      icon: Code,
      title: 'Full Stack Development',
      description: 'Building modern web applications using React, NestJS, and relational/NoSQL databases.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Database,
      title: 'Backend Architectures',
      description: 'Designing secure REST APIs with Spring Boot, NestJS, and database management (MySQL/PostgreSQL/MongoDB).',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Brain,
      title: 'Leadership & Collaboration',
      description: 'Scout leader since 2020 with experience in team management, activity organization, and leadership development.',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute w-72 h-72 bg-primary/20 rounded-full blur-3xl top-0 right-0" />
        <div className="absolute w-72 h-72 bg-primary/20 rounded-full blur-3xl bottom-0 left-0" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Passionate student and motivated developer, seeking opportunities to grow
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-primary/10 to-transparent p-8 rounded-2xl border border-primary/20">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary/50 rounded-full flex items-center justify-center text-black text-3xl font-bold">
                  MZ
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-1">Mohamed Zemzem</h3>
                  <p className="text-primary text-lg">Full Stack Developer</p>
                </div>
              </div>

              <div className="space-y-3 text-gray-300">
                <div className="flex items-center gap-3">
                  <span className="text-primary">📍</span>
                  <span>Sousse, Tunisia</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-primary">🎓</span>
                  <span>Bachelor’s Degree in Computer Science – ISITCom</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-primary">💼</span>
                  <span>Looking for Graduation Internship (Feb – May 2026)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-primary">📧</span>
                  <span>zamzemmohamed610@gmail.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-primary">📱</span>
                  <span>+216 53 854 688</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-black/50 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:border-primary/50 transition-all group"
                >
                  <stat.icon className="text-primary mb-3 group-hover:scale-110 transition-transform" size={32} />
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div className="prose prose-invert">
              <h3 className="text-2xl font-bold text-white mb-4">
                Hello! 👋
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                I’m <span className="text-primary font-semibold">Mohamed Zemzem</span>, a Computer Science student at 
                <span className="text-white font-semibold"> ISITCom Sousse</span>. 
                Passionate about modern and innovative web development, I have gained solid experience in 
                <span className="text-primary font-semibold"> React frontend</span> and 
                <span className="text-primary font-semibold"> full-stack architectures</span>.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                Throughout my studies and internships, I have developed skills in 
                <span className="text-white font-semibold"> Spring Boot</span>, 
                <span className="text-white font-semibold"> Angular</span>, 
                <span className="text-white font-semibold"> NestJS</span>, and multiple databases 
                (MySQL, PostgreSQL, MongoDB). My experience includes building dynamic interfaces, integrating REST APIs,
                and designing modular architectures.
              </p>
              <p className="text-gray-300 leading-relaxed mb-6">
                Highly motivated and determined, I am currently looking for a 
                <span className="text-primary font-semibold"> graduation internship from February to the end of May</span> 
                to strengthen my professional skills and contribute to innovative projects.
              </p>
            </div>

            {/* Education */}
            <div className="bg-gradient-to-br from-white/5 to-transparent p-6 rounded-xl border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="text-primary" size={24} />
                <h4 className="text-xl font-bold">Education</h4>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="font-semibold text-white">Bachelor’s Degree in Computer Science</div>
                  <div className="text-sm text-gray-400">ISITCom, Sousse</div>
                  <div className="text-xs text-primary">2023 – Present</div>
                </div>
                <div>
                  <div className="font-semibold text-white">High School Diploma in Computer Science</div>
                  <div className="text-sm text-gray-400">Jemmel High School</div>
                  <div className="text-xs text-primary">2023</div>
                </div>
              </div>
            </div>

            {/* CV */}
            <a
              href="/CvF.pdf"
              download="Mohamed_Zemzem_CV.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-black font-semibold rounded-lg hover:bg-primary/90 transition-all transform hover:scale-105"
            >
              <Award size={20} />
              Download My CV
            </a>
          </div>
        </div>

        {/* What I Do */}
        <div className="space-y-6">
          <h3 className="text-3xl font-bold text-center mb-8">
            What I <span className="text-primary">Do</span>
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="group relative bg-black/50 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-primary/50 transition-all hover:scale-105"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${highlight.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity`} />

                <div className="relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-br ${highlight.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <highlight.icon size={32} className="text-white" />
                  </div>

                  <h4 className="text-xl font-bold mb-3 text-white">
                    {highlight.title}
                  </h4>

                  <p className="text-gray-400 leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certification & Engagement */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-primary/10 to-transparent p-6 rounded-2xl border border-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <Trophy className="text-primary" size={28} />
              <h4 className="text-xl font-bold">Certification</h4>
            </div>
            <div>
              <div className="font-semibold text-white mb-1">Front-End React Developer</div>
              <div className="text-sm text-gray-400">GoMyCode – 2024</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/10 to-transparent p-6 rounded-2xl border border-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <Users className="text-primary" size={28} />
              <h4 className="text-xl font-bold">Community Engagement</h4>
            </div>
            <div>
              <div className="font-semibold text-white mb-1">Scout Leader</div>
              <div className="text-sm text-gray-400">Tunisian Scouts – Since 2020</div>
              <div className="text-xs text-gray-500 mt-2">
                Mentoring, group leadership, and community activity organization
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
