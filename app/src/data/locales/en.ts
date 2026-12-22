// English copy — the source of truth for the shared dictionaries.
// fr.ts / es.ts mirror these shapes; any key they omit falls back to the English here.
export const nav = {
  label: {
    property: "Real Estate",
    residences: "Properties",
    legal: "Law",
    privateClient: "Property Management",
    journal: "Journal",
    about: "About",
  },
};

export const footer = {
  tagline: "Lawyers & Private Advisors",
  services: "Our Services",
  servicesLinks: [
    "Law Firm",
    "Real Estate",
    "Private Client Advisory",
  ],
  information: "Information",
  informationLinks: ["About", "Privacy Policy", "Terms & Conditions"],
  contact: "Contact",
  address: [
    "Calle Nuestra Señora de Gracia, 26, bajo",
    "Marbella, Málaga, Spain",
    "+34 952 777 991 · +34 663 109 014",
    "info@legalboutiqueadvisers.com",
  ],
  enquire: "Make a private enquiry",
  whatsapp: "WhatsApp",
  whatsappMessage: "Hello, I would like to make an enquiry about your services in Spain.",
  rights: "© 2021 Legal Boutique Advisers. All rights reserved.",
};

export const ui = {
  showSubmenu: "Show submenu for",
  mainNav: "Main navigation",
  logoLabel: "Legal Boutique Advisers — home page",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  switchLanguage: "Switch language to",
  scrollDown: "Scroll down",
  inquire: "Inquire",
  discoverMore: "Discover more",
  viewAllProperties: "View all properties",
  viewResidence: "View residence",
  explore: "Explore",
  privateEnquiry: "Make a private enquiry",
  cookieSettings: "Cookie settings",
  consentText:
    "We use Google Analytics to understand how our website is used. Analytics cookies are set only if you accept them.",
  consentPrivacy: "Privacy Policy",
  consentDecline: "Decline",
  consentAccept: "Accept analytics",
};

export const form = {
  fullName: "Full name",
  fullNamePlaceholder: "Your full name",
  email: "Email",
  emailPlaceholder: "Your email address",
  phone: "Phone",
  phonePlaceholder: "Your phone number",
  country: "Country of residence",
  countryPlaceholder: "Select a country",
  message: "How can we assist you?",
  messagePlaceholder: "Please tell us more about your enquiry",
  consent: "I confirm that I have read and accept the Privacy Policy.",
  regarding: "Regarding",
  enquiryAbout: "I would like to know more about",
  submit: "Submit enquiry →",
  sending: "Sending…",
  thankYou: "Thank you. We will be in touch shortly.",
  replyNote: "We reply to every enquiry, usually within one working day.",
  errorGeneric: "Something went wrong. Please try again.",
  errorName: "Please tell us your name.",
  errorEmail: "Please enter a valid email address.",
  errorConsent: "We need your consent to contact you.",
  hero: {
    title: "How can we assist you?",
  },
};

export const options = [
  { icon: "key", label: "Property Advisory", value: "property" },
  { icon: "scales", label: "Legal Advisory", value: "legal" },
  { icon: "figure", label: "Private Client Advisory", value: "private-client" },
  { icon: "globe", label: "Another Matter", value: "other" },
];

export const aside = {
  heading: "Discretion is at the heart of everything we do.",
  body: "Your enquiry is confidential and will be read only by a partner.",
};
