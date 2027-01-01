import { texasEs, floridaEs, nycEs, illinoisEs, ohioEs, michiganEs } from './states-1';
import { coloradoEs, oregonEs, californiaEs, newJerseyEs, georgiaEs, arizonaEs } from './states-2';
import { pennsylvaniaEs, northCarolinaEs, virginiaEs, washingtonEs, massachusettsEs, marylandEs } from './states-3';
import {
  connecticutEs,
  utahEs,
  iowaEs,
  kentuckyEs,
  louisianaEs,
  nevadaEs,
  tennesseeEs,
} from './states-4';
import { indianaEs, oklahomaEs, southCarolinaEs, alabamaEs, kansasEs } from './states-5';
import { EXTRA_ES_PAGES } from './states-6';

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
  connecticutEs,
  utahEs,
  iowaEs,
  kentuckyEs,
  louisianaEs,
  nevadaEs,
  tennesseeEs,
  indianaEs,
  oklahomaEs,
  southCarolinaEs,
  alabamaEs,
  kansasEs,
  ...EXTRA_ES_PAGES,
];

export const ES_HOME_PAGE = texasEs;

export function getEsPage(slug: string) {
  return ES_CALCULATOR_PAGES.find((page) => page.slug === slug);
}
