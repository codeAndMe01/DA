export interface MediaRegistry {
  heroVideo: string | null;
  productionVideo: string;
  founderPhoto: string;
  ceoPhoto: string;
  heroPoster: string;
  acpDaylight: string;
  acpNight: string;
  facilityPrinter: string;
  retailRollout: string;
  inshopBranding: string;
  exhibitionOoh: string;
  companyProfilePdf: string;
}

export interface LeadershipProfile {
  id: string;
  name: string;
  title: string;
  tenureLabel: string;
  photo: string;
  photoAlt: string;
  quote: string;
  bio: string[];
  focusAreas: string[];
  directContact?: {
    phoneDisplay: string;
    phoneHref: string;
    email: string;
  };
}

/**
 * Central media registry using verified local workspace assets.
 */
export const MEDIA_SLOTS: MediaRegistry = {
  heroVideo: '/assets/aistudio/WhatsApp_Video_2026-12-08_at_7.59.11_PM_ee222c38.mp4',
  productionVideo: '/assets/aistudio/WhatsApp_Video_2026-12-08_at_7.59.11_PM_ee222c38.mp4',
  founderPhoto: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.52.16_PM_ee0680d8.jpeg',
  ceoPhoto: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.55.37_PM_db6c539d.jpeg',
  heroPoster: '/assets/projects/acp-1-level-two.jpg',
  acpDaylight: '/src/assets/images/service_acp_led_daylight_1797260060272.jpg',
  acpNight: '/assets/projects/acp-1-level-two.jpg',
  facilityPrinter: '/src/assets/images/facility_large_format_printer_1797260059805.jpg',
  retailRollout: '/src/assets/images/project_retail_rollout_1797260061944.jpg',
  inshopBranding: '/src/assets/images/project_inshop_branding_1797260063242.jpg',
  exhibitionOoh: '/src/assets/images/project_exhibition_ooh_1797260062578.jpg',
  companyProfilePdf: '/assets/aistudio/Dania_Advertising_Profile__1__a75fbf0c.pdf',
};

export const LEADERSHIP_TEAM: LeadershipProfile[] = [
  {
    id: 'founder',
    name: 'Shakeel Ahmad (Raju)',
    title: 'Founder & Chairman · 30 Years of Excellence',
    tenureLabel: 'Est. Lucknow · 30+ Years Legacy',
    photo: MEDIA_SLOTS.founderPhoto,
    photoAlt: 'Shakeel Ahmad (Raju) — Founder and Chairman of Dania Advertising',
    quote:
      'Every signboard we fabricate carries a client’s reputation on the street. Precision, honesty, and keeping our delivery word built Dania Advertising over three decades.',
    bio: [
      'Thirty years ago in Lucknow, our Founder laid the cornerstone of Dania Advertising with a straightforward promise: deliver durable, high-impact outdoor advertising and retail branding without cutting corners on materials or timelines.',
      'Starting from foundational fabrication and regional hoarding installations, his disciplined craftsmanship earned long-standing partnerships with national leaders including Dollar Industries, Godfrey Phillips India, Reliance, and Gyan Dairy—establishing Dania Advertising as one of Uttar Pradesh’s most dependable execution houses.',
    ],
    focusAreas: [
      '30-Year Brand Heritage & Client Stewardship',
      'Quality & Material Durability Standards',
      'Long-Term Enterprise Vendor Partnerships',
    ],
  },
  {
    id: 'ceo-md',
    name: 'Abdulla Khan',
    title: 'Chief Executive Officer & Head of Technology & Operations',
    tenureLabel: 'Next-Gen Leadership · PAN-India Expansion',
    photo: MEDIA_SLOTS.ceoPhoto,
    photoAlt: 'Abdulla Khan, Chief Executive Officer and Head of Technology and Operations at Dania Advertising',
    quote:
      'We combine three decades of street-level fabrication mastery with modern wide-format printing technology, disciplined two-shift production, and pan-India rollout agility.',
    bio: [
      'Spearheading Dania Advertising’s day-to-day operations and modern growth, Abdulla Khan leads the company’s evolution into a high-capacity, technology-driven brand implementation partner across UP East, UP West, and PAN India.',
      'Under his operational and technical leadership, the Lucknow plant has scaled to industrial solvent and eco-solvent production lines (Colorjet Irisjet Pro 512i & Roland SP 540i Versa), delivering up to 10,000 sq. ft. per day with 50+ in-house specialists, 5 field work supervisors, and a 9-vehicle dispatch network.',
    ],
    focusAreas: [
      'Modern Print Technology & Plant Automation',
      'Multi-City & PAN-India Brand Rollouts',
      'Enterprise Key Accounts & Turnkey ACP/LED Execution',
    ],
    directContact: {
      phoneDisplay: '+91-7080494444',
      phoneHref: '+917080494444',
      email: 'Daniaadvertising@gmail.com',
    },
  },
];

