import type { IconName } from './components/Icon.astro';

export const site = {
  name: 'Adam Ahmed',
  title: 'Adam Ahmed — typesthings',
  description:
    'Adam Ahmed is co-founder and CTO of Released. Before that, he was a founding engineer and team lead on Atlassian’s Bitbucket Server.',
  email: 'hitsthings+typesthings.com@gmail.com',
  socialImage: '/images/social-share.jpg',
  socialImageAlt: 'Adam Ahmed — co-founder and CTO of Released',
  jobTitle: 'Co-founder and CTO',
  employer: { name: 'Released', url: 'https://released.so' },
  links: [
    { text: 'LinkedIn', url: 'https://www.linkedin.com/in/adamahmed/', icon: 'linkedin' },
    { text: 'GitHub', url: 'https://github.com/hitsthings', icon: 'github' },
  ] satisfies { text: string; url: string; icon: IconName }[],
  nav: [
    { text: 'Projects', url: '/projects/' },
    { text: 'Writing', url: '/posts/' },
    { text: 'Contact', url: '/contact/' },
  ],
};
