/**
 * Realistic content for ABS Logistics Pvt. Ltd.
 * ABS Logistics provides logistics SUPPORT services for e-commerce and retail
 * companies across North India — warehousing, skilled manpower, delivery
 * fleets, delivery executives, last-mile delivery, and end-to-end e-commerce
 * logistics. It is NOT an international freight forwarder: no air/ocean freight,
 * customs, or global shipping. All page copy lives here so content stays
 * consistent and pages stay declarative.
 */
import type { LucideIcon } from "lucide-react";
import {
  Warehouse,
  Users,
  Truck,
  Bike,
  Workflow,
  Gauge,
  ShieldCheck,
  MapPin,
  Clock,
  PackageCheck,
  Wallet,
  Cpu,
  HeadphonesIcon,
  Boxes,
  Recycle,
} from "lucide-react";

export type Service = {
  slug: string;
  icon: LucideIcon;
  title: string;
  short: string;
  description: string;
  /** Longer narrative overview for the service detail page. */
  overview: string;
  image: string;
  features: string[];
  /** Outcome-focused benefits shown on the detail page. */
  benefits: { title: string; body: string }[];
  /** Reasons to choose ABS for this specific service. */
  whyChoose: string[];
  /** Industries / segments this service typically supports. */
  industriesServed: string[];
  stats: { label: string; value: string }[];
  faqs: { question: string; answer: string }[];
};