export interface ServicePillar {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  deliverables: string[];
  capacityMetric: string;
  capacityLabel: string;
  image: string;
  imageAlt: string;
  gallery?: string[];
  video?: string;
  supportsDayNight?: boolean;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'signs-facades',
    index: '01.',
    title: 'Signs & Architectural Facades',
    shortTitle: 'Signs & ACP/LED',
    tagline: 'Precision-fabricated illuminated signage that anchors brand presence day and night.',
    description:
      'From flagship café facades to multi-city dealer boards, our in-house fabrication division builds durable ACP, LED, acrylic, and glowsign structures engineered for Indian weather conditions.',
    deliverables: [
      'ACP / LED / Acrylic 3D Channel Letter Boards',
      'Cut & Paste Glowsign Boards (GSB) on Vinyl & Flex',
      'Innovative Signage Fabrication for Branded Outlets',
      'Reflective & Non-Reflective Metal & Composite Boards',
    ],
    capacityMetric: '700 – 800 sq. ft./day',
    capacityLabel: 'Dedicated GSB & Sign Fabrication',
    image: '/assets/projects/shop-branding-1-ashish-cool-corner.jpg',
    imageAlt: 'Shop branding and retail kiosk execution at Ashish Cool Corner',
    gallery: [
      '/assets/projects/shop-branding-1-ashish-cool-corner.jpg',
      '/assets/projects/shop-branding-2-maggi-tea-point.jpg',
      '/assets/projects/shop-branding-3-kiosk-counter.jpg',
    ],
    supportsDayNight: true,
  },
  {
    id: 'large-format-print',
    index: '02.',
    title: 'Large-Format Print & Graphics',
    shortTitle: 'Digital Printing',
    tagline: 'Two-shift industrial solvent and eco-solvent production for razor-sharp colour fidelity.',
    description:
      'Equipped with 3 industrial solvent printers including the 3300mm Colorjet Irisjet Pro 512i and Roland SP 540i Versa, we print high-volume outdoor and fine indoor media with precision lamination.',
    deliverables: [
      'Digital Printed Hoardings & Front-Lit Flex Banners',
      'Backlit Single-Surface & Translucent Vinyl Printing',
      'Digital Printed Clip-On Trancelite Displays',
      'Laminated Vinyl, Reflective Vinyl & Window Films',
    ],
    capacityMetric: '10,000 sq. ft./day',
    capacityLabel: 'Non-Lit Print Output (2 Shifts)',
    image: MEDIA_SLOTS.facilityPrinter,
    imageAlt: 'Large-format 3.3m industrial digital solvent printer producing high-resolution retail graphics',
  },
  {
    id: 'retail-inshop',
    index: '03.',
    title: 'Retail & In-Shop Branding',
    shortTitle: 'Retail & In-Shop',
    tagline: 'Transforming dealer stores, dairy parlours, and kiosks into cohesive brand spaces.',
    description:
      'Our installation teams execute end-to-end in-shop makeovers—wrapping interiors, chilled visi-coolers, deep freezers, and street-level kiosks with zero disruption to daily store trading.',
    deliverables: [
      'Complete Retail & Dealer Board Rollouts',
      'Store Interior Wall Graphics & Pillar Branding',
      'Deep Freezer & Visi-Cooler Fleet Wrapping',
      'Kiosk Wraps, Shop Branding & Retractable Standees',
    ],
    capacityMetric: '1,200 – 1,500 sq. ft./day',
    capacityLabel: 'In-Shop Branding Execution',
    image: '/assets/projects/inshop-1-partawal.jpg',
    imageAlt: 'In-shop counter and retail branding execution at Partawal Bazar',
    gallery: [
      '/assets/projects/inshop-1-partawal.jpg',
      '/assets/projects/inshop-2-nagarauli.jpg',
      '/assets/projects/inshop-3-partawal-counter.jpg',
      '/assets/projects/inshop-4-nagarauli-aisle.jpg',
      '/assets/projects/inshop-5-partawal-interior.jpg',
    ],
  },
  {
    id: 'concept-design',
    index: '04.',
    title: 'Concept Design & Site Surveys',
    shortTitle: 'Concept & Design',
    tagline: 'End-to-end agency support from site measurement to structural specification.',
    description:
      'Before a single board goes into production, our design and supervision teams audit retail elevations, adapt brand guidelines to physical dimensions, and engineer clean mounting solutions.',
    deliverables: [
      'Concept Design & Architectural Signage Visualization',
      'Print-Ready Graphic Adaptation for Multi-Size Sites',
      'On-Site Retail Audits & Elevation Measurements',
      'Bespoke Outlet Prototyping & Material Selection',
    ],
    capacityMetric: '5 Field Supervisors',
    capacityLabel: 'Dedicated Quality & Site Control',
    image: '/assets/projects/glowsign-1-anup-synthetic.jpg',
    imageAlt: 'Illuminated Dollar Man Bigboss glowsign board at Anup Synthetic, Gorakhpur',
    gallery: [
      '/assets/projects/glowsign-1-anup-synthetic.jpg',
      '/assets/projects/glowsign-2-shivendra-vastralaya.jpg',
      '/assets/projects/glowsign-3-aadi-fashion.jpg',
      '/assets/projects/glowsign-4-ambey-dresses.jpg',
    ],
  },
  {
    id: 'ooh-rollout',
    index: '05.',
    title: 'OOH Execution & Pan-India Rollout',
    shortTitle: 'OOH & Rollouts',
    tagline: 'Coordinated multi-city deployment backed by our own vehicle fleet and installation crews.',
    description:
      'Whether executing hundreds of highway wallwraps across Uttar Pradesh or staging corporate dealer meets and exhibition pavilions pan-India, we manage logistics, fabrication, and installation under one roof.',
    deliverables: [
      'OOH Hoarding Printing & Structural Installation',
      'Highway & Rural Wallwrap Campaigns',
      'Corporate Event Backdrops & Exhibition Stalls',
      'Multi-City Fleet Dispatch (UP East, UP West & PAN India)',
    ],
    capacityMetric: '9 Dispatch Vehicles',
    capacityLabel: '4 Owned + 5 Dedicated Outsourced',
    image: MEDIA_SLOTS.exhibitionOoh,
    imageAlt: 'Custom fabricated corporate exhibition stall, backlit stage walls, and freestanding display standees',
  },
];

