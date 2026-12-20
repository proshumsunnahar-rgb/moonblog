import { useRef, useState, type ChangeEvent, type ReactNode } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowLeft,
  Cloud,
  Download,
  Eye,
  EyeOff,
  ImagePlus,
  LogIn,
  LogOut,
  Plus,
  RefreshCw,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { PROFILE_PHOTO, type ProjectItem } from '../data/content';
import type { CloudSyncState, ProfileContent, SiteContent } from '../hooks/useSiteContent';

type AdminTab =
  | 'profile'
  | 'projects'
  | 'services'
  | 'future'
  | 'upcoming'
  | 'blog'
  | 'process'
  | 'tools'
  | 'faqs'
  | 'messages';

interface AdminPanelProps {
  content: SiteContent;
  storageWarning: string;
  cloudState: CloudSyncState;
  cloudMessage: string;
  user: User | null;
  isAdminUser: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  onSaveCloud: () => Promise<boolean>;
  onRefreshCloud: () => void;
  onDeleteMessage: (messageId: string) => void;
  onUpdateProfile: (patch: Partial<ProfileContent>) => void;
  onChangeContent: (updater: (prev: SiteContent) => SiteContent) => void;
  onReplaceContent: (next: SiteContent) => void;
  onResetDefaults: () => void;
  onExportJson: () => void;
  onBackToSite: () => void;
}

const ARTWORK_OPTIONS: { value: ProjectItem['artworkId']; label: string }[] = [
  { value: 'seo', label: 'SEO Search' },
  { value: 'social', label: 'Social Chat' },
  { value: 'ads', label: 'Paid Ads Target' },
  { value: 'content', label: 'Content Notebook' },
  { value: 'email', label: 'Email Envelope' },
  { value: 'local', label: 'Local Location Pin' },
];

const CATEGORY_OPTIONS: { value: ProjectItem['category']; label: string }[] = [
  { value: 'seo', label: 'SEO' },
  { value: 'social', label: 'Social' },
  { value: 'ads', label: 'Paid Ads' },
];

function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12.5px] font-medium text-[#525252]">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[#DEDEDE] bg-white px-3.5 py-2 text-[14.5px] text-[#0A0A0A] placeholder:text-[#A3A3A3] transition-colors focus:border-[#0A0A0A] focus:outline-none"
      />
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12.5px] font-medium text-[#525252]">{label}</span>
      <textarea
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full resize-y rounded-xl border border-[#DEDEDE] bg-white px-3.5 py-2.5 text-[14.5px] leading-relaxed text-[#0A0A0A] placeholder:text-[#A3A3A3] transition-colors focus:border-[#0A0A0A] focus:outline-none"
      />
      {hint ? <span className="mt-1 block text-[12px] text-[#8A8A8A]">{hint}</span> : null}
    </label>
  );
}

function ConfirmDeleteButton({
  label = 'Delete',
  onConfirm,
}: {
  label?: string;
  onConfirm: () => void;
}) {
  const [confirming, setConfirming] = useState(false);

  if (confirming) {
    return (
      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            setConfirming(false);
            onConfirm();
          }}
          className="cursor-pointer rounded-full bg-[#B91C1C] px-3 py-1.5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#991B1B]"
        >
          Confirm
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          className="cursor-pointer rounded-full bg-[#F2F2F2] px-3 py-1.5 text-[12.5px] font-medium text-[#525252] transition-colors hover:bg-[#E5E5E5]"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setConfirming(true)}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-medium text-[#B91C1C] transition-colors hover:bg-[#FEF2F2]"
    >
      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.8} />
      <span>{label}</span>
    </button>
  );
}

