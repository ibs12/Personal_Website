import React from 'react';
import Image from 'next/image';
import profileImage from '../../assets/profileImage.png';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { IoMail } from 'react-icons/io5';
import { FiChevronRight } from 'react-icons/fi';

import pythonImage from '../../assets/python.png';
import cssImage from '../../assets/css.png';
import HTMLImage from '../../assets/html.png';
import JSImage from '../../assets/JavaScript.png';
import reactImage from '../../assets/react.png';
import nodeImage from '../../assets/node-js.png';
import dockerImage from '../../assets/docker-mark-blue.png';
import gitImage from '../../assets/git.png';
import mySQLImage from '../../assets/mySQL.png';
import nextJSImage from '../../assets/nextjs-icon-light-background.png';
import pandasImage from '../../assets/pandas_mark.svg';
import tailWindsImage from '../../assets/tailwindcssLogo.svg';

const FINANCIAL_AGENT_LIVE =
  'https://financial-research-agent-production-f534.up.railway.app/app';
const FINANCIAL_AGENT_REPO = 'https://github.com/ibs12/multi-tool-research-agent';
const FINANCIAL_AGENT_STACK = ['LangGraph', 'Claude API', 'pgvector', 'RAG', 'FastAPI', 'Docker'];

const technologies = [
  { name: 'Python', image: pythonImage.src },
  { name: 'JavaScript', image: JSImage.src },
  { name: 'React', image: reactImage.src },
  { name: 'Next.js', image: nextJSImage.src },
  { name: 'Node.js', image: nodeImage.src },
  { name: 'HTML', image: HTMLImage.src },
  { name: 'CSS', image: cssImage.src },
  { name: 'Tailwind', image: tailWindsImage.src },
  { name: 'Pandas', image: pandasImage.src },
  { name: 'MySQL', image: mySQLImage.src },
  { name: 'Docker', image: dockerImage.src },
  { name: 'Git', image: gitImage.src },
];

const otherTools = [
  'LangGraph',
  'LangChain',
  'Claude API',
  'FastAPI',
  'PostgreSQL',
  'pgvector',
  'Oracle',
  'SQL',
  'Tableau',
];

// What I actually do — grounded in real work, no fluff.
const focusAreas = [
  {
    title: 'Applied AI',
    body: 'Designing agentic workflows and LLM-backed systems — prompt engineering, RAG, tool orchestration, and evaluation. I advise leadership on where generative AI can replace manual work, then help build it.',
  },
  {
    title: 'Engineering Delivery',
    body: 'Leading a software team enhancing an enterprise trading platform — owning requirements through delivery, from UI changes to new data feeds shipping across DEV, UAT, and PROD.',
  },
  {
    title: 'Data & Automation',
    body: 'Building Python pipelines and reporting that turn manual, hours-long processes into fast, reliable systems — reconciliation tooling, validation checks, and production dashboards.',
  },
];

const socials = [
  { href: 'https://github.com/ibs12', label: 'GitHub', Icon: FaGithub },
  { href: 'https://www.linkedin.com/in/iallahbu/', label: 'LinkedIn', Icon: FaLinkedin },
  { href: 'mailto:ibrahimallahb@gmail.com', label: 'Email', Icon: IoMail },
];

// Apple-style inline chevron link: text underlines on hover, chevron nudges right.
function ChevronLink({
  href,
  children,
  external,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  light?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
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

const Home = () => {
  return (
    <>
      {/* Hero */}
      <section
        id="about"
        className="relative flex min-h-screen flex-col items-center justify-center px-5 pb-24 pt-32 sm:px-8"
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
          <div className="relative mb-8 h-32 w-32 sm:h-36 sm:w-36">
            <Image
              src={profileImage}
              alt="Ibrahim Allahbukhsh"
              fill
              priority
              sizes="144px"
              className="rounded-full object-cover shadow-card ring-1 ring-line"
            />
          </div>

          <p className="mb-4 text-[13px] font-medium uppercase tracking-[0.2em] text-tertiary">
            AI Engineering · Technical Program Management
          </p>

          <h1 className="headline text-balance text-6xl font-semibold text-primary sm:text-7xl">
            Ibrahim Allahbukhsh
          </h1>

          <p className="mt-5 text-xl font-medium text-secondary sm:text-2xl">
            Junior Project Analyst at <span className="text-primary">Citi Treasury</span>
          </p>

          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-secondary sm:text-lg">
            I build AI systems and lead the teams that ship them. At Citi I manage software
            delivery on an enterprise trading platform and advise leadership on where generative
            AI can replace manual work — then build the tooling to prove it out.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <ChevronLink href="#projects">View my work</ChevronLink>
            <ChevronLink href="#contact">Get in touch</ChevronLink>
          </div>

          <div className="mt-9 flex items-center gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card"
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured project + focus — merged into one section for a tighter rhythm */}
      <section className="bg-bg px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-content flex-col gap-14 sm:gap-20">
          {/* Featured project band */}
          <div
            className="relative overflow-hidden rounded-3xl px-6 py-10 text-center text-white shadow-card-hover sm:px-12 sm:py-14"
            style={{
              backgroundImage: 'linear-gradient(135deg, #0a84ff 0%, #0071e3 42%, #5e5ce6 100%)',
            }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
              style={{ background: 'radial-gradient(circle, #ffffff, transparent 70%)' }}
            />
            <div className="relative mx-auto flex max-w-2xl flex-col items-center">
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/70">
                Featured Project
              </p>
              <h2 className="headline text-3xl font-semibold sm:text-4xl lg:text-5xl">
                Financial Research Agent
              </h2>
              <p className="mt-3 text-pretty text-[15px] leading-relaxed text-white/85 sm:text-base">
                An agentic AI system that turns live SEC filings into institutional-grade analyst
                briefs — six tools orchestrated in parallel through LangGraph, every figure cited to
                its primary source.
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {FINANCIAL_AGENT_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
                <ChevronLink href={FINANCIAL_AGENT_LIVE} external light>
                  Live demo
                </ChevronLink>
                <ChevronLink href={FINANCIAL_AGENT_REPO} external light>
                  View code
                </ChevronLink>
              </div>
            </div>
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

          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6">
            {technologies.map((skill) => (
              <div
                key={skill.name}
                className="group flex flex-col items-center gap-2.5 rounded-2xl border border-line bg-surface p-4 transition-all duration-300 ease-apple hover:-translate-y-1 hover:border-line-strong hover:shadow-card-hover"
              >
                <div className="relative h-10 w-10 sm:h-12 sm:w-12">
                  <div
                    className="h-full w-full bg-contain bg-center bg-no-repeat transition-transform duration-300 ease-apple group-hover:scale-110"
                    style={{ backgroundImage: `url(${skill.image})` }}
                  />
                </div>
                <span className="text-[13px] font-medium text-secondary transition-colors group-hover:text-primary">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>

          {/* Text-only row for tools without logo assets */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {otherTools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-medium text-secondary transition-colors hover:border-line-strong hover:text-primary"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
