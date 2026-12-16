/**
 * Interface text used across the site. French is DRAFT(fr) until the copywriter reviews it;
 * English is adapted from the French.
 */
import type { Lang } from './routes';

export const ui = {
  fr: {
    skip: 'Aller au contenu',
    nav: {
      work: 'Réalisations',
      signs: 'Enseignes',
      shop: 'Atelier',
      contact: 'Contact',
      quote: 'Soumission',
      menu: 'Menu',
      close: 'Fermer',
      main: 'Navigation principale',
      langSwitch: 'English',
      langSwitchLabel: 'Read this page in English',
    },
    call: 'Appeler',
    getQuote: 'Demander une soumission',
    quoteShort: 'Soumission',
    viewProject: 'Voir le projet',
    allProjects: 'Toutes les réalisations',
    learnMore: 'En savoir plus',
    toConfirm: 'À confirmer',
    photoToCome: 'Photo à venir',
    demoBanner: 'Version de présentation · les photos et certains textes sont à venir',
    footer: {
      tagline: 'Graphisme · Impression · Signalisation',
      pitch: 'Du logo à l’enseigne allumée, dessinée et fabriquée dans notre atelier.',
      signs: 'Enseignes',
      company: 'Medialux',
      contact: 'Nous joindre',
      privacy: 'Confidentialité',
      faq: 'Questions fréquentes',
      beyond: 'Au-delà de l’enseigne',
      bill96: 'Guide Loi 96',
      rights: 'Tous droits réservés.',
    },
    spec: {
      client: 'Client',
      location: 'Lieu',
      signType: 'Type d’enseigne',
      illumination: 'Éclairage',
      materials: 'Matériaux',
      size: 'Dimensions',
      installed: 'Installation',
    },
    dayNight: { label: 'Voir l’enseigne', day: 'Jour', night: 'Nuit' },
    lightSwitch: { off: 'Éteindre', on: 'Allumer', label: 'Interrupteur de l’enseigne' },
  },
  en: {
    skip: 'Skip to content',
    nav: {
      work: 'Work',
      signs: 'Signs',
      shop: 'Shop',
      contact: 'Contact',
      quote: 'Get a quote',
      menu: 'Menu',
      close: 'Close',
      main: 'Main navigation',
      langSwitch: 'Français',
      langSwitchLabel: 'Lire cette page en français',
    },
    call: 'Call',
    getQuote: 'Get a quote',
    quoteShort: 'Quote',
    viewProject: 'View project',
    allProjects: 'All work',
    learnMore: 'Learn more',
    toConfirm: 'To confirm',
    photoToCome: 'Photo to come',
    demoBanner: 'Presentation version · photos and some text are still to come',
    footer: {
      tagline: 'Design · Print · Signs',
      pitch: 'From the logo to the lit sign, designed and built in our shop.',
      signs: 'Signs',
      company: 'Medialux',
      contact: 'Get in touch',
      privacy: 'Privacy',
      faq: 'FAQ',
      beyond: 'Beyond signs',
      bill96: 'Bill 96 guide',
      rights: 'All rights reserved.',
    },
    spec: {
      client: 'Client',
      location: 'Location',
      signType: 'Sign type',
      illumination: 'Illumination',
      materials: 'Materials',
      size: 'Size',
      installed: 'Installed',
    },
    dayNight: { label: 'See the sign', day: 'Day', night: 'Night' },
    lightSwitch: { off: 'Lights off', on: 'Lights on', label: 'Sign light switch' },
  },
} as const;

export type UI = (typeof ui)[Lang];

export function t(lang: Lang): UI {
  return ui[lang] as UI;
}