function SectionHeader({
  title,
  description,
  onAdd,
  addLabel,
  onClearAll,
  itemCount,
}: {
  title: string;
  description: string;
  onAdd?: () => void;
  addLabel?: string;
  onClearAll?: () => void;
  itemCount?: number;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-[#EAEAEA] pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0A0A0A]">
          {title}
        </h2>
        <p className="mt-1 text-[14px] text-[#6B6B6B]">{description}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {onClearAll && typeof itemCount === 'number' && itemCount > 0 ? (
          <ConfirmDeleteButton label="Delete all" onConfirm={onClearAll} />
        ) : null}
        {onAdd ? (
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-2 text-[13.5px] font-medium text-white transition-colors hover:bg-[#262626]"
          >
            <Plus className="h-4 w-4" strokeWidth={2} />
            <span>{addLabel ?? 'Add new'}</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}

function EditorCard({
  title,
  onDelete,
  children,
}: {
  title: string;
  onDelete: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#E5E5E5] pb-3">
        <p className="truncate font-display text-[15.5px] font-bold text-[#0A0A0A]">{title}</p>
        <ConfirmDeleteButton onConfirm={onDelete} />
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export function AdminPanel({
  content,
  storageWarning,
  cloudState,
  cloudMessage,
  user,
  isAdminUser,
  onSignIn,
  onSignOut,
  onSaveCloud,
  onRefreshCloud,
  onDeleteMessage,
  onUpdateProfile,
  onChangeContent,
  onReplaceContent,
  onResetDefaults,
  onExportJson,
  onBackToSite,
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('profile');
  const [statusNote, setStatusNote] = useState('');
  const [photoError, setPhotoError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [showLivePreview, setShowLivePreview] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const showStatus = (message: string) => {
    setStatusNote(message);
    window.setTimeout(() => setStatusNote(''), 2600);
  };

  const tabs: { id: AdminTab; label: string; count?: number }[] = [
    { id: 'profile', label: 'Profile & Text' },
    { id: 'projects', label: 'Portfolio', count: content.projects.length },
    { id: 'services', label: 'Services', count: content.services.length },
    { id: 'future', label: 'Future Plans', count: content.futurePlans.length },
    { id: 'upcoming', label: 'Upcoming', count: content.upcomingItems.length },
    { id: 'blog', label: 'Blog Posts', count: content.blogPosts.length },
    { id: 'process', label: 'Workflow', count: content.processSteps.length },
    { id: 'tools', label: 'Tools', count: content.toolGroups.length },
    { id: 'faqs', label: 'FAQ', count: content.faqs.length },
    { id: 'messages', label: 'Inbox', count: content.messages.length },
  ];

  const handlePhotoUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPhotoError('Please choose an image file (JPG, PNG, or WebP).');
      return;
    }
    if (file.size > 1_500_000) {
      setPhotoError('Image is larger than 1.5 MB. Choose a smaller photo or paste an image URL.');
      return;
    }
    setPhotoError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateProfile({ photo: reader.result });
        showStatus('Photo updated');
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleImportJson = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as SiteContent;
        if (!parsed || typeof parsed !== 'object' || !parsed.profile) {
          showStatus('Invalid backup file');
          return;
        }
        onReplaceContent(parsed);
        showStatus('Backup restored');
      } catch {
        showStatus('Could not read JSON file');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const createId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

  return (
    <div className="animate-view-in px-5 pb-16 pt-6 sm:px-10 lg:px-12">
      {/* Top Bar */}
      <div className="flex flex-col gap-4 border-b border-[#EAEAEA] pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onBackToSite}
            className="mt-0.5 inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F2F2F2] text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5]"
            aria-label="Back to website"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.9} />
          </button>
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-3xl">
              Admin Panel
            </h1>
            <p className="mt-1 text-[13.5px] text-[#6B6B6B]">
              Every edit updates your website immediately and auto-saves live when signed in with
              Google.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {statusNote ? (
            <span className="mr-1 text-[13px] font-medium text-[#0A0A0A]">{statusNote}</span>
          ) : null}

          <button
            type="button"
            onClick={() => setShowLivePreview((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DEDEDE] bg-white px-4 py-2 text-[13px] font-medium text-[#262626] transition-colors hover:border-[#0A0A0A]"
          >
            {showLivePreview ? (
              <EyeOff className="h-3.5 w-3.5" strokeWidth={1.8} />
            ) : (
              <Eye className="h-3.5 w-3.5" strokeWidth={1.8} />
            )}
            <span>{showLivePreview ? 'Hide preview' : 'Live preview'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onExportJson();
              showStatus('Backup downloaded');
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DEDEDE] bg-white px-4 py-2 text-[13px] font-medium text-[#262626] transition-colors hover:border-[#0A0A0A]"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>Export</span>
          </button>

          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DEDEDE] bg-white px-4 py-2 text-[13px] font-medium text-[#262626] transition-colors hover:border-[#0A0A0A]"
          >
            <Upload className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>Import</span>
          </button>
          <input
            ref={importInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportJson}
            className="hidden"
          />

          {confirmReset ? (
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onResetDefaults();
                  setConfirmReset(false);
                  showStatus('Reset to default');
                }}
                className="cursor-pointer rounded-full bg-[#B91C1C] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#991B1B]"
              >
                Confirm reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="cursor-pointer rounded-full bg-[#F2F2F2] px-3.5 py-2 text-[13px] font-medium text-[#525252] hover:bg-[#E5E5E5]"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DEDEDE] bg-white px-4 py-2 text-[13px] font-medium text-[#525252] transition-colors hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Firebase Cloud Sync Bar */}
      <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-[13.5px] font-medium text-[#0A0A0A]">
            <Cloud className="h-4 w-4 shrink-0 text-[#525252]" strokeWidth={1.8} />
            <span>Firebase · moonblog-90139</span>
            {user?.email ? (
              <span className="text-[12.5px] font-normal text-[#6B6B6B]">
                · {user.email}
                {!isAdminUser ? ' (read-only)' : ''}
              </span>
            ) : null}
          </div>
          {cloudMessage ? (
            <p
              className={`mt-1 text-[12.5px] ${
                cloudState === 'error' ? 'text-[#B91C1C]' : 'text-[#6B6B6B]'
              }`}
            >
              {cloudMessage}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onRefreshCloud}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DEDEDE] bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#262626] transition-colors hover:border-[#0A0A0A]"
          >
            <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>Load</span>
          </button>

          {user ? (
            <>
              <button
                type="button"
                disabled={cloudState === 'syncing'}
                onClick={async () => {
                  const ok = await onSaveCloud();
                  if (ok) showStatus('Saved to Firebase');
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-1.5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#262626] disabled:opacity-60"
              >
                <Cloud className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>{cloudState === 'syncing' ? 'Syncing live...' : 'Save now'}</span>
              </button>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DEDEDE] bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#525252] transition-colors hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
              >
                <LogOut className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>Sign out</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-1.5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#262626]"
            >
              <LogIn className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>Sign in with Google</span>
            </button>
          )}
        </div>
      </div>

      {showLivePreview ? (
        <div className="mt-5 rounded-2xl border border-[#EAEAEA] bg-white p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEFEF] pb-3">
            <p className="text-[12.5px] font-medium text-[#737373]">
              Live preview · Updates immediately as you edit
            </p>
            <button
              type="button"
              onClick={onBackToSite}
              className="cursor-pointer text-[12.5px] font-medium text-[#0A0A0A] underline decoration-[#D4D4D4] underline-offset-4 hover:decoration-[#0A0A0A]"
            >
              Open full site
            </button>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-[auto_1fr_220px] md:items-center">
            {content.profile.photo ? (
              <img
                src={content.profile.photo}
                alt={content.profile.name}
                referrerPolicy="no-referrer"
                className="h-24 w-20 rounded-xl object-cover object-top"
              />
            ) : (
              <div className="flex h-24 w-20 items-center justify-center rounded-xl bg-[#F2F2F2] text-[12px] text-[#737373]">
                No photo
              </div>
            )}
            <div className="min-w-0">
              <p className="text-[12.5px] text-[#6B6B6B]">{content.profile.role}</p>
              <h2 className="font-display truncate text-xl font-extrabold tracking-tight text-[#0A0A0A]">
                {content.profile.name || 'Your Name'}
              </h2>
              <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-[#525252]">
                {content.profile.heroBio}
              </p>
              <p className="mt-1.5 text-[12.5px] text-[#737373]">
                {[content.profile.email, content.profile.phone].filter(Boolean).join(' · ')}
              </p>
            </div>
            <div className="space-y-1 border-t border-[#EFEFEF] pt-3 text-[12.5px] text-[#525252] md:border-l md:border-t-0 md:pl-5 md:pt-0">
              <p className="tabular-nums">
                {content.projects.length} Portfolio projects
              </p>
              <p className="tabular-nums">
                {content.services.length} Services · {content.futurePlans.length} Future plans
              </p>
              <p className="tabular-nums">
                {content.blogPosts.length} Blog posts · {content.faqs.length} FAQs
              </p>
              <p className="tabular-nums">
                {content.messages.length} Inbox messages
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {storageWarning ? (
        <p className="mt-4 rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 text-[13.5px] text-[#991B1B]">
          {storageWarning}
        </p>
      ) : null}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[210px_1fr]">
        {/* Navigation Tabs */}
        <nav aria-label="Admin sections" className="flex flex-wrap gap-1.5 lg:flex-col">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex cursor-pointer items-center justify-between gap-2 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-left text-[14px] font-medium transition-colors ${
                  active
                    ? 'bg-[#0A0A0A] text-white'
                    : 'text-[#525252] hover:bg-[#F3F3F3] hover:text-[#0A0A0A]'
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.count === 'number' ? (
                  <span
                    className={`tabular-nums text-[12px] ${
                      active ? 'text-white/75' : 'text-[#8A8A8A]'
                    }`}
                  >
                    {tab.count}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Active Editor Area */}
        <div className="min-w-0 space-y-6">
          {activeTab === 'profile' ? (
            <div className="space-y-6">
              <SectionHeader
                title="Profile & website text"
                description="Change your name, photo, role, phone, email, and headline copy across the whole site."
              />

              <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-5 sm:p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  {content.profile.photo ? (
                    <img
                      src={content.profile.photo}
                      alt={content.profile.name}
                      className="h-28 w-24 shrink-0 rounded-2xl object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="flex h-28 w-24 shrink-0 items-center justify-center rounded-2xl bg-[#EAEAEA] text-[13px] text-[#6B6B6B]">
                      No photo
                    </div>
                  )}

                  <div className="min-w-0 flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#262626]"
                      >
                        <ImagePlus className="h-3.5 w-3.5" strokeWidth={1.8} />
                        <span>Upload photo</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateProfile({ photo: PROFILE_PHOTO })}
                        className="cursor-pointer rounded-full border border-[#DEDEDE] bg-white px-4 py-2 text-[13px] font-medium text-[#525252] hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                      >
                        Restore default
                      </button>
                      {content.profile.photo ? (
                        <ConfirmDeleteButton
                          label="Remove photo"
                          onConfirm={() => onUpdateProfile({ photo: '' })}
                        />
                      ) : null}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </div>
                    <InputField
                      label="Or paste image URL"
                      value={content.profile.photo.startsWith('data:') ? '' : content.profile.photo}
                      onChange={(value) => onUpdateProfile({ photo: value })}
                      placeholder="/assets/aistudio/... or https://..."
                    />
                    {photoError ? (
                      <p className="text-[12.5px] text-[#B91C1C]">{photoError}</p>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField
                  label="Full name"
                  value={content.profile.name}
                  onChange={(value) => onUpdateProfile({ name: value })}
                />
                <InputField
                  label="Role / Title"
                  value={content.profile.role}
                  onChange={(value) => onUpdateProfile({ role: value })}
                />
                <InputField
                  label="Email address"
                  type="email"
                  value={content.profile.email}
                  onChange={(value) => onUpdateProfile({ email: value })}
                />
                <InputField
                  label="Phone number"
                  type="tel"
                  value={content.profile.phone}
                  onChange={(value) => onUpdateProfile({ phone: value })}
                />
              </div>

              <TextAreaField
                label="Hero bio (About page)"
                value={content.profile.heroBio}
                onChange={(value) => onUpdateProfile({ heroBio: value })}
              />
              <TextAreaField
                label="Portfolio intro text"
                value={content.profile.portfolioBio}
                onChange={(value) => onUpdateProfile({ portfolioBio: value })}
                rows={2}
              />
              <InputField
                label="Blog header subtitle"
                value={content.profile.blogSubtitle}
                onChange={(value) => onUpdateProfile({ blogSubtitle: value })}
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField
                  label="Closing section headline"
                  value={content.profile.closingHeadline}
                  onChange={(value) => onUpdateProfile({ closingHeadline: value })}
                />
                <InputField
                  label="Closing section subtitle"
                  value={content.profile.closingSubtitle}
                  onChange={(value) => onUpdateProfile({ closingSubtitle: value })}
                />
              </div>
            </div>
          ) : null}

          {activeTab === 'projects' ? (
            <div className="space-y-5">
              <SectionHeader
                title="Portfolio projects"
                description="Add new case studies, edit details, or delete any project card."
                itemCount={content.projects.length}
                addLabel="Add project"
                onAdd={() =>
                  onChangeContent((prev) => ({
                    ...prev,
                    projects: [
                      {
                        id: createId('proj'),
                        title: 'New Campaign Project',
                        subtitle: 'Short one-line description of this project',
                        category: 'seo',
                        year: '2026',
                        client: 'Client Name',
                        role: 'Digital Marketer',
                        summary: 'Write a clear summary of what you planned and delivered.',
                        deliverables: ['Strategy', 'Execution'],
                        artworkId: 'seo',
                      },
                      ...prev.projects,
                    ],
                  }))
                }
                onClearAll={() => onChangeContent((prev) => ({ ...prev, projects: [] }))}
              />

              {content.projects.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-[#D4D4D4] p-8 text-center text-[14.5px] text-[#737373]">
                  No portfolio projects yet. Click &ldquo;Add project&rdquo; to create one.
                </p>
              ) : null}

              {content.projects.map((project, index) => (
                <EditorCard
                  key={project.id}
                  title={project.title || 'Untitled Project'}
                  onDelete={() =>
                    onChangeContent((prev) => ({
                      ...prev,
                      projects: prev.projects.filter((item) => item.id !== project.id),
                    }))
                  }
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <InputField
                      label="Project title"
                      value={project.title}
                      onChange={(value) =>
                        onChangeContent((prev) => {
                          const projects = [...prev.projects];
                          projects[index] = { ...projects[index], title: value };
                          return { ...prev, projects };
                        })
                      }
                    />
                    <InputField
                      label="Client"
                      value={project.client}
                      onChange={(value) =>
                        onChangeContent((prev) => {
                          const projects = [...prev.projects];
                          projects[index] = { ...projects[index], client: value };
                          return { ...prev, projects };
                        })
                      }
                    />
                    <InputField
                      label="Role"
                      value={project.role}
                      onChange={(value) =>
                        onChangeContent((prev) => {
                          const projects = [...prev.projects];
                          projects[index] = { ...projects[index], role: value };
                          return { ...prev, projects };
                        })
                      }
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <InputField
                        label="Year"
                        value={project.year}
                        onChange={(value) =>
                          onChangeContent((prev) => {
                            const projects = [...prev.projects];
                            projects[index] = { ...projects[index], year: value };
                            return { ...prev, projects };
                          })
                        }
                      />
                      <label className="block">
                        <span className="mb-1.5 block text-[12.5px] font-medium text-[#525252]">
                          Category
                        </span>
                        <select
                          value={project.category}
                          onChange={(event) =>
                            onChangeContent((prev) => {
                              const projects = [...prev.projects];
                              projects[index] = {
                                ...projects[index],
                                category: event.target.value as ProjectItem['category'],
                              };
                              return { ...prev, projects };
                            })
                          }
                          className="w-full rounded-xl border border-[#DEDEDE] bg-white px-3 py-2 text-[14.5px] text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                        >
                          {CATEGORY_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                  </div>
                  <InputField
                    label="Short subtitle"
                    value={project.subtitle}
                    onChange={(value) =>
                      onChangeContent((prev) => {
                        const projects = [...prev.projects];
                        projects[index] = { ...projects[index], subtitle: value };
                        return { ...prev, projects };
                      })
                    }
                  />
                  <TextAreaField
                    label="Full summary"
                    value={project.summary}
                    onChange={(value) =>
                      onChangeContent((prev) => {
                        const projects = [...prev.projects];
                        projects[index] = { ...projects[index], summary: value };
                        return { ...prev, projects };
                      })
                    }
                    rows={2}
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <InputField
                      label="Deliverables (comma separated)"
                      value={project.deliverables.join(', ')}
                      onChange={(value) =>
                        onChangeContent((prev) => {
                          const projects = [...prev.projects];
                          projects[index] = {
                            ...projects[index],
                            deliverables: value
                              .split(',')
                              .map((part) => part.trim())
                              .filter(Boolean),
                          };
                          return { ...prev, projects };
                        })
                      }
                    />
                    <label className="block">
                      <span className="mb-1.5 block text-[12.5px] font-medium text-[#525252]">
                        Line-art icon
                      </span>
                      <select
                        value={project.artworkId}
                        onChange={(event) =>
                          onChangeContent((prev) => {
                            const projects = [...prev.projects];
                            projects[index] = {
                              ...projects[index],
                              artworkId: event.target.value as ProjectItem['artworkId'],
                            };
                            return { ...prev, projects };
                          })
                        }
                        className="w-full rounded-xl border border-[#DEDEDE] bg-white px-3 py-2 text-[14.5px] text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                      >
                        {ARTWORK_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </EditorCard>
              ))}
            </div>
          ) : null}

          {activeTab === 'services' ? (
            <div className="space-y-5">
              <SectionHeader
                title="Core services"
                description="Edit or remove any digital marketing service shown on your About page."
                itemCount={content.services.length}
                addLabel="Add service"
                onAdd={() =>
                  onChangeContent((prev) => ({
                    ...prev,
                    services: [
                      ...prev.services,
                      {
                        number: String(prev.services.length + 1).padStart(2, '0'),
                        title: 'New Service',
                        description: 'Describe how this service helps your clients.',
                        scope: 'Strategy · Execution · Review',
                      },
                    ],
                  }))
                }
                onClearAll={() => onChangeContent((prev) => ({ ...prev, services: [] }))}
              />

              {content.services.map((service, index) => (
                <EditorCard
                  key={`${service.number}-${index}`}
                  title={`${service.number}. ${service.title || 'Untitled Service'}`}
                  onDelete={() =>
                    onChangeContent((prev) => ({
                      ...prev,
                      services: prev.services.filter((_, i) => i !== index),
                    }))
                  }
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-[100px_1fr]">
                    <InputField
                      label="Number"
                      value={service.number}
                      onChange={(value) =>
                        onChangeContent((prev) => {
                          const services = [...prev.services];
                          services[index] = { ...services[index], number: value };
                          return { ...prev, services };
                        })
                      }
                    />
                    <InputField
                      label="Service title"
                      value={service.title}
                      onChange={(value) =>
                        onChangeContent((prev) => {
                          const services = [...prev.services];
                          services[index] = { ...services[index], title: value };
                          return { ...prev, services };
                        })
                      }
                    />
                  </div>
                  <TextAreaField
                    label="Description"
                    value={service.description}
                    onChange={(value) =>
                      onChangeContent((prev) => {
                        const services = [...prev.services];
                        services[index] = { ...services[index], description: value };
                        return { ...prev, services };
                      })
                    }
                    rows={2}
                  />
                  <InputField
                    label="Scope line"
                    value={service.scope}
                    onChange={(value) =>
                      onChangeContent((prev) => {
                        const services = [...prev.services];
                        services[index] = { ...services[index], scope: value };
                        return { ...prev, services };
                      })
                    }
                  />
                </EditorCard>
              ))}
            </div>
          ) : null}

          {activeTab === 'future' ? (
            <div className="space-y-5">
              <SectionHeader
                title="Future plans & roadmap"
                description="Update your yearly roadmap, goals, or delete any item."
                itemCount={content.futurePlans.length}
                addLabel="Add plan"
                onAdd={() =>
                  onChangeContent((prev) => ({
                    ...prev,
                    futurePlans: [
                      ...prev.futurePlans,
                      {
                        horizon: '2029',
                        label: 'Next Milestone',
                        title: 'New Future Goal',
                        description: 'Share what you plan to build or achieve next.',
                        focus: ['Growth', 'Learning'],
                      },
                    ],
                  }))
                }
                onClearAll={() => onChangeContent((prev) => ({ ...prev, futurePlans: [] }))}
              />

              {content.futurePlans.map((plan, index) => (
                <EditorCard
                  key={`${plan.horizon}-${index}`}
                  title={`${plan.horizon} · ${plan.title || 'Untitled Plan'}`}
                  onDelete={() =>
                    onChangeContent((prev) => ({
                      ...prev,
                      futurePlans: prev.futurePlans.filter((_, i) => i !== index),
                    }))
                  }
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <InputField
                      label="Year / Horizon"
                      value={plan.horizon}
                      onChange={(value) =>
                        onChangeContent((prev) => {
                          const futurePlans = [...prev.futurePlans];
                          futurePlans[index] = { ...futurePlans[index], horizon: value };
                          return { ...prev, futurePlans };
                        })
                      }
                    />
                    <InputField
                      label="Label"
                      value={plan.label}
                      onChange={(value) =>
                        onChangeContent((prev) => {
                          const futurePlans = [...prev.futurePlans];
                          futurePlans[index] = { ...futurePlans[index], label: value };
                          return { ...prev, futurePlans };
                        })
                      }
                    />
                  </div>
                  <InputField
                    label="Title"
                    value={plan.title}
                    onChange={(value) =>
                      onChangeContent((prev) => {
                        const futurePlans = [...prev.futurePlans];
                        futurePlans[index] = { ...futurePlans[index], title: value };
                        return { ...prev, futurePlans };
                      })
                    }
                  />
                  <TextAreaField
                    label="Description"
                    value={plan.description}
                    onChange={(value) =>
                      onChangeContent((prev) => {
                        const futurePlans = [...prev.futurePlans];
                        futurePlans[index] = { ...futurePlans[index], description: value };
                        return { ...prev, futurePlans };
                      })
                    }
                    rows={2}
                  />
                  <InputField
                    label="Focus items (comma separated)"
                    value={plan.focus.join(', ')}
                    onChange={(value) =>
                      onChangeContent((prev) => {
                        const futurePlans = [...prev.futurePlans];
                        futurePlans[index] = {
                          ...futurePlans[index],
                          focus: value
                            .split(',')
                            .map((part) => part.trim())
                            .filter(Boolean),
                        };
                        return { ...prev, futurePlans };
                      })
                    }
                  />
                </EditorCard>
              ))}
            </div>
          ) : null}

          {activeTab === 'upcoming' ? (
            <div className="space-y-5">
              <SectionHeader
                title="Upcoming portfolio items"
                description="Manage the “What I’m building next” section inside your Portfolio page."
                itemCount={content.upcomingItems.length}
                addLabel="Add upcoming"
                onAdd={() =>
                  onChangeContent((prev) => ({
                    ...prev,
                    upcomingItems: [
                      ...prev.upcomingItems,
                      {
                        id: createId('up'),
                        number: String(prev.upcomingItems.length + 1).padStart(2, '0'),
                        title: 'New Upcoming Project',
                        timeline: 'Planned · 2027',
                        description: 'Short overview of this upcoming initiative.',
                      },
                    ],
                  }))
                }
                onClearAll={() => onChangeContent((prev) => ({ ...prev, upcomingItems: [] }))}
              />

              {content.upcomingItems.map((item, index) => (
                <EditorCard
                  key={item.id}
                  title={`${item.number}. ${item.title || 'Untitled Item'}`}
                  onDelete={() =>
                    onChangeContent((prev) => ({
                      ...prev,
                      upcomingItems: prev.upcomingItems.filter((entry) => entry.id !== item.id),
                    }))
                  }
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-[100px_1fr_1fr]">
                    <InputField
                      label="Number"
                      value={item.number}
                      onChange={(value) =>
                        onChangeContent((prev) => {
                          const upcomingItems = [...prev.upcomingItems];
                          upcomingItems[index] = { ...upcomingItems[index], number: value };
                          return { ...prev, upcomingItems };
                        })
                      }
                    />
                    <InputField
                      label="Title"
                      value={item.title}
                      onChange={(value) =>
                        onChangeContent((prev) => {
                          const upcomingItems = [...prev.upcomingItems];
                          upcomingItems[index] = { ...upcomingItems[index], title: value };
                          return { ...prev, upcomingItems };
                        })
                      }
                    />
                    <InputField
                      label="Timeline"
                      value={item.timeline}
                      onChange={(value) =>
                        onChangeContent((prev) => {
                          const upcomingItems = [...prev.upcomingItems];
                          upcomingItems[index] = { ...upcomingItems[index], timeline: value };
                          return { ...prev, upcomingItems };
                        })
                      }
                    />
                  </div>
                  <TextAreaField
                    label="Description"
                    value={item.description}
                    onChange={(value) =>
                      onChangeContent((prev) => {
                        const upcomingItems = [...prev.upcomingItems];
                        upcomingItems[index] = { ...upcomingItems[index], description: value };
                        return { ...prev, upcomingItems };
                      })
                    }
                    rows={2}
                  />
                </EditorCard>
              ))}
            </div>
          ) : null}

          {activeTab === 'blog' ? (
            <div className="space-y-5">
              <SectionHeader
                title="Blog posts"
                description="Write new articles, edit paragraphs, or delete posts."
                itemCount={content.blogPosts.length}
                addLabel="Add post"
                onAdd={() =>
                  onChangeContent((prev) => ({
                    ...prev,
                    blogPosts: [
                      {
                        id: createId('post'),
                        title: 'New Blog Article',
                        topic: 'Marketing',
                        date: 'December 2026',
                        readTime: '3 min read',
                        excerpt: 'A short preview line for your new article.',
                        paragraphs: ['Start writing your article content here.'],
                      },
                      ...prev.blogPosts,
                    ],
                  }))
                }
                onClearAll={() => onChangeContent((prev) => ({ ...prev, blogPosts: [] }))}
              />

              {content.blogPosts.map((post, index) => (
                <EditorCard
                  key={post.id}
                  title={post.title || 'Untitled Post'}
                  onDelete={() =>
                    onChangeContent((prev) => ({
                      ...prev,
                      blogPosts: prev.blogPosts.filter((item) => item.id !== post.id),
                    }))
                  }
                >
                  <InputField
                    label="Title"
                    value={post.title}
                    onChange={(value) =>
                      onChangeContent((prev) => {
                        const blogPosts = [...prev.blogPosts];
                        blogPosts[index] = { ...blogPosts[index], title: value };
                        return { ...prev, blogPosts };
                      })
                    }
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <InputField
                      label="Topic"
                      value={post.topic}
                      onChange={(value) =>
                        onChangeContent((prev) => {
                          const blogPosts = [...prev.blogPosts];
                          blogPosts[index] = { ...blogPosts[index], topic: value };
                          return { ...prev, blogPosts };
                        })
                      }
                    />
                    <InputField
                      label="Date"
                      value={post.date}
                      onChange={(value) =>
                        onChangeContent((prev) => {
                          const blogPosts = [...prev.blogPosts];
                          blogPosts[index] = { ...blogPosts[index], date: value };
                          return { ...prev, blogPosts };
                        })
                      }
                    />
                    <InputField
                      label="Read time"
                      value={post.readTime}
                      onChange={(value) =>
                        onChangeContent((prev) => {
                          const blogPosts = [...prev.blogPosts];
                          blogPosts[index] = { ...blogPosts[index], readTime: value };
                          return { ...prev, blogPosts };
                        })
                      }
                    />
                  </div>
                  <TextAreaField
                    label="Excerpt"
                    value={post.excerpt}
                    onChange={(value) =>
                      onChangeContent((prev) => {
                        const blogPosts = [...prev.blogPosts];
                        blogPosts[index] = { ...blogPosts[index], excerpt: value };
                        return { ...prev, blogPosts };
                      })
                    }
                    rows={2}
                  />
                  <TextAreaField
                    label="Full article paragraphs"
                    hint="Leave a blank line between paragraphs."
                    value={post.paragraphs.join('\n\n')}
                    onChange={(value) =>
                      onChangeContent((prev) => {
                        const blogPosts = [...prev.blogPosts];
                        blogPosts[index] = {
                          ...blogPosts[index],
                          paragraphs: value
                            .split(/\n{2,}/)
                            .map((part) => part.trim())
                            .filter(Boolean),
                        };
                        return { ...prev, blogPosts };
                      })
                    }
                    rows={5}
                  />
                </EditorCard>
              ))}
            </div>
          ) : null}

          {activeTab === 'process' ? (
            <div className="space-y-5">
              <SectionHeader
                title="Workflow steps"
                description="Customize or delete steps in your working process."
                itemCount={content.processSteps.length}
                addLabel="Add step"
                onAdd={() =>
                  onChangeContent((prev) => ({
                    ...prev,
                    processSteps: [
                      ...prev.processSteps,
                      {
                        number: String(prev.processSteps.length + 1).padStart(2, '0'),
                        title: 'New Step',
                        description: 'Explain this step briefly.',
                      },
                    ],
                  }))
                }
                onClearAll={() => onChangeContent((prev) => ({ ...prev, processSteps: [] }))}
              />

              {content.processSteps.map((step, index) => (
                <EditorCard
                  key={`${step.number}-${index}`}
                  title={`${step.number}. ${step.title || 'Untitled Step'}`}
                  onDelete={() =>
                    onChangeContent((prev) => ({
                      ...prev,
                      processSteps: prev.processSteps.filter((_, i) => i !== index),
                    }))
                  }
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-[100px_1fr]">
                    <InputField
                      label="Number"
                      value={step.number}
                      onChange={(value) =>
                        onChangeContent((prev) => {
                          const processSteps = [...prev.processSteps];
                          processSteps[index] = { ...processSteps[index], number: value };
                          return { ...prev, processSteps };
                        })
                      }
                    />
                    <InputField
                      label="Step title"
                      value={step.title}
                      onChange={(value) =>
                        onChangeContent((prev) => {
                          const processSteps = [...prev.processSteps];
                          processSteps[index] = { ...processSteps[index], title: value };
                          return { ...prev, processSteps };
                        })
                      }
                    />
                  </div>
                  <TextAreaField
                    label="Description"
                    value={step.description}
                    onChange={(value) =>
                      onChangeContent((prev) => {
                        const processSteps = [...prev.processSteps];
                        processSteps[index] = { ...processSteps[index], description: value };
                        return { ...prev, processSteps };
                      })
                    }
                    rows={2}
                  />
                </EditorCard>
              ))}
            </div>
          ) : null}

          {activeTab === 'tools' ? (
            <div className="space-y-5">
              <SectionHeader
                title="Channels & tools"
                description="Add, update, or remove tool categories shown on the About page."
                itemCount={content.toolGroups.length}
                addLabel="Add group"
                onAdd={() =>
                  onChangeContent((prev) => ({
                    ...prev,
                    toolGroups: [
                      ...prev.toolGroups,
                      { category: 'New Category', items: ['Tool 1', 'Tool 2'] },
                    ],
                  }))
                }
                onClearAll={() => onChangeContent((prev) => ({ ...prev, toolGroups: [] }))}
              />

              {content.toolGroups.map((group, index) => (
                <EditorCard
                  key={`${group.category}-${index}`}
                  title={group.category || 'Untitled Group'}
                  onDelete={() =>
                    onChangeContent((prev) => ({
                      ...prev,
                      toolGroups: prev.toolGroups.filter((_, i) => i !== index),
                    }))
                  }
                >
                  <InputField
                    label="Category name"
                    value={group.category}
                    onChange={(value) =>
                      onChangeContent((prev) => {
                        const toolGroups = [...prev.toolGroups];
                        toolGroups[index] = { ...toolGroups[index], category: value };
                        return { ...prev, toolGroups };
                      })
                    }
                  />
                  <InputField
                    label="Tools (comma separated)"
                    value={group.items.join(', ')}
                    onChange={(value) =>
                      onChangeContent((prev) => {
                        const toolGroups = [...prev.toolGroups];
                        toolGroups[index] = {
                          ...toolGroups[index],
                          items: value
                            .split(',')
                            .map((part) => part.trim())
                            .filter(Boolean),
                        };
                        return { ...prev, toolGroups };
                      })
                    }
                  />
                </EditorCard>
              ))}
            </div>
          ) : null}

          {activeTab === 'faqs' ? (
            <div className="space-y-5">
              <SectionHeader
                title="Frequently asked questions"
                description="Edit questions and answers or delete any FAQ entry."
                itemCount={content.faqs.length}
                addLabel="Add FAQ"
                onAdd={() =>
                  onChangeContent((prev) => ({
                    ...prev,
                    faqs: [
                      ...prev.faqs,
                      {
                        question: 'New question?',
                        answer: 'Write a clear, friendly answer here.',
                      },
                    ],
                  }))
                }
                onClearAll={() => onChangeContent((prev) => ({ ...prev, faqs: [] }))}
              />

              {content.faqs.map((faq, index) => (
                <EditorCard
                  key={`faq-${index}`}
                  title={faq.question || 'Untitled Question'}
                  onDelete={() =>
                    onChangeContent((prev) => ({
                      ...prev,
                      faqs: prev.faqs.filter((_, i) => i !== index),
                    }))
                  }
                >
                  <InputField
                    label="Question"
                    value={faq.question}
                    onChange={(value) =>
                      onChangeContent((prev) => {
                        const faqs = [...prev.faqs];
                        faqs[index] = { ...faqs[index], question: value };
                        return { ...prev, faqs };
                      })
                    }
                  />
                  <TextAreaField
                    label="Answer"
                    value={faq.answer}
                    onChange={(value) =>
                      onChangeContent((prev) => {
                        const faqs = [...prev.faqs];
                        faqs[index] = { ...faqs[index], answer: value };
                        return { ...prev, faqs };
                      })
                    }
                    rows={2}
                  />
                </EditorCard>
              ))}
            </div>
          ) : null}

          {activeTab === 'messages' ? (
            <div className="space-y-5">
              <SectionHeader
                title="Contact inbox"
                description="Messages sent through your Say hey! form appear here."
                itemCount={content.messages.length}
                onClearAll={() => onChangeContent((prev) => ({ ...prev, messages: [] }))}
              />

              {content.messages.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-[#D4D4D4] p-8 text-center text-[14.5px] text-[#737373]">
                  No messages yet. Notes submitted from the &ldquo;Say hey!&rdquo; form will be
                  saved here.
                </p>
              ) : (
                content.messages.map((msg) => (
                  <EditorCard
                    key={msg.id}
                    title={`${msg.name} · ${msg.email}`}
                    onDelete={() => onDeleteMessage(msg.id)}
                  >
                    <p className="text-[12.5px] text-[#737373]">{msg.createdAt}</p>
                    <p className="whitespace-pre-wrap text-[14.5px] leading-relaxed text-[#262626]">
                      {msg.message}
                    </p>
                  </EditorCard>
                ))
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
