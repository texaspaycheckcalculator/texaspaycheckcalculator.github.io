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
import { california } from './pages/california';
import { newJersey } from './pages/new-jersey';
import { georgia } from './pages/georgia';
import { arizona } from './pages/arizona';
import { pennsylvania } from './pages/pennsylvania';
import { northCarolina } from './pages/north-carolina';
import { virginia } from './pages/virginia';
import { washington } from './pages/washington';
import { massachusetts } from './pages/massachusetts';
import { maryland } from './pages/maryland';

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
  california,
  newJersey,
  georgia,
  arizona,
  pennsylvania,
  northCarolina,
  virginia,
  washington,
  massachusetts,
  maryland,
];

export const HOME_PAGE = texas;

export function getCalculatorPage(slug: string): CalculatorPageData | undefined {
  return CALCULATOR_PAGES.find((page) => page.slug === slug);
}
