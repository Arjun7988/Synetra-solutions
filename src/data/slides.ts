import { flags } from './site';

export type Slide = { image: string; tag: string; title: string; text: string; primary: { label: string; href: string }; hidden?: boolean };

/** Home page banner slides (text and buttons). */
export const allSlides: Slide[] = [
  {
    image: '/images/banner-1.jpg',
    tag: 'IT Consulting',
    title: 'Simple, reliable IT solutions for your business',
    text: 'We help companies use technology to work better and grow faster.',
    primary: { label: 'Our Services', href: '/services/' },
  },
  {
    image: '/images/banner-2.jpg',
    hidden: !flags.showStaffing, // 10DLC: staffing slide hidden, text kept
    tag: 'IT Staffing',
    title: 'The right IT people, when you need them',
    text: 'Skilled professionals for contract and full-time roles.',
    primary: { label: 'Staffing Solutions', href: '/services/staffing-solutions/' },
  },
  {
    image: '/images/banner-3.jpg',
    tag: 'Cloud & Data',
    title: 'Secure cloud and data solutions',
    text: 'We move, manage and protect your systems and data.',
    primary: { label: 'Project Solutions', href: '/services/project-solutions/' },
  },
];

/** Slides tied to hidden content (see flags in site.ts) are left out. */
export const visibleSlides = allSlides.filter((s) => !s.hidden);
