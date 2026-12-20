import { useState } from 'react';
import { ArrowRight, Mail, Minus, Phone, Plus } from 'lucide-react';
import type { SiteContent } from '../hooks/useSiteContent';
import { ProjectArtwork } from './ProjectArtwork';

interface AboutSectionsProps {
  content: SiteContent;
  onOpenPortfolio: () => void;
  onOpenContact: (subject?: string) => void;
}

export function AboutSections({ content, onOpenPortfolio, onOpenContact }: AboutSectionsProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const { profile, services, projects, processSteps, toolGroups, futurePlans, faqs } = content;
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="w-full">
      {/* Services / Capabilities */}
      {services.length > 0 ? (
        <section
          aria-labelledby="services-heading"
          className="border-t border-[#EAEAEA] px-6 py-16 sm:px-12 sm:py-20 lg:px-16"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[13px] font-medium text-[#737373]">What I do</p>
              <h2
                id="services-heading"
                className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#0A0A0A] sm:text-4xl"
              >
                Core services
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#525252]">
              Focused digital marketing support built around clear messaging, steady organic reach,
              and practical results.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2">
            {services.map((service, index) => (
              <div key={`${service.number}-${index}`} className="border-t border-[#EAEAEA] pt-6">
                <span className="tabular-nums text-[13px] font-medium text-[#8A8A8A]">
                  {service.number}.
                </span>
                <h3 className="font-display mt-2 text-[22px] font-bold tracking-[-0.02em] text-[#0A0A0A]">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-[46ch] text-[15.5px] leading-[1.68] text-[#4A4A4A]">
                  {service.description}
                </p>
                {service.scope ? (
                  <p className="mt-4 text-[13px] text-[#737373]">{service.scope}</p>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Featured Portfolio Preview */}
      {featuredProjects.length > 0 ? (
        <section
          aria-labelledby="featured-work-heading"
          className="border-t border-[#EAEAEA] bg-[#FAFAFA] px-6 py-16 sm:px-12 sm:py-20 lg:px-16"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[13px] font-medium text-[#737373]">Selected work</p>
              <h2
                id="featured-work-heading"
                className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#0A0A0A] sm:text-4xl"
              >
                Recent campaigns
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenPortfolio}
              className="inline-flex w-fit cursor-pointer items-center gap-2 text-[14.5px] font-medium text-[#0A0A0A] underline decoration-[#CFCFCF] underline-offset-4 transition-colors hover:decoration-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
            >
              <span>Explore full portfolio</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={onOpenPortfolio}
                className="group flex cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
              >
                <div className="flex aspect-[7/5] w-full items-center justify-center rounded-2xl bg-white p-6 transition-colors duration-200 group-hover:bg-[#F1F1F1]">
                  <ProjectArtwork
                    id={project.artworkId}
                    className="h-full w-full max-w-[200px] transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-[18px] font-bold tracking-tight text-[#0A0A0A]">
                    {project.title}
                  </h3>
                  <span className="tabular-nums text-[13px] text-[#737373]">{project.year}</span>
                </div>
                <p className="mt-1 text-[14.5px] leading-snug text-[#525252]">{project.subtitle}</p>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {/* Working Process */}
      {processSteps.length > 0 ? (
        <section
          aria-labelledby="process-heading"
          className="border-t border-[#EAEAEA] px-6 py-16 sm:px-12 sm:py-20 lg:px-16"
        >
          <div>
            <p className="text-[13px] font-medium text-[#737373]">Workflow</p>
            <h2
              id="process-heading"
              className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#0A0A0A] sm:text-4xl"
            >
              How I work
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <div key={`${step.number}-${index}`} className="border-t border-[#EAEAEA] pt-5">
                <span className="tabular-nums text-[13px] font-medium text-[#8A8A8A]">
                  {step.number}.
                </span>
                <h3 className="font-display mt-2 text-[19px] font-bold tracking-tight text-[#0A0A0A]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#525252]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Platforms & Tools */}
      {toolGroups.length > 0 ? (
        <section
          aria-labelledby="tools-heading"
          className="border-t border-[#EAEAEA] px-6 py-16 sm:px-12 sm:py-20 lg:px-16"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <p className="text-[13px] font-medium text-[#737373]">Toolkit</p>
              <h2
                id="tools-heading"
                className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#0A0A0A]"
              >
                Channels &amp; tools
              </h2>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#525252]">
                The everyday platforms I use to plan campaigns, publish content, and review audience
                growth.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {toolGroups.map((group, index) => (
                <div key={`${group.category}-${index}`} className="border-t border-[#EAEAEA] pt-5">
                  <h3 className="text-[14px] font-semibold text-[#0A0A0A]">{group.category}</h3>
                  <ul className="mt-3.5 space-y-2 text-[14.5px] text-[#525252]">
                    {group.items.map((item, itemIdx) => (
                      <li key={`${item}-${itemIdx}`}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Future Plans & Roadmap */}
      {futurePlans.length > 0 ? (
        <section
          id="future-plans"
          aria-labelledby="future-plans-heading"
          className="border-t border-[#EAEAEA] bg-[#FAFAFA] px-6 py-16 sm:px-12 sm:py-20 lg:px-16"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[13px] font-medium text-[#737373]">Looking ahead</p>
              <h2
                id="future-plans-heading"
                className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#0A0A0A] sm:text-4xl"
              >
                Future plans &amp; roadmap
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#525252]">
              Where my digital marketing practice is headed next—from deeper client systems to
              shared learning resources.
            </p>
          </div>

          <div className="mt-12 divide-y divide-[#E4E4E4] border-y border-[#E4E4E4]">
            {futurePlans.map((plan, index) => (
              <div
                key={`${plan.horizon}-${index}`}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-[160px_1fr] md:gap-10 md:py-10"
              >
                <div>
                  <p className="font-display tabular-nums text-2xl font-extrabold tracking-tight text-[#0A0A0A]">
                    {plan.horizon}
                  </p>
                  <p className="mt-1 text-[13px] text-[#737373]">{plan.label}</p>
                </div>
                <div>
                  <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[#0A0A0A]">
                    {plan.title}
                  </h3>
                  <p className="mt-2.5 max-w-[62ch] text-[15.5px] leading-[1.68] text-[#4A4A4A]">
                    {plan.description}
                  </p>
                  {plan.focus.length > 0 ? (
                    <p className="mt-3.5 text-[13px] text-[#737373]">{plan.focus.join(' · ')}</p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* FAQ Section */}
      {faqs.length > 0 ? (
        <section
          aria-labelledby="faq-heading"
          className="border-t border-[#EAEAEA] px-6 py-16 sm:px-12 sm:py-20 lg:px-16"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.8fr]">
            <div>
              <p className="text-[13px] font-medium text-[#737373]">Good to know</p>
              <h2
                id="faq-heading"
                className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#0A0A0A]"
              >
                Common questions
              </h2>
              <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-[#525252]">
                A few quick answers before we start a conversation about your brand.
              </p>
            </div>

            <div className="divide-y divide-[#EAEAEA] border-y border-[#EAEAEA]">
              {faqs.map((item, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={`${item.question}-${index}`}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                    >
                      <span className="font-display text-[17px] font-bold tracking-tight text-[#0A0A0A]">
                        {item.question}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3F3F3] text-[#525252]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" strokeWidth={1.8} />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={1.8} />
                        )}
                      </span>
                    </button>
                    {isOpen ? (
                      <p className="pb-6 pr-8 text-[15px] leading-[1.7] text-[#4A4A4A]">
                        {item.answer}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* Closing Contact Callout */}
      <section
        aria-labelledby="closing-cta-heading"
        className="border-t border-[#EAEAEA] bg-[#FAFAFA] px-6 py-16 text-center sm:px-12 sm:py-20 lg:px-16"
      >
        <p className="text-[13px] font-medium text-[#737373]">Available for collaborations</p>
        <h2
          id="closing-cta-heading"
          className="font-display mx-auto mt-2.5 max-w-xl text-3xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl [text-wrap:balance]"
        >
          {profile.closingHeadline}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[15.5px] leading-relaxed text-[#4A4A4A]">
          {profile.closingSubtitle}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14.5px] text-[#3E3E3E]">
          {profile.email ? (
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-[#0A0A0A]"
            >
              <Mail className="h-4 w-4 text-[#737373]" strokeWidth={1.7} />
              <span>{profile.email}</span>
            </a>
          ) : null}
          {profile.phone ? (
            <a
              href={`tel:${profile.phone}`}
              className="inline-flex tabular-nums items-center gap-2 transition-colors hover:text-[#0A0A0A]"
            >
              <Phone className="h-4 w-4 text-[#737373]" strokeWidth={1.7} />
              <span>{profile.phone}</span>
            </a>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => onOpenContact('a new digital marketing project')}
          className="mt-8 inline-flex min-h-[48px] min-w-[186px] cursor-pointer items-center justify-center rounded-full border border-[#333333] bg-white px-10 py-3 text-[15.5px] font-medium text-[#111111] transition-all duration-200 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
        >
          Say hey!
        </button>
      </section>
    </div>
  );
}
