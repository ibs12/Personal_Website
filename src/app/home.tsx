import React from 'react';
import Image, { type StaticImageData } from 'next/image';
import type { IconType } from 'react-icons';
import profileImage from '../../assets/profileImage.png';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { IoMail } from 'react-icons/io5';
import { FiChevronRight, FiFileText, FiMapPin } from 'react-icons/fi';
import { SiAnthropic, SiFastapi, SiLangchain, SiOracle, SiPostgresql, SiTableau } from 'react-icons/si';
import { TbSql } from 'react-icons/tb';

import pythonImage from '../../assets/python.png';
import dockerImage from '../../assets/docker-mark-blue.png';
import gitImage from '../../assets/git.png';
import { SITE } from './site';

interface FeaturedProject {
  title: string;
  description: string;
  stack: string[];
  liveUrl: string | null;
  repoUrl: string | null;
}

// Lead projects, shown as bands directly under the hero.
const featuredProjects: FeaturedProject[] = [
  {
    title: 'Financial Research Agent',
    description:
      'An agentic AI system that turns live SEC filings into institutional-grade analyst briefs — six tools orchestrated in parallel through LangGraph, every figure cited to its primary source.',
    stack: ['LangGraph', 'Claude API', 'pgvector', 'RAG', 'FastAPI', 'Docker'],
    liveUrl: 'https://financial-research-agent-production-f534.up.railway.app/',
    repoUrl: 'https://github.com/ibs12/multi-tool-research-agent',
  },
  {
    title: 'Lumen: News Intelligence Agent',
    description:
      'Three-stage agentic pipeline (research, synthesize, grounded RAG chat). A Claude agent searches the live web across the political spectrum, then a structured-output stage returns a validated briefing with every source verified against actual search results.',
    stack: ['Python', 'FastAPI', 'Claude', 'RAG', 'React'],
    liveUrl: 'https://lumen-production-646c.up.railway.app/',
    repoUrl: 'https://github.com/ibs12/News-Analysis',
  },
];

// Logo grid: the tools I am hired for. `image` is a colour logo asset;
// `Icon` is a brand glyph (given a colour, or the text colour when omitted).
interface Technology {
  name: string;
  image?: StaticImageData;
  Icon?: IconType;
  color?: string;
}

const technologies: Technology[] = [
  { name: 'Python', image: pythonImage },
  { name: 'SQL', Icon: TbSql },
  { name: 'LangGraph', Icon: SiLangchain },
  { name: 'Claude API', Icon: SiAnthropic },
  { name: 'PostgreSQL / pgvector', Icon: SiPostgresql, color: '#4169E1' },
  { name: 'FastAPI', Icon: SiFastapi, color: '#009688' },
  { name: 'Docker', image: dockerImage },
  { name: 'Tableau', Icon: SiTableau, color: '#E97627' },
  { name: 'Oracle', Icon: SiOracle, color: '#F80000' },
  { name: 'Git', image: gitImage },
];

const otherTools = [
  'LangChain',
  'Pandas',
  'React',
  'Next.js',
  'Node.js',
  'JavaScript',
  'Tailwind',
  'MySQL',
];

const focusAreas = [
  {
    title: 'Applied AI',
    body: 'Designing agentic workflows and LLM-backed systems — prompt engineering, RAG, tool orchestration, and evaluation. I find where generative AI can replace manual work, then build it.',
  },
  {
    title: 'Engineering Delivery',
    body: 'Delivering enhancements to an enterprise trading platform: owning requirements through release, from new data feeds to controls, across DEV, UAT and PROD.',
  },
  {
    title: 'Data & Automation',
    body: 'Building Python pipelines and reporting that turn manual, hours-long processes into fast, reliable systems — reconciliation tooling, validation checks, and production dashboards.',
  },
];

const socials = [
  { href: SITE.github, label: 'GitHub', Icon: FaGithub },
  { href: SITE.linkedin, label: 'LinkedIn', Icon: FaLinkedin },
  { href: `mailto:${SITE.email}`, label: 'Email', Icon: IoMail },
];

// Apple-style inline chevron link: text underlines on hover, chevron nudges right.
function ChevronLink({
  href,
  children,
  external,
  light = false,
  label,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  light?: boolean;
  label?: string;
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      aria-label={label}
      className={`group inline-flex items-center text-[15px] font-medium sm:text-[17px] ${
        light ? 'text-white' : 'text-accent'
      }`}
    >
      <span className="underline-offset-[5px] group-hover:underline">{children}</span>
      <FiChevronRight
        className="ml-0.5 transition-transform duration-200 ease-apple group-hover:translate-x-0.5"
        size={18}
        aria-hidden
      />
    </a>
  );
}

