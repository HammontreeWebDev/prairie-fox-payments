export const siteConfig = {
  name: "Prairie Fox Payment Solutions",
  shortName: "Prairie Fox",
  tagline: "Payment Processing with a Purpose.",
  positioning: "A business owner's advocate first. A payments company second.",
  values: "People first. Service second. Profits third.",
  philosophy: "Problems before products.",
  founder: "Wes Renard",
  location: "Fort Worth, Texas",
  city: "Fort Worth",
  region: "TX",
  serviceArea: "Serving businesses nationwide",
  phone: "817-502-2573",
  phoneHref: "tel:+18175022573",
  email: "wes@prairiefoxpayments.com",
  url: "https://prairiefoxpayments.com",
  foundingYear: "2023",
  businessesServed: "100+",
  builtBy: {
    name: "Hammontree Full-Stack Solutions LLC",
    url: "https://solutions.kailebhammontree.com/",
  },
  membership: {
    name: "Success Champions Networking",
    chapter: "Coffee is for Closers chapter",
  },
  description:
    "Prairie Fox helps business owners take payments, improve technology, reduce unnecessary costs, and get support that actually shows up. Payment processing, POS, and money-side business solutions from Fort Worth, Texas, serving businesses nationwide.",
};

/**
 * Proof points Wes has approved for public use. Keep this list to facts he
 * has confirmed; never round up or add claims.
 */
