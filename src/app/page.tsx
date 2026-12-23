import fs from 'fs';
import path from 'path';
import Navbar from './navbar';
import Home from './home';
import Experience from './experience';
import { Recognition, Education } from './credentials';
import ProjectTypeB from './projectTypeB';
import Contact from './contact';
import Reveal from './reveal';

// The Resume button only renders once public/resume.pdf exists, so the site
// can never ship a link to a missing file.
const hasResume = fs.existsSync(path.join(process.cwd(), 'public', 'resume.pdf'));

export default function Page() {
  return (
    <div className="App min-h-screen bg-bg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary focus:shadow-card"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Home hasResume={hasResume} />
        <Reveal>
          <ProjectTypeB />
        </Reveal>
        <Reveal>
          <Experience />
        </Reveal>
        <Reveal>
          <Recognition />
        </Reveal>
        <Reveal>
          <Education />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
    </div>
  );
}
