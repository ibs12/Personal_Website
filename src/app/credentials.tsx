import React from 'react';

interface Entry {
  title: string;
  meta: string;
  body?: string;
}

const recognition: Entry[] = [
  {
    title: '"AI Champion", Delivers with Pride award',
    meta: 'Citi · 2026',
    body: 'Recognized by senior leadership for AI innovation and leadership across Treasury.',
  },
  {
    title: 'Delivers with Pride award',
    meta: 'Citi · 2025',
    body: 'Automation of data-quality reviews for a loan hedge program.',
  },
];

const education: Entry[] = [
  {
    title: 'B.S. in Computer Science',
    meta: 'University at Buffalo · Dec 2024',
  },
  {
    title: 'Applications of AI Engineering',
    meta: 'CodePath × Anthropic · Jun – Aug 2026',
  },
];

function EntrySection({
  id,
  eyebrow,
  heading,
  entries,
  elevated,
}: {
  id: string;
  eyebrow: string;
  heading: string;
  entries: Entry[];
  elevated?: boolean;
}) {
  return (
    <section
      id={id}
      className={`${elevated ? 'bg-bg-elevated' : 'bg-bg'} px-5 py-16 sm:px-8 sm:py-24`}
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-[13px] font-medium uppercase tracking-[0.2em] text-tertiary">
            {eyebrow}
          </p>
          <h2 className="headline text-4xl font-semibold text-primary sm:text-5xl">{heading}</h2>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {entries.map(({ title, meta, body }) => (
            <li
              key={title}
              className="rounded-2xl border border-line bg-surface p-6 transition-all duration-300 ease-apple hover:-translate-y-1 hover:border-line-strong hover:shadow-card-hover"
            >
              <h3 className="text-lg font-semibold tracking-tight text-primary sm:text-xl">
                {title}
              </h3>
              <p className="mt-1 text-[13px] text-tertiary">{meta}</p>
              {body && (
                <p className="mt-3 text-pretty text-[15px] leading-relaxed text-secondary">
                  {body}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Recognition() {
  return (
    <EntrySection id="recognition" eyebrow="Awards" heading="Recognition" entries={recognition} />
  );
}

export function Education() {
  return (
    <EntrySection
      id="education"
      eyebrow="Background"
      heading="Education"
      entries={education}
      elevated
    />
  );
}
