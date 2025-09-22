import { PageLink } from '@lloydjatkinson/astro-snipcart-design-system';

export const pageLinks: PageLink[] = [
    { label: 'About', to: '/about' },
    { label: 'Shop', to: '/shop' },
    { label: 'FAQs', to: '/faqs' },
    { label: 'Contact', to: '/contact' },
];

// Header uses main links
export const headerPageLinks = pageLinks;

// Footer gets Home link added
export const footerPageLinks: PageLink[] = [
    { label: 'Home', to: '/' },
    ...pageLinks,
];