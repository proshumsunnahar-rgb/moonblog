import type { ProjectItem } from '../data/content';

interface ProjectArtworkProps {
  id: ProjectItem['artworkId'];
  className?: string;
}

export function ProjectArtwork({ id, className = '' }: ProjectArtworkProps) {
  switch (id) {
    case 'seo':
      return (
        <svg viewBox="0 0 280 200" fill="none" className={className} aria-hidden="true">
          <circle cx="122" cy="96" r="46" stroke="#0A0A0A" strokeWidth="4" fill="#FFFFFF" />
          <path d="M156 130L198 172" stroke="#0A0A0A" strokeWidth="6" strokeLinecap="round" />
          <path d="M98 112V98" stroke="#0A0A0A" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M122 112V86" stroke="#0A0A0A" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M146 112V74" stroke="#0A0A0A" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M196 52H224M210 38V66" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'social':
      return (
        <svg viewBox="0 0 280 200" fill="none" className={className} aria-hidden="true">
          <rect x="52" y="42" width="128" height="84" rx="18" stroke="#0A0A0A" strokeWidth="4" fill="#FFFFFF" />
          <path d="M84 126L76 154L110 126" stroke="#0A0A0A" strokeWidth="4" strokeLinejoin="round" fill="#FFFFFF" />
          <path d="M78 74H154" stroke="#0A0A0A" strokeWidth="4" strokeLinecap="round" />
          <path d="M78 96H132" stroke="#0A0A0A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="196" cy="126" r="32" fill="#0A0A0A" />
          <path d="M184 126L193 135L209 117" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'ads':
      return (
        <svg viewBox="0 0 280 200" fill="none" className={className} aria-hidden="true">
          <circle cx="132" cy="100" r="60" stroke="#0A0A0A" strokeWidth="4" fill="#FFFFFF" />
          <circle cx="132" cy="100" r="34" stroke="#0A0A0A" strokeWidth="4" fill="#FFFFFF" />
          <circle cx="132" cy="100" r="11" fill="#0A0A0A" />
          <path d="M132 100L208 38" stroke="#0A0A0A" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M186 38H208V60" stroke="#0A0A0A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'content':
      return (
        <svg viewBox="0 0 280 200" fill="none" className={className} aria-hidden="true">
          <rect x="64" y="34" width="152" height="132" rx="14" stroke="#0A0A0A" strokeWidth="4" fill="#FFFFFF" />
          <path d="M94 68H186" stroke="#0A0A0A" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M94 94H170" stroke="#0A0A0A" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M94 116H158" stroke="#0A0A0A" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M94 138H142" stroke="#0A0A0A" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M196 144L226 114L236 124L206 154L192 158L196 144Z" fill="#0A0A0A" />
        </svg>
      );
    case 'email':
      return (
        <svg viewBox="0 0 280 200" fill="none" className={className} aria-hidden="true">
          <rect x="56" y="54" width="168" height="106" rx="12" stroke="#0A0A0A" strokeWidth="4" fill="#FFFFFF" />
          <path d="M62 62L140 116L218 62" stroke="#0A0A0A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="204" cy="60" r="16" fill="#0A0A0A" />
          <path d="M198 60L202.5 64.5L210.5 55.5" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M78 136H122" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'local':
      return (
        <svg viewBox="0 0 280 200" fill="none" className={className} aria-hidden="true">
          <path d="M140 34C108 34 84 58 84 88C84 128 140 172 140 172C140 172 196 128 196 88C196 58 172 34 140 34Z" stroke="#0A0A0A" strokeWidth="4" strokeLinejoin="round" fill="#FFFFFF" />
          <circle cx="140" cy="88" r="20" fill="#0A0A0A" />
          <path d="M98 174H182" stroke="#0A0A0A" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
  }
}
