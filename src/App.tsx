import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Mail, Phone, SlidersHorizontal } from 'lucide-react';
import { ContactModal } from './components/ContactModal';
import { PortfolioView } from './components/PortfolioView';
import { BlogView } from './components/BlogView';
import { AboutSections } from './components/AboutSections';
import { AdminPanel } from './components/AdminPanel';
import { useSiteContent } from './hooks/useSiteContent';
import type { PageTab, ProjectCategory } from './data/content';

type ActiveRoute = PageTab | 'admin';

const NAV_ITEMS: { id: PageTab; label: string }[] = [
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'blog', label: 'Blog' },
  { id: 'about', label: 'About' },
];

export default function App() {
  const {
    content,
    setContent,
    updateProfile,
    addMessage,
    deleteCloudMessage,
    replaceContent,
    resetToDefaults,
    exportJson,
    storageWarning,
    cloudState,
    cloudMessage,
    user,
    isAdminUser,
    signInAdmin,
    signOutAdmin,
    saveToCloud,
    loadFromCloud,
    loadMessagesFromCloud,
  } = useSiteContent();

  const { profile } = content;

  const [activeTab, setActiveTab] = useState<ActiveRoute>('about');
  const [portfolioInitialCategory, setPortfolioInitialCategory] = useState<ProjectCategory>('all');
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');
  const [arrowHopping, setArrowHopping] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const cardTopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPhotoFailed(false);
  }, [profile.photo]);

  const openContact = (subject = '') => {
    setContactSubject(subject);
    setIsContactOpen(true);
  };

  const handleSelectTab = (tab: ActiveRoute, category: ProjectCategory = 'all') => {
    if (tab === 'portfolio') {
      setPortfolioInitialCategory(category);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollTop = () => {
    setArrowHopping(false);
    window.requestAnimationFrame(() => setArrowHopping(true));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    cardTopRef.current?.focus({ preventScroll: true });
    window.setTimeout(() => setArrowHopping(false), 360);
  };

  const initials = profile.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(-2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className="flex min-h-screen w-full items-start justify-center bg-[#F2F2F2] px-3 py-5 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
      <div
        ref={cardTopRef}
        tabIndex={-1}
        className="card-shell-shadow relative flex min-h-[690px] w-full max-w-[1160px] flex-col overflow-hidden rounded-[24px] bg-white outline-none sm:rounded-[28px]"
      >
        <header className="relative z-10 w-full px-6 pt-8 sm:px-12 sm:pt-11 md:grid md:grid-cols-2 md:items-center md:px-0">
          <div className="hidden md:block" aria-hidden="true" />

          <div className="flex items-center justify-between gap-4 md:pr-12">
            <nav aria-label="Primary navigation" className="flex items-center gap-6 sm:gap-9">
              {NAV_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectTab(item.id, 'all')}
                    aria-current={isActive ? 'page' : undefined}
                    className={`whitespace-nowrap shrink-0 cursor-pointer py-1.5 text-[15px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] ${
                      isActive ? 'text-[#111111]' : 'text-[#A0A0A0] hover:text-[#111111]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-1 sm:gap-1.5">
              {profile.phone ? (
                <a
                  href={`tel:${profile.phone}`}
                  aria-label={`Call ${profile.phone}`}
                  title={profile.phone}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#CFCFCF] transition-colors duration-150 hover:bg-[#F5F5F5] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  <Phone className="h-[18px] w-[18px]" strokeWidth={1.65} />
                </a>
              ) : null}
              <button
                type="button"
                onClick={() => openContact('')}
                aria-label="Send an email message"
                title={profile.email || 'Contact'}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#CFCFCF] transition-colors duration-150 hover:bg-[#F5F5F5] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
              >
                <Mail className="h-[19px] w-[19px]" strokeWidth={1.65} />
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab(activeTab === 'admin' ? 'about' : 'admin')}
                aria-label="Open Admin Panel"
                title="Admin Panel"
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                  activeTab === 'admin'
                    ? 'bg-[#0A0A0A] text-white'
                    : 'text-[#CFCFCF] hover:bg-[#F5F5F5] hover:text-[#111111]'
                }`}
              >
                <SlidersHorizontal className="h-[17px] w-[17px]" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </header>

        <main className="flex flex-1 flex-col">
          {activeTab === 'admin' ? (
            <AdminPanel
              content={content}
              storageWarning={storageWarning}
              cloudState={cloudState}
              cloudMessage={cloudMessage}
              user={user}
              isAdminUser={isAdminUser}
              onSignIn={() => void signInAdmin()}
              onSignOut={() => void signOutAdmin()}
              onSaveCloud={() => saveToCloud()}
              onRefreshCloud={() => {
                void loadFromCloud();
                void loadMessagesFromCloud();
              }}
              onDeleteMessage={(id) => void deleteCloudMessage(id)}
              onUpdateProfile={updateProfile}
              onChangeContent={setContent}
              onReplaceContent={replaceContent}
              onResetDefaults={resetToDefaults}
              onExportJson={exportJson}
              onBackToSite={() => handleSelectTab('about')}
            />
          ) : activeTab === 'about' ? (
            <div className="animate-view-in">
              <section
                aria-labelledby="hero-heading"
                className="relative flex min-h-[540px] flex-col justify-center pb-16 pt-8 md:grid md:min-h-[600px] md:grid-cols-2 md:items-center md:pb-20 md:pt-6"
              >
                <div className="flex items-center justify-center px-6 md:justify-end md:pl-14 md:pr-14">
                  {!profile.photo || photoFailed ? (
                    <div
                      className="flex h-[340px] w-[280px] items-center justify-center rounded-[24px] bg-[#F5F5F5] font-display text-4xl font-bold text-[#0A0A0A]"
                      aria-hidden="true"
                    >
                      {initials || 'DM'}
                    </div>
                  ) : (
                    <div className="w-full max-w-[300px] overflow-hidden rounded-[24px] bg-[#F5F5F5] shadow-[0_18px_48px_-24px_rgba(0,0,0,0.22)] sm:max-w-[330px] lg:max-w-[356px]">
                      <img
                        src={profile.photo}
                        alt={`${profile.name}, ${profile.role}`}
                        referrerPolicy="no-referrer"
                        onError={() => setPhotoFailed(true)}
                        className="aspect-[4/5] w-full select-none object-cover object-top"
                      />
                    </div>
                  )}
                </div>

                <div className="mt-8 px-6 sm:px-12 md:mt-0 md:px-0 md:pr-16 md:pb-4">
                  <p className="text-[14px] font-medium text-[#6B6B6B]">{profile.role}</p>

                  <h1
                    id="hero-heading"
                    className="font-display mt-2 max-w-[460px] text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0A0A0A] sm:text-[42px] lg:text-[46px] [text-wrap:balance]"
                  >
                    {profile.name}
                  </h1>

                  <p className="mt-5 max-w-[390px] text-[16px] leading-[1.68] text-[#3E3E3E] sm:text-[17px]">
                    {profile.heroBio}
                  </p>

                  {profile.email || profile.phone ? (
                    <div className="mt-6 space-y-2 text-[15px] text-[#3E3E3E]">
                      {profile.email ? (
                        <a
                          href={`mailto:${profile.email}`}
                          className="flex w-fit items-center gap-2.5 transition-colors hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
                        >
                          <Mail className="h-4 w-4 shrink-0 text-[#8A8A8A]" strokeWidth={1.7} />
                          <span>{profile.email}</span>
                        </a>
                      ) : null}
                      {profile.phone ? (
                        <a
                          href={`tel:${profile.phone}`}
                          className="flex w-fit tabular-nums items-center gap-2.5 transition-colors hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
                        >
                          <Phone className="h-4 w-4 shrink-0 text-[#8A8A8A]" strokeWidth={1.7} />
                          <span>{profile.phone}</span>
                        </a>
                      ) : null}
                    </div>
                  ) : null}

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openContact('')}
                      className="inline-flex min-h-[48px] min-w-[172px] cursor-pointer items-center justify-center rounded-full border border-[#333333] bg-white px-9 py-3 text-[15.5px] font-medium text-[#111111] transition-all duration-200 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                    >
                      Say hey!
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectTab('portfolio', 'all')}
                      className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full px-5 py-3 text-[15px] font-medium text-[#6B6B6B] transition-colors duration-150 hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                    >
                      View Portfolio
                    </button>
                  </div>
                </div>
              </section>

              <AboutSections
                content={content}
                onOpenPortfolio={() => handleSelectTab('portfolio', 'all')}
                onOpenContact={(subject) => openContact(subject)}
              />
            </div>
          ) : activeTab === 'portfolio' ? (
            <PortfolioView
              content={content}
              initialCategory={portfolioInitialCategory}
              onStartProject={(title) => openContact(title)}
            />
          ) : (
            <BlogView posts={content.blogPosts} subtitle={profile.blogSubtitle} />
          )}
        </main>

        <footer className="flex flex-col gap-5 border-t border-[#EAEAEA] bg-white px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-12 lg:px-16">
          <div className="space-y-1">
            <p className="text-[13.5px] font-medium text-[#0A0A0A]">{profile.name}</p>
            <p className="text-[12.5px] text-[#737373]">
              © 2026 {profile.role}
              {profile.email ? (
                <>
                  {' '}
                  <span aria-hidden="true">·</span> {profile.email}
                </>
              ) : null}
            </p>
          </div>

          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <div className="flex flex-wrap items-center gap-5 text-[13.5px] text-[#6B6B6B]">
              <button
                type="button"
                onClick={() => handleSelectTab('portfolio', 'all')}
                className="cursor-pointer transition-colors hover:text-[#0A0A0A]"
              >
                Portfolio
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('blog', 'all')}
                className="cursor-pointer transition-colors hover:text-[#0A0A0A]"
              >
                Blog
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('about', 'all')}
                className="cursor-pointer transition-colors hover:text-[#0A0A0A]"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => openContact('')}
                className="cursor-pointer transition-colors hover:text-[#0A0A0A]"
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('admin')}
                className={`cursor-pointer transition-colors hover:text-[#0A0A0A] ${
                  activeTab === 'admin' ? 'font-medium text-[#0A0A0A]' : ''
                }`}
              >
                Admin Panel
              </button>
            </div>

            <button
              type="button"
              onClick={handleScrollTop}
              aria-label="Scroll to top"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#EFEFEF] text-[#6B6B6B] transition-colors duration-150 hover:bg-[#E2E2E2] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
            >
              <ArrowUp
                className={`h-[19px] w-[19px] ${arrowHopping ? 'animate-arrow-hop' : ''}`}
                strokeWidth={1.65}
              />
            </button>
          </div>
        </footer>
      </div>

      <ContactModal
        isOpen={isContactOpen}
        profile={profile}
        initialSubject={contactSubject}
        onSaveMessage={addMessage}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
