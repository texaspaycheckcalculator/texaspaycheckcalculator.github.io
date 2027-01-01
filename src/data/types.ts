import type { ExampleSpec } from '../lib/examples';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SourceLink {
  label: string;
  url: string;
}

export interface PageSection {
  id: string;
  title: string;
  /** Short label for the table of contents (defaults to title). */
  tocLabel?: string;
  /** HTML content. Use {{EXAMPLES_TABLE}} or {{STATE_COMPARISON_TABLE}} placeholders where needed. */
  html: string;
}

export interface CalculatorPageData {
  slug: string;
  path: string;
  stateKey: string;
  title: string;
  description: string;
  h1: string;
  /** Optional word/phrase at the end of h1 to render in italic accent. */
  h1Em?: string;
  heroLead: string;
  quickAnswer: string;
  /** Optional override for the hero "number to know" fact (used by Spanish pages). */
  heroFact?: { value: string; label: string; note: string };
  examples?: ExampleSpec;
  showStateComparison?: boolean;
  sections: PageSection[];
  faqs: FaqItem[];
  faqTitle?: string;
  sources: SourceLink[];
  related: string[];
  /** Optional direct related cards (used by Spanish pages). */
  relatedLinks?: { href: string; label: string; badge: string; blurb: string }[];
}
