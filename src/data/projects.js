import townCentrePharmacyCover from '../assets/projects/town-centre-pharmacy/cover.jpg';
import townCentrePharmacyGallery1 from '../assets/projects/town-centre-pharmacy/gallery-1.jpg';
import townCentrePharmacyGallery2 from '../assets/projects/town-centre-pharmacy/gallery-2.jpg';
import townCentrePharmacyGallery3 from '../assets/projects/town-centre-pharmacy/gallery-3.jpg';
import townCentrePharmacyAvatar from '../assets/projects/town-centre-pharmacy/avatar.jpg';

import databundleCover from '../assets/projects/databundle/cover.jpg';
import databundleGallery1 from '../assets/projects/databundle/gallery-1.jpg';
import databundleGallery2 from '../assets/projects/databundle/gallery-2.jpg';
import databundleGallery3 from '../assets/projects/databundle/gallery-3.jpg';
import databundleAvatar from '../assets/projects/databundle/avatar.jpg';

import shopflowCover from '../assets/projects/shopflow/cover.jpg';
import shopflowGallery1 from '../assets/projects/shopflow/gallery-1.jpg';
import shopflowGallery2 from '../assets/projects/shopflow/gallery-2.jpg';
import shopflowGallery3 from '../assets/projects/shopflow/gallery-3.jpg';
import shopflowAvatar from '../assets/projects/shopflow/avatar.jpg';

import agreementhubCover from '../assets/projects/agreementhub/cover.jpg';
import agreementhubGallery1 from '../assets/projects/agreementhub/gallery-1.jpg';
import agreementhubGallery2 from '../assets/projects/agreementhub/gallery-2.jpg';
import agreementhubGallery3 from '../assets/projects/agreementhub/gallery-3.jpg';
import agreementhubAvatar from '../assets/projects/agreementhub/avatar.jpg';

import eventhubCover from '../assets/projects/eventhub/cover.jpg';
import eventhubGallery1 from '../assets/projects/eventhub/gallery-1.jpg';
import eventhubGallery2 from '../assets/projects/eventhub/gallery-2.jpg';
import eventhubGallery3 from '../assets/projects/eventhub/gallery-3.jpg';
import eventhubAvatar from '../assets/projects/eventhub/avatar.jpg';

import edualertCover from '../assets/projects/edualert/cover.jpg';
import edualertGallery1 from '../assets/projects/edualert/gallery-1.jpg';
import edualertGallery2 from '../assets/projects/edualert/gallery-2.jpg';
import edualertGallery3 from '../assets/projects/edualert/gallery-3.jpg';
import edualertAvatar from '../assets/projects/edualert/avatar.jpg';

import qwesieCover from '../assets/projects/qwesie-tv-scoreboard/cover.jpg';
import qwesieGallery1 from '../assets/projects/qwesie-tv-scoreboard/gallery-1.jpg';
import qwesieGallery2 from '../assets/projects/qwesie-tv-scoreboard/gallery-2.jpg';
import qwesieGallery3 from '../assets/projects/qwesie-tv-scoreboard/gallery-3.jpg';
import qwesieAvatar from '../assets/projects/qwesie-tv-scoreboard/avatar.jpg';

const developer = {
  name: 'Vincent Korang',
  role: 'Developer, KULTECH',
};

