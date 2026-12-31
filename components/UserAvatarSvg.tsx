'use client';

import avatarMaleGlasses from '@/src/assets/images/avatar_male_glasses_full_1798707408936.jpg';
import avatarMaleCurly from '@/src/assets/images/avatar_male_curly_1798707374809.jpg';
import avatarMaleArchitect from '@/src/assets/images/avatar_male_beanie_1798707376771.jpg';
import avatarFemaleBob from '@/src/assets/images/avatar_female_bob_1798707374762.jpg';
import avatarFemaleBlonde from '@/src/assets/images/avatar_female_blonde_1798707376940.jpg';
import avatarFemaleHijab from '@/src/assets/images/avatar_female_hijab_1798707376330.jpg';

interface UserAvatarSvgProps {
  name: string;
  seed?: number;
  size?: number;
}

const MALE_AVATARS = [avatarMaleGlasses, avatarMaleCurly, avatarMaleArchitect];
const FEMALE_AVATARS = [avatarFemaleBob, avatarFemaleBlonde, avatarFemaleHijab];

const FEMALE_FIRST_NAMES = new Set([
  'elena', 'rachel', 'sophia', 'hannah', 'katrin', 'charlotte', 'nadia', 'layla',
  'claire', 'melissa', 'stephanie', 'natalie', 'lauren', 'brianna', 'monica',
  'ashley', 'vanessa', 'megan', 'kelsey', 'amber', 'courtney', 'allison',
  'heather', 'rebecca', 'sophie', 'amelia', 'grace', 'eleanor', 'freya', 'isla',
  'poppy', 'chloe', 'harriet', 'lucy', 'ruby', 'mia', 'georgia', 'zainab',
  'mariam', 'hessa', 'noura', 'amna', 'salma', 'dina', 'huda', 'rana', 'maya',
  'nadine', 'priya', 'fatima', 'laila', 'anika', 'julia',
]);

const HIJAB_PREFERRED_NAMES = new Set([
  'nadia', 'layla', 'zainab', 'mariam', 'hessa', 'noura', 'amna', 'salma',
  'dina', 'huda', 'rana', 'fatima', 'laila',
]);

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export default function UserAvatarSvg({ name, seed = 0 }: Omit<UserAvatarSvgProps, 'size'> & { size?: number }) {
  const cleanFirst = name
    .replace(/^Dr\.\s+/i, '')
    .trim()
    .split(/[\s-]+/)[0]
    .toLowerCase();

  const isFemale = FEMALE_FIRST_NAMES.has(cleanFirst);
  const hash = hashString(name);

  let chosen = MALE_AVATARS[(hash + seed) % MALE_AVATARS.length];
  if (isFemale) {
    if (HIJAB_PREFERRED_NAMES.has(cleanFirst)) {
      chosen = avatarFemaleHijab;
    } else {
      const nonHijab = [avatarFemaleBob, avatarFemaleBlonde];
      chosen = nonHijab[(hash + seed) % nonHijab.length];
    }
  }

  return (
    <div className="relative w-12 h-12 shrink-0 rounded-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={chosen.src}
        alt={`${name} avatar`}
        loading="lazy"
        decoding="async"
        className="w-full h-full rounded-full object-cover object-center ring-2 ring-light-outline-variant/80 bg-light-surface-container-low shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:ring-light-secondary"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-light-primary border-[1.5px] border-white flex items-center justify-center shadow-xs"
      >
        <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" fill="none">
          <path
            d="M2.5 6.2L4.9 8.6L9.5 3.6"
            stroke="#7FF5F4"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </div>
  );
}