export const proofPoints = [
  { label: "Businesses served", value: siteConfig.businessesServed },
  { label: "In payments since", value: siteConfig.foundingYear },
  { label: "Served in", value: "U.S. Marine Corps" },
  { label: "Based in", value: "Fort Worth, TX" },
  {
    label: "Member",
    value: `${siteConfig.membership.name}, ${siteConfig.membership.chapter}`,
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/solutions", label: "Solutions" },
  { href: "/industries", label: "Industries" },
  { href: "/pricing", label: "Pricing" },
  { href: "/funding", label: "Funding" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

export const problems = [
  {
    question: "Paying too much to accept cards?",
    answer: "Let's look at the numbers.",
  },
  {
    question: "Your POS feels like it's from 2007?",
    answer: "There are probably better options.",
  },
  {
    question: "Your payment company disappears when something breaks?",
    answer: "That's a problem.",
  },
  {
    question: "Your software and payment system don't play nicely together?",
    answer: "Let's see whether they can.",
  },
  {
    question: "Customers hate your checkout process?",
    answer: "Payments should make doing business easier, not harder.",
  },
  {
    question: "Need capital for inventory, equipment or growth?",
    answer: "Let's look at the options.",
  },
  {
    question: "Business spending is hard to control or understand?",
    answer: "There may be a better system.",
  },
  {
    question: "Your processing statement might as well be written in hieroglyphics?",
    answer: "We'll help make sense of it.",
  },
];

export const differentiators = [
  {
    title: "Direct Access",
    description:
      "You have direct access to Wes, not a generic support queue. When something goes wrong, someone who knows your business is on it.",
  },
  {
    title: "Hands-On Implementation",
    description:
      "Whenever practical, we help with installation and setup in person. The relationship doesn't end when the equipment arrives.",
  },
  {
    title: "Solution Agnostic",
    description:
      "We work with multiple processing platforms, POS systems, gateways, and financial partners. The goal is the right fit, not the same product for everyone.",
  },
  {
    title: "Operational Focus",
    description:
      "Payments touch reporting, inventory, accounting, online sales, and customer experience. We look beyond the terminal.",
  },
  {
    title: "Transparent Pricing Options",
    description:
      "Traditional, Cash Discount / Dual Pricing, or Compliant Surcharge. We help you evaluate what makes sense for your business.",
  },
  {
    title: "Long-Term Relationship",
    description:
      "We aim to stay your payment and money-side resource as your business changes and grows.",
  },
];

export const moneySideBenefits = [
  { label: "Keep more of the money you already make", icon: "Wallet" },
  { label: "Get paid more efficiently", icon: "HandCoins" },
  { label: "Reduce unnecessary processing costs", icon: "TrendingDown" },
  { label: "Access capital when appropriate", icon: "Landmark" },
  { label: "Better manage business spending", icon: "SlidersHorizontal" },
  { label: "Improve cash flow and financial visibility", icon: "ChartLine" },
  { label: "Automate payment and accounting workflows", icon: "Workflow" },
  {
    label: "Find technology that makes the business easier to operate",
    icon: "Cpu",
  },
];

export const primaryIndustries = [
  {
    slug: "firearms-ffl-outdoor",
    title: "Firearms / FFL / Outdoor",
    icon: "Crosshair",
    who: [
      "Gun stores",
      "FFL dealers",
      "Ranges",
      "Gunsmiths",
      "Archery shops",
      "Accessory retailers",
      "Outdoor retail",
    ],
    summary:
      "A firearms POS, electronic 4473s, bound book integration, and processors that welcome the firearms industry.",
    description:
      "Running a firearms business means juggling payments, inventory, Form 4473s, and your Acquisition and Disposition (bound book) records, often across several disconnected systems. We bring it all together so your counter runs faster and your records stay inspection-ready.",
    painPointsLabel: "What we bring to firearms merchants",
    painPoints: [
      {
        title: "An all-in-one firearms POS",
        body: "Our POS solutions tie sales, inventory, payments, and compliance records together in one place, so you aren't re-entering the same serial number in three different systems.",
      },
      {
        title: "Seamless electronic 4473 completion",
        body: "Customers complete their 4473 electronically without tying up your register, so you can keep ringing up other sales while the transfer paperwork moves forward.",
      },
      {
        title: "Electronic bound book integration",
        body: "Acquisitions and dispositions flow into your electronic bound book automatically, which cuts down on the manual entry errors that lead to A&D citations during ATF inspections.",
      },
      {
        title: "Direct relationships with key 2A suppliers",
        body: "Our POS connects you directly with major Second Amendment industry suppliers, which makes ordering and restocking easier.",
      },
      {
        title: "Processors that welcome firearms",
        body: "Many mainstream payment platforms restrict or shut down gun businesses. We place FFLs, ranges, gunsmiths, and accessory retailers with processing partners who knowingly approve the firearms industry, so you aren't one policy change away from a frozen account.",
      },
      {
        title: "Online sales done right",
        body: "For e-commerce, we set up card-not-present processing that supports the ship-to-FFL model, so the payment is captured online while the transfer, 4473, and background check happen at the receiving dealer.",
      },
      {
        title: "Gateway flexibility",
        body: "We support Authorize.net and FluidPay integrations for merchants who want to keep their current point-of-sale or website platform.",
      },
      {
        title: "Pricing that fits your margins",
        body: "Firearms carry thin margins and high tickets. We offer Flat Rate, Interchange Plus, Tiered, Compliant Surcharge, and Dual Pricing, and we'll show you which model saves you the most based on your actual statements.",
      },
      {
        title: "Funding for inventory",
        body: "Through our lending partners we offer working capital, SBA loans, and other funding options to help you stock up ahead of busy seasons.",
      },
    ],
    closing:
      "Tell us what you're running today, and we'll show you how to bring your payments, compliance, and inventory under one roof.",
  },
  {
    slug: "restaurants",
    title: "Restaurants",
    icon: "UtensilsCrossed",
    who: [
      "Full-service",
      "Quick-service",
      "Bars",
      "Cafes",
      "Multi-location groups",
    ],
    summary:
      "Faster checkout, cleaner tip-outs, and a POS that keeps up with a busy service.",
    description:
      "In a restaurant, payments touch every part of the shift: the line at the counter, the wait for the check, the tip-out at close, and the numbers you look at the next morning. We help you find payment and POS setups that keep service moving and make the back office easier to run.",
    painPoints: [
      {
        title: "Checkout speed",
        body: "Faster card acceptance at the counter and the table, so guests aren't waiting on the check.",
      },
      {
        title: "Table turns",
        body: "Pay-at-the-table and handheld options that free up tables sooner.",
      },
      {
        title: "Tip management",
        body: "Tip adjustments, tip-out support, and cleaner end-of-shift reporting.",
      },
      {
        title: "Kitchen and POS integration",
        body: "Orders that flow from the POS to the kitchen without re-keying.",
      },
      {
        title: "Online ordering",
        body: "Online and takeout orders that land in the same system as in-house sales.",
      },
      {
        title: "Labor and timeclock visibility",
        body: "Timeclock and labor reporting, so you can see staffing costs next to sales.",
      },
      {
        title: "Reporting",
        body: "Sales, item, and server reports that are actually readable.",
      },
      {
        title: "Multi-location management",
        body: "Menus, pricing, and reporting managed across locations from one place.",
      },
      {
        title: "Processing costs",
        body: "A line-by-line look at your statement and whether your pricing model still fits.",
      },
    ],
  },
  {
    slug: "service-based-businesses",
    title: "Service-Based Businesses",
    icon: "Wrench",
    who: [
      "Pool cleaning",
      "HVAC",
      "Electricians",
      "Plumbers",
      "Home services",
    ],
    summary:
      "Get paid in the field, bill on a schedule, and connect payments to the software you already use.",
    description:
      "When the work happens at the customer's home or job site, getting paid shouldn't wait until you're back at the office. We help service businesses take payment in the field, bill on a schedule, and connect payments to the software they already run on.",
    painPoints: [
      {
        title: "Mobile payments",
        body: "Take cards on a phone, tablet, or wireless terminal at the job site.",
      },
      {
        title: "Invoicing",
        body: "Invoices customers can pay online, with payments matched automatically.",
      },
      {
        title: "Recurring billing",
        body: "Automatic billing for maintenance plans, service agreements, and weekly routes.",
      },
      {
        title: "Deposits",
        body: "Collect a deposit before you order parts or schedule a crew.",
      },
      {
        title: "Card on file",
        body: "Securely keep a customer's card on file for repeat service, with their permission.",
      },
      {
        title: "QuickBooks and accounting",
        body: "Payments that sync with QuickBooks and other accounting software.",
      },
      {
        title: "Field-service software",
        body: "Integrations with the scheduling and field-service tools you already use.",
      },
      {
        title: "Getting paid faster",
        body: "Fewer open invoices and less time chasing checks.",
      },
    ],
  },
];

export const secondaryIndustries = [
  {
    slug: "retail-grocery",
    title: "Retail & Grocery",
    icon: "ShoppingBasket",
    description:
      "Countertop and mobile checkout, inventory integration, and reporting that helps you understand what's selling.",
  },
  {
    slug: "automotive",
    title: "Automotive",
    icon: "Car",
    description:
      "Repair shop counters, parts departments, and service bays. Payments that fit how your shop actually runs.",
  },
  {
    slug: "farm-ranch",
    title: "Farm & Ranch Supply",
    icon: "Tractor",
    description:
      "Feed stores and ranch supply. Practical technology for businesses that work with their hands.",
  },
  {
    slug: "medical-dental",
    title: "Medical & Dental",
    icon: "Stethoscope",
    description:
      "Patient payments, recurring billing, and systems that integrate with your practice management software.",
  },
  {
    slug: "other",
    title: "Other Businesses",
    icon: "Building2",
    description:
      "If you accept payments and want better support, we should probably talk. Every business is a little different.",
  },
];

export const solutionGroups = [
  {
    id: "take-payments",
    title: "Take Payments",
    intro:
      "Every way your customers want to pay, set up around how your business actually sells.",
    items: [
      {
        id: "in-person-payments",
        icon: "CreditCard",
        title: "In-Person Payments",
        description:
          "Credit and debit acceptance for a single countertop or a multi-location operation, with terminals that fit your counter.",
        points: [
          "Countertop, wireless, and integrated terminals",
          "Tap, chip, and mobile wallet acceptance",
          "Statement review and cost analysis",
        ],
      },
      {
        id: "mobile-payments",
        icon: "Smartphone",
        title: "Mobile Payments",
        description:
          "For businesses that don't always have a counter: food trucks, field service, events, and delivery.",
        points: [
          "Smartphone and tablet acceptance",
          "Wireless and Bluetooth terminals",
          "Reporting that travels with you",
        ],
      },
      {
        id: "online-payments",
        icon: "ShoppingCart",
        title: "E-Commerce",
        description:
          "Gateways, hosted payment pages, and online checkout that work with your website or e-commerce platform.",
        points: [
          "Payment gateway setup and configuration",
          "Hosted payment pages",
          "Secure checkout customers trust",
        ],
      },
      {
        id: "virtual-terminals",
        icon: "AppWindow",
        title: "Virtual Terminal",
        description:
          "Accept cards over the phone or from the office without a physical terminal.",
        points: [
          "Browser-based card entry",
          "Customer vault for repeat clients",
          "Detailed transaction reporting",
        ],
      },
      {
        id: "recurring-payments",
        icon: "CalendarClock",
        title: "Recurring Payments",
        description:
          "Automated billing for memberships, subscriptions, and service agreements.",
        points: [
          "Automated billing schedules",
          "Failed payment retry and notification",
          "Customer self-service card updates",
        ],
      },
      {
        id: "ach",
        icon: "ArrowRightLeft",
        title: "ACH Payments",
        description:
          "Electronic bank payments for invoices and larger tickets where cards aren't the best fit.",
        points: [
          "ACH acceptance and disbursement",
          "A lower-cost option for larger payments",
        ],
      },
    ],
  },
  {
    id: "run-the-business",
    title: "Run the Business",
    intro:
      "Point of sale and the tools behind it, chosen around your workflow instead of a sales quota.",
    items: [
      {
        id: "point-of-sale",
        icon: "ScanBarcode",
        title: "Point of Sale",
        description:
          "Modern POS systems selected for your industry, with hands-on installation when practical.",
        points: [
          "Industry-specific POS evaluation",
          "In-person installation when practical",
          "Training for you and your staff",
        ],
      },
      {
        id: "inventory",
        icon: "Boxes",
        title: "Inventory",
        description:
          "Know what's on the shelf, what's selling, and what to reorder.",
        points: [
          "Item and variant tracking",
          "Low-stock alerts and purchasing",
          "Serialized inventory where needed",
        ],
      },
      {
        id: "employee-management",
        icon: "UsersRound",
        title: "Employee Management",
        description:
          "Permissions, timeclock, and labor visibility built into the system your team already uses.",
        points: [
          "Timeclock and scheduling",
          "Role-based permissions",
          "Labor reporting next to sales",
        ],
      },
      {
        id: "reporting",
        icon: "ChartPie",
        title: "Reporting",
        description:
          "Sales, item, and deposit reporting you can actually read, for one location or many.",
        points: [
          "Daily sales and deposit summaries",
          "Item and category performance",
          "Multi-location views",
        ],
      },
    ],
  },
  {
    id: "connect-the-business",
    title: "Connect the Business",
    intro:
      "Your payment system should talk to the software you rely on, so nobody is re-keying numbers at the end of the day.",
    items: [
      {
        id: "accounting",
        icon: "Calculator",
        title: "Accounting",
        description:
          "Payments and deposits that sync with QuickBooks and other accounting software.",
      },
      {
        id: "crm",
        icon: "ContactRound",
        title: "CRM",
        description:
          "Customer records and payment history connected to the tools you use to manage relationships.",
      },
      {
        id: "industry-software",
        icon: "ClipboardPlus",
        title: "EMR & Industry Software",
        description:
          "Integrations with EMR, practice management, field-service, and other industry-specific platforms.",
      },
      {
        id: "ecommerce-integrations",
        icon: "Globe",
        title: "E-Commerce Platforms",
        description:
          "Online store sales and in-store sales flowing into the same reporting.",
      },
      {
        id: "other-integrations",
        icon: "Puzzle",
        title: "Other Integrations",
        description:
          "API, webhook, and workflow connections for the systems that don't fit a category.",
      },
    ],
  },
  {
    id: "manage-the-money",
    title: "Manage the Money",
    intro: "Processing is where the relationship starts. Not where it ends.",
    items: [
      {
        id: "cost-optimization",
        icon: "BadgePercent",
        title: "Processing-Cost Optimization",
        description:
          "A line-by-line statement review and a clear comparison of Traditional, Cash Discount / Dual Pricing, and Compliant Surcharge.",
        href: "/pricing",
        linkLabel: "Compare pricing models",
      },
      {
        id: "b2b",
        icon: "Briefcase",
        title: "B2B / Level 2 & 3",
        description:
          "Level 2 and Level 3 processing optimization for qualifying commercial card transactions.",
      },
      {
        id: "working-capital",
        icon: "Sprout",
        title: "Working Capital",
        description:
          "Merchant cash advances, working capital term loans, SBA loans, and more through our lending partners. Funding is provided by third-party partners and is subject to approval.",
        href: "/funding",
        linkLabel: "See funding options",
      },
      {
        id: "financial-tools",
        icon: "Receipt",
        title: "Business Financial & Expense Tools",
        description:
          "Spend controls, expense management, bill pay, and accounting visibility through partner platforms.",
        href: "/funding#financial-tools",
        linkLabel: "See the tools",
      },
    ],
  },
];

/**
 * Platforms Wes works with. Images must be Wes-supplied manufacturer assets or
 * Prairie Fox-owned photos (never stock), trimmed and saved as WebP in
 * public/images/technology. Entries with `image: null` are listed by name.
 */
const productImage = (file, alt, width, height) => ({
  src: `/images/technology/${file}`,
  alt,
  width,
  height,
});

export const technologyPartners = [
  {
    name: "Clover",
    image: productImage("clover.webp", "Clover point-of-sale station with cash drawer, customer display, and receipt printer", 881, 514),
  },
  {
    name: "Union",
    image: productImage("union.webp", "Union POS tablet station with receipt printer, cash drawer, and tap-to-pay table coaster", 1000, 811),
  },
  {
    name: "Genius",
    image: productImage("genius.webp", "Genius restaurant POS with receipt printer, cash drawer, and handheld payment device", 925, 678),
  },
  {
    name: "OctoPOS",
    image: productImage("octopos.webp", "OctoPOS dual-screen retail point of sale with receipt printer and cash drawer", 699, 483),
  },
  {
    name: "Micros",
    image: productImage("micros.webp", "Oracle Micros touchscreen restaurant POS terminal", 500, 500),
  },
  { name: "Defender POS", image: null },
  { name: "Dejavoo", image: null },
  { name: "Figure", image: null },
  { name: "Material POS", image: null },
];

export const pricingModels = [
  {
    id: "traditional",
    icon: "Tag",
    title: "Traditional",
    whoPays: "Merchant pays",
    savings: "30%",
    description:
      "The conventional model: your business pays for card processing as a normal operating expense. It can be set up as interchange plus, flat rate, or tiered pricing, and the right structure can still lower what you pay.",
    customer: "Pays the posted price with no added card fee.",
    merchant: "Continues to pay the credit card processing.",
    bestFor:
      "Businesses that want simple, familiar pricing and are comfortable absorbing processing as a cost of doing business.",
  },
  {
    id: "cash-discount-dual-pricing",
    icon: "Scale",
    title: "Cash Discount / Dual Pricing",
    whoPays: "Customer chooses",
    savings: "90%",
    description:
      "Every price is shown two ways, a cash price and a card price, on signage, menus, receipts, and at the register. Card prices typically run 3.5% to 4% above cash prices. This is a separate program from surcharging: nothing is added to the bill at checkout.",
    customer: "Chooses between paying the card price or the cash price.",
    merchant: "Pays zero processing fees.",
    bestFor:
      "Businesses with a healthy mix of cash and card customers that want pricing to be transparent at the point of sale.",
  },
  {
    id: "compliant-surcharge",
    icon: "Split",
    title: "Compliant Surcharge",
    whoPays: "Shared cost",
    savings: "50% to 70%",
    description:
      "With compliant surcharge, the merchant and customer split the cost of card acceptance. The customer pays up to 3% on eligible credit-card transactions, while the merchant typically absorbs an effective rate of about 1% to 1.5%.",
    customer:
      "Pays up to 3% on eligible credit-card transactions. Debit cards are not surcharged.",
    merchant:
      "Pays about 1% to 1.5% on debit-card transactions.",
    bestFor:
      "Businesses with high credit-card volume that want to share the cost of card acceptance while debit and cash customers pay the posted price.",
  },
];

/** Included with every pricing model, per Wes's "3 Ways to Save" sheet. */
export const pricingPromises = [
  {
    title: "No contracts",
    body: "Stay because it's working, not because you're locked in.",
  },
  {
    title: "Next-day funding",
    body: "Card sales deposited into your account the next business day.",
  },
  {
    title: "White-glove concierge service",
    body: "Setup, training, and support from a person who knows your business.",
  },
];

export const pricingDisclaimer =
  "Program terms are subject to card-brand rules, processor requirements, and applicable law, including state rules on surcharging. Average savings and effective-rate figures are not a guarantee and should be confirmed with your processor. Your actual costs depend on your processor, card mix, volume, and current pricing.";

/** Wes-supplied funding copy. Never use "guaranteed" or "approved" here. */
export const fundingIntro =
  "Growth, equipment, inventory, payroll, or just bridging a slow month: every business needs capital for different reasons. We've partnered with trusted lending experts to help you find the funding that fits your situation, not just the one that's easiest to sell.";

export const fundingOptions = [
  "Merchant Cash Advances",
  "Working Capital Term Loans",
  "SBA Loans",
  "Personal Loans",
  "0% Credit Card Stacking",
  "Business Purpose HELOCs",
];

export const fundingPartnerLine =
  "Funding is provided by third-party partners and is subject to approval.";

export const financialTools = [
  "Corporate and employee spend controls",
  "Expense management",
  "Bill pay",
  "Business card and spend management",
  "Receipt and transaction tracking",
  "Accounting visibility",
  "Partner financial workflow tools",
];

export const fundingDisclosure =
  "Prairie Fox Payment Solutions is not a lender and does not make credit decisions. Funding is provided by third-party financial partners. All funding options, including merchant cash advances, are subject to eligibility, underwriting, and approval by the funding provider. Terms, costs, and repayment structures vary by provider and are set out in the provider's agreement. A merchant cash advance is not a loan. Review all terms carefully before accepting any offer.";

/**
 * Wes's own bio, approved word for word. Edit only with his sign-off.
 * Paragraphs are strings, except `{ values, lead }` (rendered with the values
 * line) and `{ pull, text }` (rendered as a pull quote).
 */
export const founderLetter = {
  title: "Meet Wes Renard",
  role: "Owner & Founder, Prairie Fox Payment Solutions",
  hats: ["Husband", "Marine", "Manufacturing leader", "Business owner", "Outdoorsman"],
  paragraphs: [
    "I've worn a few different hats in my life: Husband. Marine. Manufacturing leader. Business owner. Outdoorsman. And somewhere along the way, I became the guy who helps businesses make sense of credit card processing.",
    "Not exactly the career path I pictured growing up, but I've learned that sometimes the best opportunities are the ones you never saw coming.",
    "First and foremost, I'm a follower of Jesus Christ. My faith isn't just something I practice on Sundays. It's the foundation of how I try to live, how I treat people, and how I conduct business. I certainly don't get it right every time, but I believe we're called to love our neighbors, serve others, and act with integrity, even when nobody's watching.",
    "I'm also blessed beyond measure to share this life with my darling bride, Cassandra. She's my best friend, my favorite adventure partner, and one of God's greatest gifts to me. Whatever success I find in business, it wouldn't mean nearly as much without someone wonderful to share it with.",
    "My time in the United States Marine Corps taught me the value of discipline, accountability, and keeping my word. My years in manufacturing leadership reinforced something equally important: the people doing the work are the heartbeat of any successful operation. Take care of your people, solve problems instead of making excuses, and never ask someone to do something you wouldn't be willing to do yourself.",
    "And being a business owner? Well, that's taught me a little bit of everything, including just how frustrating it can be when the people you're paying to help your business don't seem particularly interested in helping.",
    "That's a big part of why Prairie Fox Payment Solutions exists.",
    "I didn't start this company because the world needed another credit card processor. Trust me, there are plenty of those. I started it because I believe business owners deserve something better than an 800 number, confusing statements, and a sales rep who disappears the moment the paperwork is signed.",
    { values: true, lead: "My philosophy is pretty simple:" },
    "Those aren't just words on a website. They're rooted in my faith and in the belief that people matter more than the bottom line. I believe relationships are worth more than transactions, a handshake ought to mean something, and doing right by people is always good business, even when it costs you something in the short term.",
    "When I'm not helping business owners, you'll probably find me outdoors. Hunting, fishing, exploring somewhere off the beaten path, or enjoying God's creation with Cassandra. There's something about sitting in a deer stand before sunrise or watching the sun rise on the lake that puts things into perspective. It reminds me how much there is to be thankful for and that the best things in life usually aren't things at all.",
    {
      pull: true,
      text: "At the end of the day, I'm not trying to build the biggest payment processing company in America. I'm trying to build one that people are genuinely glad they found.",
    },
    "One where you know who's answering the phone. Where your problems matter. Where your success is worth celebrating. And where you're treated like a person, not an account number.",
    "That's the Prairie Fox promise. And it's got my name behind it.",
  ],
  signature: "Wes Renard",
  signatureTitle: "Founder, Prairie Fox Payment Solutions",
};

export const testimonialsHeading = {
  label: "Client stories",
  title: "What it's like to work with Wes",
  subtitle: "In their own words, shared with permission.",
};

/**
 * Real merchant testimonials only, with written permission for the quote,
 * name, business name, and any logo. Quotes stay word for word. Shape:
 * { quote, name, business, theme?, logo? }
 * `business` is the business name, or a plain description until the client
 * approves naming it.
 */
export const testimonials = [
  {
    quote:
      "I've known Wes Renard for the past four years. He set up and installed the Credit Card system at our restaurant. He explained the system with knowledge and patience. He is honest and dependable. I highly recommend his service.",
    name: "Imad Eljizi",
    business: "Restaurant client",
    theme: "Restaurant",
  },
];
