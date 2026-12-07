/**
 * English copy. Company facts are taken from the existing bnbgroup.org pages — do not add claims,
 * figures or history that are not on the current site. `ar.ts` must mirror this shape exactly.
 *
 * Headlines with a serif accent word are written as [before, accent, after].
 */
type Accent = readonly [string, string, string];

export const en = {
  locale: "en",

  seo: {
    siteName: "BnB Group",
    defaultTitle: "BnB Group | Wholesale Stationery & School Supplies Distributor in Saudi Arabia",
    defaultDescription:
      "BnB Group (Badarat Al-Aamal Trading Company) — trusted stationery & packaging distributor in Saudi Arabia since 2006. Wholesale school and office supplies from Riyadh, Dammam, Jeddah and Khamis Mushayth.",
    pages: {
      home: {
        title: "BnB Group | Wholesale Stationery & School Supplies Distributor in Saudi Arabia",
        description:
          "Stationery distributor in Saudi Arabia and stationery supplier to the GCC since 2006. Wholesale school and office supplies, bulk stationery and trusted brands — Cello, Kangaro, BnB, Camlin, Pelikan and more — from Riyadh, Dammam, Jeddah and Khamis Mushayth.",
      },
      about: {
        title: "About Us | Stationery Distributor in Saudi Arabia Since 2006",
        description:
          "Badarat Al-Aamal Trading Company (BnB Group) is a leading school and office stationery distributor in Saudi Arabia, founded in 2006 with its head office in Riyadh and branches in Dammam, Jeddah and Khamis Mushayth.",
      },
      brands: {
        title: "Stationery Brands We Distribute in KSA | Cello, Kangaro, BnB & More",
        description:
          "BnB Group distributes Cello, Kangaro, BnB, Camlin, Smart Kids, Montex, Flex Office, Pelikan, boardEx, DBNB and Double A across Saudi Arabia — school and office supplies from trusted brands.",
      },
      categories: {
        title: "Shop Stationery by Category | School & Office Supplies KSA",
        description:
          "Explore stationery by category — writing instruments, notebooks & paper, art & craft, school supplies, office stationery, packaging and classroom technology. Stationery supplier in Saudi Arabia and the GCC.",
      },
      rfq: {
        title: "Request a Quotation | Bulk Stationery Supplier Saudi Arabia",
        description:
          "Request a quotation from BnB Group — wholesale stationery, school and office supplies in bulk for retailers, schools and businesses in Riyadh, across KSA and the GCC.",
      },
      gallery: {
        title: "Stationery Products Gallery | School & Office Supplies KSA",
        description:
          "Browse genuine stationery products from Camlin, Flexoffice, Pelikan, BnB Arabic & English notebooks and Art & Craft — school and office supplies distributed by BnB Group across Saudi Arabia.",
      },
      contact: {
        title: "Contact Us | Stationery Supplier in Riyadh, Saudi Arabia",
        description:
          "Contact BnB Group for stationery orders and queries. Head office in Riyadh with branches in Dammam, Jeddah and Khamis Mushayth. Call +966 920002268, toll free +966 11 474 7170, or email info@bnbgroup.org.",
      },
      wholesale: {
        title: "Wholesale Stationery Saudi Arabia | Bulk School & Office Supplies",
        description:
          "Request a wholesale quote from BnB Group — bulk stationery, wholesale school supplies and office supplies for retailers, wholesalers, schools and corporate buyers in Riyadh, across KSA and the GCC.",
      },
      locations: {
        title: "Our Branches | Stationery Distributor in Riyadh, Dammam, Jeddah & Khamis Mushayth",
        description:
          "BnB Group stationery branches across Saudi Arabia: head office in Riyadh and branches in Dammam, Jeddah and Khamis Mushayth. Contact details, opening hours and wholesale enquiries.",
      },
      privacy: {
        title: "Privacy Policy",
        description: "How BnB Group collects, uses and protects your information when you use bnbgroup.org.",
      },
    },
    location: {
      title: (city: string) => `Stationery Wholesale & Supplies in ${city}`,
      description: (city: string, hq: boolean) =>
        `${hq ? "BnB Group head office" : "BnB Group branch"} in ${city}, Saudi Arabia — wholesale stationery, school and office supplies from Cello, Kangaro, BnB, Camlin, Pelikan and more. Request a wholesale quote or contact our team.`,
    },
  },

  common: {
    skip: "Skip to content",
    home: "Home",
    breadcrumb: "Breadcrumb",
    homeAria: "BnB Group — home",
    tollFree: "Toll free",
    email: "Email",
    whatsapp: "WhatsApp",
    callUs: "Call us",
    chatWithTeam: "Chat with our team",
    chatWithUs: "Chat with us",
    whatsappAria: "Chat with BnB Group on WhatsApp",
    enquire: "Enquire",
    enquireNow: "Enquire now",
    wholesaleQuote: "Request a Quotation",
    wholesaleQuoteShort: "Request a quote",
    exploreByBrand: "Explore by Brand",
    exploreByCategory: "Explore by Category",
    downloadCatalogue: "Download Catalogue",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    menu: "Menu",
    primaryNav: "Primary",
    mobileNav: "Mobile",
    footerNav: "Footer",
    switchLabel: "العربية",
    switchAria: "Switch to Arabic",
    hq: "HQ",
    headOffice: "Head office",
    branch: "Branch",
    comingSoon: "Coming soon",
    openingSoon: "Opening soon",
    newStore: "New store",
    newStoreBody: "A new BnB store is opening soon. Watch this space for the location and opening date.",
    optional: "(optional)",
    scroll: "Scroll",
    scrollAria: "Scroll to content",
    backToTop: "Back to top",
    privacy: "Privacy Policy",
    explore: "Explore",
    visitUs: "Visit us",
    ourLocations: "Our locations",
    tollFreeSuffix: "toll free",
    products: (n: number) => `${n} products`,
    viewProducts: (n: number) => `View ${n} products`,
    productNo: (collection: string, n: number) => `${collection} — No. ${n}`,
    productAlt: (collection: string, n: number) => `${collection} stationery product No. ${n}, distributed by BnB Group in Saudi Arabia`,
    rights: "BnB Group",
  },

  nav: {
    home: "Home",
    about: "About Us",
    brands: "Our Brands",
    categories: "Categories",
    gallery: "Gallery",
    wholesale: "Wholesale",
    locations: "Branches",
    contact: "Contact Us",
  },

  cities: {
    riyadh: "Riyadh",
    dammam: "Dammam",
    jeddah: "Jeddah",
    "khamis-mushayt": "Khamis Mushayth",
  },
  country: "Saudi Arabia",

  hours: ["Saturday – Thursday: 8:30 – 05:30", "Friday – Off Day"],
  hoursShort: "Sat–Thu 8:30–5:30",

  copy: {
    legalName: "Badarat Al-Aamal Trading Company",
    footerIntro:
      "Established in 2006, BADERAT AL-AAMAL is a trusted name in the world of stationery and packaging. With our headquarters in Riyadh, KSA, and branches in Dammam, Jeddah, and Khamis Mushayth, we have swiftly become a leading distributor in Saudi Arabia.",
    homeTagline: "Big Ideas Start with Little Supplies",
    partnerBody:
      "We are Baderat al Amal Trading Company (BNB Group), your trusted partner in the world of stationery and packaging. Established in 2006, we have grown to become a leading distributor in Saudi Arabia, with our headquarters in Riyadh and branches in Dammam, Jeddah, and Khamis Mushayth. Our commitment to quality and customer satisfaction has made us a trusted name in the industry. Explore our wide range of products and services, and discover why we are the go-to choice for businesses and individuals alike.",
    aboutIntro:
      "Established in 2006 and headquartered in Riyadh, Saudi Arabia, Badarat Al-Aamal Trading Company (BnB Group) has grown into a well-established and trusted distributor of school stationery, office essentials, and packaging solutions across the Kingdom. With a strong operational presence in Riyadh, Dammam, Jeddah, and Khamis Mushayt, we have built a lasting reputation for delivering superior-quality products and nurturing long-term partnerships with our customers. Our dedicated sales, marketing, and logistics teams work collaboratively to ensure operational excellence, reliable service, and the consistent fulfillment of every commitment. At BnB Group, we believe in sustainable growth built on mutual trust, strong partnerships, and shared success.",
    aboutIntroShort:
      "Established in 2006 and headquartered in Riyadh, Saudi Arabia, Badarat Al-Aamal Trading Company (BnB Group) has grown into a well-established and trusted distributor of school stationery, office essentials, and packaging solutions across the Kingdom, with a strong operational presence in Riyadh, Dammam, Jeddah, and Khamis Mushayt.",
    vision:
      "To deliver high-quality products while consistently exceeding customer expectations and ensuring the highest levels of customer satisfaction.",
    mission:
      "To create meaningful value for our clients by delivering reliable products and services, empowering them to build strong, sustainable, and successful positions in their respective markets.",
    strength:
      "We source our products with an uncompromising commitment to quality, partnering with some of the world’s most reputable manufacturers and global brands. Backed by the resources and distribution network of a diversified trading group, we also possess the agility and capability to promptly fulfill requirements beyond stationery—offering our clients comprehensive, end-to-end sourcing solutions.",
    contactCta: "We are BNB Group. Quality Service is all that matters to us.",
    contactCtaSub: "Kindly Reach out to us for Orders and Queries",
  },

  why: [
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
  ],

  collections: {
    camlin: {
      name: "Camlin",
      short: "Camlin",
      summary: "Colours, crayons, pastels, brushes and art essentials from the Camlin & Camel range.",
    },
    flexoffice: {
      name: "Flexoffice",
      short: "Flexoffice",
      summary: "Writing, marking and office supplies by Flexoffice, Colokit and Bizner.",
    },
    pelikan: {
      name: "Pelikan",
      short: "Pelikan",
      summary: "Writing, painting, office and premium writing instruments from Pelikan.",
    },
    "english-notebook": {
      name: "Arabic & English Notebooks",
      short: "Notebooks",
      summary: "BnB Arabic & English notebooks — classic covers and illustrated spiral editions.",
    },
    "art-craft": {
      name: "Art & Craft",
      short: "Art & Craft",
      summary: "Crepe and colour papers, drawing and colouring books, craft and party essentials.",
    },
  },

  sister: {
    zeal: "Zeal International School",
    huda: "Huda Al-Noor International School",
    mis: "Modern International School",
    muna: "Al Muna International School",
  },

  promo: {
    label: "Current offer",
    close: "Hide offer",
  },

  home: {
    hero: {
      eyebrow: "School & office stationery · Saudi Arabia",
      title: ["Where ", "Creativity", " Begins."] as Accent,
      body: "Explore a world of thoughtfully selected stationery and office essentials designed to inspire creativity and productivity.",
      primary: "Explore Our Collection",
      artAlt: (brand: string) => `${brand} stationery products distributed by BnB Group`,
    },
    intro: {
      title: ["Your trusted ", "stationery", " & packaging partner"] as Accent,
      established: "Established",
      headOffice: "Head office",
      branches: "Branches",
      caption: "Stationery & packaging, since 2006",
      photoAlt: "Cello Finegrip Neo, Butterflow and Tri-Mate pens from the brands BnB Group distributes",
    },
    showcase: {
      heading: "Product showcase",
      notebookNote: ["Big ideas", "start with", "little supplies."],
      goTo: (i: number, name: string) => `Go to chapter ${i}: ${name}`,
      chapters: [
        {
          kicker: "Notebooks",
          title: ["Pages that open ", "every", " idea."] as Accent,
          body: "Smartkids notebooks are high-quality notebooks and are well accepted by most of the schools in the Kingdom — alongside BnB’s own Arabic & English notebook range.",
          link: "Browse Arabic & English Notebooks",
        },
        {
          kicker: "Writing instruments",
          title: ["Made to ", "write", ", every day."] as Accent,
          body: "We are the sole distributor of Cello pen, and Cello Trimate is the most selling ball point pen in KSA — with Montex, Flexoffice and Pelikan alongside.",
          link: "Meet our brands",
        },
        {
          kicker: "Colour & art",
          title: ["A spectrum for ", "every", " artist."] as Accent,
          body: "Camel and Camlin have over 2000 innovative products — the most recognized stationery and art brand in India as well as abroad.",
          link: "Explore Camlin",
        },
        {
          kicker: "One partner",
          title: ["A to Z, for school ", "&", " office."] as Accent,
          body: "We offer a comprehensive range of stationery supplies and packaging products, providing an all-encompassing solution for your needs.",
          link: "See the full collection",
        },
      ],
    },
    collections: {
      eyebrow: "Our product range",
      title: ["Five collections, ", "one", " trusted source."] as Accent,
      viewAll: "View the full gallery",
    },
    featured: {
      eyebrow: "Best sellers & trending",
      title: ["Popular on our ", "shelves", "."] as Accent,
      body: "Popular, trending and recommended products from across our range. Tap any piece for a closer look.",
      keepScrolling: "Keep scrolling",
    },
    wholesale: {
      eyebrow: "Wholesale",
      title: ["Buying in ", "bulk", "? We supply the Kingdom."] as Accent,
      body: "Retailers, wholesalers, schools and corporate buyers order school and office stationery from BnB Group in bulk — from our head office in Riyadh and branches in Dammam, Jeddah and Khamis Mushayth.",
      audiences: ["Retailers & stationery shops", "Wholesalers & distributors", "Schools & institutions", "Corporate & office buyers"],
      secondary: "How wholesale works",
    },
    why: {
      eyebrow: "Why BNB",
      title: ["Built on ", "trust", ", delivered with care."] as Accent,
    },
    story: {
      eyebrow: "About BnB Group",
      title: ["More than stationery. ", "A part of every idea.", ""] as Accent,
      cta: "Our story",
      facts: ["Established in Riyadh", "Years serving the Saudi market", "Cities across the Kingdom"],
      badge: (year: number) => `Stationery • Packaging • Since ${year} •`,
      photoAlts: ["Camel art supplies and paints laid out on a desk", "Pens arranged on a red notebook", "Camel oil pastels and crayons in bright colours"],
    },
    marquee: {
      eyebrow: "Our brands",
      title: ["Names you ", "already", " trust."] as Accent,
      all: "All brands",
    },
    stores: {
      eyebrow: "Stores & warehouse",
      title: ["Find us across ", "the Kingdom", "."] as Accent,
      body: "Our head office in Riyadh and branches in Dammam, Jeddah and Khamis Mushayth keep stock moving to retailers, schools and offices across Saudi Arabia.",
      all: "All branches",
      directions: "Get directions",
      details: "Branch details",
      call: "Call",
      slot: "Photo / video slot",
    },
    cta: {
      title: ["Quality service is ", "all", " that matters to us."] as Accent,
      badge: "Contact us • Orders & queries • ",
      open: "Open now",
      closed: "Closed now",
      hqLabel: "Riyadh HQ",
      contactAria: "Contact us",
    },
  },

  about: {
    crumb: "About Us",
    title: ["More than stationery. ", "A part of every idea.", ""] as Accent,
    introHeading: "Introduction",
    photoAlt: "Colourful Pelikan stationery flat lay: colour pencils, fineliners, crayons, watercolours and pens",
    chairmanHeading: "Chairman's Message",
    // Reconstructed from the live bnbgroup.org/aboutus text, which is garbled; confirm wording with the client.
    chairmanQuote:
      "A journey of a thousand miles begins with a single step, and that is how BnB began. By the grace of God, and then through the efforts of our team, our business has moved from success to success. Thank you to everyone who has contributed to our company's success. I hope they will continue their efforts in the years ahead.",
    chairmanName: "Nasser bin Bader Al-Bader",
    chairmanRole: "Chairman of the Board",
    chairmanPhotoAlt: "Nasser bin Bader Al-Bader, Chairman of BnB Group",
    pillarsAria: "Vision, mission and strength",
    pillars: { vision: "Vision", mission: "Mission", strength: "Strength" },
    clientsEyebrow: "Our clients",
    clientsTitle: ["Trusted by retailers ", "&", " schools across the Kingdom."] as Accent,
    clientLogo: (i: number) => `Client logo ${i}`,
    sisterEyebrow: "Our sister concerns",
    sisterTitle: ["Part of a ", "wider", " family."] as Accent,
  },

  brands: {
    crumb: "Our Brands",
    title: ["Brands we ", "bring", " to the Kingdom."] as Accent,
    intro: "From everyday ball pens to premium writing instruments, art colours, paper and classroom technology.",
    navAria: "Brands",
    logoAlt: (name: string) => `${name} logo`,
    productsAlt: (name: string) => `${name} stationery products distributed in Saudi Arabia by BnB Group`,
    linesAria: (name: string) => `${name} product lines`,
    linesLabel: "Product lines",
  },

  gallery: {
    crumb: "Gallery",
    title: ["The ", "collection", "."] as Accent,
    intro: (n: number, c: number) => `${n} genuine products across ${c} collections. Filter by collection, then open any piece full-screen.`,
    all: "All products",
    allSummary: "Browse the full range — Camlin, Flexoffice, Pelikan, BnB Arabic & English notebooks and Art & Craft.",
    filtersAria: "Filter by collection",
    showing: (shown: number, total: number) => `Showing ${shown} of ${total}`,
    enquire: "Enquire about this product",
    open: "Open",
    every: "Every collection",
    loadMore: "Load more products",
    view: (label: string) => `View ${label}`,
    aboutBrand: (name: string) => `About ${name}`,
    aria: "Product gallery",
  },

  lightbox: {
    close: "Close viewer",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    prev: "Previous product",
    next: "Next product",
    enquire: "Enquire about this",
  },

  contact: {
    crumb: "Contact Us",
    title: ["Let’s ", "talk", " stationery."] as Accent,
    formAria: "Contact form and details",
    address: "Address",
    headOffice: "Head Office",
    branches: "Branches",
    information: "Information",
    open: "We’re open",
    whatsapp: "Chat with us on WhatsApp",
    mapAria: "Map",
    mapTitle: "BnB Group location on Google Maps",
    wholesaleNote: "Buying in bulk for a shop, school or business?",
  },

  form: {
    name: "Name",
    company: "Company",
    email: "Email",
    phone: "Phone",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    orCall: "Or call",
    errName: "Please enter your name.",
    errEmail: "Please enter your email.",
    errEmailInvalid: "Please enter a valid email address.",
    errPhone: "Please enter your phone number.",
    errPhoneInvalid: "Please enter a valid phone number.",
    errMessage: "Please tell us what you need.",
    sent: "Thank you — your message has been sent. Our team will get back to you shortly.",
    failed: (email: string, phone: string) => `Sorry, the message could not be sent. Please email ${email} or call ${phone}.`,
    prefillProduct: (p: string) => `Hello, I would like to enquire about: ${p}.`,
    prefillBrand: (b: string) => `Hello, I would like to enquire about ${b} products.`,
    prefillPromo: (p: string) => `Hello, I would like to know more about your current offer: ${p}.`,
  },

  categories: {
    crumb: "Categories",
    title: ["Shop by ", "category", "."] as Accent,
    intro: "Find school and office stationery by what you need — then see the brands we carry for it and browse genuine products.",
    brandsLabel: "Brands",
    productsLabel: "Browse products",
    bestSellersLabel: "Best sellers",
    noProducts: "Product photos for this category are coming soon — ask our team for the full range.",
    enquire: "Enquire about this category",
    byBrand: "Prefer to browse by brand?",
    jumpLabel: "Jump to a category",
    productCount: (n: number) => `${n} products`,
    ctaEyebrow: "Can’t find it?",
    ctaTitle: ["Send us your ", "list", "."] as Accent,
    ctaBody: "Tell us the products, brands and quantities you need — our sales team replies with availability and wholesale pricing.",
    items: {
      writing: {
        name: "Writing instruments",
        summary: "Ballpoint, gel, liquid-ink and fountain pens, markers, highlighters and pencils.",
      },
      notebooks: {
        name: "Notebooks & paper",
        summary: "English and Arabic notebooks, school exercise books and premium A4 copy paper.",
      },
      "art-craft": {
        name: "Art & craft",
        summary: "Colours, crayons, pastels, brushes, colour papers and craft essentials.",
      },
      school: {
        name: "School supplies",
        summary: "Notebooks, school bags, geometry sets and classroom stationery for students and schools.",
      },
      office: {
        name: "Office stationery",
        summary: "Staplers, punches, files and folders, copy paper, calculators and desk essentials.",
      },
      packaging: {
        name: "Packaging & tapes",
        summary: "BOPP, masking, duct, double-sided and printed tapes, garbage bags and strapping.",
      },
      "classroom-tech": {
        name: "Classroom technology",
        summary: "Interactive flat panel displays, smart tablets and PTZ cameras for classrooms and boardrooms.",
      },
    },
  },

  rfq: {
    crumb: "Request a Quotation",
    title: ["Request a ", "quotation", "."] as Accent,
    intro:
      "Tell us what you need — products or brands, quantity and city. Our sales team replies with availability and pricing for bulk and wholesale orders.",
    steps: ["Fill in the short form", "Our sales team reviews your requirement", "Receive availability and pricing"],
    stepsAria: "How it works",
    help: "Need help with your quotation?",
    whatsapp: "Chat on WhatsApp",
  },

  wholesale: {
    crumb: "Wholesale",
    title: ["Wholesale stationery for ", "Saudi Arabia", "."] as Accent,
    intro:
      "Bulk school and office supplies for retailers, wholesalers, schools and corporate buyers — from a stationery distributor trusted in the Saudi market since 2006.",
    jump: "Request a Quotation",
    whoEyebrow: "Who we supply",
    whoTitle: ["One supplier for ", "every", " kind of buyer."] as Accent,
    audiences: [
      {
        title: "Retailers & stationery shops",
        body: "Stock your shelves with school and office stationery from the brands customers already ask for — Cello, Camlin, Pelikan, Flexoffice, Montex and more.",
      },
      {
        title: "Wholesalers & distributors",
        body: "Source bulk stationery and packaging products from one partner with a head office in Riyadh and branches in Dammam, Jeddah and Khamis Mushayth.",
      },
      {
        title: "Schools & institutions",
        body: "Notebooks, art and craft supplies, writing instruments and classroom essentials — Smartkids notebooks are well accepted by most of the schools in the Kingdom.",
      },
      {
        title: "Corporate & office buyers",
        body: "Office supplies, files and folders, A4 paper, writing instruments and packaging tapes for your business, delivered promptly at competitive prices.",
      },
    ],
    whyEyebrow: "Why buy wholesale from BnB",
    brandsTitle: "Brands available for wholesale",
    stepsEyebrow: "How it works",
    stepsTitle: ["From enquiry to ", "delivery", "."] as Accent,
    steps: [
      { title: "Send your enquiry", body: "Tell us your business type, city, the products or brands you need and an estimated quantity." },
      { title: "Receive your quote", body: "Our sales team reviews your requirement and gets back to you with availability and pricing." },
      { title: "Confirm & receive", body: "Confirm your order and our logistics team arranges prompt delivery." },
    ],
    regionEyebrow: "Saudi Arabia & the GCC",
    regionTitle: ["Serving the Kingdom, ", "and beyond", "."] as Accent,
    regionBody:
      "From our head office in Riyadh and branches in Dammam, Jeddah and Khamis Mushayth we supply stationery across Saudi Arabia. We serve both national and international clients — buyers from across the GCC are welcome to request a wholesale quote.",
    formEyebrow: "Wholesale enquiry",
    formTitle: ["Request a ", "wholesale", " quote."] as Accent,
    formBody: "Share a few details and our sales team will get back to you. Fields marked * are required.",
    form: {
      company: "Company name",
      contact: "Contact person",
      email: "Email",
      phone: "Phone / mobile",
      city: "City",
      cityPlaceholder: "Select your city",
      cityOptions: ["Riyadh", "Dammam", "Jeddah", "Khamis Mushayth", "Other city in Saudi Arabia", "GCC (outside Saudi Arabia)", "Other country"],
      businessType: "Business type",
      businessPlaceholder: "Select your business type",
      businessTypes: ["Retailer / stationery shop", "Wholesaler / distributor", "School / educational institution", "Corporate / office buyer", "Other"],
      interests: "Interested products / brands",
      interestsHint: "Select all that apply",
      interestOptions: [
        "Writing instruments",
        "Notebooks",
        "Art & craft",
        "Office supplies",
        "Paper (A4)",
        "Packaging & tapes",
        "School bags & supplies",
        "Classroom technology",
      ],
      quantity: "Estimated quantity",
      quantityPlaceholder: "Select an estimate",
      quantityOptions: ["Up to 50 cartons", "50 – 200 cartons", "200 – 500 cartons", "500+ cartons", "Not sure yet"],
      details: "Details",
      detailsPlaceholder: "Products, item codes, delivery timing or anything else we should know",
      submit: "Request a Quotation",
      sending: "Sending…",
      errRequired: "This field is required.",
      errInterests: "Please select at least one product or brand.",
      sent: "Thank you — your wholesale enquiry has been sent. Our sales team will contact you shortly.",
      subject: "Wholesale quote request",
      stepLabels: ["Your business", "Location & business type", "What you need", "Anything else?"],
      categoriesLabel: "Product categories",
      brandsLabel: "Brands",
      selected: (n: number) => `${n} selected`,
      privacy: "We only use your details to reply to this enquiry.",
      nextTitle: "What happens next",
    },
    faqEyebrow: "Wholesale questions",
    faq: [
      {
        q: "Which brands can I buy wholesale?",
        a: "We distribute Cello, Kangaro, BnB, Camlin, Smart Kids, Montex, Flex Office, Pelikan, boardEx, DBNB and Double A. Mention the brands you need in your enquiry.",
      },
      {
        q: "Do you supply schools?",
        a: "Yes. We supply school stationery, notebooks and art supplies, and Smartkids notebooks are well accepted by most of the schools in the Kingdom.",
      },
      {
        q: "Which cities do you serve?",
        a: "Our head office is in Riyadh with branches in Dammam, Jeddah and Khamis Mushayth, and we serve both national and international clients.",
      },
      {
        q: "How do I get a price list?",
        a: "Send a wholesale enquiry with the products and estimated quantity, or call our toll-free number, and our sales team will get back to you.",
      },
    ],
  },

  locations: {
    crumb: "Branches",
    title: ["Stationery branches across ", "Saudi Arabia", "."] as Accent,
    intro: "Head office in Riyadh, with branches in Dammam, Jeddah and Khamis Mushayth.",
    mediaEyebrow: "Inside our stores & warehouse",
    mediaTitle: ["Stock you can ", "count", " on."] as Accent,
    mediaBody: "A look inside our stores and warehouse operations.",
    hours: "Opening hours",
    contact: "Contact",
    city: "City",
    region: "Region",
    map: "Map",
    brandsEyebrow: "Available from this branch",
    brandsTitle: (city: string) => `Stationery brands supplied in ${city}`,
    cityIntro: (city: string, hq: boolean) =>
      hq
        ? `BnB Group’s head office is in ${city}. Since 2006 we have supplied school and office stationery and packaging products to retailers, wholesalers, schools and businesses across Saudi Arabia.`
        : `BnB Group’s ${city} branch supplies school and office stationery and packaging products to retailers, wholesalers, schools and businesses in the region, backed by our head office in Riyadh.`,
    services: [
      "Wholesale stationery & bulk orders",
      "School supplies for schools and retailers",
      "Office supplies for businesses",
      "Packaging tapes & solutions",
    ],
    servicesTitle: "What we supply",
    otherBranches: "Other branches",
    regions: {
      riyadh: "Riyadh Province",
      dammam: "Eastern Province",
      jeddah: "Makkah Province",
      "khamis-mushayt": "Asir Province",
    },
  },

  privacy: {
    crumb: "Privacy Policy",
    title: "Privacy policy.",
    note: "",
  },

  notFound: {
    title: ["This page is ", "blank", "."] as Accent,
    body: "The page you were looking for doesn’t exist — but the collection does.",
    home: "Back home",
    gallery: "Browse the gallery",
  },

  footer: {
    wholesaleTitle: "Wholesale & bulk orders",
    wholesaleBody: "For retailers, wholesalers, schools and corporate buyers.",
    branchesTitle: "Branches",
  },
};

export type Dict = typeof en;
