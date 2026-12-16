/** Every page the tests visit. Add new pages here as they are built. */
export const publicPages = [
  { path: '/', lang: 'fr-CA', alternate: '/en/' },
  { path: '/en/', lang: 'en-CA', alternate: '/' },
] as const;

export const internalPages = ['/styleguide'] as const;