export interface SectorItem {
  id: string;
  name: string;
  summary: string;
  clients: string;
  filterCategory: ProjectCategory;
}

export const SECTORS: SectorItem[] = [
  {
    id: 'fmcg-dairy',
    name: 'FMCG & Dairy',
    summary: 'High-volume dealer boards, milk parlour signage, and visi-cooler fleet wrapping across urban and rural belts.',
    clients: 'C.P. Milk & Food (Gyan) · Gyandhara',
    filterCategory: 'Store & Cooler Branding',
  },
  {
    id: 'apparel-retail',
    name: 'Apparel & Retail Chains',
    summary: 'Estate-wide shop fascia boards, in-shop wall graphics, and showroom roll-up standees for national apparel brands.',
    clients: 'Dollar Industries (Bigboss, Missy, Force)',
    filterCategory: 'Retail Boards',
  },
  {
    id: 'fb-cafes',
    name: 'Food, Beverage & Cafés',
    summary: 'Bespoke matte ACP elevations, illuminated 3D acrylic lettering, and interior graphic fabrication for flagship cafés.',
    clients: 'The Chocolate Room · Godfrey Phillips India',
    filterCategory: 'ACP & LED Works',
  },
  {
    id: 'building-cement',
    name: 'Cement & Building Materials',
    summary: 'Weather-resistant dealer signage, reflective boards, and high-visibility highway wallwraps built to last.',
    clients: 'Reliance Cement · MP Birla Cement Perfect',
    filterCategory: 'OOH & Wallwraps',
  },
  {
    id: 'telecom-infra',
    name: 'Telecom & Infrastructure',
    summary: 'Rapid regional rollout of highway wallwraps, non-lit structural boards, and multi-district dealer visibility.',
    clients: 'Reliance Communications',
    filterCategory: 'OOH & Wallwraps',
  },
  {
    id: 'healthcare-events',
    name: 'Healthcare & Corporate Events',
    summary: 'Modular pathology exhibition booths, dealer conference backdrops, and directional event signage.',
    clients: 'Metropolis · SP Labs · Synergy Meets',
    filterCategory: 'Events & Stalls',
  },
];