const projects = [
  {
    id: 1,
    slug: 'town-centre-pharmacy',
    title: 'Town Centre Pharmacy',
    category: 'Web',
    image: townCentrePharmacyCover,
    summary: 'A full pharmacy storefront and management system with online ordering, order tracking and a complete admin dashboard.',
    description: 'Town Centre Pharmacy needed one place where patients could browse products, learn about pharmacy services and place orders online, while staff managed products, orders, customers and store status from a single admin area. The result is a production-style Next.js application backed by MongoDB.',
    goals: 'Give the pharmacy a modern digital storefront, let patients order online and track their orders, and give staff a simple dashboard for products, orders, customers, analytics and store settings.',
    challenges: 'The pharmacy needed to show live store status and business hours, support customer accounts with saved addresses, keep stock accurate as orders move through fulfilment, and look trustworthy on every screen size.',
    solutions: 'Built a Next.js 15 App Router application with a MongoDB and Mongoose data layer, JWT cookie authentication, image helpers, notification hooks and role protected admin pages for orders, products, analytics and store settings. The storefront, checkout, order tracking and account flows share one design system.',
    stats: [
      { label: 'Stack', value: 'Next.js 15' },
      { label: 'Database', value: 'MongoDB' },
      { label: 'Pages', value: '17 routes' },
      { label: 'API Routes', value: '12 endpoints' },
    ],
    features: [
      { icon: 'ShoppingBag', title: 'Storefront and Checkout', description: 'Product catalogue, pharmacy service pages and a guided checkout with order confirmation and public order tracking.' },
      { icon: 'LayoutDashboard', title: 'Admin Dashboard', description: 'Staff manage products, orders, customers and analytics from a protected admin area, including store status and business hours.' },
      { icon: 'ShieldCheck', title: 'Accounts and Auth', description: 'Customer registration, JWT cookie sessions and saved delivery addresses on a MongoDB data layer.' },
    ],
    gallery: [
      townCentrePharmacyGallery1,
      townCentrePharmacyGallery2,
      townCentrePharmacyGallery3,
    ],
    testimonial: {
      quote: 'We wanted more than a website: a pharmacy that people can actually order from and that our team can run day to day. Town Centre Pharmacy now has both.',
      ...developer,
      avatar: townCentrePharmacyAvatar,
    },
  },
  {
    id: 2,
    slug: 'databundle',
    title: 'DataBundle',
    category: 'Web',
    image: databundleCover,
    summary: 'An online store for MTN, Telecel and AirtelTigo data bundles with mobile money checkout, order tracking and an admin console for pricing and fulfilment.',
    description: 'DataBundle (DataGhana) lets customers buy affordable data bundles across Ghana\'s three major networks. The storefront is backed by an admin panel where the team manages bundle prices, fulfils orders and tracks wallet funding and activity in one place.',
    goals: 'Make buying a data bundle as fast as possible, keep pricing current per network and bundle size, and give operators one dashboard for orders, revenue, wallet top ups and activity history.',
    challenges: 'Bundle prices differ by network, data size and validity, orders arrive in real time and need a reliable status flow from pending to fulfilled, and customers need a simple way to check an order without creating an account.',
    solutions: 'Built the app on Next.js 15, React 19, Prisma and SQLite with NextAuth sessions, Paystack mobile money payments and a reference based order lookup. The admin area adds revenue charts by network, one click fulfilment, pricing controls, wallet top ups and an activity log.',
    stats: [
      { label: 'Stack', value: 'Next.js 15' },
      { label: 'Networks', value: '3' },
      { label: 'Bundles Live', value: '19' },
      { label: 'Payments', value: 'Paystack' },
    ],
    features: [
      { icon: 'Smartphone', title: 'Bundle Storefront', description: 'Customers pick a network, choose a data size and validity, pay with mobile money and receive a reference to track the order.' },
      { icon: 'LayoutDashboard', title: 'Fulfilment Console', description: 'Admin dashboard with total revenue, pending orders, revenue by network, recent orders and one click fulfilment.' },
      { icon: 'Wallet', title: 'Pricing and Wallet', description: 'Per bundle cost and selling prices, wallet top up records and an activity log keep daily operations transparent.' },
    ],
    gallery: [
      databundleGallery1,
      databundleGallery2,
      databundleGallery3,
    ],
    testimonial: {
      quote: 'The goal was simple: let anyone buy a data bundle in under a minute and let the business see exactly what is selling. DataBundle does both without unnecessary steps.',
      ...developer,
      avatar: databundleAvatar,
    },
  },
  {
    id: 3,
    slug: 'shopflow',
    title: 'ShopFlow E-Commerce',
    category: 'Web',
    image: shopflowCover,
    summary: 'A full-stack online store with a product catalogue, persistent cart, Stripe ready checkout and a role based admin panel for products, orders and customers.',
    description: 'ShopFlow is an end to end e-commerce platform built for small and growing retailers. Shoppers browse by category, manage a persistent cart, check out and track their orders, while administrators run the entire store from one dashboard.',
    goals: 'Deliver a polished shopping experience, keep the cart and wishlist alive between visits, and give store owners practical tools for products, orders, categories and customers.',
    challenges: 'An online store has to hold together across many connected flows: stock counts, order statuses, customer accounts, role based admin access and checkout totals that always add up.',
    solutions: 'Built with Next.js 14, TypeScript, Prisma and SQLite, with JWT authentication, bcrypt password hashing, Zustand cart persistence and Stripe integration hooks. The admin panel covers dashboard stats, low stock alerts, product management, the order status flow, customers and categories.',
    stats: [
      { label: 'Stack', value: 'Next.js 14' },
      { label: 'Database', value: 'SQLite' },
      { label: 'Admin Modules', value: '6' },
      { label: 'Payments', value: 'Stripe' },
    ],
    features: [
      { icon: 'ShoppingBag', title: 'Customer Storefront', description: 'Searchable product catalogue, category browsing, reviews, a wishlist and a cart that persists between visits.' },
      { icon: 'LayoutDashboard', title: 'Admin Dashboard', description: 'Sales stats, low stock alerts and complete management of products, orders, customers and categories.' },
      { icon: 'ShieldCheck', title: 'Secure Checkout', description: 'Multi step checkout with shipping, tax and totals, JWT based accounts and order history for every customer.' },
    ],
    gallery: [
      shopflowGallery1,
      shopflowGallery2,
      shopflowGallery3,
    ],
    testimonial: {
      quote: 'ShopFlow was built to prove that a small store can offer the same quality of experience as a large retailer. The admin side is practical and the shopper side feels effortless.',
      ...developer,
      avatar: shopflowAvatar,
    },
  },
  {
    id: 4,
    slug: 'agreementhub',
    title: 'AgreementHub',
    category: 'Web',
    image: agreementhubCover,
    summary: 'A secure digital agreement platform for drafting from templates, negotiating versions, collecting e-signatures and publishing tamper-evident verification links.',
    description: 'AgreementHub takes the whole agreement lifecycle online. Organisations draft from templates, negotiate versions, collect approvals and electronic signatures, then publish verification links that anyone can check. Every state change is written to an append-only, hash-chained audit trail.',
    goals: 'Replace slow paper and email based contract workflows with a structured digital process where every draft, review, signature and final document can be trusted and verified.',
    challenges: 'Agreements involve many parties, versions and approvals. The system has to keep an auditable history, protect sensitive documents and still provide a clear, responsive interface for legal and operations teams.',
    solutions: 'Built a Fastify 5 API with PostgreSQL, zod validation and Argon2id hashing alongside a Next.js App Router web app. Final documents are sealed with a content hash, approvals and e-signatures are recorded with timestamps, and a public verification page lets third parties confirm authenticity without an account.',
    stats: [
      { label: 'Backend', value: 'Fastify 5' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Automated Tests', value: '219' },
      { label: 'Audit Trail', value: 'Hash-chained' },
    ],
    features: [
      { icon: 'FileText', title: 'Templates and Versions', description: 'Create drafts from reusable templates, track every version and keep counterparties aligned throughout negotiation.' },
      { icon: 'PenTool', title: 'Approvals and E-Signatures', description: 'Route agreements for internal approval, invite counterparties and capture electronic signatures in a clear audit trail.' },
      { icon: 'ShieldCheck', title: 'Verification and Audit Trail', description: 'Finalized documents are sealed with a content hash, published through tamper-evident links and recorded in an append-only audit trail.' },
    ],
    gallery: [
      agreementhubGallery1,
      agreementhubGallery2,
      agreementhubGallery3,
    ],
    testimonial: {
      quote: 'The question behind AgreementHub was simple: can you prove an agreement is genuine? Hash sealed documents and a chained audit trail make that possible for every party.',
      ...developer,
      avatar: agreementhubAvatar,
    },
  },
  {
    id: 5,
    slug: 'eventhub',
    title: 'EventHub',
    category: 'Web',
    image: eventhubCover,
    summary: 'An event booking and social platform for weddings, funerals, corporate and social events, with host tools, ticket scanning, a community feed and a local first web app.',
    description: 'EventHub connects event organisers with attendees. Hosts create and publish events, manage guest lists and invitations, sell tickets and scan entries at the door, while attendees explore events, keep tickets in one place and follow a community feed. The platform ships as a Flutter app and a local first React web app.',
    goals: 'Give hosts everything they need to run an event from first draft to final check in, and give attendees a simple way to discover events, book tickets and stay connected afterwards.',
    challenges: 'The web and mobile experiences needed to feel consistent across landing pages, dashboards and host tools, while working reliably with local storage, fast repeated check ins and different attendee roles.',
    solutions: 'Built a Flutter application for mobile and a React and Vite web app with Dexie and IndexedDB for local first data. Host tools cover event creation, drafts, guest lists, RSVP tracking, QR ticket scanning, invitations, boosts and discount codes, with a dedicated admin panel for overview, event review, users, reports and settings.',
    stats: [
      { label: 'Platforms', value: 'Flutter + Web' },
      { label: 'Web Stack', value: 'React + Vite' },
      { label: 'Local Storage', value: 'IndexedDB' },
      { label: 'Host Tools', value: '10+' },
    ],
    features: [
      { icon: 'Calendar', title: 'Host Studio', description: 'Create events, save drafts, duplicate past events, manage guest lists and RSVPs, send invitations and run discount codes or boosts.' },
      { icon: 'Ticket', title: 'Tickets and Check In', description: 'Attendees keep tickets in one place and hosts scan QR codes at the door for quick, reliable entry.' },
      { icon: 'Users', title: 'Community and Admin', description: 'A personalised feed, chats and profiles sit alongside an admin area for event review, user management and reports.' },
    ],
    gallery: [
      eventhubGallery1,
      eventhubGallery2,
      eventhubGallery3,
    ],
    testimonial: {
      quote: 'EventHub treats event planning and the event day as one journey. Hosts can launch, invite, sell and check in without switching between tools.',
      ...developer,
      avatar: eventhubAvatar,
    },
  },
  {
    id: 6,
    slug: 'edualert',
    title: 'EduAlert',
    category: 'Web',
    image: edualertCover,
    summary: 'A machine learning powered student dropout risk platform that helps academic advisors spot at-risk students early and track interventions.',
    description: 'EduAlert was built for the University of Energy and Natural Resources to turn academic records into early warnings. Advisors monitor a cohort dashboard, drill into individual risk explanations, log interventions and run batch predictions from CSV files, all backed by a trained scikit-learn model.',
    goals: 'Surface students at risk of dropping out before it is too late, explain why each student is flagged, and give advisors a clear record of the support offered and when it happened.',
    challenges: 'Risk has to be calculated from many academic and personal signals, results need to be understandable rather than a black box score, and access must be protected because student data is sensitive.',
    solutions: 'Trained a scikit-learn model on 13 academic and personal features and served it through a FastAPI backend with MongoDB, JWT authentication and 6-digit email verification codes. The React dashboard adds risk explanations, cohort analytics, intervention notes, manual and CSV batch prediction, printable reports and dark mode.',
    stats: [
      { label: 'Frontend', value: 'React + Vite' },
      { label: 'Backend', value: 'FastAPI' },
      { label: 'Model Features', value: '13' },
      { label: 'Demo Cohort', value: '30 students' },
    ],
    features: [
      { icon: 'Brain', title: 'Risk Prediction and Explanations', description: 'Every student receives a risk score and label, with the key factors behind the decision shown in plain language.' },
      { icon: 'BarChart', title: 'Advisor Dashboard', description: 'Cohort overview, student registry, filters by risk level and programme, analytics and printable or CSV reports.' },
      { icon: 'ClipboardList', title: 'Interventions and Batch Predict', description: 'Advisors log counselling and support notes, run manual predictions, upload CSV batches and import bulk predictions at once.' },
    ],
    gallery: [
      edualertGallery1,
      edualertGallery2,
      edualertGallery3,
    ],
    testimonial: {
      quote: 'A risk score only matters if an advisor can act on it. EduAlert explains the reason behind every flag and keeps a record of what happened next.',
      ...developer,
      avatar: edualertAvatar,
    },
  },
  {
    id: 7,
    slug: 'qwesie-tv-scoreboard',
    title: 'Qwesie TV Scoreboard',
    category: 'Sports Tech',
    image: qwesieCover,
    summary: 'A volleyball live scoring, broadcast graphics and match statistics platform with real time scorebugs, a template designer and OBS ready outputs.',
    description: 'Qwesie TV is a professional volleyball production platform. Scorers run the match live from a courtside console, broadcast graphics update in real time for television and streaming output, and the built in Template Designer lets producers restyle the starting six and score compositions for their own brand.',
    goals: 'Replace manual scoreboards with accurate live scoring, give broadcasters crisp real time graphics, and keep a full history of matches, fixtures, teams, players and competitions.',
    challenges: 'Volleyball scoring is detail heavy: sets, timeouts, player rotations, liberos and statistics all have to stay consistent across scorer screens and multiple simultaneous graphics outputs. The platform also has to scale to a full season of competitions.',
    solutions: 'Built a monorepo with shared TypeScript packages, a Node and Socket.IO server and a React client backed by Prisma and PostgreSQL. Dedicated templates render scorebugs, starting six lineups and match graphics for OBS, while reports, leaderboards, fixtures and archives are generated from the same live match data.',
    stats: [
      { label: 'Stack', value: 'React + Node' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Outputs', value: 'OBS ready' },
      { label: 'Coverage', value: 'Full season' },
    ],
    features: [
      { icon: 'Activity', title: 'Live Scoring Console', description: 'Point by point scoring for sets, timeouts, rotations and individual statistics, synchronised in real time.' },
      { icon: 'MonitorPlay', title: 'Broadcast Graphics', description: 'Scorebugs, starting six lineups and match graphics rendered through templates that are ready for OBS and TV output.' },
      { icon: 'Trophy', title: 'Competition Management', description: 'Matches, teams, players, competitions, leaderboards, fixtures, statistics, reports and a season archive in one place.' },
    ],
    gallery: [
      qwesieGallery1,
      qwesieGallery2,
      qwesieGallery3,
    ],
    testimonial: {
      quote: 'Volleyball fans notice every rotation and every timeout. Qwesie TV keeps the score, statistics and on-screen graphics in sync so producers can focus on the broadcast.',
      ...developer,
      avatar: qwesieAvatar,
    },
  },
];

export default projects;
