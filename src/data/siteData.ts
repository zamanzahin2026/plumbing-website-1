export const ASSET_BASE_URL = 'https://framerusercontent.com/images/';

export function getLocalAssetUrl(filename: string): string {
  if (typeof window !== 'undefined' && window.location.protocol === 'file:') {
    return `./public/images/${filename}`;
  }
  const base =
    (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL || '/';
  return `${base.endsWith('/') ? base : `${base}/`}images/${filename}`;
}

export function getRemoteAssetUrl(filename: string): string {
  return `${ASSET_BASE_URL}${filename}`;
}

export const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#cta' },
] as const;

export const CAL_BOOKING_URL = 'https://cal.com';

export const HERO_DATA = {
  eyebrow: '24/7 EMERGENCY SERVICE',
  logoMark: 'NBo9iqysoqelIQl70YEq7NU7Tk.png',
  h1Lines: ['Plumbing', 'Solutions', 'Perfect Flow.'],
  body: 'From small leaks to major installations, we deliver reliable plumbing solutions with precision, honesty, and unmatched craftsmanship.',
  backgroundImage: 'vSbdsH4odljSTYojfymHJDwnBk.png',
  backgroundAlt: 'Bearded Hydrowell plumber in dark polo and cap repairing a kitchen sink faucet',
  testimonial: {
    avatar: 'u7RjG2aMx6bLABXg0Y4NFrEpcq8.png',
    quote: '“Hydrowell Plumbing was at my door in 30 minutes and fixed the issue fast. Highly recommend!”',
    name: 'Sarah Johnson',
    role: 'Homeowner',
  },
  trustRows: [
    {
      label: 'Licensed & Insured',
      icon: 'shield' as const,
    },
    {
      label: 'Same-Day Service',
      icon: 'clock' as const,
    },
    {
      label: 'Satisfaction Guaranteed',
      icon: 'badge' as const,
    },
  ],
  statsStrip: [
    {
      icon: 'emergency' as const,
      title: 'Emergency Service',
      text: 'We’re always here when you need us most.',
    },
    {
      icon: 'shield' as const,
      title: 'Licensed & Insured',
      text: 'Fully certified professionals you can trust.',
    },
    {
      icon: 'award' as const,
      title: '15+ Years Experience',
      text: 'Decades of expertise in every plumbing solution.',
    },
    {
      icon: 'star' as const,
      title: '4.9/5 Rating',
      text: 'Trusted by thousands of happy homeowners.',
    },
  ],
};

export const ABOUT_DATA = {
  eyebrow: 'ABOUT Hydrowell',
  h2: "We're More Than Plumbers. We're Problem Solvers.",
  body: 'We believe in dependable plumbing, honest service and craftsmanship, and we treat every job as if it were our own home. Our team shows up on time, explains every step and leaves your space clean.',
  missionQuote:
    '“Our mission is simple: to provide reliable plumbing solutions with integrity, transparency, and a commitment to excellence.”',
  missionAuthor: 'Team Hydrowell',
  images: [
    {
      file: '2qnzxz4SjImzqcTYtiqtLBIvqgc.png',
      alt: 'Hydrowell plumber inspecting copper piping and valves',
    },
    {
      file: 'w8HEK3by3CWbmklow37uxTL0vWI.png',
      alt: 'Precision plumbing installation and pressure testing on site',
    },
  ],
  stats: [
    {
      target: 15,
      suffix: '+',
      label: 'Years of Experience',
      desc: 'Industry knowledge you can rely on.',
    },
    {
      target: 2,
      suffix: 'K+',
      label: 'Projects Completed',
      desc: 'Successfully delivered across homes.',
    },
    {
      target: 98,
      suffix: '%',
      label: 'Customer Satisfaction',
      desc: 'Happy clients and lasting relationships.',
    },
  ],
};

