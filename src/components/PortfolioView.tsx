import { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, Phone, X } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../data/content';
import type { SiteContent } from '../hooks/useSiteContent';
import { ProjectArtwork } from './ProjectArtwork';

interface PortfolioViewProps {
  content: SiteContent;
  initialCategory?: ProjectCategory;
  onStartProject: (projectTitle: string) => void;
}

const CATEGORIES: { value: ProjectCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'seo', label: 'SEO' },
  { value: 'social', label: 'Social' },
  { value: 'ads', label: 'Paid Ads' },
];

export function PortfolioView({
  content,
  initialCategory = 'all',
  onStartProject,
}: PortfolioViewProps) {
  const { profile, projects, upcomingItems, processSteps } = content;
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>(initialCategory);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setPhotoFailed(false);
  }, [profile.photo]);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const visibleProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const initials = profile.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(-2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className="animate-view-in px-6 pb-20 pt-8 sm:px-12 lg:px-16">
      <div className="flex flex-col gap-8 border-b border-[#EAEAEA] pb-9 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
          {!profile.photo || photoFailed ? (
            <div
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-[#F2F2F2] font-display text-2xl font-bold text-[#0A0A0A]"
              aria-hidden="true"
            >
              {initials || 'DM'}
            </div>
          ) : (
            <img
              src={profile.photo}
              alt={`${profile.name}, ${profile.role}`}
              referrerPolicy="no-referrer"
              onError={() => setPhotoFailed(true)}
              className="h-28 w-24 shrink-0 rounded-2xl object-cover object-top shadow-xs sm:h-[116px] sm:w-[96px]"
            />
          )}

          <div className="min-w-0">
            <p className="text-[13px] font-medium text-[#6B6B6B]">{profile.role}</p>
            <h1 className="font-display mt-1 text-2xl font-extrabold tracking-[-0.025em] text-[#0A0A0A] sm:text-3xl [text-wrap:balance]">
              {profile.name}
            </h1>
            <p className="mt-2 max-w-[48ch] text-[15px] leading-relaxed text-[#4A4A4A]">
              {profile.portfolioBio}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13.5px] text-[#525252]">
              {profile.email ? (
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#737373]" strokeWidth={1.75} />
                  <span>{profile.email}</span>
                </a>
              ) : null}
              {profile.email && profile.phone ? (
                <span aria-hidden="true" className="hidden text-[#D4D4D4] sm:inline">
                  ·
                </span>
              ) : null}
              {profile.phone ? (
                <a
                  href={`tel:${profile.phone}`}
                  className="inline-flex tabular-nums items-center gap-1.5 transition-colors hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#737373]" strokeWidth={1.75} />
                  <span>{profile.phone}</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <div
          className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full bg-[#F3F3F3] p-1"
          role="tablist"
          aria-label="Filter marketing work"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.value;
            return (
              <button
                key={category.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category.value)}
                className={`whitespace-nowrap shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                  isActive
                    ? 'bg-white text-[#0A0A0A] shadow-xs'
                    : 'text-[#6B6B6B] hover:text-[#0A0A0A]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      {visibleProjects.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-[#D4D4D4] px-6 py-12 text-center text-[15px] text-[#737373]">
          No projects in this category yet. Add or edit projects from the Admin Panel.
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveProject(project)}
              className="group flex cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
            >
              <div className="flex aspect-[7/5] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F7F7F7] p-6 transition-colors duration-200 group-hover:bg-[#EFEFEF]">
                <ProjectArtwork
                  id={project.artworkId}
                  className="h-full w-full max-w-[220px] transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h2 className="font-display text-[19px] font-bold tracking-tight text-[#0A0A0A]">
                  {project.title}
                </h2>
                <span className="tabular-nums text-[13px] text-[#737373]">{project.year}</span>
              </div>

              <p className="mt-1 text-[14.5px] leading-snug text-[#525252]">{project.subtitle}</p>
              <p className="mt-2 text-[12.5px] text-[#8A8A8A]">
                {project.category === 'seo'
                  ? 'SEO'
                  : project.category.charAt(0).toUpperCase() + project.category.slice(1)}{' '}
                <span aria-hidden="true">·</span> {project.client}
              </p>
            </button>
          ))}
        </div>
      )}

      {/* Upcoming Work & Future Plans */}
      {upcomingItems.length > 0 ? (
        <section
          aria-labelledby="upcoming-plans-heading"
          className="mt-20 border-t border-[#EAEAEA] pt-16"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[13px] font-medium text-[#737373]">Future plans</p>
              <h2
                id="upcoming-plans-heading"
                className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#0A0A0A]"
              >
                What I&apos;m building next
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#525252]">
              Upcoming resources, playbooks, and workshops designed to support growing businesses.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {upcomingItems.map((item) => (
              <div key={item.id} className="border-t border-[#EAEAEA] pt-6">
                <div className="flex items-center justify-between gap-2 text-[12.5px] text-[#8A8A8A]">
                  <span className="tabular-nums font-medium">{item.number}.</span>
                  <span>{item.timeline}</span>
                </div>
                <h3 className="font-display mt-3 text-[20px] font-bold tracking-tight text-[#0A0A0A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#525252]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Process Summary */}
      {processSteps.length > 0 ? (
        <section
          aria-labelledby="portfolio-process-heading"
          className="mt-20 border-t border-[#EAEAEA] pt-16"
        >
          <p className="text-[13px] font-medium text-[#737373]">How campaigns come together</p>
          <h2
            id="portfolio-process-heading"
            className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#0A0A0A]"
          >
            Four-step workflow
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <div key={`${step.number}-${index}`} className="border-t border-[#EAEAEA] pt-5">
                <span className="tabular-nums text-[13px] font-medium text-[#8A8A8A]">
                  {step.number}.
                </span>
                <h3 className="font-display mt-2 text-[18px] font-bold tracking-tight text-[#0A0A0A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#525252]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Portfolio Closing CTA */}
      <section className="mt-20 rounded-[24px] bg-[#F7F7F7] px-6 py-12 text-center sm:px-12 sm:py-16">
        <p className="text-[13px] font-medium text-[#737373]">Work together</p>
        <h2 className="font-display mx-auto mt-2 max-w-lg text-2xl font-extrabold tracking-[-0.025em] text-[#0A0A0A] sm:text-3xl [text-wrap:balance]">
          Have a campaign or growth goal in mind?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#525252]">
          Let&apos;s talk about your website, social channels, or next launch.
        </p>
        <button
          type="button"
          onClick={() => onStartProject('a digital marketing campaign')}
          className="mt-7 inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-full border border-[#333333] bg-white px-9 py-2.5 text-[15px] font-medium text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
        >
          Say hey!
        </button>
      </section>

      {activeProject ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setActiveProject(null);
            }
          }}
        >
          <div className="animate-modal-in relative w-full max-w-[680px] overflow-hidden rounded-[24px] bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute right-5 top-5 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#525252] shadow-sm transition-colors hover:bg-[#F2F2F2] hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
            >
              <X className="h-4 w-4" strokeWidth={1.8} />
            </button>

            <div className="flex h-56 items-center justify-center bg-[#F6F6F6] p-8 sm:h-64">
              <ProjectArtwork id={activeProject.artworkId} className="h-full max-w-[260px]" />
            </div>

            <div className="p-8 sm:p-10">
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#737373]">
                <span>
                  {activeProject.category === 'seo'
                    ? 'SEO'
                    : activeProject.category.charAt(0).toUpperCase() +
                      activeProject.category.slice(1)}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeProject.year}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.client}</span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#0A0A0A]"
              >
                {activeProject.title}
              </h3>

              <p className="mt-4 text-[16px] leading-relaxed text-[#404040]">
                {activeProject.summary}
              </p>

              {activeProject.deliverables.length > 0 ? (
                <p className="mt-5 text-[13.5px] text-[#666666]">
                  <span className="font-medium text-[#0A0A0A]">Deliverables:</span>{' '}
                  {activeProject.deliverables.join(' · ')}
                </p>
              ) : null}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAEAEA] pt-6">
                <span className="text-[13.5px] text-[#737373]">{activeProject.role}</span>
                <button
                  type="button"
                  onClick={() => {
                    const title = activeProject.title;
                    setActiveProject(null);
                    onStartProject(title);
                  }}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#333333] bg-white px-7 py-2.5 text-[14.5px] font-medium text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  <span>Inquire about this</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
