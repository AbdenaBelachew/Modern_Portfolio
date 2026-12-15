export type Social = {
  label: 'GitHub' | 'LinkedIn' | 'Email';
  handle: string;
  href: string;
};

export const email = 'Abdiolbelachew@gmail.com';
export const phone = { display: '+251 966 780 537', href: 'tel:+251966780537' };

export const socials: Social[] = [
  { label: 'GitHub', handle: 'AbdenaBelachew', href: 'https://github.com/AbdenaBelachew' },
  { label: 'LinkedIn', handle: 'in/abdenab', href: 'https://www.linkedin.com/in/abdenab' },
  { label: 'Email', handle: email, href: `mailto:${email}` },
];
