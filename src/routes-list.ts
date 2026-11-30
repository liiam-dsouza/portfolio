/** Every top-level page in BRIEF §5. Unbuilt ones render <ComingSoon/> until their phase lands. */
export const pages = [
  'about',
  'projects',
  'writing',
  'workshops',
  'speaking',
  'garden',
  'uses',
  'now',
  'community',
  'contact',
  'terminal',
  'colophon',
] as const

/** Real routes, used by the 404 "did you mean" list and the smoke test. */
export const knownPaths = ['/', ...pages.map((p) => `/${p}`)]