export type ProjectCategory =
  | 'All Projects'
  | 'ACP & LED Works'
  | 'Retail Boards'
  | 'Store & Cooler Branding'
  | 'Events & Stalls'
  | 'OOH & Wallwraps';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'ACP & LED Works',
  'Retail Boards',
  'Store & Cooler Branding',
  'Events & Stalls',
  'OOH & Wallwraps',
];

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  region: string;
  scaleMetric: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
  gallery?: string[];
  video?: string;
  summary: string;
  challenge: string;
  execution: string[];
  materials: string[];
  relatedServiceId: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'dollar-retail-rollout',
    title: 'Dollar Man Bigboss — Retail Board & Dealer Fascia Rollout',
    client: 'Dollar Industries Ltd. (Bigboss & Athleisure)',
    category: 'Retail Boards',
    region: 'Siswa Bazar, Madria & Sikriganj (UP East)',
    scaleMetric: '4,500 sq. ft./day Installation Rate',
    featured: true,
    image: '/assets/projects/dollar-retail-2-jaiswal-sanvi.jpg',
    imageAlt: 'Dollar Man Bigboss retail board at Jaiswal Vastralaya and Sanvi Garments, Siswa Bazar',
    gallery: [
      '/assets/projects/dollar-retail-1-madria.jpg',
      '/assets/projects/dollar-retail-2-jaiswal-sanvi.jpg',
      '/assets/projects/dollar-retail-3-sikriganj.jpg',
    ],
    summary:
      'Fabrication and on-site installation of co-branded dealer fascias and storefront flex boards for garment outlets including Jaiswal Vastralaya & Sanvi Garments (Siswa Bazar), Moti Lal Heera Lal (Madria), and Sikriganj.',
    challenge:
      'Deliver consistent brand colour accuracy and rapid turnaround across hundreds of diverse high-street garment retail facades with varying architectural dimensions.',
    execution: [
      'Site-by-site measurement audits across regional garment markets',
      'High-volume front-lit and backlit printing on Colorjet Irisjet Pro 512i',
      'Coordinated fabrication and mounting by 35–40 field technicians under 5 supervisors',
      'Companion in-shop wall graphics and freestanding roll-up standees for flagship stores',
    ],
    materials: ['Front-Lit & Backlit Flex', 'MS Structural Framing', 'Laminated Eco-Solvent Vinyl', 'Retractable Standees'],
    relatedServiceId: 'retail-inshop',
  },
  {
    id: 'chocolate-room-acp',
    title: 'Illuminated Glowsign & Backlit Dealer Boards',
    client: 'Dollar Industries Ltd. (Bigboss & Lehar)',
    category: 'ACP & LED Works',
    region: 'Gorakhpur & Regional Markets, UP',
    scaleMetric: 'High-Visibility Day & Night Glowsign',
    featured: false,
    image: '/assets/projects/glowsign-1-anup-synthetic.jpg',
    imageAlt: 'Illuminated Dollar Man Bigboss glowsign board at Anup Synthetic, Gorakhpur',
    gallery: [
      '/assets/projects/glowsign-1-anup-synthetic.jpg',
      '/assets/projects/glowsign-2-shivendra-vastralaya.jpg',
      '/assets/projects/glowsign-3-aadi-fashion.jpg',
      '/assets/projects/glowsign-4-ambey-dresses.jpg',
    ],
    summary:
      'Backlit glowsign dealer boards fabricated and installed for Dollar Industries at Anup Synthetic and Shivendra Vastralaya (Gorakhpur), Aadi Fashion Garments, and Ambey Dresses & General Store.',
    challenge:
      'Achieve seamless architectural panel joints and crisp 3D lettering illumination that preserves flagship hospitality aesthetics both in direct daylight and at night.',
    execution: [
      'Precision CNC-routed matte aluminum composite panel (ACP) elevation cladding',
      'Laser-cut 3D illuminated acrylic channel letters with concealed LED modules',
      'Coordinated glass door vinyl branding and bespoke interior wall typography',
    ],
    materials: ['3mm Architectural ACP', 'Cast Acrylic 3D Letters', 'Waterproof LED Modules', 'Clear Laminated Vinyl'],
    relatedServiceId: 'signs-facades',
  },
  {
    id: 'gyan-dairy-branding',
    title: 'In-Shop Counter & Interior Retail Branding',
    client: 'Dollar Industries Ltd. (Bigboss)',
    category: 'Store & Cooler Branding',
    region: 'Partawal Bazar & Nagarauli, UP',
    scaleMetric: '1,500 sq. ft./day In-Shop Output',
    featured: false,
    image: '/assets/projects/inshop-1-partawal.jpg',
    imageAlt: 'In-shop counter and retail branding execution at Partawal Bazar',
    gallery: [
      '/assets/projects/inshop-1-partawal.jpg',
      '/assets/projects/inshop-2-nagarauli.jpg',
      '/assets/projects/inshop-3-partawal-counter.jpg',
      '/assets/projects/inshop-4-nagarauli-aisle.jpg',
      '/assets/projects/inshop-5-partawal-interior.jpg',
    ],
    summary:
      'Full-length in-shop counter wraps and interior aisle branding for Dollar Man Bigboss across garment showrooms in Partawal Bazar and Nagarauli.',
    challenge:
      'Cold-chain refrigeration units face constant condensation, handling abrasion, and moisture—requiring bubble-free precision application and heavy-duty protective lamination.',
    execution: [
      'Fine-detail 4-colour eco-solvent printing on Roland SP 540i Versa',
      'Moisture-resistant cold lamination via Empire Machinery Corporation unit',
      'Warehouse batch wrapping of deep freezers and upright visi-coolers prior to dealer dispatch',
    ],
    materials: ['Self-Adhesive Vinyl (SAV)', 'Protective Gloss Lamination', 'Front-Lit Dealer Boards', 'Backlit Parlour Fascias'],
    relatedServiceId: 'retail-inshop',
  },
  {
    id: 'metropolis-gyan-events',
    title: 'Corporate Exhibitions, Pathology Stalls & Synergy Meets',
    client: 'Metropolis Healthcare · Gyan Fresh · Dollar Retailers Meet',
    category: 'Events & Stalls',
    region: 'Lucknow & PAN India',
    scaleMetric: 'Overnight Setup & Strike',
    featured: true,
    image: MEDIA_SLOTS.exhibitionOoh,
    imageAlt: 'Bespoke corporate exhibition pavilion with backlit fascia, conference stage wall, and display standees',
    summary:
      'Design, print, and modular fabrication of medical exhibition pavilions, corporate synergy conference backdrops, branded welcome tables, and outdoor directional totems.',
    challenge:
      'Strict hotel ballroom and convention center installation windows requiring zero-error structural assembly and crisp zero-glare print finishes under stage lighting.',
    execution: [
      'Modular aluminum shell-scheme and custom timber exhibition booth fabrication',
      'Matte-finished wide-format stage backdrops engineered to prevent camera flash glare',
      'Matching roll-up standees, registration desk wraps, and outdoor directional signage',
    ],
    materials: ['Matte Anti-Glare Media', 'Modular Booth Framing', 'Sunboard & Vinyl Mounts', 'Aluminum Roll-Up Standees'],
    relatedServiceId: 'ooh-rollout',
  },
  {
    id: 'reliance-ooh-wallwraps',
    title: 'Highway & Rural Corridor OOH Wallwrap Campaign',
    client: 'Reliance Communications · Reliance Cement · MP Birla Cement',
    category: 'OOH & Wallwraps',
    region: 'UP East, UP West & Rural Corridors',
    scaleMetric: '10,000 sq. ft./day Print Capacity',
    featured: false,
    image: MEDIA_SLOTS.facilityPrinter,
    imageAlt: 'High-speed wide-format solvent printer running large-scale outdoor hoarding and wallwrap banners',
    summary:
      'High-impact roadside wallwraps and rural architectural placements positioned along high-traffic state highways and regional market corridors.',
    challenge:
      'Deliver rapid multi-district coverage across challenging exterior masonry surfaces while maintaining UV durability against extreme North Indian summers and monsoons.',
    execution: [
      'High-speed solvent banner production on 3300mm Colorjet Irisjet Pro 512i',
      'Route-optimized deployment using 9 installation vehicles across UP East & UP West',
      'Supervisor-verified site photography and geo-logged proof-of-execution reporting',
    ],
    materials: ['Heavy-Duty Solvent Flex', 'Weatherproof UV Inks', 'Galvanized Framing & Fasteners'],
    relatedServiceId: 'ooh-rollout',
  },
  {
    id: 'gpi-kiosk-branding',
    title: 'High-Density Retail Kiosk & Point-of-Sale Branding',
    client: 'Godfrey Phillips India Ltd. · FMCG Partners',
    category: 'Store & Cooler Branding',
    region: 'Lucknow & Regional Hubs',
    scaleMetric: 'Rapid Multi-Site Street Execution',
    featured: false,
    image: '/assets/projects/shop-branding-1-ashish-cool-corner.jpg',
    imageAlt: 'Shop branding and retail kiosk execution at Ashish Cool Corner',
    gallery: [
      '/assets/projects/shop-branding-1-ashish-cool-corner.jpg',
      '/assets/projects/shop-branding-2-maggi-tea-point.jpg',
      '/assets/projects/shop-branding-3-kiosk-counter.jpg',
    ],
    summary:
      'End-to-end fabrication and weather-resistant exterior wrapping for high-footfall retail kiosks, counters, and point-of-sale display units.',
    challenge:
      'Maximise visual standout in dense urban Indian commercial markets with fast on-site fitting and durable laminated finishes.',
    execution: [
      'Custom die-cut counter panels and full kiosk perimeter vinyl/flex cladding',
      'Abrasion-resistant laminated prints for high-touch commercial environments',
      'Coordinated cluster rollout minimizing vendor downtime',
    ],
    materials: ['Laminated Vinyl & Sunpack', 'MS Counter Framing', 'Clip-On Trancelite Panels'],
    relatedServiceId: 'retail-inshop',
  },
  {
    id: 'wall-danglers-posm',
    title: 'Wall Danglers & Die-Cut Hanging POSM',
    client: 'UltraTech Cement, Dabur, Ananda & JK Cement',
    category: 'Store & Cooler Branding',
    region: 'PAN India Retail & Dealer Network',
    scaleMetric: 'Custom Die-Cut & Double-Sided Print',
    featured: false,
    image: '/assets/projects/dangler-1-ultratech.jpg',
    imageAlt: 'UltraTech Cement Weather Plus hanging wall dangler POSM',
    gallery: [
      '/assets/projects/dangler-1-ultratech.jpg',
      '/assets/projects/dangler-2-ananda.jpg',
      '/assets/projects/dangler-3-dabur-glucose.jpg',
      '/assets/projects/dangler-4-dabur-pudinhara.jpg',
      '/assets/projects/dangler-5-jk-wallmaxx.jpg',
    ],
    summary:
      'High-impact die-cut wall danglers, ceiling hangers, and point-of-sale displays fabricated for leading FMCG and building-material brands including UltraTech Cement, Dabur Glucose-D, Dabur Pudin Hara, Ananda Dahi, and JK Cement WallMaxX.',
    challenge:
      'Produce lightweight, curl-resistant, colour-accurate hanging POSM in custom shapes that grab shopper attention at eye level.',
    execution: [
      'Custom CNC/die-cut shaping on rigid sunboard and PVC sheets',
      'High-definition UV/eco-solvent double-sided printing',
      'Eyelet & hanging-chain finishing ready for instant dealer deployment',
    ],
    materials: ['Rigid Sunboard / PVC', 'Die-Cut Laminated Print', 'Metal Eyelets & Hanging Cord'],
    relatedServiceId: 'retail-inshop',
  },
  {
    id: 'showroom-racks-display',
    title: 'Showroom Racks & Illuminated Display Units',
    client: 'Dollar Man Bigboss & Force NXT',
    category: 'Store & Cooler Branding',
    region: 'Lucknow & UP Wholesale Showrooms',
    scaleMetric: 'Custom Powder-Coated & LED-Lit Racks',
    featured: true,
    image: '/assets/projects/rack-6-dollar-led-shelf.jpg',
    imageAlt: 'Illuminated Dollar Man Bigboss showroom display rack with LED shelf lighting',
    gallery: [
      '/assets/projects/rack-1-force-nxt.jpg',
      '/assets/projects/rack-2-force-nxt-side.jpg',
      '/assets/projects/rack-3-dollar-bigboss.jpg',
      '/assets/projects/rack-4-dollar-force-aisle.jpg',
      '/assets/projects/rack-5-dollar-display.jpg',
      '/assets/projects/rack-6-dollar-led-shelf.jpg',
      '/assets/projects/rack-7-dollar-led-full.jpg',
    ],
    summary:
      'End-to-end fabrication of heavy-duty metal and wooden showroom display racks with backlit brand headers, shelf-edge branding strips, and integrated LED shelf illumination for Dollar Man Bigboss and Force NXT.',
    challenge:
      'Engineer modular, high-load retail display units that showcase packaged apparel cleanly while maximizing brand visibility across large wholesale floors.',
    execution: [
      'In-house MS/MDF structural fabrication with matte powder-coated finish',
      'Integrated LED strip lighting across every display tier',
      'Full-height side-panel vinyl graphics and top backlit header fascia',
    ],
    materials: ['Powder-Coated MS & MDF', 'Integrated LED Strips', 'Laminated Vinyl & Acrylic'],
    relatedServiceId: 'retail-inshop',
  },
  {
    id: 'acp-boards-level-two',
    title: 'ACP Boards & 3D LED Channel Lettering',
    client: 'Level Two Car Detailing Studio',
    category: 'ACP & LED Works',
    region: 'Lucknow, Uttar Pradesh',
    scaleMetric: 'Full Facade ACP Cladding & 3D LED',
    featured: true,
    image: '/assets/projects/acp-1-level-two.jpg',
    imageAlt: 'Level Two Car Detailing Studio black matte ACP facade with illuminated 3D LED lettering',
    gallery: ['/assets/projects/acp-1-level-two.jpg'],
    summary:
      'Architectural matte-black ACP exterior facade cladding paired with high-brightness 3D acrylic LED channel letters and illuminated service-list fascia for Level Two Car Detailing Studio.',
    challenge:
      'Deliver a sleek, weatherproof automotive-grade storefront facade with crisp night-time legibility.',
    execution: [
      'Precision-routed matte-black ACP paneling over MS subframe',
      'CNC-cut 3D acrylic channel letters with waterproof Samsung/OSRAM-grade LEDs',
      'On-site electrical routing and night-time illumination testing',
    ],
    materials: ['4mm Matte ACP', '3D Acrylic Channel Letters', 'Waterproof LED Modules'],
    relatedServiceId: 'signs-acp-led',
  },
  {
    id: 'eco-solvent-printing',
    title: 'Eco-Solvent Printing & High-Resolution Vinyl Production',
    client: 'In-House Production Floor (Roland SP 540i Versa)',
    category: 'OOH & Wallwraps',
    region: 'Lucknow Printing Facility, UP',
    scaleMetric: '4-Colour Fine Quality · 65 sq. ft./hr',
    featured: true,
    image: MEDIA_SLOTS.facilityPrinter,
    imageAlt: 'Roland SP 540i Versa eco-solvent printer producing high-resolution vinyl prints',
    video: '/assets/projects/eco-solvent-printing.mp4',
    summary:
      'Live eco-solvent digital printing on our in-house Roland SP 540i (Versa) 4-colour printer—delivering razor-sharp, weather-resistant vinyl, backlite film, and sticker graphics for retail and OOH campaigns.',
    challenge:
      'Produce photographic-grade colour accuracy and durable outdoor/indoor vinyl prints with zero banding for close-range retail and showroom branding.',
    execution: [
      '4-colour eco-solvent printing on 50-inch media (SAV, PAV, Backlite Film)',
      'Protective cold/gloss lamination via Empire Machinery Corporation unit',
      'Direct quality inspection on the Lucknow production floor before dispatch',
    ],
    materials: ['Self-Adhesive Vinyl (SAV)', 'Eco-Solvent Inks', 'Cold Gloss Lamination'],
    relatedServiceId: 'large-format-print',
  },
];

