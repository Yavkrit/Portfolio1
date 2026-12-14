import { projects } from '../data/portfolioData';

export const EMAIL = 'yvashishtha04@gmail.com';

// Optimised visuals for the projects that have one.
export const projectMedia = {
  'thz-imaging': { src: '/images/v2/thz-scan.webp', fit: 'contain', dark: true },
  lime: { src: '/images/v2/lime-diagram.webp', fit: 'contain' },
  'onvif-vms': { src: '/images/v2/camera-lens.webp', fit: 'cover' },
};

export const isCapstone = (p) => /capstone/i.test(p.badge || '');
export const featuredProjects = projects.filter((p) => !isCapstone(p));
export const capstoneProjects = projects.filter(isCapstone);
export const pad = (n) => String(n).padStart(2, '0');