function FeaturedBand({ project }: { project: FeaturedProject }) {
  const { title, description, stack, liveUrl, repoUrl } = project;
  return (
    <article
      className="on-accent relative overflow-hidden rounded-3xl px-6 py-10 text-center text-white shadow-card-hover sm:px-10 sm:py-12"
      style={{
        backgroundColor: '#0066cc',
        backgroundImage: 'linear-gradient(135deg, #0071e3 0%, #0066cc 42%, #5856d6 100%)',
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #ffffff, transparent 70%)' }}
      />
      <div className="relative mx-auto flex h-full max-w-2xl flex-col items-center">
        <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/90">
          Featured Project
        </p>
        <h2 className="headline text-balance text-3xl font-semibold sm:text-4xl">{title}</h2>
        <p className="mt-3 text-pretty text-[15px] leading-relaxed text-white/95 sm:text-base">
          {description}
        </p>

        <ul className="mt-5 flex flex-wrap justify-center gap-2">
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-white"
            >
              {tech}
            </li>
          ))}
        </ul>

        {(liveUrl || repoUrl) && (
          <div className="mt-auto flex flex-wrap items-center justify-center gap-x-7 gap-y-2 pt-6">
            {liveUrl && (
              <ChevronLink href={liveUrl} external light label={`${title}: live demo`}>
                Live demo
              </ChevronLink>
            )}
            {repoUrl && (
              <ChevronLink href={repoUrl} external light label={`${title}: view code`}>
                View code
              </ChevronLink>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

const Home = ({ hasResume = false }: { hasResume?: boolean }) => {

  return (
    <>
      {/* Hero */}
      <section
        id="about"
        className="relative flex flex-col items-center px-5 pb-10 pt-28 sm:px-8 sm:pb-14 sm:pt-32"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[70vh]"
          style={{
            background:
              'radial-gradient(60% 50% at 50% 0%, var(--accent-soft), transparent 70%)',
          }}
        />

        <div className="flex w-full max-w-3xl flex-col items-center text-center">
          <div className="relative mb-6 h-28 w-28 sm:h-32 sm:w-32">
            <Image
              src={profileImage}
              alt="Ibrahim Allahbukhsh"
              fill
              priority
              sizes="128px"
              className="rounded-full object-cover shadow-card ring-1 ring-line"
            />
          </div>

          <p className="mb-4 text-[13px] font-medium uppercase tracking-[0.2em] text-tertiary">
            AI Delivery · Automation · Technical Project Management
          </p>

          <h1 className="headline text-balance text-6xl font-semibold text-primary sm:text-7xl">
            Ibrahim Allahbukhsh
          </h1>

          <p className="mt-5 text-balance text-lg font-medium text-secondary sm:text-xl">
            Trade Support Specialist, Technical Project Delivery &amp; AI Automation, at{' '}
            <span className="text-primary">Citi Treasury</span>
          </p>

          <p className="mt-2 inline-flex items-center gap-1.5 text-[15px] text-tertiary">
            <FiMapPin size={14} aria-hidden />
            {SITE.location}
          </p>

          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-secondary sm:text-lg">
            I deliver technology projects on an enterprise trading platform at Citi Treasury and
            build the AI automation that replaces manual work: agentic workflows, Python tooling
            and production dashboards.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <ChevronLink href="#projects">View my work</ChevronLink>
            <ChevronLink href="#contact">Get in touch</ChevronLink>
            {hasResume && (
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent-solid px-5 py-2.5 text-[15px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-solid-hover"
              >
                <FiFileText size={16} aria-hidden />
                Resume
              </a>
            )}
          </div>

          <div className="mt-7 flex items-center gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card"
              >
                <Icon size={19} aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects + focus — merged into one section for a tighter rhythm */}
      <section
        id="projects"
        aria-label="Featured projects"
        className="bg-bg px-5 pb-14 pt-4 sm:px-8 sm:pb-20 sm:pt-6"
      >
        <div className="mx-auto flex max-w-content flex-col gap-14 sm:gap-20">
          <div className="grid gap-5 lg:grid-cols-2">
            {featuredProjects.map((project) => (
              <FeaturedBand key={project.title} project={project} />
            ))}
          </div>

          {/* What I work on */}
          <div>
            <div className="mb-10 text-center">
              <p className="mb-3 text-[13px] font-medium uppercase tracking-[0.2em] text-tertiary">
                Focus
              </p>
              <h2 className="headline text-4xl font-semibold text-primary sm:text-5xl">
                What I work on
              </h2>
            </div>

            <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
              {focusAreas.map(({ title, body }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-line bg-surface p-6 transition-all duration-300 ease-apple hover:-translate-y-1 hover:border-line-strong hover:shadow-card-hover"
                >
                  <h3 className="headline text-xl font-semibold text-primary sm:text-2xl">
                    {title}
                  </h3>
                  <p className="mt-3 text-pretty text-[15px] leading-relaxed text-secondary">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technologies — compact */}
      <section className="bg-bg-elevated px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-content">
          <div className="mb-10 text-center">
            <p className="mb-3 text-[13px] font-medium uppercase tracking-[0.2em] text-tertiary">
              Toolkit
            </p>
            <h2 className="headline text-4xl font-semibold text-primary sm:text-5xl">
              Technologies
            </h2>
          </div>

          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-5 sm:gap-3">
            {technologies.map(({ name, image, Icon, color }) => (
              <li
                key={name}
                className="group flex flex-col items-center gap-2.5 rounded-2xl border border-line bg-surface p-4 text-center transition-all duration-300 ease-apple hover:-translate-y-1 hover:border-line-strong hover:shadow-card-hover"
              >
                <div className="flex h-10 w-10 items-center justify-center transition-transform duration-300 ease-apple group-hover:scale-110 sm:h-12 sm:w-12">
                  {image ? (
                    <Image
                      src={image}
                      alt=""
                      sizes="48px"
                      className="h-full w-full object-contain"
                    />
                  ) : Icon ? (
                    <Icon
                      className="h-[85%] w-[85%] text-primary"
                      style={color ? { color } : undefined}
                      aria-hidden
                    />
                  ) : null}
                </div>
                <span className="text-[13px] font-medium text-secondary transition-colors group-hover:text-primary">
                  {name}
                </span>
              </li>
            ))}
          </ul>

          {/* Text-only row for supporting tools */}
          <ul className="mt-6 flex flex-wrap justify-center gap-2">
            {otherTools.map((tool) => (
              <li
                key={tool}
                className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-medium text-secondary transition-colors hover:border-line-strong hover:text-primary"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default Home;