export interface MachineSpec {
  id: string;
  category: string;
  model: string;
  role: string;
  highlight: string;
  specs: { label: string; value: string }[];
}

export const MACHINERY_SPECS: MachineSpec[] = [
  {
    id: 'colorjet',
    category: 'Solvent Digital Printer',
    model: 'Colorjet Irisjet Pro 512i',
    role: 'High-speed 3.3m industrial production backbone for hoardings, retail boards, backlit flex, and wallwraps.',
    highlight: '3,300 mm (129 in.) Max Print Width',
    specs: [
      { label: 'Print Width', value: '3300 mm (129 in.)' },
      { label: 'Media Thickness', value: 'Max 3.0 mm (120 mil) flexible with liner' },
      { label: 'Roll Outer Diameter', value: 'Max 300 mm (12 in.) / 50.8 mm (2 in.)' },
      { label: 'Max Roll Weight', value: '90 kgs' },
      { label: 'Core Diameter', value: '76.2 mm (3 in.)' },
      { label: 'Supported Media', value: 'SAV, PAV Banner, Backlite Film, Window Film, Solvent Fabric' },
    ],
  },
  {
    id: 'roland',
    category: 'Eco-Solvent Printer',
    model: 'Roland SP 540i (Versa)',
    role: 'Precision 4-colour fine-quality printer for indoor store graphics, visi-cooler wraps, and backlit trancelite.',
    highlight: '65 sq. ft./hr Fine-Quality Print Speed',
    specs: [
      { label: 'Ink Configuration', value: '4-Colour Eco-Solvent Precision System' },
      { label: 'Working Width', value: '50 in. (1270 mm)' },
      { label: 'Print Speed', value: '65 sq. ft. per hour' },
      { label: 'Ideal Applications', value: 'In-shop vinyl, cooler wraps, reflective vinyl, clip-on trancelite' },
    ],
  },
  {
    id: 'empire',
    category: 'Lamination System',
    model: 'Empire Machinery Corporation',
    role: 'Heavy-duty commercial lamination ensuring UV, scratch, and moisture resistance across outdoor and cold-chain graphics.',
    highlight: 'UV & Moisture Protective Finish',
    specs: [
      { label: 'Manufacturer', value: 'Empire Machinery Corporation' },
      { label: 'Finish Options', value: 'Gloss, Matte & Anti-Glare Protective Films' },
      { label: 'Key Applications', value: 'Visi-cooler wraps, retail vinyl, exhibition walls, reflective boards' },
      { label: 'Quality Control', value: 'Bubble-free tension-calibrated roller feed' },
    ],
  },
];

