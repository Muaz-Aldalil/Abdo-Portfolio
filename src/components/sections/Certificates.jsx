/*
 * Certificates.jsx — Certifications Section
 *
 * Displays a grid of certification/achievement cards.
 * Uses static data from src/data/certificates.js.
 *
 * Where used: App.jsx — rendered as the fourth section after Projects
 * Calls: useInView hook, Card component
 *
 * States:
 *   - Local data only (no loading/error — sync import)
 *   - Empty state would show if data array is empty
 *
 * Ready for backend: Replace with fetch from certificateService.
 *   Each cert has: id, title, issuer, date, image, verificationUrl
 */

import { useInView } from '../../hooks/useInView';
import Card from '../ui/Card';
import certificates from '../../data/certificates';
import { formatDate } from '../../utils/helpers';

export default function Certificates() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  if (!certificates || certificates.length === 0) {
    return null; // No certificates to show — section is hidden
  }

  return (
    <section id="certificates" ref={ref} className="section-padding bg-slate-900/30">
      <div className="section-container">
        {/* === Section Header === */}
        <div
          className={`text-center mb-14 transition-all duration-700 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="section-heading">Certifications</h2>
          <p className="section-subheading mx-auto">
            Professional certifications that validate my expertise.
          </p>
        </div>

        {/* === Certificates Grid === */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={cert.id}
              className={`transition-all duration-600 ease-out ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <Card hover={false} className="text-center p-6 group">
                {/* === Certificate Icon/Image === */}
                <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary-500/10 border border-primary-500/20 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-primary-500/20">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={`${cert.title} badge`}
                      className="h-full w-full rounded-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <svg className="h-8 w-8 text-primary-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  )}
                </div>

                <h3 className="text-base font-display font-semibold text-slate-200 mb-1">
                  {cert.title}
                </h3>
                <p className="text-sm text-slate-400">{cert.issuer}</p>
                <p className="text-xs text-slate-500 mt-1">{formatDate(cert.date)}</p>

                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-xs font-medium text-primary-400 hover:text-primary-300 hover:scale-105 transition-all duration-200"
                    aria-label={`Verify ${cert.title} certificate`}
                  >
                    Verify &rarr;
                  </a>
                )}
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
