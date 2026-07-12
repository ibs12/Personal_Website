'use client';

import insightPoster from '../../assets/InsightPoster.png';
import hikeLogin from '../../assets/HikeLogin.png';
import hikeGallery from '../../assets/HikeGallery.png';
import newsMarket from '../../assets/Market.png';
import newsSearch from '../../assets/NewsSearchResult.png';
import newsHome from '../../assets/NewsHome.png';
import trekPoster from '../../assets/TrekPoster.png';
import buyTrade from '../../assets/BuyTrade.png';
import sellTrade from '../../assets/SellTrade.png';
import trade from '../../assets/Trade.png';
import personalDevelopmentThumbnail from '../../assets/Personal-Development-Thumbnail-Image.png';
import personalDevelopmentAction from '../../assets/Personal-Development-Action-Steps.png';

// Screen-recording clips (converted from heavy GIFs → MP4 for smooth, GPU-decoded playback)
const PERSONAL_DEV_VIDEO = '/media/personal-development.mp4';
const RATE_PROFESSOR_VIDEO = '/media/rate-professor-stats.mp4';
const RECOMMENDED_PROFESSORS_VIDEO = '/media/recommended-professors.mp4';

import Image from 'next/image';
import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  FaGithub,
  FaArrowLeft,
  FaArrowRight,
  FaTimes,
  FaExternalLinkAlt,
  FaRegImages,
} from 'react-icons/fa';

// Types
interface Media {
  type: 'image' | 'video';
  src: string;
}

interface Project {
  title: string;
  description: string;
  skills: string[];
  github: string;
  trello?: string;
  liveUrl?: string;
  media: Media[];
}

interface ProjectCardProps {
  project: Project;
  onMediaClick: (media: Media[]) => void;
}

interface ImageGalleryProps {
  media: Media[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onMediaClick }) => {
  const hasMedia = project.media.length > 0;
  const preview = hasMedia ? project.media[0] : null;

  return (
    <article className="group flex flex-col gap-6 rounded-3xl border border-line bg-surface p-6 transition-all duration-300 ease-apple hover:-translate-y-1 hover:border-line-strong hover:shadow-card-hover sm:p-8 md:flex-row md:items-center md:gap-10">
      <div className="flex-1">
        <h3 className="text-xl font-semibold tracking-tight text-primary sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-3 text-pretty text-[15px] leading-relaxed text-secondary">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs font-medium text-secondary"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-accent-hover"
            >
              <FaExternalLinkAlt size={11} />
              <span>Live Demo</span>
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[13px] font-medium text-secondary transition-colors hover:border-line-strong hover:text-primary"
            >
              <FaGithub size={15} />
              <span>Code</span>
            </a>
          )}
        </div>
      </div>

      {preview && (
        <button
          type="button"
          onClick={() => onMediaClick(project.media)}
          aria-label={`View ${project.title} gallery`}
          className="relative w-full shrink-0 overflow-hidden rounded-2xl border border-line md:w-72 lg:w-80"
        >
          <div className="aspect-[4/3] w-full">
            {preview.type === 'image' ? (
              <div
                className="h-full w-full bg-cover bg-center transition-transform duration-500 ease-apple group-hover:scale-[1.04]"
                style={{ backgroundImage: `url(${preview.src})` }}
              />
            ) : (
              <video
                src={preview.src}
                className="h-full w-full object-cover transition-transform duration-500 ease-apple group-hover:scale-[1.04]"
                muted
                autoPlay
                loop
                playsInline
              />
            )}
          </div>
          {project.media.length > 1 && (
            <span className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
              <FaRegImages size={11} />
              {project.media.length}
            </span>
          )}
        </button>
      )}
    </article>
  );
};

const ImageGallery: React.FC<ImageGalleryProps> = ({
  media,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  const current = media[currentIndex];

  const overlay = (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl animate-fade-in"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <FaTimes size={18} />
      </button>

      <div className="relative flex max-h-[85vh] max-w-5xl items-center" onClick={(e) => e.stopPropagation()}>
        {current.type === 'image' ? (
          <Image
            src={current.src}
            alt="Project media"
            width={1600}
            height={1200}
            className="max-h-[85vh] w-auto rounded-2xl object-contain shadow-2xl"
          />
        ) : (
          <video
            src={current.src}
            controls
            autoPlay
            muted
            loop
            playsInline
            className="max-h-[85vh] w-auto rounded-2xl object-contain shadow-2xl"
          />
        )}
      </div>

      {media.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Previous"
            className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
          >
            <FaArrowLeft size={18} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next"
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
          >
            <FaArrowRight size={18} />
          </button>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-md">
            {currentIndex + 1} / {media.length}
          </div>
        </>
      )}
    </div>
  );

  // Portal to <body> so the fixed overlay is viewport-relative — escaping any
  // transformed ancestor (e.g. the scroll-reveal wrapper) that would otherwise
  // become the containing block for position: fixed.
  if (typeof document === 'undefined') return null;
  return createPortal(overlay, document.body);
};

