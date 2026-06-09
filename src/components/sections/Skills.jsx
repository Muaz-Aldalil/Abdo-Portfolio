/*
 * Skills.jsx — Skills & Expertise Section
 *
 * Displays skill categories with individual skills and proficiency bars.
 * Uses static data from src/data/skills.js.
 *
 * Where used: App.jsx — rendered as the second section after Hero
 * Calls: useInView hook for scroll-triggered animation
 *
 * States:
 *   - Loading: Skeleton placeholders (data is local, so no real loading)
 *   - Error: (not applicable for local data)
 *   - Empty: (not applicable — static data)
 *
 * Ready for backend: Import from skillsService.js when API is available.
 *   Shape expected: Array of { id, title, skills: [{ name, level }] }
 */

import { useState, useEffect } from 'react';
import { useInView } from '../../hooks/useInView';
import skillCategories from '../../data/skills';
import { cn } from '../../utils/helpers';

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const [animateBars, setAnimateBars] = useState(false);

  // === Trigger bar animation when section comes into view ===
  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => setAnimateBars(true), 300);
      return () => clearTimeout(timer);
    }
  }, [inView]);

  return (
    <section id="skills" ref={ref} className="section-padding bg-slate-900/30">
      <div className="section-container">
        {/* === Section Header === */}
        <div
          className={`text-center mb-16 transition-all duration-700 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="section-heading">Skills & Expertise</h2>
          <p className="section-subheading mx-auto">
            Technologies and tools I work with on a daily basis.
          </p>
        </div>

        {/* === Skills Grid === */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {skillCategories.map((category, index) => (
            <div
              key={category.id}
               className={`transition-all duration-700 ease-out ${
                 inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
               }`}
               style={{ transitionDelay: `${index * 150}ms` }}
            >
              <h3 className="text-lg font-display font-semibold text-slate-200 mb-5">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="group transition-all duration-200 hover:-translate-x-0.5">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm text-slate-300 transition-colors duration-200 group-hover:text-primary-400">{skill.name}</span>
                      <span className="text-xs text-slate-500 font-mono">{skill.level}/5</span>
                    </div>
                    {/* === Proficiency bar === */}
                    <div className="h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
                      <div
                        className={cn(
                          'h-full bg-gradient-to-r from-primary-600 to-primary-400 rounded-full transition-all duration-1000 ease-out',
                          animateBars ? 'opacity-100' : 'opacity-0'
                        )}
                        style={{
                          width: animateBars ? `${(skill.level / 5) * 100}%` : '0%',
                        }}
                        role="progressbar"
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={5}
                        aria-label={`${skill.name}: ${skill.level} out of 5`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
