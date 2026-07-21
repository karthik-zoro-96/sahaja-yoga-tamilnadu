export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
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
  about: {
    heading: string;
    // PLACEHOLDER copy — replace with real Sahaja Yoga TN description.
    body: string;
  };
  centersTeaser: {
    heading: string;
    // PLACEHOLDER copy — replace once real center count/locations are known.
    body: string;
    comingSoon: string;
  };
  contact: {
    heading: string;
    body: string;
    phoneLabel: string;
    emailLabel: string;
    whatsappLabel: string;
  };
  footer: {
    rights: string;
  };
};
