/*
 * About.jsx — About Section
 *
 * Professional background, career journey, and technical expertise.
 * Builds trust with visitors by showing the developer's story.
 *
 * Where used: App.jsx — rendered as the second section after Hero
 * Calls: useInView hook for scroll animation
 *
 * States: stateless — all content is static markup
 *
 * Ready for backend: Content can be fetched from /api/profile endpoint.
 */

import { useInView } from '../../hooks/useInView';

const expertise = [
  {
    title: 'Frontend Development',
    description:
      'Building responsive, accessible interfaces with React, Next.js, and Tailwind CSS. Focused on performance, Core Web Vitals, and clean component architecture.',
    icon: 'FE',
  },
  {
    title: 'Backend Development',
    description:
      'Designing RESTful APIs and server-side logic with Node.js, Express, and PostgreSQL. Experienced with authentication, caching, and microservices patterns.',
    icon: 'BE',
  },
  {
    title: 'API Development',
    description:
      'Creating well-documented, versioned APIs with proper error handling, rate limiting, and input validation. OpenAPI/Swagger documentation included.',
    icon: 'AP',
  },
  {
    title: 'Database Design',
    description:
      'Schema design, query optimization, and data modeling for PostgreSQL and MongoDB. Experience with Redis for caching and real-time data.',
    icon: 'DB',
  },
];

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section id="about" ref={ref} className="section-padding">
      <div className="section-container">
        {/* === Section Header === */}
        <div
          className={`text-center mb-14 transition-all duration-700 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="section-heading">About Me</h2>
          <p className="section-subheading mx-auto">
            A quick look at who I am and what I do.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* === Profile / Story === */}
          <div
            className={`transition-all duration-700 ease-out delay-100 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="aspect-square max-w-sm mx-auto lg:mx-0 rounded-2xl bg-gradient-to-br from-primary-600/20 to-indigo-600/20 border border-primary-500/20 flex items-center justify-center">
              <span className="text-6xl font-display font-bold text-primary-400/60">
                A
              </span>
            </div>
          </div>

          {/* === Bio === */}
          <div
            className={`space-y-5 transition-all duration-700 ease-out delay-200 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-slate-300 leading-relaxed text-lg">
              I'm a full-stack developer with a passion for building modern,
              performant web applications. I specialize in React, Node.js, and
              PostgreSQL, and I care deeply about clean code, great UX, and
              accessibility.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Over the years, I've worked on everything from e-commerce
              platforms to analytics dashboards. I enjoy solving complex
              problems and turning them into simple, elegant solutions.
            </p>
            <p className="text-slate-400 leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies,
              writing technical articles, or contributing to open-source
              projects. I believe in continuous learning and sharing knowledge
              with the community.
            </p>

            {/* === Quick stats === */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { value: '5+', label: 'Years Experience' },
                { value: '30+', label: 'Projects Delivered' },
                { value: '15+', label: 'Technologies' },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-3 rounded-lg bg-slate-800/30 border border-slate-700/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800/50 hover:border-slate-600/50">
                  <div className="text-2xl font-display font-bold text-primary-400">{stat.value}</div>
                  <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* === Expertise Cards === */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-16">
          {expertise.map((item, index) => (
            <div
              key={item.title}
              className={`p-5 rounded-xl bg-slate-800/30 border border-slate-700/30 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-primary-500/20 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${(index + 3) * 100}ms` }}
            >
              <div className="h-10 w-10 rounded-lg bg-primary-500/10 flex items-center justify-center mb-4">
                <span className="text-xs font-bold font-mono text-primary-400">{item.icon}</span>
              </div>
              <h3 className="text-base font-display font-semibold text-slate-200 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