export interface CapacityRow {
  division: string;
  activity: string;
  dailyOutput: string;
  teamStructure: string;
}

export const DAILY_CAPACITY: CapacityRow[] = [
  {
    division: 'Printing',
    activity: 'Non-Lit Digital Solvent Printing',
    dailyOutput: '9,000 – 10,000 sq. ft. / day',
    teamStructure: '3 Solvent Machines · 12 Staff (2 Shifts)',
  },
  {
    division: 'Printing',
    activity: 'Backlit Single-Surface Printing',
    dailyOutput: '6,000 – 7,000 sq. ft. / day',
    teamStructure: 'Precision Colour Calibration · 2 Shifts',
  },
  {
    division: 'Fabrication & Install',
    activity: 'Non-Lit Board Fabrication & Mounting',
    dailyOutput: '4,000 – 4,500 sq. ft. / day',
    teamStructure: '35 – 40 Dedicated Field Specialists',
  },
  {
    division: 'Fabrication & Install',
    activity: 'In-Shop Store & Cooler Branding',
    dailyOutput: '1,200 – 1,500 sq. ft. / day',
    teamStructure: 'Supervised Retail Installation Crews',
  },
  {
    division: 'Fabrication & Install',
    activity: 'Glowsign Board (GSB) Fabrication',
    dailyOutput: '700 – 800 sq. ft. / day',
    teamStructure: '5 Work Supervisors · 9 Fleet Vehicles',
  },
];

