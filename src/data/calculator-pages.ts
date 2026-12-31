import type { CalculatorPageData } from './types';
import texas from './pages/texas';
import florida from './pages/florida';
import nyc from './pages/nyc';
import illinois from './pages/illinois';
import ohio from './pages/ohio';
import michigan from './pages/michigan';
import colorado from './pages/colorado';
import oregon from './pages/oregon';
import adpSalary from './pages/adp-salary';

export const CALCULATOR_PAGES: CalculatorPageData[] = [
  texas,
  florida,
  nyc,
  illinois,
  ohio,
  michigan,
  colorado,
  oregon,
  adpSalary,
];

export const HOME_PAGE = texas;

export function getCalculatorPage(slug: string): CalculatorPageData | undefined {
  return CALCULATOR_PAGES.find((page) => page.slug === slug);
}