export const SERVICES_DATA = {
  eyebrow: 'OUR SERVICES',
  h2: 'Plumbing Solutions For Every Need.',
  body: 'From minor leaks to major installs, we cover every plumbing need in your home.',
  cards: [
    {
      title: 'Leak Detection & Repair',
      desc: 'Quick leak finding and repair to prevent water damage.',
      image: '59DrXipxppXpwjZsocWib7i5sQg.png',
      alt: 'Technician performing precision leak detection under a sink',
    },
    {
      title: 'Drain Cleaning',
      desc: 'Clearing clogs for smooth flow.',
      image: 'eBDl1ihb2jrBksxKNlFMbl6Tg.png',
      alt: 'Modern drain clearing equipment cleaning a household drain',
    },
    {
      title: 'Water Heater Services',
      desc: 'Installation, repair and maintenance for all types.',
      image: 'iBvsCMjKJJOxKz4i6UOjenMVgE.png',
      alt: 'Plumber servicing a residential tankless water heater unit',
    },
    {
      title: 'Kitchen Plumbing',
      desc: 'Sinks, faucets, disposals and pipe work.',
      image: 'IJXHVqxRcjRFUhv35ddbm6WR9w.png',
      alt: 'Modern stainless kitchen faucet and sink installation',
    },
    {
      title: 'Bathroom Plumbing',
      desc: 'Toilet repairs, shower installs and fixture replacement.',
      image: 'I5j0e066tsSNfElFkIzOHLk8M.png',
      alt: 'Clean modern bathroom vanity and shower fixture setup',
    },
    {
      title: 'Pipe Installation & Replacement',
      desc: 'Long-lasting pipe work.',
      image: '23wkZG9LB6oezIrsVRt8ioJkFcs.png',
      alt: 'Copper and PEX supply pipes neatly installed by Hydrowell',
    },
  ],
};

export const WHY_CHOOSE_DATA = {
  eyebrow: 'WHY CHOOSE Hydrowell',
  h2: 'Quality Work. Honest Service. Every Time.',
  body: 'Skilled craftsmanship, modern technology and a customer-first approach on every job.',
  backgroundImage: 'EO20kSjbVbazbDfWzi7vPJUrcQ.png',
  features: [
    {
      title: 'Same-Day Service',
      desc: 'Fast response, often the same day.',
      detail: 'Our dispatched Austin crews arrive equipped to resolve urgent plumbing issues quickly.',
      icon: 'sZ6es1m8UjQxoaU5wQbHLXk278.png',
    },
    {
      title: 'Licensed & Insured Professionals',
      desc: 'Trained, certified crews.',
      detail: 'Every technician is background-checked, fully licensed, and insured for your peace of mind.',
      icon: 'zjLvYj3oO1mIlY0VjDeA94pY7R8.png',
    },
    {
      title: 'Transparent Pricing',
      desc: 'Upfront quotes with no hidden fees.',
      detail: 'You review and approve the exact flat-rate quote before a single wrench is turned.',
      icon: 'z0PaxQG8sMqe5LPrFdIA7kbmP30.png',
    },
    {
      title: 'Advanced Tools & Technology',
      desc: 'Modern diagnostics and equipment.',
      detail: 'Acoustic leak sensors, HD sewer cameras, and hydro-jetting for non-invasive fixes.',
      icon: 'jT1NxQ5HS1trNR8Iab51AvtOtg.png',
    },
    {
      title: 'Satisfaction Guaranteed',
      desc: 'Work is checked and the area is left clean.',
      detail: 'We wear shoe covers, test every pressure valve, and back our craftsmanship with a warranty.',
      icon: 'EO20kSjbVbazbDfWzi7vPJUrcQ.png',
    },
  ],
};

export const TRANSFORMATIONS_DATA = {
  eyebrow: 'TRANSFORMATIONS',
  h2: 'Real Problems.\nReal Solutions.',
  body: 'See how our expert team turns plumbing problems into perfect solutions with quality workmanship and attention to detail.',
  button: 'Book a Service',
  cases: [
    {
      title: 'Bathroom Renovation',
      meta: 'Austin, TX - Apr 2026',
      desc: 'Outdated plumbing, old fixtures, poor water pressure.',
      after: 'JqTeQCOriWO5kwls48ZxO4EsBM.png',
      before: 'CQbZGldF7r97SinO9tK9INjYfSg.png',
    },
    {
      title: 'Kitchen Upgrade',
      meta: 'Dallas, TX - Mar 2026',
      desc: 'Leaky pipes and low pressure.',
      after: 'QySYdtn3DoBae8tpYfEvh9kgQ.png',
      before: 'AZSfUZRIdT43LSaG2yJdaQHKf4E.png',
    },
    {
      title: 'Whole House Repiping',
      meta: 'Houston, TX - Feb 2026',
      desc: 'Aging galvanized pipes replaced with copper.',
      after: 'Bt9EKr1IaSpOF6KMqCmGFNlRW0.png',
      before: 'YAj3A8mhnm9YbEk1DtikU6Qr58.png',
    },
  ],
};