export interface CoverageZone {
  id: string;
  name: string;
  badge: string;
  hubs: string[];
  turnaround: string;
  fleetNote: string;
}

export const COVERAGE_ZONES: CoverageZone[] = [
  {
    id: 'up-east',
    name: 'UP East',
    badge: 'Core Direct Dispatch',
    hubs: ['Lucknow HQ', 'Kanpur', 'Prayagraj', 'Varanasi', 'Gorakhpur', 'Ayodhya'],
    turnaround: '24 – 48 hrs rapid deployment from Lucknow plant',
    fleetNote: 'Serviced directly by our 4 owned installation vehicles and senior work supervisors.',
  },
  {
    id: 'up-west',
    name: 'UP West',
    badge: 'Dedicated Regional Network',
    hubs: ['Agra', 'Noida & NCR', 'Meerut', 'Bareilly', 'Aligarh', 'Moradabad'],
    turnaround: '48 – 72 hrs coordinated multi-outlet rollout',
    fleetNote: 'Combined owned and 5 contracted fleet vehicles for high-density retail waves.',
  },
  {
    id: 'pan-india',
    name: 'PAN India (On Demand)',
    badge: 'Enterprise Rollout Partner',
    hubs: ['Delhi NCR', 'Madhya Pradesh', 'Bihar', 'Uttarakhand', 'Rajasthan', 'Metro Hubs'],
    turnaround: 'Custom scheduled brand rollouts & event staging',
    fleetNote: 'Centralised Lucknow manufacturing with supervisor-led national installation teams.',
  },
];

