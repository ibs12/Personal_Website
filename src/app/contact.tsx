import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { IoMail } from 'react-icons/io5';

import { SITE } from './site';

const socials = [
  { href: SITE.github, label: 'GitHub', Icon: FaGithub },
  { href: SITE.linkedin, label: 'LinkedIn', Icon: FaLinkedin },
  { href: `mailto:${SITE.email}`, label: 'Email', Icon: IoMail },
];

function Contact() {
  return (
    <section id="contact" className="bg-bg px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <p className="mb-3 text-[13px] font-medium uppercase tracking-[0.2em] text-tertiary">
          Get in touch
        </p>
        <h2 className="headline text-balance text-4xl font-semibold text-primary sm:text-6xl">
          Let&rsquo;s build something.
        </h2>
        <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-secondary">
          Open to new opportunities and collaborations. The fastest way to reach me is by email.
        </p>

        <a
          href={`mailto:${SITE.email}`}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent-solid px-6 py-3 text-[15px] font-medium text-white transition-all duration-200 hover:bg-accent-solid-hover hover:-translate-y-0.5"
        >
          <IoMail size={18} aria-hidden />
          Say hello
        </a>

        <div className="mt-10 flex items-center gap-3">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={label}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card"
            >
              <Icon size={20} aria-hidden />
            </a>
          ))}
        </div>
      </div>

      <footer className="mx-auto mt-24 max-w-content border-t border-line pt-8 text-center">
        <p className="text-[13px] text-tertiary">
          © {new Date().getFullYear()} {SITE.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
      </footer>
    </section>
  );
}

export default Contact;
