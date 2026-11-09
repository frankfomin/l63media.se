// Visitors who turned down animations in their system settings (motion can cause dizziness)
export const prefersReducedMotion = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches
