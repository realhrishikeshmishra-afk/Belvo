export type ServicePillar =
  | "Growth & Performance"
  | "Creative Studio & Visuals"
  | "Brand Strategy & PR"
  | "Digital Products & Engineering";

export interface ServiceItem {
  id: string;
  category: string;
  title: string;
  pillar: ServicePillar;
  image: string;
  keywords: string[];
  desc: string;
  deliverables: string[];
  catalogueCategoryIds?: string[];
}

export interface ServicePackage {
  id: string;
  name: string;
  tagline: string;
  pillar: ServicePillar;
  badge?: string;
  summary: string;
  deliverables: string[];
  bestFor: string;
  timeline: string;
}

export const SERVICE_PILLARS: {
  id: ServicePillar;
  name: string;
  tagline: string;
  iconName: string;
}[] = [
  {
    id: "Growth & Performance",
    name: "Growth & Performance",
    tagline: "Data-driven customer acquisition, search visibility, marketplaces, and retention engines.",
    iconName: "TrendingUp",
  },
  {
    id: "Creative Studio & Visuals",
    name: "Creative Studio & Visuals",
    tagline: "Commercial 3D/CGI, photography, video production, and brand collateral built to stop the scroll.",
    iconName: "Sparkles",
  },
  {
    id: "Brand Strategy & PR",
    name: "Brand Strategy & PR",
    tagline: "Identity systems, social ecosystems, influencer networks, PR, and experiential launches.",
    iconName: "Globe",
  },
  {
    id: "Digital Products & Engineering",
    name: "Digital Products & Engineering",
    tagline: "Conversion-focused web experiences, mobile apps, and scalable custom digital architecture.",
    iconName: "Code",
  },
];

