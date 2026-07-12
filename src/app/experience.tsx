import React from 'react';
import Image, { StaticImageData } from 'next/image';

import externLogo from '../../assets/externhq_logo.jpeg';
import UBLogo from '../../assets/UBLogo.png';
import TeslaLogo from '../../assets/TeslaLogo.png';
import CitiLogo from '../../assets/citiredesign.svg';

interface ExperienceItem {
  company: string;
  role: string;
  logoUrl: StaticImageData | string;
  period: string;
  responsibilities: React.ReactNode[];
}

const em = 'text-primary font-medium';

const experiences: ExperienceItem[] = [
  {
    company: 'Citi',
    role: 'Summit Execution Junior Project Analyst',
    logoUrl: CitiLogo,
    period: 'March 2025 — Present',
    responsibilities: [
      <>Used <span className={em}>data analytics</span> to support various stages of projects.</>,
      <>Supported <span className={em}>user acceptance testing (UAT)</span> to validate that business changes were successfully developed.</>,
      <>Tracked general progress, risks, and issues on a daily basis.</>,
      <>Followed up with project participants to ensure action items from meetings were completed.</>,
    ],
  },
  {
    company: 'Extern',
    role: 'Beats by Dre Consumer Insights Data Analytics Extern',
    logoUrl: externLogo,
    period: 'Jul 2024 — Sep 2024',
    responsibilities: [
      <>Developed proficiency in <span className={em}>Python</span> and various <span className={em}>data science</span> libraries to perform <span className={em}>sentiment analysis</span> on <span className={em}>1500+ consumer reviews</span> across <span className={em}>17 competitor products</span>.</>,
      <>Applied <span className={em}>exploratory data analysis (EDA)</span> techniques to <span className={em}>uncover 6 underlying patterns</span> and trends in <span className={em}>large datasets</span>.</>,
      <>Utilized advanced <span className={em}>natural language processing</span> tools to interpret and summarize 1500+ consumer reviews.</>,
    ],
  },
  {
    company: 'University at Buffalo',
    role: 'IT Consultant',
    logoUrl: UBLogo,
    period: 'Feb 2022 — Jun 2024',
    responsibilities: [
      <><span className={em}>Resolved 100+ technical issues</span> weekly — including software and networking problems — ensuring swift and effective support.</>,
      <>Delivered a range of <span className={em}>IT services</span> such as diagnostics, malware removal, system resets, and reinstallation in both <span className={em}>Windows and Mac environments</span>.</>,
      <>Streamlined issue resolution through Remedy Force, <span className={em}>reducing average ticket response time by 30%</span> for students, faculty, and staff.</>,
      <>Created and improved <span className={em}>technical documentation</span> to enhance the efficiency of support procedures.</>,
    ],
  },
  {
    company: 'Tesla',
    role: 'Data Annotation Specialist',
    logoUrl: TeslaLogo,
    period: 'Jul 2022 — Aug 2022',
    responsibilities: [
      <>Used an autopilot labeling interface to <span className={em}>train deep neural networks</span> by accurately labeling hundreds of images.</>,
      <>Coordinated with <span className={em}>computer vision engineers</span> to optimize labeling efficiency, <span className={em}>contributing interface-design feedback to 2 supervisors</span>.</>,
      <>Deepened understanding of how labels drive learning algorithms, helping design a <span className={em}>98% accurate machine learning model</span>.</>,
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="bg-bg-elevated px-5 py-24 sm:px-8 sm:py-32">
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
            {experiences.map((exp, index) => (
              <div key={index} className="relative flex gap-5 sm:gap-7">
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-line bg-white shadow-card sm:h-16 sm:w-16">
                  <Image
                    src={exp.logoUrl}
                    alt={`${exp.company} logo`}
                    className="h-9 w-9 object-contain sm:h-11 sm:w-11"
                    width={44}
                    height={44}
                  />
                </div>

                <div className="flex-1 pb-2 pt-1">
                  <h3 className="text-lg font-semibold text-primary sm:text-xl">{exp.role}</h3>
                  <p className="mt-0.5 text-[15px] font-medium text-secondary">{exp.company}</p>
                  <p className="mt-0.5 text-[13px] text-tertiary">{exp.period}</p>

                  <ul className="mt-4 space-y-2.5">
                    {exp.responsibilities.map((resp, idx) => (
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