const Projects: React.FC = () => {
  const [selectedMedia, setSelectedMedia] = useState<Media[] | null>(null);
  const [currentMediaIndex, setCurrentMediaIndex] = useState<number>(0);

  const handleMediaClick = (media: Media[]): void => {
    setSelectedMedia(media);
    setCurrentMediaIndex(0);
  };

  const handleClose = (): void => {
    setSelectedMedia(null);
    setCurrentMediaIndex(0);
  };

  const handlePrev = useCallback((): void => {
    setCurrentMediaIndex((prev) =>
      prev === 0 ? (selectedMedia?.length ?? 1) - 1 : prev - 1
    );
  }, [selectedMedia]);

  const handleNext = useCallback((): void => {
    setCurrentMediaIndex((prev) =>
      prev === (selectedMedia?.length ?? 1) - 1 ? 0 : prev + 1
    );
  }, [selectedMedia]);

  const projects: Project[] = [
    {
      title: 'Financial Research Agent',
      description:
        'Agentic AI system that generates institutional-grade analyst briefs using live SEC filings, pgvector RAG, and multi-tool orchestration. Six tools run in parallel via LangGraph with primary-source citations — no fabricated figures.',
      skills: ['LangGraph', 'Claude API', 'pgvector', 'RAG', 'FastAPI', 'Docker'],
      github: 'https://github.com/ibs12/multi-tool-research-agent',
      liveUrl: 'https://financial-research-agent-production-f534.up.railway.app/app',
      media: [],
    },
    {
      title: 'Personal Development Video Analyzer',
      description:
        'Custom action extraction module integrating ASR transcription and NLP-based segmentation for video content analysis.',
      skills: ['React', 'JavaScript', 'Python', 'Flask', 'Gemini API', 'Prompt Engineering'],
      github: 'https://github.com/ibs12/Personal-Development-Video-Analyzer',
      media: [
        { type: 'video', src: PERSONAL_DEV_VIDEO },
        { type: 'image', src: personalDevelopmentThumbnail.src },
        { type: 'image', src: personalDevelopmentAction.src },
      ],
    },
    {
      title: 'Professor Recommender App',
      description:
        'Web application for college students to rate professors and receive recommendations based on their learning styles.',
      skills: ['React', 'JavaScript', 'MySQL', 'PHP'],
      github: 'https://github.com/ibs12/rate-professors-app',
      media: [
        { type: 'video', src: RATE_PROFESSOR_VIDEO },
        { type: 'image', src: insightPoster.src },
        { type: 'video', src: RECOMMENDED_PROFESSORS_VIDEO },
      ],
    },
    {
      title: 'Trek',
      description:
        'Social platform for hikers to share experiences and plan hiking trips with interactive galleries and trip planning features.',
      skills: ['React', 'JavaScript', 'Swagger'],
      github: 'https://github.com/ibs12/Hiking-Social-Media-App',
      media: [
        { type: 'image', src: hikeGallery.src },
        { type: 'image', src: hikeLogin.src },
        { type: 'image', src: trekPoster.src },
      ],
    },
    {
      title: 'News Analysis',
      description:
        'News analysis tool using NLP to detect biases and analyze sentiment in articles, helping users make informed decisions.',
      skills: ['React', 'JavaScript', 'Python', 'PostgreSQL', 'Flask'],
      github: 'https://github.com/ibs12/News-Analysis',
      media: [
        { type: 'image', src: newsMarket.src },
        { type: 'image', src: newsHome.src },
        { type: 'image', src: newsSearch.src },
      ],
    },
    {
      title: 'Stock Trade Recommendation',
      description:
        'Stock prediction app using reinforcement learning with a Deep Q-Network, achieving 12% ROI on real trades.',
      skills: ['Python', 'Reinforcement Learning', 'Deep Q-Network'],
      github: 'https://github.com/ibs12/Trade-Recommendation-App',
      media: [
        { type: 'image', src: buyTrade.src },
        { type: 'image', src: sellTrade.src },
        { type: 'image', src: trade.src },
      ],
    },
  ];

  return (
    <section id="projects" className="bg-bg px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-content">
        <div className="mb-14 text-center">
          <p className="mb-3 text-[13px] font-medium uppercase tracking-[0.2em] text-tertiary">
            Selected Work
          </p>
          <h2 className="headline text-4xl font-semibold text-primary sm:text-5xl">
            Projects
          </h2>
        </div>

        <div className="space-y-5">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} onMediaClick={handleMediaClick} />
          ))}
        </div>
      </div>

      {selectedMedia && (
        <ImageGallery
          media={selectedMedia}
          currentIndex={currentMediaIndex}
          onClose={handleClose}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </section>
  );
};

export default Projects;