const UNSPLASH = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const SERVICES: Service[] = [
  {
    slug: "warehousing-solutions",
    icon: Warehouse,
    title: "Warehousing Solutions",
    short:
      "Modern, WMS-driven warehouses for inventory storage, pick & pack, order fulfilment, and reverse logistics.",
    description:
      "Secure, technology-enabled warehousing built for the speed of e-commerce. From inventory storage and stock management to pick & pack, order fulfilment, dispatch, and returns handling — ABS Logistics runs your warehouse operations end to end.",
    overview:
      "Our warehousing facilities across North India give e-commerce and retail brands a reliable, scalable base for their inventory. Each facility combines organised storage, real-time stock management, and disciplined pick-pack-dispatch workflows so orders go out accurately and on time. We handle inbound receiving, bin-level inventory control, order fulfilment, same-day dispatch, and reverse logistics under one roof — letting you scale capacity up or down around sale events and seasonal peaks without adding fixed cost.",
    image: UNSPLASH("photo-1553413077-190dd305871c"),
    features: [
      "Modern warehouse management & storage",
      "Real-time inventory & stock management",
      "Pick & pack and order fulfilment",
      "Same-day dispatch operations",
      "Reverse logistics & returns handling",
    ],
    benefits: [
      {
        title: "Faster order fulfilment",
        body: "Disciplined pick-pack-dispatch workflows mean orders leave the warehouse accurately and on schedule, every shift.",
      },
      {
        title: "Lower operating cost",
        body: "Flexible, shared, and dedicated space lets you scale capacity around peaks without carrying fixed overhead.",
      },
      {
        title: "Full inventory visibility",
        body: "Real-time stock management keeps counts accurate, reduces shrinkage, and prevents stock-outs and overselling.",
      },
    ],
    whyChoose: [
      "Warehouses positioned close to your demand across North India",
      "Trained warehouse teams for receiving, storage, and dispatch",
      "Smooth reverse-logistics handling for returns and exchanges",
      "Scalable space for festive and sale-event surges",
    ],
    industriesServed: ["E-commerce", "Retail & D2C", "FMCG", "Consumer brands"],
    stats: [
      { label: "Warehouse space", value: "5L+ sq ft" },
      { label: "Order accuracy", value: "99.8%" },
      { label: "Same-day dispatch", value: "Standard" },
    ],
    faqs: [
      {
        question: "Do you support e-commerce order fulfilment?",
        answer:
          "Yes. We manage inbound receiving, inventory storage, pick & pack, dispatch, and returns so your orders move from shelf to customer without delay — ideal for marketplace and D2C sellers.",
      },
      {
        question: "Can I scale warehouse space during sale events?",
        answer:
          "Absolutely. Our flexible warehousing lets you scale storage and manpower up for festive and sale peaks, then back down afterwards — so you only pay for what you need.",
      },
    ],
  },
  {
    slug: "manpower-solutions",
    icon: Users,
    title: "Manpower Solutions",
    short:
      "Skilled, verified warehouse and operations staff — loaders, packers, pickers, supervisors, and more, on temporary or permanent terms.",
    description:
      "Reliable, trained manpower for every part of your logistics operation. From warehouse staff, loaders, packers, and pickers to inventory teams, supervisors, and operations leads — ABS Logistics supplies verified workers on flexible temporary or permanent staffing models.",
    overview:
      "Logistics runs on people, and finding dependable, trained staff at scale is one of the hardest parts of running an e-commerce operation. ABS Logistics takes that burden off your plate. We recruit, verify, and deploy skilled manpower across warehousing and operations — loaders, packers, pickers, inventory staff, supervisors, and full operations teams. Staff can be supplied on temporary, seasonal, or permanent terms, so you can ramp up instantly for peak season and maintain a steady core team year-round.",
    image: UNSPLASH("photo-1577962917302-cd874c4e31d2"),
    features: [
      "Warehouse staff, loaders, packers & pickers",
      "Inventory staff & operations teams",
      "Trained supervisors & shift leads",
      "Background-verified workforce",
      "Temporary, seasonal & permanent staffing",
    ],
    benefits: [
      {
        title: "Scale on demand",
        body: "Add trained staff for sale events and festive peaks within days, then scale back without long-term liability.",
      },
      {
        title: "Verified, reliable people",
        body: "Every worker is background-checked and trained for warehouse and delivery operations before deployment.",
      },
      {
        title: "Less hiring overhead",
        body: "We handle sourcing, verification, and replacement, so your team focuses on operations instead of recruitment.",
      },
    ],
    whyChoose: [
      "Ready pool of trained warehouse and operations staff",
      "Background verification on every deployed worker",
      "Fast replacement and shift-cover support",
      "Flexible temporary, seasonal, and permanent models",
    ],
    industriesServed: ["E-commerce", "Retail", "Warehousing", "Distribution"],
    stats: [
      { label: "Trained workforce", value: "1,500+" },
      { label: "Deployment time", value: "Rapid" },
      { label: "Verified staff", value: "100%" },
    ],
    faqs: [
      {
        question: "What kind of manpower can ABS Logistics supply?",
        answer:
          "We supply warehouse staff, loaders, packers, pickers, inventory staff, supervisors, and complete operations teams — all trained for e-commerce and warehouse environments.",
      },
      {
        question: "Can you provide temporary staff for peak season?",
        answer:
          "Yes. We specialise in flexible staffing — deploy additional verified workers for festive and sale-event peaks, then scale down once volumes normalise.",
      },
    ],
  },
  {
    slug: "delivery-fleet",
    icon: Truck,
    title: "Delivery Fleet",
    short:
      "A managed fleet of mini trucks, tempos, pickup vans, closed containers, and EVs for transportation and distribution.",
    description:
      "Right-sized vehicles for every leg of your delivery network. ABS Logistics operates and manages a versatile fleet — mini trucks, tempos, pickup vans, closed-container vehicles, and electric vehicles — backed by full fleet management for dependable transportation and distribution.",
    overview:
      "Whether you need to move pallets between facilities or run dense city distribution routes, ABS Logistics provides the right vehicle for the job. Our fleet spans mini trucks, tempos, pickup vans, closed-container vehicles, and electric vehicles for greener last-mile runs. Every vehicle is supported by structured fleet management — scheduling, maintenance, and route planning — so your goods move reliably and cost-effectively across North India. Dedicated or on-demand fleet models let you match capacity precisely to your delivery volumes.",
    image: UNSPLASH("photo-1601584115197-04ecc0da31d7"),
    features: [
      "Mini trucks, tempos & pickup vans",
      "Closed-container vehicles for secure transit",
      "Electric vehicles for green last-mile",
      "Dedicated & on-demand fleet models",
      "Fleet management, scheduling & maintenance",
    ],
    benefits: [
      {
        title: "Right vehicle, every route",
        body: "From inter-facility transfers to dense city delivery, we match vehicle type and capacity to each leg of your network.",
      },
      {
        title: "Reliable, maintained fleet",
        body: "Structured maintenance and scheduling keep vehicles road-ready, reducing breakdowns and missed delivery windows.",
      },
      {
        title: "Greener distribution",
        body: "Electric vehicles in the mix cut emissions and running cost on last-mile and city routes.",
      },
    ],
    whyChoose: [
      "Versatile fleet sized for e-commerce and retail volumes",
      "Closed-container options for high-value, secure transit",
      "EV options for sustainable last-mile delivery",
      "End-to-end fleet management handled by ABS",
    ],
    industriesServed: ["E-commerce", "Retail", "Distribution", "FMCG"],
    stats: [
      { label: "Vehicles in network", value: "300+" },
      { label: "Vehicle types", value: "5+" },
      { label: "EV-ready routes", value: "Growing" },
    ],
    faqs: [
      {
        question: "What types of vehicles does your fleet include?",
        answer:
          "Our fleet includes mini trucks, tempos, pickup vans, closed-container vehicles, and electric vehicles — so we can right-size transport for inter-facility moves and last-mile delivery alike.",
      },
      {
        question: "Do you offer dedicated vehicles for our operations?",
        answer:
          "Yes. We provide both dedicated fleet arrangements for steady volumes and on-demand vehicles for peak or overflow distribution.",
      },
    ],
  },
  {
    slug: "delivery-executives",
    icon: Bike,
    title: "Delivery Executives",
    short:
      "Verified delivery executives for fast, professional last-mile, same-day, COD, and express deliveries to your customers.",
    description:
      "The friendly face of your brand at the doorstep. ABS Logistics deploys verified, trained delivery executives for last-mile, same-day, express, and COD deliveries — ensuring every order reaches your customer quickly, safely, and professionally.",
    overview:
      "The final mile decides your customer's experience, and it depends entirely on the people making the delivery. ABS Logistics provides verified, trained delivery executives who handle last-mile, same-day, and express deliveries with professionalism. Our teams are equipped to manage cash-on-delivery collection, customer handover, and proof of delivery. With executives stationed across our North India coverage, we help e-commerce and retail brands hit tight delivery windows and keep customer satisfaction high — even during peak demand.",
    image: UNSPLASH("photo-1556740738-b6a63e27c4df"),
    features: [
      "Verified, trained delivery executives",
      "Last-mile & same-day delivery",
      "Express delivery for time-critical orders",
      "Cash-on-delivery (COD) handling",
      "Professional customer delivery & handover",
    ],
    benefits: [
      {
        title: "Better customer experience",
        body: "Trained, courteous executives represent your brand well at the doorstep and improve delivery satisfaction.",
      },
      {
        title: "Hit tight delivery windows",
        body: "Local coverage and same-day capability help you meet express and next-day promises consistently.",
      },
      {
        title: "Secure COD handling",
        body: "Verified executives manage cash-on-delivery collection and reconciliation reliably and transparently.",
      },
    ],
    whyChoose: [
      "Background-verified delivery executives",
      "Same-day and express delivery capability",
      "Reliable COD collection and reconciliation",
      "Scalable teams for festive and sale-event volumes",
    ],
    industriesServed: ["E-commerce", "Retail & D2C", "Quick commerce", "FMCG"],
    stats: [
      { label: "Delivery executives", value: "800+" },
      { label: "On-time delivery", value: "98%+" },
      { label: "COD supported", value: "Yes" },
    ],
    faqs: [
      {
        question: "Are your delivery executives verified?",
        answer:
          "Yes. Every delivery executive is background-verified and trained in last-mile delivery, customer handover, and COD handling before deployment.",
      },
      {
        question: "Do you support same-day and COD deliveries?",
        answer:
          "We support same-day, express, and standard last-mile delivery, including cash-on-delivery collection with transparent reconciliation.",
      },
    ],
  },
  {
    slug: "end-to-end-logistics",
    icon: Workflow,
    title: "End-to-End E-commerce Logistics",
    short:
      "One partner from inventory receiving to last-mile delivery and returns — warehousing, processing, transport, and reverse logistics.",
    description:
      "A single, accountable partner for your entire e-commerce supply chain. ABS Logistics manages inventory receiving, warehousing, order processing, transportation, last-mile delivery, and returns — so you run your brand while we run the logistics behind it.",
    overview:
      "Stitching together separate vendors for storage, staffing, transport, and delivery is where e-commerce operations break down. ABS Logistics removes that friction by owning the whole chain. We receive your inventory, store and manage it in our warehouses, process orders, move goods on our fleet, deliver the last mile through our executives, and handle returns and reverse logistics — all under one accountable team. The result is faster fulfilment, fewer handoffs, lower cost, and a single point of contact for your entire North India logistics operation.",
    image: UNSPLASH("photo-1566576912321-d58ddd7a6088"),
    features: [
      "Inventory receiving & warehousing",
      "Order processing & fulfilment",
      "Transportation across North India",
      "Professional last-mile delivery",
      "Returns & reverse logistics management",
    ],
    benefits: [
      {
        title: "One accountable partner",
        body: "A single team owns every step from receiving to delivery and returns — no finger-pointing between vendors.",
      },
      {
        title: "Faster, leaner fulfilment",
        body: "Fewer handoffs between warehousing, transport, and delivery means quicker turnaround and lower cost per order.",
      },
      {
        title: "Seamless returns",
        body: "Integrated reverse logistics gets returned stock back into sellable inventory quickly and cleanly.",
      },
    ],
    whyChoose: [
      "Complete supply chain under one roof",
      "Single point of contact for the whole operation",
      "Integrated warehousing, fleet, and delivery teams",
      "Built specifically for e-commerce and retail brands",
    ],
    industriesServed: ["E-commerce", "Retail & D2C", "Marketplaces", "FMCG"],
    stats: [
      { label: "Process steps managed", value: "End-to-end" },
      { label: "Single point of contact", value: "1 team" },
      { label: "Order accuracy", value: "99.8%" },
    ],
    faqs: [
      {
        question: "What does end-to-end e-commerce logistics include?",
        answer:
          "It covers the entire flow: inventory receiving, warehousing, inventory management, order processing, pick & pack, dispatch, transportation, last-mile delivery, customer delivery, and returns management — all handled by ABS Logistics.",
      },
      {
        question: "Do I get a single point of contact?",
        answer:
          "Yes. One accountable ABS team manages your whole operation, so you coordinate storage, manpower, transport, and delivery through a single relationship.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export type Industry = {
  slug: string;
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "ecommerce",
    icon: PackageCheck,
    title: "E-commerce",
    description:
      "End-to-end fulfilment, fast last-mile delivery, COD handling, and returns management for online sellers and marketplaces.",
    image: UNSPLASH("photo-1556909114-f6e7ad7d3136"),
  },
  {
    slug: "retail-d2c",
    icon: Boxes,
    title: "Retail & D2C",
    description:
      "Warehousing, replenishment, and distribution support that keeps retail shelves and D2C carts reliably stocked.",
    image: UNSPLASH("photo-1604719312566-8912e9227c6a"),
  },
  {
    slug: "quick-commerce",
    icon: Bike,
    title: "Quick Commerce",
    description:
      "Dense urban delivery executives and right-sized fleets built for same-day and express quick-commerce promises.",
    image: UNSPLASH("photo-1542838132-92c53300491e"),
  },
  {
    slug: "fmcg",
    icon: Truck,
    title: "FMCG & Consumer",
    description:
      "High-velocity warehousing and distribution support for fast-moving consumer goods across North India.",
    image: UNSPLASH("photo-1601598851547-4302969d0614"),
  },
  {
    slug: "marketplaces",
    icon: Warehouse,
    title: "Marketplaces",
    description:
      "Skilled manpower, storage, and dispatch support that scales with marketplace seller volumes and sale events.",
    image: UNSPLASH("photo-1586528116311-ad8dd3c8310d"),
  },
  {
    slug: "distribution",
    icon: Boxes,
    title: "Distribution & Supply",
    description:
      "Inter-facility transportation, distribution support, and reverse logistics for brands building out their supply network.",
    image: UNSPLASH("photo-1581091226825-a6a2a5aee158"),
  },
];

export const STATS = [
  { label: "Orders handled / month", value: "1", suffix: "M+" },
  { label: "Warehouse space", value: "5", suffix: "L+ sq ft" },
  { label: "States served", value: "4", suffix: "+" },
  { label: "On-time delivery", value: "98", suffix: "%+" },
];

export const VALUES = [
  {
    icon: Gauge,
    title: "Relentless reliability",
    body: "SLA-backed operations and a hands-on operations desk mean your orders ship and deliver on schedule — every shift, every peak.",
  },
  {
    icon: Cpu,
    title: "Technology-enabled",
    body: "WMS-driven inventory, real-time stock visibility, and tracked deliveries turn your logistics into a transparent, decision-ready system.",
  },
  {
    icon: Recycle,
    title: "Flexible & scalable",
    body: "Warehousing, manpower, and fleet that scale up for festive and sale peaks — then back down — so you never carry idle cost.",
  },
  {
    icon: HeadphonesIcon,
    title: "People who answer",
    body: "A named account team and responsive support desk — because e-commerce logistics is still a relationship business.",
  },
];

export const PROCESS = [
  {
    step: "01",
    title: "Receiving goods",
    body: "We receive and inspect your inbound inventory at our warehouse, recording every unit accurately into the system.",
  },
  {
    step: "02",
    title: "Warehouse storage",
    body: "Goods are stored in organised, bin-level locations designed for fast, accurate retrieval and dispatch.",
  },
  {
    step: "03",
    title: "Inventory management",
    body: "Real-time stock management keeps counts accurate, flags low stock, and prevents overselling.",
  },
  {
    step: "04",
    title: "Order processing",
    body: "Orders are ingested and routed to the warehouse floor for picking the moment they're placed.",
  },
  {
    step: "05",
    title: "Pick & pack",
    body: "Trained teams pick, verify, and pack each order accurately, ready for dispatch.",
  },
  {
    step: "06",
    title: "Dispatch",
    body: "Packed orders are sorted and loaded for same-day dispatch onto the right vehicles.",
  },
  {
    step: "07",
    title: "Transportation",
    body: "Our managed fleet moves goods across North India reliably and cost-effectively.",
  },
  {
    step: "08",
    title: "Last-mile delivery",
    body: "Verified delivery executives complete the final leg with same-day and express options.",
  },
  {
    step: "09",
    title: "Customer delivery",
    body: "Orders are handed over professionally, with COD collection and proof of delivery captured.",
  },
  {
    step: "10",
    title: "Returns management",
    body: "Returns are collected, inspected, and processed back into sellable inventory through reverse logistics.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "ABS Logistics took over our warehousing and last-mile in North India. Order accuracy went up and our dispatch times dropped — they scale with us through every sale event.",
    name: "Ananya Rao",
    role: "Operations Lead, D2C Brand",
  },
  {
    quote:
      "Finding trained, verified delivery staff at scale was our biggest headache. ABS now handles manpower and delivery executives end to end, even during festive peaks.",
    name: "Karthik Menon",
    role: "Supply Chain Manager, Online Retailer",
  },
  {
    quote:
      "Their end-to-end model gave us one accountable team for storage, fleet, and delivery. Returns that used to pile up now flow straight back into sellable stock.",
    name: "Pooja Verma",
    role: "Founder, E-commerce Marketplace Seller",
  },
];

export const PARTNERS = [
  "Amazon",
  "Flipkart",
  "Meesho",
  "CityMall",
];

export const HOME_FAQS = [
  {
    question: "What services does ABS Logistics provide?",
    answer:
      "ABS Logistics provides logistics support for e-commerce and retail companies — warehousing solutions, skilled manpower supply, delivery fleets, delivery executives, last-mile delivery, and end-to-end e-commerce logistics across North India.",
  },
  {
    question: "Which areas does ABS Logistics serve?",
    answer:
      "We operate across North India, including Delhi, Haryana, Uttar Pradesh, Lucknow, and Varanasi, and we are continuously expanding our logistics network across the region.",
  },
  {
    question: "Which e-commerce companies do you support?",
    answer:
      "We provide logistics support for leading e-commerce and retail brands including Amazon, Flipkart, Meesho, and CityMall — supplying warehousing, manpower, transportation, and last-mile delivery.",
  },
  {
    question: "Can ABS Logistics handle our entire fulfilment operation?",
    answer:
      "Yes. Our end-to-end model covers inventory receiving, warehousing, order processing, pick & pack, dispatch, transportation, last-mile delivery, and returns — managed by one accountable team.",
  },
  {
    question: "How do I get a quote?",
    answer:
      "Share your requirements — order volumes, locations, and the services you need — through our contact form or by phone. We respond with a tailored quote, usually within one business day.",
  },
];

export { Clock };
