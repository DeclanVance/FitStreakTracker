// Lightweight flat-cartoon inline SVGs. All use currentColor / CSS variables
// so they follow the active theme automatically.

interface DoodleProps {
  className?: string;
}

export function SneakerDoodle({ className = 'h-12 w-12' }: DoodleProps) {
  return (
    <svg viewBox="0 0 80 56" fill="none" className={className} aria-hidden="true">
      {/* body */}
      <path
        d="M8 40c-1-6 1-14 3-18 1.5-3 5-3.5 7-1l6 7c4 4.5 10 7 17 7.5L60 37c7 .8 12 4 12 8v2c0 2.5-1.8 4-4.5 4H14c-4 0-5.3-2-6-5l0-6z"
        fill="var(--accent)"
      />
      {/* sole with tread */}
      <path d="M7 46c22 3 45 3 65 1" stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round" opacity="0.55" />
      <path d="M14 50l2-3m6 4l2-3m6 4l2-3m6 4l2-3m6 4l2-3m6 3l2-3" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      {/* laces */}
      <path d="M28 24l5 4m-7 4l6 4m-9 3l7 4" stroke="white" strokeWidth="2.4" strokeLinecap="round" opacity="0.95" />
      {/* heel tab */}
      <path d="M11 27c-2 3-3 8-3 11l6 1c0-5 1-9 3-12l-6 0z" fill="white" opacity="0.35" />
      {/* smiley face on the side */}
      <circle cx="52" cy="44" r="1.8" fill="var(--ink)" />
      <circle cx="60" cy="44" r="1.8" fill="var(--ink)" />
      <path d="M52 48c2 2.2 6 2.2 8 0" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      {/* motion sparks */}
      <path d="M64 10l2 5m6-7l3 4m6 0l3 3" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

export function CloudDoodle({ className = 'h-12 w-12' }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 44" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 34c-6 0-10-4-10-9s4-9 9-9c1-6 6-10 12-10s11 4 12 10c6 0 10 4 10 9s-4 9-10 9H18z"
        fill="var(--accent)"
        opacity="0.9"
      />
      <circle cx="26" cy="24" r="1.8" fill="var(--ink)" />
      <circle cx="38" cy="24" r="1.8" fill="var(--ink)" />
      <path d="M28 29c2 2 6 2 8 0" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SparkleDoodle({ className = 'h-6 w-6' }: DoodleProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2c.6 4.8 2.4 7.4 8 8-5.6.6-7.4 3.2-8 8-.6-4.8-2.4-7.4-8-8 5.6-.6 7.4-3.2 8-8z"
        fill="var(--accent)"
      />
    </svg>
  );
}

export function PlantDoodle({ className = 'h-12 w-12' }: DoodleProps) {
  return (
    <svg viewBox="0 0 48 56" fill="none" className={className} aria-hidden="true">
      <path d="M24 30c-1-8-6-12-12-13 6-2 11 0 13 4 1-6 5-10 11-10-5 3-8 8-8 14" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 30v-8" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
      <path d="M14 32h20l-2 14c-.3 2-1.6 3-3.6 3H19.6c-2 0-3.3-1-3.6-3L14 32z" fill="var(--accent)" opacity="0.85" />
      <path d="M12 30h24" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function DropletDoodle({ className = 'h-12 w-12' }: DoodleProps) {
  return (
    <svg viewBox="0 0 48 56" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 4C31 15 38 22 38 32c0 9-6 16-14 16s-14-7-14-16c0-10 7-17 14-28z"
        fill="var(--accent)"
        opacity="0.9"
      />
      <circle cx="19" cy="32" r="3" fill="var(--ink)" />
      <circle cx="29" cy="32" r="3" fill="var(--ink)" />
      <path d="M20 39c2 2 6 2 8 0" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function MoonDoodle({ className = 'h-12 w-12' }: DoodleProps) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
      <path
        d="M44 38c-1 .3-2.6.5-4 .5-9 0-16-7-16-16 0-4 1.5-7.6 4-10.3C19 13 12 20.6 12 30c0 9.9 8 18 18 18 6.4 0 11.6-3.6 14-10z"
        fill="var(--accent)"
      />
      <path d="M40 14c.4 2.4 1.6 3.6 4 4-2.4.4-3.6 1.6-4 4-.4-2.4-1.6-3.6-4-4 2.4-.4 3.6-1.6 4-4z" fill="var(--accent)" opacity="0.7" />
    </svg>
  );
}

export function TrophyDoodle({ className = 'h-14 w-14' }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M20 10h24v10c0 8-5 14-12 14s-12-6-12-14V10z" fill="var(--accent)" />
      <path d="M20 14h-7c-1 6 2 10 8 11M44 14h7c1 6-2 10-8 11" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
      <path d="M28 34h8v6h-8zM22 46c0-3 4-6 10-6s10 3 10 6v2H22v-2z" fill="var(--accent)" opacity="0.85" />
      <circle cx="32" cy="18" r="3.5" fill="white" opacity="0.9" />
      <path d="M10 8l2 4m40-4l-2 4M32 2v5" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function CheeringDoodle({ className = 'h-20 w-20' }: DoodleProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <circle cx="40" cy="30" r="16" fill="var(--accent)" opacity="0.9" />
      <circle cx="34" cy="27" r="2" fill="var(--ink)" />
      <circle cx="46" cy="27" r="2" fill="var(--ink)" />
      <path d="M34 34c3 4 9 4 12 0" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M24 20c-2-4-1-8 2-10M56 20c2-4 1-8-2-10" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 48L20 60m30-12l10 12M40 48v14" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
      <path d="M8 34l4 2m-6 6h5m53-8l-4 2m7 4h-5" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function DottedAccent({ className = 'h-8 w-16' }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 24" fill="none" className={className} aria-hidden="true">
      <circle cx="6" cy="12" r="3" fill="var(--accent)" opacity="0.7" />
      <circle cx="20" cy="12" r="2.4" fill="var(--accent)" opacity="0.5" />
      <circle cx="32" cy="12" r="1.8" fill="var(--accent)" opacity="0.35" />
      <circle cx="42" cy="12" r="1.2" fill="var(--accent)" opacity="0.2" />
    </svg>
  );
}