const serviceDefinitions: Omit<ServiceItem, "title">[] = [
  // ── Growth & Performance ──
  {
    id: "performance-marketing",
    category: "Digital Marketing & Advertising",
    pillar: "Growth & Performance",
    image: "/ServicesImages/performance.png",
    keywords: ["Meta Ads", "Google Ads", "YouTube Ads", "LinkedIn Ads", "Lead Generation", "Retargeting"],
    desc: "We run data-driven paid media campaigns across Meta, Instagram, Facebook, Google Search & Display, YouTube, LinkedIn, and Pinterest — engineered for maximum ROAS through media planning and campaign analytics.",
    deliverables: [
      "Meta, Instagram, Facebook & Google Ads Architecture",
      "YouTube, LinkedIn & Pinterest Paid Media Planning",
      "Lead Generation & Full-Funnel Retargeting Campaigns",
      "Advertising Creative Production & Campaign Analytics",
    ],
    catalogueCategoryIds: ["digital-marketing-advertising"],
  },
  {
    id: "seo-digital-marketing",
    category: "Search Engine Optimization & Visibility",
    pillar: "Growth & Performance",
    image: "/ServicesImages/seo.png",
    keywords: ["SEO", "Local SEO", "International SEO", "Technical SEO", "GEO", "AEO"],
    desc: "We optimize your digital presence to dominate organic search and AI answer engines — combining technical SEO consulting, on-page/off-page authority, Search Console management, GEO, and AEO.",
    deliverables: [
      "On-Page, Off-Page, Local, E-commerce & International SEO",
      "Keyword Research, Backlink Strategy & Competitor Audits",
      "AI Search Visibility (GEO) & Answer Engine Optimization (AEO)",
      "Google Search Console & Bing Search Optimization",
    ],
    catalogueCategoryIds: ["seo-visibility"],
  },
  {
    id: "google-business-profile",
    category: "Google & Business Profile Management",
    pillar: "Growth & Performance",
    image: "/ServicesImages/gbp.png",
    keywords: ["Google Business Profile", "Google Maps", "Apple Business Connect", "Bing Places", "IndiaMART", "Justdial"],
    desc: "We establish, verify, and optimize your local discovery footprint across Google Business Profile, Google Maps, Apple Business Connect, Bing Places, and leading business directories like Justdial, IndiaMART, and Yelp.",
    deliverables: [
      "Google Business Profile Creation, Verification & Posts",
      "Google Maps Listing Optimization & Reviews Management",
      "Bing Places & Apple Business Connect Stewardship",
      "Justdial, IndiaMART, TradeIndia, Sulekha & Yelp Listings",
    ],
    catalogueCategoryIds: ["google-business-profile-management"],
  },
  {
    id: "ecommerce-management",
    category: "E-commerce & Marketplace Marketing",
    pillar: "Growth & Performance",
    image: "/ServicesImages/e-comm.png",
    keywords: ["Amazon Store", "Flipkart", "Meesho", "Myntra", "AJIO", "ONDC"],
    desc: "End-to-end e-commerce and marketplace acceleration — covering Amazon Store design, Flipkart, Meesho, Myntra, AJIO, and ONDC content, marketplace SEO, product photography, and sponsored ads.",
    deliverables: [
      "Amazon Store Design, Listing Optimization & Sponsored Ads",
      "Flipkart, Meesho, Myntra, AJIO & ONDC Brand Content",
      "Marketplace SEO, Product Catalogue & Description Writing",
      "E-commerce Product Photography & Marketplace Advertising",
    ],
    catalogueCategoryIds: ["ecommerce-marketplace-marketing"],
  },
  {
    id: "crm-automation",
    category: "WhatsApp, Email & Direct Marketing",
    pillar: "Growth & Performance",
    image: "/ServicesImages/crm.png",
    keywords: ["WhatsApp Business", "Email Marketing", "Newsletters", "SMS Campaigns", "Retention"],
    desc: "Direct-to-customer retention engines across WhatsApp Business, automated email marketing, newsletters, and SMS campaigns — built to nurture leads and maximize repeat customer lifetime value.",
    deliverables: [
      "WhatsApp Business Setup, Catalogue Design & Broadcasts",
      "Email Campaign Management, Templates & Newsletters",
      "SMS Marketing & Festive Communication Campaigns",
      "Customer Retention Flows & Lifecycle Automation",
    ],
    catalogueCategoryIds: ["whatsapp-email-direct-marketing"],
  },
  {
    id: "marketing-strategy-consultancy",
    category: "Marketing Strategy & Consultancy",
    pillar: "Growth & Performance",
    image: "/ServicesImages/strategy.png",
    keywords: ["Go-To-Market", "Funnel Strategy", "Persona Research", "CRO", "Marketing Audits"],
    desc: "Executive marketing consultancy spanning competitor & audience research, customer persona development, funnel architecture, go-to-market planning, multi-channel audits, and conversion rate optimization.",
    deliverables: [
      "Digital Marketing Consultancy & GTM Campaign Planning",
      "Competitor Research, Audience Personas & Journey Mapping",
      "Social Media, Advertising & Creative Performance Audits",
      "Marketing Funnel Strategy & Conversion Rate Optimization",
    ],
    catalogueCategoryIds: ["marketing-strategy-consultancy"],
  },
  {
    id: "industry-marketing-solutions",
    category: "Industry-Specific Marketing Solutions",
    pillar: "Growth & Performance",
    image: "/ServicesImages/industries.png",
    keywords: ["Real Estate", "Healthcare", "EdTech", "D2C", "Hospitality", "Luxury"],
    desc: "Vertical-tailored marketing playbooks designed around category nuances across Real Estate, Healthcare, Hospitality, EdTech, Fashion, Beauty, Jewellery, D2C, Automotive, and Startups.",
    deliverables: [
      "Real Estate, Automotive, Healthcare & EdTech Growth",
      "Fashion, Beauty, Jewellery & Luxury Brand Positioning",
      "Hospitality, Travel, Entertainment & Fitness Campaigns",
      "Startup, D2C, NGO & Professional Services Marketing",
    ],
    catalogueCategoryIds: ["industry-specific-marketing-solutions"],
  },

  // ── Creative Studio & Visuals ──
  {
    id: "3d-cgi",
    category: "Creative Technology & Visual Specialities",
    pillar: "Creative Studio & Visuals",
    image: "/ServicesImages/3d.png",
    keywords: ["CGI Advertising", "3D Product Rendering", "3D Logo Animation", "Brand Mascots", "AI Creative"],
    desc: "We craft photorealistic 3D product renders, CGI advertisements, brand mascots, character illustrations, product mockups, and AI-assisted visual production engineered to command instant attention.",
    deliverables: [
      "CGI Advertising & 3D Product Rendering / Visualization",
      "3D Logo Animation & Interactive Campaign Creatives",
      "Character Illustration, Brand Mascots & Digital Art",
      "AI-Assisted Creative Design & Product Mockups",
    ],
    catalogueCategoryIds: ["creative-technology-visual-specialities"],
  },
  {
    id: "animation-vfx",
    category: "Video Production & Editing",
    pillar: "Creative Studio & Visuals",
    image: "/ServicesImages/vfx.png",
    keywords: ["Reels", "YouTube", "Brand Films", "Motion Graphics", "2D/3D Animation", "VFX"],
    desc: "Full-cycle video production and post — spanning Instagram Reels, YouTube videos & Shorts, brand films, corporate & explainer videos, podcast edits, motion graphics, VFX, and AI-assisted video.",
    deliverables: [
      "Instagram Reels, YouTube Videos, Shorts & Podcast Editing",
      "Promotional, Corporate, Product Ad & Brand Films",
      "Explainer Videos, Event Aftermovies & Cinematic Editing",
      "Motion Graphics, 2D/3D Animation, VFX & CGI Video Ads",
    ],
    catalogueCategoryIds: ["video-production-editing"],
  },
  {
    id: "ugc-content-creation",
    category: "Photography & Visual Production",
    pillar: "Creative Studio & Visuals",
    image: "/ServicesImages/ugc.png",
    keywords: ["Product Photography", "Fashion", "Food", "Jewellery", "Model Shoots", "Retouching"],
    desc: "Studio-grade photography and visual direction — covering product, corporate, fashion, lifestyle, food, jewellery, e-commerce, catalogue, real estate, and event shoots with high-end retouching.",
    deliverables: [
      "Product, E-commerce, Catalogue & Jewellery Photography",
      "Fashion, Lifestyle, Food, Brand & Model Photoshoots",
      "Corporate, Real Estate & Event Photography",
      "Image Retouching, Photo Editing & Creative Direction",
    ],
    catalogueCategoryIds: ["photography-visual-production"],
  },
  {
    id: "graphics-designing",
    category: "Graphic Design & Creative Services",
    pillar: "Creative Studio & Visuals",
    image: "/ServicesImages/graphic.png",
    keywords: ["Instagram Carousels", "YouTube Thumbnails", "Brochures", "Pitch Decks", "Digital Illustration"],
    desc: "Our design studio crafts high-converting social media graphics, Instagram carousels, YouTube thumbnails, print brochures, catalogues, menus, infographics, festival creatives, merchandise, and illustrations.",
    deliverables: [
      "Social Graphics, Instagram Carousels, Stories & Thumbnails",
      "Posters, Flyers, Brochures, Catalogues & Menu Design",
      "Pitch Decks, Infographics, Magazine & Invitation Design",
      "Festival Creatives, Merchandise & Digital Illustration",
    ],
    catalogueCategoryIds: ["graphic-design-creative-services"],
  },
  {
    id: "corporate-creative-services",
    category: "Corporate & Business Creative Services",
    pillar: "Creative Studio & Visuals",
    image: "/ServicesImages/corporate.png",
    keywords: ["Investor Pitch Decks", "Corporate Profiles", "Annual Reports", "Employer Branding", "Stationery"],
    desc: "Boardroom-grade corporate communications — including company profiles, investor pitch decks, business proposals, annual reports, employer branding, recruitment creatives, and corporate stationery.",
    deliverables: [
      "Corporate Profile, Proposal & Company Presentation Design",
      "Investor Pitch Decks & Annual Report Design",
      "Employer Branding, Internal & Recruitment Creatives",
      "Corporate Event Branding, Stationery & Gift Branding",
    ],
    catalogueCategoryIds: ["corporate-business-creative-services"],
  },

  // ── Brand Strategy & PR ──
  {
    id: "branding",
    category: "Branding & Brand Identity",
    pillar: "Brand Strategy & PR",
    image: "/ServicesImages/brand.png",
    keywords: ["Logo Design", "Brand Guidelines", "Brand Naming", "Rebranding", "Packaging & Labels"],
    desc: "From brand naming, tagline development, and positioning to custom logo systems, visual guidelines, and packaging & label design, we build unforgettable identities for startups, founders, and enterprises.",
    deliverables: [
      "Logo Design, Brand Identity & Brand Guidelines",
      "Brand Strategy, Positioning, Naming & Tagline Development",
      "Startup, Corporate & Personal Branding + Rebranding",
      "Brand Audits, Launch Campaigns & Packaging Design",
    ],
    catalogueCategoryIds: ["branding-brand-identity"],
  },
  {
    id: "content-writing-copywriting",
    category: "Content Writing & Copywriting",
    pillar: "Brand Strategy & PR",
    image: "/ServicesImages/copywriting.png",
    keywords: ["Website Copy", "SEO Articles", "LinkedIn Ghostwriting", "Ad Copy", "Scriptwriting"],
    desc: "High-persuasion words across every touchpoint — website copywriting, SEO articles, social captions, LinkedIn executive ghostwriting, email newsletters, press releases, product descriptions, and campaign scripts.",
    deliverables: [
      "Website Copywriting, Blogs & SEO Article Writing",
      "LinkedIn Ghostwriting & Social Media Captions",
      "Email Copy, Newsletters & Press Release Writing",
      "Ad Copywriting, Campaign Scripts & Product Descriptions",
    ],
    catalogueCategoryIds: ["content-writing-copywriting"],
  },
  {
    id: "social-media",
    category: "Social Media Management",
    pillar: "Brand Strategy & PR",
    image: "/ServicesImages/social.png",
    keywords: ["Instagram", "LinkedIn", "YouTube", "Pinterest", "X (Twitter)", "Threads", "Snapchat", "Reddit"],
    desc: "Full-spectrum social channel management across Instagram, Facebook, LinkedIn (company & personal), YouTube, Pinterest, X, Threads, Snapchat, and Reddit — uniting audits, calendars, and organic growth.",
    deliverables: [
      "Instagram, Facebook, LinkedIn, YouTube & Pinterest Management",
      "X (Twitter), Threads, Snapchat & Reddit Community Management",
      "Social Media Strategy, Account Audits & Profile Optimization",
      "Content Calendars, Community & Organic Growth Strategy",
    ],
    catalogueCategoryIds: ["social-media-management"],
  },
  {
    id: "influencer-marketing",
    category: "Influencer & Creator Marketing",
    pillar: "Brand Strategy & PR",
    image: "/ServicesImages/influencer.png",
    keywords: ["Influencer Discovery", "UGC Content", "Creator Collabs", "Media Kits", "Talent Coordination"],
    desc: "We connect your brand with high-resonance creators — managing influencer discovery, outreach, UGC creation, creator media kits, brand collaborations, talent coordination, and paid creator amplification.",
    deliverables: [
      "Influencer Discovery, Outreach & Campaign Management",
      "UGC Content Creation & Brand / Creator Collaborations",
      "Creator Media Kit Design & Personal Brand Management",
      "Talent Coordination & Influencer Advertising Strategy",
    ],
    catalogueCategoryIds: ["influencer-creator-marketing"],
  },
  {
    id: "brand-outreach-pr",
    category: "Public Relations & Media Management",
    pillar: "Brand Strategy & PR",
    image: "/ServicesImages/pr.png",
    keywords: ["Digital PR", "Press Releases", "Founder Interviews", "Podcast Placement", "Media Kits"],
    desc: "We place your brand and leadership at the center of industry conversation through digital PR, online press releases, media coverage, founder interviews, podcast guest placements, and curated press kits.",
    deliverables: [
      "Digital PR, Online Press Releases & Brand Announcements",
      "Media Outreach & Publication Features Coordination",
      "Founder Interviews & Podcast Guest Placement",
      "Corporate Communications, Media Kits & Press Kits",
    ],
    catalogueCategoryIds: ["public-relations-media-management"],
  },
  {
    id: "online-reputation-management",
    category: "Online Reputation & Brand Management",
    pillar: "Brand Strategy & PR",
    image: "/ServicesImages/reputation.png",
    keywords: ["ORM", "Google Reviews", "Sentiment Monitoring", "Presence Audits", "Brand Trust"],
    desc: "Proactive protection and elevation of your public brand perception — spanning Google & social review management, customer feedback loops, sentiment monitoring, competitor reputation analysis, and trust campaigns.",
    deliverables: [
      "Online Reputation & Social Media Reputation Management",
      "Google Review Management & Review Response Strategy",
      "Brand Sentiment Monitoring & Competitor Analysis",
      "Digital Presence Audits & Brand Trust Campaigns",
    ],
    catalogueCategoryIds: ["online-reputation-brand-management"],
  },
  {
    id: "events-experiential-marketing",
    category: "Events & Experiential Marketing",
    pillar: "Brand Strategy & PR",
    image: "/ServicesImages/events.png",
    keywords: ["Event Marketing", "College Fests", "Exhibitions", "Booth Design", "Product Launches"],
    desc: "High-impact physical and hybrid experiences — from product launches, college fest marketing, conferences, and exhibition booth design to stage backdrops, digital invites, and full photo/video event coverage.",
    deliverables: [
      "Event Marketing, Promotion, Branding & Product Launches",
      "College Fest, Conference & Exhibition Stall/Booth Design",
      "Stage Backdrops, Digital Invites & Sponsorship Decks",
      "Event Photography, Videography & Social Media Coverage",
    ],
    catalogueCategoryIds: ["events-experiential-marketing"],
  },

  // ── Digital Products & Engineering ──
  {
    id: "web-development",
    category: "Website & Digital Experience Design",
    pillar: "Digital Products & Engineering",
    image: "/ServicesImages/web-dev.png",
    keywords: ["Business Websites", "E-Commerce", "Landing Pages", "UI/UX Design", "Website Redesign"],
    desc: "We design and engineer high-converting business, corporate, portfolio, and e-commerce websites — combining bespoke UI/UX design, conversion-focused landing pages, copy creation, and technical SEO.",
    deliverables: [
      "Business, Corporate, Portfolio & E-commerce Website Design",
      "Conversion-Focused Landing Pages & Website Redesigns",
      "Website UI/UX, Visual Design & Content Creation",
      "Speed, Responsiveness & Website SEO Optimization",
    ],
    catalogueCategoryIds: ["website-digital-experience-design"],
  },
  {
    id: "app-development",
    category: "Mobile App Development",
    pillar: "Digital Products & Engineering",
    image: "/ServicesImages/app.png",
    keywords: ["mobile app", "iOS", "Android", "Flutter", "React Native", "UI/UX"],
    desc: "We design and develop high-performance mobile applications for iOS and Android. From initial wireframes and interactive prototypes to App Store deployment and ongoing maintenance.",
    deliverables: [
      "iOS & Android Development (Flutter / React Native)",
      "Intuitive Mobile UX Architecture & Touch Interactivity",
      "RESTful & GraphQL API Integration",
      "App Store & Google Play Launch Management",
    ],
  },
  {
    id: "software-development",
    category: "Custom Software Solutions",
    pillar: "Digital Products & Engineering",
    image: "/ServicesImages/Software.png",
    keywords: ["custom software", "SaaS", "enterprise solutions", "API", "backend systems"],
    desc: "We build custom software, internal operational tools, and SaaS MVPs built with clean architecture, enterprise-level security, and the flexibility to scale alongside your business.",
    deliverables: [
      "Custom SaaS Platform Architecture & Prototyping",
      "Secure Cloud Backend & Database Infrastructure",
      "Custom Admin Portals & Workflow Dashboards",
      "API Integrations & Third-Party System Bridges",
    ],
  },
];