export const TESTIMONIALS_DATA = {
  eyebrow: 'CLIENT REVIEWS',
  h2: 'Trusted By Homeowners. Loved For Our Work.',
  body: 'Real Problems. Real Solutions.',
  reviews: [
    {
      name: 'Olivia P.',
      city: 'Round Rock, TX',
      text: 'Fixed my running toilet and ran a full system check. Super professional.',
      avatar: 'E8XmSzqDLXOEOeasg2psVXBbQ.png',
    },
    {
      name: 'James R.',
      city: 'Austin, TX',
      text: 'Same-day fix for a kitchen leak. Fast and clean.',
      avatar: 'VOLbnGFpJUmbIjeDHkLHWn29ARM.png',
    },
    {
      name: 'Daniel K.',
      city: 'Plano, TX',
      text: 'Found and fixed a hidden leak other plumbers missed.',
      avatar: 'ktRhN8uXEX2NBU4uNvuZFyvsmug.png',
    },
    {
      name: 'Sarah M.',
      city: 'Dallas, TX',
      text: 'Replaced several old pipes right on schedule.',
      avatar: 'E8XmSzqDLXOEOeasg2psVXBbQ.png',
    },
    {
      name: 'Emily S.',
      city: 'San Antonio, TX',
      text: 'Cleared a stubborn kitchen drain at a fair price.',
      avatar: 'glnBFjuqhcdUvqMA6eS19L1VhqY.png',
    },
    {
      name: 'Michael T.',
      city: 'Houston, TX',
      text: 'Installed a tankless water heater with clear pricing.',
      avatar: 'unJWWa17KAYqPc5smQ0d0CGtB8g.png',
    },
  ],
};

export interface PricingPlan {
  name: string;
  subtitle: string;
  priceAmount: number;
  prefix: string;
  highlight?: boolean;
  features: string[];
  button: string;
}

export interface PricingVariant {
  id: 'residential' | 'commercial';
  label: string;
  plans: PricingPlan[];
}

export const PRICING_DATA = {
  eyebrow: 'PRICING PLANS',
  h2: 'Quality Plumbing, Transparent Pricing',
  body: 'Clear flat-rate pricing for every service. No hidden fees, no surprises.',
  badges: ['Upfront Flat-Rate Pricing', 'No Hidden Fees', '100% Satisfaction Guarantee'],
  variants: [
    {
      id: 'residential' as const,
      label: 'Residential',
      plans: [
        {
          name: 'Drain & Repair',
          subtitle: 'For minor leaks and quick fixes.',
          priceAmount: 149,
          prefix: 'Starting at',
          features: [
            'Drain cleaning',
            'Minor leak repair',
            'Pipe inspection',
            'Flat-rate pricing',
            'Usually 1-2 hours',
          ],
          button: 'Book a Service',
        },
        {
          name: 'Standard Service',
          subtitle: 'For common plumbing issues at home.',
          priceAmount: 249,
          prefix: 'Starting at',
          highlight: true,
          features: [
            'Everything in Drain & Repair',
            'Toilet repairs and replacements',
            'Faucet and fixture repairs',
            'Water pressure adjustment',
            'Professional plumber included',
          ],
          button: 'Book a Service',
        },
        {
          name: 'Advanced Service',
          subtitle: 'For major repairs, replacements & installs.',
          priceAmount: 449,
          prefix: 'Starting at',
          features: [
            'Everything in Standard',
            'Water heater repair and installation',
            'Repiping',
            'Sewer line repair',
            'Priority scheduling',
          ],
          button: 'Book a Service',
        },
      ],
    },
    {
      id: 'commercial' as const,
      label: 'Commercial',
      plans: [
        {
          name: 'Drain & Repair',
          subtitle: 'For offices, cafes, and light retail spaces.',
          priceAmount: 229,
          prefix: 'Starting at',
          features: [
            'High-pressure drain clearing',
            'Commercial trap & leak repair',
            'Camera line inspection',
            'Upfront commercial quote',
            'After-hours options available',
          ],
          button: 'Book a Service',
        },
        {
          name: 'Standard Service',
          subtitle: 'For multi-fixture business maintenance.',
          priceAmount: 389,
          prefix: 'Starting at',
          highlight: true,
          features: [
            'Everything in Drain & Repair',
            'Restroom flushometer & valve service',
            'Backflow preventer testing',
            'Pressure regulator calibration',
            'Dedicated master plumber',
          ],
          button: 'Book a Service',
        },
        {
          name: 'Advanced Service',
          subtitle: 'For full facility upgrades and emergency dispatch.',
          priceAmount: 699,
          prefix: 'Starting at',
          features: [
            'Everything in Standard',
            'Commercial water heater systems',
            'Copper & PEX facility repiping',
            'Main sewer & grease line service',
            '24/7 priority emergency SLA',
          ],
          button: 'Book a Service',
        },
      ],
    },
  ] satisfies PricingVariant[],
};

