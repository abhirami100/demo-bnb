/**
 * Company content — from the existing bnbgroup.org pages and the BnB Group Company Profile (revised edition).
 * Do not add claims, figures or history here that are not in either source.
 */
export const SITE = {
  name: "BnB Group",
  legalName: "Badarat Al-Aamal Trading Company",
  url: "https://bnbgroup.org",
  founded: 2006,
  tollFree: { label: "+966 11 474 7170", href: "tel:+966114747170" },
  phone: { label: "+966 920002268", href: "tel:+966920002268" },
  email: "info@bnbgroup.org",
  whatsapp: "https://wa.me/966557772715",
  linkedin: "https://www.linkedin.com/company/baderat-al-amal-trading-company-bnb-group/",
  /** Shown beside the BnB Group logo (client brief, Dec 2026). Artwork pending final confirmation. */
  partnerLogo: { name: "Zeal International Co.", src: "/brand-assets/zeal-international.webp" },
  hours: ["Saturday – Thursday: 8:30 – 05:30", "Friday – Off Day"],
  headOffice: "Riyadh, KSA",
  branches: ["Dammam", "Jeddah", "Khamis Mushayth"],
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14850035.69365452!2d46.7300538!3d24.6754365!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f04131a30181f%3A0x66d6ba4eb039bd62!2sBNB%20GROUP!5e0!3m2!1sen!2sin!4v1757571834612!5m2!1sen!2sin",
  /** Existing PHP mailer on the current host; the form posts the same urlencoded fields. */
  mailEndpoint: "/mailserver/server.php",
} as const;

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/aboutus/" },
  { label: "Our Brands", href: "/brand/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Contact Us", href: "/contact-us/" },
] as const;

export const COPY = {
  footerIntro:
    "Established in 2006, BADERAT AL-AAMAL is a trusted name in the world of stationery and packaging. With our headquarters in Riyadh, KSA, and branches in Dammam, Jeddah, and Khamis Mushayth, we have swiftly become a leading distributor in Saudi Arabia.",
  homeTagline: "Big Ideas Start with Little Supplies",
  partnerTitle: "Your Trusted Stationery & Packaging Partner",
  partnerBody:
    "We are Baderat al Amal Trading Company (BNB Group), your trusted partner in the world of stationery and packaging. Established in 2006, we have grown to become a leading distributor in Saudi Arabia, with our headquarters in Riyadh and branches in Dammam, Jeddah, and Khamis Mushayth. Our commitment to quality and customer satisfaction has made us a trusted name in the industry. Explore our wide range of products and services, and discover why we are the go-to choice for businesses and individuals alike.",
  aboutIntro:
    "Established in 2006 and headquartered in Riyadh, Saudi Arabia, Badarat Al-Aamal Trading Company (BnB Group) has grown into a well-established and trusted distributor of school stationery, office essentials, and packaging solutions across the Kingdom. With a strong operational presence in Riyadh, Dammam, Jeddah, and Khamis Mushayt, we have built a lasting reputation for delivering superior-quality products and nurturing long-term partnerships with our customers. Our dedicated sales, marketing, and logistics teams work collaboratively to ensure operational excellence, reliable service, and the consistent fulfillment of every commitment. At BnB Group, we believe in sustainable growth built on mutual trust, strong partnerships, and shared success.",
  vision:
    "To deliver high-quality products while consistently exceeding customer expectations and ensuring the highest levels of customer satisfaction.",
  mission:
    "To create meaningful value for our clients by delivering reliable products and services, empowering them to build strong, sustainable, and successful positions in their respective markets.",
  strength:
    "We source our products with an uncompromising commitment to quality, partnering with some of the world’s most reputable manufacturers and global brands. Backed by the resources and distribution network of a diversified trading group, we also possess the agility and capability to promptly fulfill requirements beyond stationery—offering our clients comprehensive, end-to-end sourcing solutions.",
  contactCta: "We are BNB Group. Quality Service is all that matters to us.",
  contactCtaSub: "Kindly Reach out to us for Orders and Queries",
} as const;

export const WHY_BNB = [
  {
    title: "Comprehensive End-to-End Solutions",
    body: "Complete portfolio covering school stationery, corporate office supplies, smart classroom technology, and packaging products.",
  },
  {
    title: "Trusted Market Presence",
    body: "A well-established and respected name across Saudi Arabia with a strong, growing network of loyal national and international clients.",
  },
  {
    title: "Uncompromising Quality & Competitive Value",
    body: "Consistent product and service excellence paired with competitive market pricing.",
  },
  {
    title: "Operational Reliability",
    body: "Prompt, efficient delivery backed by deep buffer stock, high standards of credibility, and proven readiness for government and private tenders.",
  },
  {
    title: "Dedicated Customer Care",
    body: "24/7 customer support and responsive after-sales service across every aspect of our business.",
  },
] as const;

/** Client logos shown on the current About page (no names were published, so alt text stays generic). */
export const CLIENT_LOGOS = [1, 4, 5, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 21, 22, 23, 24, 25].map(
  (n) => `/brand-assets/client${n}.webp`,
);

export const SISTER_CONCERNS = [
  { name: "Zeal International School", logo: "/brand-assets/zealschool.webp" },
  { name: "Huda Al-Noor International School", logo: "/brand-assets/huda-al-noor.webp" },
  { name: "Modern International School", logo: "/brand-assets/mis-logo-transp.png" },
  // Name as printed (in Arabic) on the logo: مؤسسة بدر ناصر البدر للتجارة
  { name: "Bader Nasser Al-Bader Trading Est.", logo: "/brand-assets/al-bader.webp" },
] as const;

/** Lifestyle product photography from the current home page "Our Product Range" strip. */
export const LIFESTYLE = {
  artDesk: "/brand-assets/prod1.webp",
  oilPastels: "/brand-assets/prod2.webp",
  montexSet: "/brand-assets/prod3.webp",
  celloBottles: "/brand-assets/prod4.webp",
  celloPens: "/brand-assets/prod5.webp",
  colourSplit: "/brand-assets/prod6.webp",
  pastelDesk: "/brand-assets/prod7.webp",
  pastelPens: "/brand-assets/prod8.webp",
  store: "/brand-assets/store.webp",
} as const;

/** Main-site navigation (labels come from the i18n dictionary `nav`). Home-2 keeps using NAV above. */
export const MAIN_NAV = [
  { key: "home", href: "/" },
  { key: "about", href: "/aboutus/" },
  { key: "brands", href: "/brand/" },
  { key: "categories", href: "/categories/" },
  { key: "gallery", href: "/gallery/" },
  { key: "wholesale", href: "/wholesale/" },
  { key: "locations", href: "/locations/" },
  { key: "contact", href: "/contact-us/" },
] as const;
export type NavKey = (typeof MAIN_NAV)[number]["key"];

/** Sister concerns keyed for the i18n dictionary `sister`. */
export const SISTER_KEYS = [
  { key: "zeal", logo: "/brand-assets/zealschool.webp" },
  { key: "huda", logo: "/brand-assets/huda-al-noor.webp" },
  { key: "mis", logo: "/brand-assets/mis-logo-transp.png" },
  { key: "bader", logo: "/brand-assets/al-bader.webp" },
] as const;
