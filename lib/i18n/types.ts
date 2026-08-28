export type Quote = {
  text: string;
  attribution: string;
};

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    siteName: string;
    siteNameSecondary: string;
    skipToContent: string;
    home: string;
    about: string;
    comingSoon: string;
    centers: string;
    events: string;
    menu: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    tamilAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    photoCaption: string;
  };
  benefits: {
    heading: string;
    items: string[];
  };
  centers: {
    eyebrow: string;
    title: string;
    // Contains literal "{count}" and "{cityCount}" placeholders.
    subtitle: string;
    mapEyebrow: string;
    mapHeading: string;
    mapCaption: string;
    mapLoading: string;
    callButton: string;
    emailButton: string;
    directionsButton: string;
    allFilter: string;
    emptyMessage: string;
    coordinatorLabel: string;
  };
  about: {
    // Homepage "About the practice" summary card.
    eyebrow: string;
    title: string;
    summary: string;
    quote: string;
    quoteAttribution: string;
    aboutCtaText: string;

    // /about page ("Our Story").
    storyEyebrow: string;
    // Reused as the /about page's <h1>.
    heading: string;
    founderTitle: string;
    founderLifespan: string;
    tnHeading: string;
    // Pre-rendered trusted HTML (parsed from prose/about-body.*.md via `marked`).
    // Not raw text, not raw markdown — never re-escape or re-parse.
    body: string;
    // Pre-rendered trusted HTML from prose/about-founder-bio.*.md.
    founderBio: string;
    // Pre-rendered trusted HTML from prose/about-tn-body.*.md.
    tnBody: string;
    quotes: Quote[];
  };
  centersTeaser: {
    heading: string;
    // Pre-rendered trusted HTML from prose/centers-teaser.*.md.
    body: string;
    comingSoon: string;
  };
  contact: {
    heading: string;
    // Pre-rendered trusted HTML from prose/contact.*.md.
    body: string;
    phoneLabel: string;
    emailLabel: string;
    whatsappLabel: string;
  };
  footer: {
    rights: string;
  };
};