export const FAQ_DATA = {
  eyebrow: 'FAQ',
  h2: 'Frequently Asked Questions',
  body: "Got questions? We've got answers. Here are some of the most common things customers ask.",
  button: 'Book a Service',
  items: [
    {
      question: 'Do you offer 24/7 emergency service?',
      answer: 'Yes. We are available 24/7, including weekends and holidays.',
    },
    {
      question: 'How fast can you respond to an emergency?',
      answer:
        'For urgent leaks, burst pipes, or sewer backups in Austin and surrounding areas, a licensed Hydrowell plumber is typically at your door within 30 to 60 minutes.',
    },
    {
      question: 'Are you licensed and insured?',
      answer:
        'Yes. Every Hydrowell technician is state-licensed, background-checked, and fully insured for residential and commercial plumbing work.',
    },
    {
      question: 'How much do your services cost?',
      answer:
        'Routine drain and minor leak repairs start at $149. We provide an upfront, flat-rate quote before starting any work so there are never surprise charges.',
    },
    {
      question: 'Do you offer free estimates?',
      answer:
        'Yes. We offer free, no-obligation on-site estimates for planned installations, repiping, and water heater replacements.',
    },
    {
      question: 'What payment methods do you accept?',
      answer:
        'We accept all major credit and debit cards, ACH bank transfers, digital wallets (Apple Pay & Google Pay), and checks.',
    },
    {
      question: 'Do you offer warranties on your work?',
      answer:
        'Yes. All repairs and installations are backed by our Hydrowell workmanship warranty alongside full manufacturer warranties on new fixtures and water heaters.',
    },
    {
      question: 'What areas do you serve?',
      answer:
        'We proudly serve Austin, TX and surrounding communities including Round Rock, Cedar Park, Pflugerville, Lakeway, and Georgetown.',
    },
  ],
};

export const CONTACT_DATA = {
  eyebrow: 'CONTACT US',
  h2: "Let's Get Your Plumbing Problem Solved.",
  body: 'Reach out for emergencies or planned projects. We reply fast.',
  email: 'info@hydrowell.com',
  phone: '(123) 456-7890',
  phoneHref: 'tel:+11234567890',
  serviceArea: 'Austin, TX & Surrounding Areas',
  servicesList: [
    'Leak Detection & Repair',
    'Drain Cleaning',
    'Water Heater Services',
    'Kitchen Plumbing',
    'Bathroom Plumbing',
    'Pipe Installation & Replacement',
  ],
};

export const FOOTER_DATA = {
  blurb:
    "Reliable 24/7 plumbing services for homes and businesses in Austin, TX and surrounding areas. We're here when you need us most.",
  quickLinks: [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Transformations', href: '#transformations' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#cta' },
  ],
  services: [
    'Leak Detection & Repair',
    'Drain Cleaning',
    'Water Heater Services',
    'Kitchen Plumbing',
    'Bathroom Plumbing',
    'Pipe Installation',
    'Pipe Replacement',
  ],
  phone: '(123) 456-7890',
  email: 'info@hydrowell.com',
  copyright: '© 2026 Hydrowell Plumbing',
};
