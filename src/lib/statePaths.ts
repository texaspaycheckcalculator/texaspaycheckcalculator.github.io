import type { StateKey } from './tax';

/** Static calculator paths for each supported state selector value. */
export const STATE_PATHS: Partial<Record<StateKey, string>> = {
  TX: '/',
  FL: '/florida-paycheck-calculator/',
  NYC: '/nyc-paycheck-calculator/',
  IL: '/illinois-paycheck-calculator/',
  OH: '/ohio-paycheck-calculator/',
  MI: '/michigan-paycheck-calculator/',
  CO: '/colorado-paycheck-calculator/',
  OR: '/oregon-paycheck-calculator/',
  OTHER: '/adp-salary-paycheck-calculator/',
};