export interface ClientBrand {
  name: string;
  sector: string;
  subBrands?: string;
}

export const ASSOCIATED_CLIENTS: ClientBrand[] = [
  { name: 'Dollar Industries Ltd.', sector: 'Apparel', subBrands: 'Bigboss · Missy · Force' },
  { name: 'Godfrey Phillips India Ltd.', sector: 'FMCG & Retail' },
  { name: 'C.P. Milk & Food Pvt. Ltd.', sector: 'Dairy & FMCG', subBrands: 'Gyan · Gyandhara' },
  { name: 'MP Birla Cement', sector: 'Building Materials', subBrands: 'Perfect Cement' },
  { name: 'Reliance Communications', sector: 'Telecom' },
  { name: 'Reliance Cement', sector: 'Infrastructure' },
  { name: 'Metropolis Healthcare', sector: 'Diagnostics & Events' },
  { name: 'SP Labs', sector: 'Healthcare & Pharma' },
  { name: 'The Chocolate Room', sector: 'Hospitality & Cafés' },
];

export const COMPANY_INFO = {
  name: 'Dania Advertising',
  shortMark: 'DA',
  domain: 'www.daniaadvertising.com',
  location: 'Lucknow (U.P.), India',
  experienceYears: '30 Years',
  gstin: '09AACPQ7336H1ZG',
  pan: 'AACPQ7336H',
  responseSla: 'Email us 24 hours a day — we respond within the next business day.',
  contacts: [
    {
      name: 'Abdulla Khan',
      role: 'Leadership & Key Accounts',
      phoneDisplay: '+91-7080494444',
      phoneHref: '+917080494444',
      whatsappHref: 'https://wa.me/917080494444?text=Hello%20Dania%20Advertising%2C%20I%20would%20like%20to%20discuss%20a%20signage%20or%20branding%20project.',
      email: 'Daniaadvertising@gmail.com',
    },
  ],
};
