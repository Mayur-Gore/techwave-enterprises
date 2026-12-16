/**
 * Motion constants & helper utilities for consistent timing across the site.
 */

export const MOTION_TIMING = {
  micro: 200,
  route: 260,
  reveal: 600,
  staggerStep: 75,
};

/**
 * Returns inline transitionDelay style when staggered reveals are active.
 */
export function getStaggerStyle(index, stepMs = MOTION_TIMING.staggerStep, baseMs = 0) {
  return {
    transitionDelay: `${baseMs + index * stepMs}ms`,
  };
}
