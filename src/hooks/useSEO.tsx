import { useEffect } from 'react';
import type { Language } from '@/contexts/language';

interface SEOConfig {
  language: Language;
}

const SITE_URL = 'https://easy-pro-web.lovable.app';
const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;

const seoTranslations: Record<Language, { title: string; description: string }> = {
  it: {
    title: 'Alina Lippiello | Architetto · Masterplanning · Paesaggio',
    description: 'Portfolio di Alina Lippiello, architetto e concept designer: urban regeneration, masterplanning, landscape architecture e progettazione urbana.',
  },
  en: {
    title: 'Alina Lippiello | Architect · Masterplanning · Landscape',
    description: 'Portfolio of Alina Lippiello, architect and concept designer: urban regeneration, masterplanning, landscape architecture and urban design.',
  },
  es: {
    title: 'Alina Lippiello | Arquitecta · Masterplanning · Paisaje',
    description: 'Portfolio de Alina Lippiello, arquitecta y concept designer: regeneración urbana, masterplanning, landscape architecture y diseño urbano.',
  },
};

const languageCodes: Record<Language, string> = {
  it: 'it-IT',
  en: 'en-US',
  es: 'es-ES',
};

const ogLocales: Record<Language, string> = {
  it: 'it_IT',
  en: 'en_US',
  es: 'es_ES',
};

const jobTitles: Record<Language, string[]> = {
  it: ['Architetto', 'Concept Designer'],
  en: ['Architect', 'Concept Designer'],
  es: ['Arquitecta', 'Concept Designer'],
};

const languages: Language[] = ['it', 'en', 'es'];

export const useSEO = ({ language }: SEOConfig) => {
  useEffect(() => {
    const { title, description } = seoTranslations[language];
    const pageUrl = language === 'it' ? `${SITE_URL}/` : `${SITE_URL}/?lang=${language}`;

    const setMeta = (
      selector: string,
      attribute: 'name' | 'property',
      key: string,
      content: string,
    ) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    document.title = title;
    document.documentElement.lang = languageCodes[language].split('-')[0];

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[name="robots"]', 'name', 'robots', 'index, follow, max-image-preview:large');
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', pageUrl);
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'Alina Lippiello');
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', ogLocales[language]);
    setMeta('meta[property="og:image"]', 'property', 'og:image', OG_IMAGE_URL);
    setMeta('meta[property="og:image:secure_url"]', 'property', 'og:image:secure_url', OG_IMAGE_URL);
    setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', 'Alina Lippiello — Portfolio di architettura');
    setMeta('meta[property="og:image:width"]', 'property', 'og:image:width', '1200');
    setMeta('meta[property="og:image:height"]', 'property', 'og:image:height', '630');
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', OG_IMAGE_URL);
    setMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', 'Alina Lippiello — Portfolio di architettura');

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = pageUrl;

    document.querySelectorAll('meta[property="og:locale:alternate"]').forEach((element) => element.remove());
    languages.filter((item) => item !== language).forEach((item) => {
      const element = document.createElement('meta');
      element.setAttribute('property', 'og:locale:alternate');
      element.setAttribute('content', ogLocales[item]);
      document.head.appendChild(element);
    });

    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((element) => element.remove());
    languages.forEach((item) => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = languageCodes[item];
      link.href = item === 'it' ? `${SITE_URL}/` : `${SITE_URL}/?lang=${item}`;
      document.head.appendChild(link);
    });

    const xDefault = document.createElement('link');
    xDefault.rel = 'alternate';
    xDefault.hreflang = 'x-default';
    xDefault.href = `${SITE_URL}/`;
    document.head.appendChild(xDefault);

    let jsonLdScript = document.querySelector('script[type="application/ld+json"]');
    if (!jsonLdScript) {
      jsonLdScript = document.createElement('script');
      jsonLdScript.setAttribute('type', 'application/ld+json');
      document.head.appendChild(jsonLdScript);
    }

    jsonLdScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Alina Lippiello',
      url: `${SITE_URL}/`,
      image: OG_IMAGE_URL,
      jobTitle: jobTitles[language],
      description,
      sameAs: ['https://www.linkedin.com/in/alina-lippiello'],
      worksFor: {
        '@type': 'Organization',
        name: 'Studio Alina Lippiello',
      },
      knowsAbout: [
        'Architecture',
        'Urban Regeneration',
        'Masterplanning',
        'Landscape Architecture',
        'Concept Design',
        'Urban Design',
        'Sustainable Design',
      ],
      workLocation: [
        { '@type': 'Place', name: 'Milano, Italy' },
        { '@type': 'Place', name: 'Montreal, Canada' },
        { '@type': 'Place', name: 'Rotterdam, Netherlands' },
        { '@type': 'Place', name: 'Padova, Italy' },
      ],
    });
  }, [language]);
};
