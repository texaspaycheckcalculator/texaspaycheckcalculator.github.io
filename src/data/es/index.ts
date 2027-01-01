import { texasEs, floridaEs, nycEs, illinoisEs, ohioEs, michiganEs } from './states-1';
import { coloradoEs, oregonEs, californiaEs, newJerseyEs, georgiaEs, arizonaEs } from './states-2';
import { pennsylvaniaEs, northCarolinaEs, virginiaEs, washingtonEs, massachusettsEs, marylandEs } from './states-3';

export const ES_CALCULATOR_PAGES = [
  texasEs,
  floridaEs,
  nycEs,
  illinoisEs,
  ohioEs,
  michiganEs,
  coloradoEs,
  oregonEs,
  californiaEs,
  newJerseyEs,
  georgiaEs,
  arizonaEs,
  pennsylvaniaEs,
  northCarolinaEs,
  virginiaEs,
  washingtonEs,
  massachusettsEs,
  marylandEs,
];

export const ES_HOME_PAGE = texasEs;

export function getEsPage(slug: string) {
  return ES_CALCULATOR_PAGES.find((page) => page.slug === slug);
}
