export type CountryFlag = {
  name: string;
  /** two-letter ISO 3166-1 alpha-2 code, lowercase, matching flag-icons classes (e.g. "sg" for Singapore) */
  flagCode: string;
};

export type ChartItem = {
  rank: number;
  name: string;
  value: string;
  raw: number;
  /** Display label overriding the numeric rank (e.g. "=2" for a tied rank). Falls back to `rank` when absent. */
  rankLabel?: string;
  /** When set, this item represents a tied group of countries — rendered as flags + names instead of a single name. */
  countries?: CountryFlag[];
  /** Rank in the comparison year (see RankingArticle.comparisonLabel). Drives the ▲▼ badge and the "Biggest movers" tab. */
  prevRank?: number;
};

export type DetailedEntry = {
  rank: number;
  name: string;
  earnings: string;
  category: string;
  revenueSources?: string;
  origin?: string;
  blurb?: string;
  standoutFact?: string;
  sourceTag?: string;
  wikipediaUrl?: string;
  rankLabel?: string;
  countries?: CountryFlag[];
  /** Optional photo shown at the top of the entry (open and collapsed). Only freely licensed
   * images (CC0 / public domain / CC BY / CC BY-SA), stored under /public and credited. */
  image?: EntryImage;
};

export type EntryImage = {
  /** Path under /public, e.g. "/rankings/<slug>/<file>.webp" */
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Photographer / author as credited on the source page */
  author: string;
  /** e.g. "CC BY-SA 4.0", "CC0", "Public domain" */
  license: string;
  licenseUrl?: string;
  /** The file's page on Wikimedia Commons (or other source) */
  sourceUrl: string;
  /** Optional line shown before the credit, e.g. "Deep Water Bay, Hong Kong: the area, not the house." */
  caption?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type RelatedLink = {
  title: string;
  href: string;
  comingSoon?: boolean;
};

export type CalloutBox = {
  label: string;
  body: string;
};

/** A short secondary ranking table shown after the detailed entries (e.g. the same ranking limited to large economies). */
export type ExtraTable = {
  title: string;
  intro: string;
  /** Heading of the name column, e.g. "City". Defaults to "Economy". */
  nameLabel?: string;
  /** Hide the Rank column, for lists that are not a ranking. */
  hideRank?: boolean;
  valueLabel: string;
  secondaryLabel?: string;
  rows: { rank: string; name: string; value: string; secondary?: string }[];
  note?: string;
};

export type KeyTakeawayData = {
  stat: string;
  label: string;
  comparisonStat: string;
  comparisonLabel: string;
  note: string;
};

export type SourceLink = {
  label: string;
  href: string;
};

export type SourceNoteData = {
  dataPeriod: string;
  lastUpdated: string;
  sources: string;
  methodology: string;
  /** Optional list of direct source links shown under the Sources line. */
  sourceLinks?: SourceLink[];
};

export type RentCalculatorPlace = {
  name: string;
  /** Limit in percent. Leave out where there is no fixed limit. */
  limit?: number;
  /** Shown instead of a result when there is no `limit`. */
  noLimitTitle?: string;
  /** Checkbox text; when ticked, the home is treated as not covered. */
  exemptQuestion?: string;
  /** Homes at or above this monthly rent are not covered. */
  exemptFromRent?: number;
  exemptRentText?: string;
  note: string;
  /** Official page. */
  href: string;
};

export type RentCalculatorData = {
  title: string;
  defaultPlace: string;
  defaultRent: number;
  places: RentCalculatorPlace[];
  footnote: string;
};

export type TfsaCalculatorData = {
  title: string;
  /** Yearly TFSA limits in dollars, one per year, starting with 2009. The last one is the year shown. */
  limits: number[];
  defaultBirthYear: number;
  officialHref: string;
  footnote: string;
};

export type FhsaCalculatorData = {
  title: string;
  /** The year the room is shown for. */
  year: number;
  officialHref: string;
  footnote: string;
};

export type CppCalculatorData = {
  title: string;
  /** Monthly CPP retirement pension at 65, in cents. */
  averageCents: number;
  maximumCents: number;
  officialHref: string;
  footnote: string;
};

export type IndiaSpendingCalculatorData = {
  title: string;
  defaultPlace: string;
  /** Average monthly spending per person in rupees, towns and cities vs villages. */
  places: { name: string; city: number; village: number }[];
  india: { city: number; village: number };
  footnote: string;
};

export type RankingArticle = {
  slug: string;

  // Metadata / SEO
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  twitterDescription: string;

  // Header
  eyebrow: string;
  title: string;
  dek: string;
  publishedDate: string;
  lastUpdated: string;
  dataPeriod: string;

  // Body content
  /** Answers the title in 1-3 short sentences, about 40 words. */
  quickAnswer: string;
  /** Optional one-line caveat shown right under the quick answer (who is not covered, what is an estimate). */
  keyNote?: string;
  introParagraph: string;
  /** Optional highlighted callout box shown after the intro (e.g. an exclusion explanation). */
  calloutBox?: CalloutBox;
  /** Optional interactive rent-increase calculator, shown right after the quick answer. */
  rentCalculator?: RentCalculatorData;
  /** Optional interactive TFSA room calculator, shown in the same place. */
  tfsaCalculator?: TfsaCalculatorData;
  /** Optional interactive FHSA room calculator, shown in the same place. */
  fhsaCalculator?: FhsaCalculatorData;
  /** Optional compare-your-spending calculator for Indian states, shown in the same place. */
  indiaSpendingCalculator?: IndiaSpendingCalculatorData;
  /** Optional CPP-by-starting-age calculator, shown in the same place. */
  cppCalculator?: CppCalculatorData;
  /** Optional heading for the entries list, for lists that are not a ranking. */
  entriesTitle?: string;
  /** Optional further callout boxes, shown right after `calloutBox`. */
  extraCallouts?: CalloutBox[];

  chartTitle: string;
  chartSource: string;
  chartItems: ChartItem[];
  chartTapNote: string;
  /** Optional override for the DetailedEntry value's label (defaults to "Estimated earnings:").
   * Use this when the ranked value isn't earnings/compensation - e.g. "Market capitalization:" for a companies ranking. */
  entryValueLabel?: string;

  /** Optional "looking for the other list?" note shown at the top of the article, linking to a
   * closely related Viszlyn ranking that people often confuse with this one (e.g. all-time vs this year). */
  switcher?: { text: string; linkText: string; href: string };
  /** Optional companion YouTube video, embedded under the intro and added as VideoObject JSON-LD. */
  video?: ArticleVideo;
  /** Custom designed hero graphic. Replaces the auto block mosaic on the page and is used as the share image. */
  heroImage?: ArticleHeroImage;
  /** True when a lower value ranks better (e.g. crime). The auto mosaic then uses equal blocks instead of sizing by value. */
  lowerIsBetter?: boolean;
  /** Comparison year for rank changes (e.g. "2026"). Together with chartItems[].prevRank it shows ▲▼ badges and a "Biggest movers" tab. */
  comparisonLabel?: string;
  /** How many of the top entries render expanded; the rest are collapsed accordion rows (still in the HTML). Default: all when there are 10 or fewer entries, otherwise 3. */
  openEntries?: number;

  detailedEntries: DetailedEntry[];

  /** Optional short secondary table shown after the detailed entries. */
  extraTable?: ExtraTable;
  /** Optional further tables, shown right after `extraTable`. */
  extraTables?: ExtraTable[];

  keyTakeaway: KeyTakeawayData;
  sourceNote: SourceNoteData;
  faqItems: FaqItem[];
  relatedLinks: RelatedLink[];
};

export type ArticleVideo = {
  /** The 11-character YouTube video id (from youtu.be/<id>). */
  youtubeId: string;
  title: string;
  description: string;
  /** ISO 8601 date the video was published, e.g. "2026-10-25". */
  /** "YYYY-MM-DD" or a full ISO 8601 datetime with timezone (date-only is published as midday UTC) */
  uploadDate: string;
  /** ISO 8601 duration, e.g. "PT6M1S". */
  duration: string;
};

export type ArticleHeroImage = {
  /** WebP under /public shown on the article page, e.g. "/heroes/<slug>.webp" (2x of width x height) */
  src: string;
  /**
   * Show `src` at the top of the article. Default true. Set false to keep the automatic
   * block mosaic on the page and use the image only for sharing / Google Discover (ogSrc).
   */
  onPage?: boolean;
  /** 1200x630 PNG under /public, used for Open Graph, Twitter and Google Discover */
  ogSrc: string;
  alt: string;
};