export const SERVICES: ServiceItem[] = serviceDefinitions.map((service) => ({
  ...service,
  title: service.category,
}));

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "growth-engine",
    name: "Full-Funnel Growth Retainer",
    tagline: "The comprehensive acquisition engine for scaling D2C and modern brands.",
    pillar: "Growth & Performance",
    badge: "Most Popular",
    summary:
      "A complete cross-functional growth team deploying high-budget paid media across Meta and Google, combined with continuous creative iteration and conversion rate optimization.",
    deliverables: [
      "Full Paid Ads Management (Meta, Google, YouTube)",
      "Bi-Weekly Creative Refresh (UGC + Motion Graphics)",
      "Conversion Rate Optimization (CRO) & Funnel Audits",
      "Dedicated Slack Channel & Weekly Growth Reviews",
    ],
    bestFor: "Brands scaling past ₹10L+/mo ad spend wanting predictable customer acquisition.",
    timeline: "Quarterly or Annual Retainer",
  },
  {
    id: "brand-launchpad",
    name: "Brand Identity Launchpad",
    tagline: "Turn an ambitious concept into an unforgettable market leader.",
    pillar: "Brand Strategy & PR",
    summary:
      "From zero to complete category authority. We craft your core positioning, logo suites, design guidelines, and launch-ready digital touchpoints.",
    deliverables: [
      "Strategic Market Positioning & Archetype Definition",
      "Complete Brand Identity, Logo Suite & Typography",
      "Packaging / Digital Collateral Design Guidelines",
      "Social Media Launch Kit & Visual Stylebook",
    ],
    bestFor: "New venture launches, seed-stage startups, and legacy brands seeking a complete modern rebrand.",
    timeline: "4–6 Weeks Sprint",
  },
  {
    id: "creative-studio-sprint",
    name: "Creative Studio Production Sprint",
    tagline: "A high-velocity pipeline of scroll-stopping creative assets.",
    pillar: "Creative Studio & Visuals",
    summary:
      "A dedicated creative sprint delivering high-production 3D product visualizations, cinematic motion graphics, and direct-response UGC reels engineered for high CTR.",
    deliverables: [
      "Photorealistic 3D Renders for Product Catalog",
      "10–15 Direct-Response UGC Video Variations",
      "3D Motion Graphics Commercials & Product Reveal",
      "A/B Testing Variants with Multi-Hook Formats",
    ],
    bestFor: "E-commerce and consumer brands needing high-volume creative assets for ads and social channels.",
    timeline: "2–4 Weeks Delivery",
  },
  {
    id: "digital-engineering",
    name: "Digital Products & Custom Engineering",
    tagline: "High-performance web applications and custom software platforms.",
    pillar: "Digital Products & Engineering",
    summary:
      "Bespoke web applications, headless Shopify platforms, and custom digital software built for lightning speed, unmatched aesthetics, and high conversion.",
    deliverables: [
      "Custom Modern Web Application (Next.js / React)",
      "Headless E-Commerce Architecture (Shopify Storefront API)",
      "Core Web Vitals 95+ Guarantee & Technical SEO Setup",
      "Post-Launch Warranty, DevOps & Continuous Support",
    ],
    bestFor: "Brands requiring bespoke digital experiences beyond generic templates.",
    timeline: "4–8 Weeks Scope",
  },
];
