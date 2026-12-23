import React from 'react';
import Image, { StaticImageData } from 'next/image';

import externLogo from '../../assets/externhq_logo.jpeg';
import UBLogo from '../../assets/UBLogo.png';
import TeslaLogo from '../../assets/TeslaLogo.png';
import CitiLogo from '../../assets/citiredesign.svg';

interface Role {
  title: string;
  period: string;
  responsibilities: React.ReactNode[];
}

// One employer can hold several roles (e.g. a promotion), newest first.
interface Employer {
  company: string;
  location?: string;
  logoUrl: StaticImageData | string;
  logoAlt: string;
  roles: Role[];
}

const em = 'text-primary font-medium';

const experiences: Employer[] = [
  {
    company: 'Citi Treasury Investment Support',
    location: 'Buffalo, NY',
    logoUrl: CitiLogo,
    logoAlt: 'Citi logo',
    roles: [
      {
        title: 'Trade Support Specialist (Technical Project Delivery & AI Automation)',
        period: 'Oct 2026 – Present',
        responsibilities: [
          'Built and deployed an AI skill, available across Citi Treasury, that converts HTML dashboard prototypes into Tableau workbooks so users without Tableau expertise can ship dashboards.',
          'Led adoption of a new adjustments control from the ground up across 4 teams and authored the approved control procedure.',
          'Present at internal AI forums on how business users can identify and build automation use cases.',
        ],
      },
      {
        title: 'Junior Project Analyst',
        period: 'Mar 2025 – Oct 2026',
        responsibilities: [
          "Primary technical contributor to the team's AI enablement group; built a process documentation reviewer used in 70+ reviews.",
          'Automated a 3+ hour daily regulatory reconciliation with an agentic AI workflow; presented to senior leadership.',
          'Led onboarding of trading-platform adjustment feeds through DEV, UAT and PROD in two phases, both on or ahead of deadline.',
          'Built a Python comparison of tens of thousands of loans across 10+ systems, eliminating days of manual analysis.',
          'Built a production Tableau dashboard consolidating three systems, saving 6+ hours monthly across 9 users.',
        ],
      },
    ],
  },
  {
    company: 'Beats by Dre (Extern)',
    logoUrl: externLogo,
    logoAlt: 'Extern logo',
    roles: [
      {
        title: 'Consumer Insights Data Analytics Extern',
        period: 'Jul 2024 – Sep 2024',
        responsibilities: [
          'Built a Gemini API and NLP pipeline analyzing 1,500+ customer reviews across 17 competitors, translating sentiment themes into product and marketing recommendations for non-technical stakeholders.',
        ],
      },
    ],
  },
  {
    company: 'University at Buffalo',
    logoUrl: UBLogo,
    logoAlt: 'University at Buffalo logo',
    roles: [
      {
        title: 'Tech Consultant',
        period: 'Feb 2022 – Jun 2024',
        responsibilities: [
          'Resolved 100+ weekly software and network issues.',
          'Onboarded and coached 8 new IT consultants, standardizing escalation and resolution workflows.',
        ],
      },
    ],
  },
  {
    company: 'Tesla',
    logoUrl: TeslaLogo,
    logoAlt: 'Tesla logo',
    roles: [
      {
        title: 'Data Annotation Specialist',
        period: 'Jul 2022 – Aug 2022',
        responsibilities: [
          <>Used an autopilot labeling interface to <span className={em}>train deep neural networks</span> by accurately labeling hundreds of images.</>,
          <>Coordinated with <span className={em}>computer vision engineers</span> to optimize labeling efficiency, <span className={em}>contributing interface-design feedback to 2 supervisors</span>.</>,
        ],
      },
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="bg-bg-elevated px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-[13px] font-medium uppercase tracking-[0.2em] text-tertiary">
            Career
          </p>
          <h2 className="headline text-4xl font-semibold text-primary sm:text-5xl">
            Experience
          </h2>
        </div>

        <div className="relative">
          {/* Timeline spine */}
          <div className="absolute left-[27px] top-2 bottom-2 w-px bg-line sm:left-[31px]" aria-hidden />

          <div className="space-y-12">
            {experiences.map((exp) => (
              <div key={exp.company} className="relative flex gap-5 sm:gap-7">
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-line bg-white shadow-card sm:h-16 sm:w-16">
                  <Image
                    src={exp.logoUrl}
                    alt={exp.logoAlt}
                    className="h-9 w-9 object-contain sm:h-11 sm:w-11"
                    width={44}
                    height={44}
                  />
                </div>

                <div className="min-w-0 flex-1 pb-2 pt-1">
                  <h3 className="text-lg font-semibold text-primary sm:text-xl">{exp.company}</h3>
                  {exp.location && (
                    <p className="mt-0.5 text-[13px] text-tertiary">{exp.location}</p>
                  )}

                  <div className="mt-4 space-y-8">
                    {exp.roles.map((role) => (
                      <div key={role.title}>
                        <h4 className="text-[15px] font-semibold text-primary sm:text-[17px]">
                          {role.title}
                        </h4>
                        <p className="mt-0.5 text-[13px] text-tertiary">{role.period}</p>

                        <ul className="mt-3 space-y-2.5">
                          {role.responsibilities.map((resp, idx) => (
                            <li
                              key={idx}
                              className="flex gap-3 text-[15px] leading-relaxed text-secondary"
                            >
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-line-strong"
                                aria-hidden
                              />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
