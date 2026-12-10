/*
 * ALL SITE CONTENT LIVES HERE.
 * To change a phone number, fee, service, team member, FAQ or area,
 * edit this file only. The components read from it.
 */

export const site = {
  name: 'The Wound Heal',
  domain: 'thewoundheal.in',
  url: 'https://www.thewoundheal.in/',
  logo: '/logo.png', // header/footer logo (242x128); the full-size original is /TheWoundHeal.png
  visitFee: '₹500',
  city: 'Pune',
  emergencyNumber: '108',
};

/*
 * BUSINESS DETAILS THAT BUILD TRUST.
 * Fill these in with REAL information only. Anything left empty ('' or [])
 * is simply not shown on the site, so nothing fake ever appears.
 */
export const business = {
  // Registered / legal name, if different from the brand, e.g. 'The Wound Heal Healthcare Services'
  legalName: '',
  // Office or clinic address, e.g. 'Shop 4, Example Complex, Kothrud, Pune 411038'
  address: '',
  // Google Maps link to the address above
  mapUrl: '',
  // Hours patients can call, e.g. 'Mon–Sat, 8:00 am – 8:00 pm'
  hours: '',
  // Registration shown in the footer, e.g. 'Udyam Reg. No. UDYAM-MH-26-0000000'
  registration: '',
  // Link to your Google Business reviews, e.g. 'https://g.page/r/XXXX/review'
  reviewsUrl: '',
  // Year you started, e.g. 2023. Shown as "Serving Pune since 2023".
  since: '',
};

/*
 * PATIENT / FAMILY REVIEWS.
 * Only add real reviews, with the person's permission (Google reviews you can quote are ideal).
 * The section stays hidden while this list is empty. Example:
 *   { quote: 'The nurse came daily for my father’s bed sore…', name: 'Priya S.', detail: 'Daughter of patient, Kothrud' },
 */
export const testimonials = [];

// The person behind the site. His is the only name and number shown on the site.
export const owner = { name: 'Dr. Kharpude' };

// The one contact number shown on the site (calls and WhatsApp) — Dr. Kharpude's.
// `whatsapp` is the number in international format without "+".
export const phones = {
  main: {
    label: `Call ${owner.name}`,
    short: 'Call',
    display: '+91 98348 49971',
    tel: '+919834849971',
    whatsapp: '919834849971',
  },
};

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#bed-sore-care', label: 'Bed Sore Care' },
  { href: '#team', label: 'About Us' },
  { href: '#faq', label: 'FAQ' },
  { href: '#book', label: 'Contact' },
];

export const trustPoints = [
  { icon: 'users', title: 'Trained nursing staff', text: 'Nurses and physiotherapists experienced in home care and wound management.' },
  { icon: 'clipboard', title: 'Prescription-based', text: 'IVs, injections and medicines only as advised by the treating doctor.' },
  { icon: 'shield', title: 'Hygienic practice', text: 'Sterile dressing technique and infection-prevention at every visit.' },
  { icon: 'rupee', title: 'Transparent fees', text: `${site.visitFee} home visit. Any extra cost is explained before treatment.` },
];

// `cta.phone` is a key of `phones`; `cta.href` is a link on the page.
// `featured: true` shows the card full-width at the top. `fee` overrides the usual visit fee
// (in Google's structured data) when a service is charged differently.
export const services = [
  {
    icon: 'steth',
    color: 'blue',
    featured: true,
    badge: 'Dr. Kharpude visits personally',
    title: 'Doctor Visit at Home',
    text: 'Dr. Kharpude comes to your home himself to examine the patient, so elderly and bedridden patients do not have to travel to a clinic.',
    items: ['Check-up and examination at home', 'Prescription and treatment plan', 'Review of wounds, sores and recovery', 'Follow-up visits when needed'],
    fee: 'Consultation fee confirmed when you book',
    cta: { phone: 'main' },
  },
  {
    icon: 'medical',
    color: 'blue',
    title: 'Wound Dressing & Bandage Change',
    text: 'Professional cleaning, dressing and bandaging at home, so wounds heal faster and stay free of infection.',
    items: ['Regular dressing and bandage changes', 'Cuts, injuries and non-healing wounds', 'Diabetic foot and ulcer care', 'Burn wound dressing'],
    cta: { phone: 'main' },
  },
  {
    icon: 'bed',
    color: 'green',
    title: 'Bed Sore Treatment',
    text: 'Stage-wise management of pressure ulcers, with guidance for the family on prevention.',
    items: ['Pressure ulcer assessment', 'Advanced dressings', 'Repositioning plan', 'Caregiver training'],
    cta: { href: '#bed-sore-care', label: 'See care by stage' },
  },
  {
    icon: 'syringe',
    color: 'blue',
    title: 'Nursing Care at Home',
    text: "Skilled nursing procedures carried out at home, following the treating doctor's orders.",
    items: ['IV fluids and injections', 'Catheter and tube care', "RT (Ryle's tube) insertion", 'Sponging and personal hygiene'],
    cta: { phone: 'main' },
  },
  {
    icon: 'scissors',
    color: 'green',
    title: 'Post-Operative Care',
    text: 'Support after surgery so recovery at home is safe, comfortable and monitored.',
    items: ['Surgical wound dressing', 'Stitch and staple removal', 'Wound checks for signs of infection', 'Pre- and post-op physiotherapy'],
    cta: { href: '#book', label: 'Book a visit' },
  },
  {
    icon: 'activity',
    color: 'blue',
    title: 'Physiotherapy at Home',
    text: 'An individual plan built after assessing muscle strength, movement range and pain.',
    items: ['Post-stroke rehabilitation', "Parkinson's disease care", 'Walking and mobility training', 'Breathing exercises and pain relief'],
    cta: { phone: 'main' },
  },
  {
    icon: 'heart',
    color: 'green',
    title: 'Elderly & Bedridden Care',
    text: 'Respectful, ongoing care for elderly and long-term patients, with support for the family.',
    items: ['Regular nursing visits', 'Pressure-area care', 'Comfort and pain care', 'Guidance for caregivers'],
    cta: { href: '#book', label: 'Talk to us' },
  },
];

// Options shown in the booking form (requests go to the WhatsApp number above).
export const bookingServices = [
  { value: 'Doctor visit at home (Dr. Kharpude)' },
  { value: 'Wound dressing / bandage change' },
  { value: 'Bed sore treatment' },
  { value: 'Nursing care (IV, injections, catheter)' },
  { value: 'Post-operative care' },
  { value: 'Physiotherapy' },
  { value: 'Elderly / bedridden care' },
];

export const steps = [
  { title: `Call or WhatsApp ${owner.name}`, text: "Share the patient's condition, location and any prescription or discharge summary." },
  { title: 'We schedule a visit', text: `${owner.name} confirms a convenient time, then visits himself or sends the right nurse or physiotherapist.` },
  { title: 'Assessment & treatment', text: "Our professional assesses the patient at home and starts care as per the doctor's advice." },
  { title: 'Follow-up until healed', text: 'Regular visits track progress, and we keep you and the doctor informed.' },
];

export const bedSoreStages = [
  { stage: '1', title: 'Early intervention', items: ['Skin assessment', 'Pressure relief', 'Special cushioning', 'Skin protection', 'Repositioning schedule'] },
  { stage: '2', title: 'Partial-thickness wound', items: ['Wound cleaning', 'Debridement', 'Advanced dressings', 'Infection prevention', 'Nutrition advice'] },
  { stage: '3+', title: 'Full-thickness wound', items: ['Advanced wound care', 'Debridement as advised', 'Negative pressure therapy', 'Infection control', 'Full healing plan'] },
];

// Team.
// `name` is optional: without it, the card shows the role as its title and `icon` as its picture.
// Optional per person: `credential` (shown under the title) and `photo: '/team/name.jpg'` (put it in public/team/).
export const team = [
  {
    initials: 'DK',
    name: owner.name,
    bio: 'Dr. Kharpude leads the care at The Wound Heal. He takes every call himself, matches each patient with the right nurse or physiotherapist, and follows up with the family until the care is complete. He visits patients at home himself for check-ups and treatment plans, and looks after staff training, hygiene and the quality of every visit.',
  },
];

// "Our care standards": how every visit is carried out.
export const careStandards = [
  { icon: 'shield', title: 'Sterile dressing technique', text: 'Clean hands, gloves and sterile materials for every wound we touch, to keep infection out.' },
  { icon: 'clipboard', title: "Only as your doctor advises", text: "IVs, injections and medicines are given strictly as prescribed by the patient's treating doctor." },
  { icon: 'activity', title: 'Progress you can see', text: 'We track how the wound or recovery is changing and keep you and the doctor informed.' },
  { icon: 'heart', title: 'Dignity and privacy', text: 'Patients are treated with patience and respect, and their information stays confidential.' },
  { icon: 'users', title: 'Families kept involved', text: 'We explain what we are doing and show caregivers how to help between visits.' },
  { icon: 'rupee', title: 'No surprise charges', text: `A ${site.visitFee} visit fee, and any extra cost is explained before treatment begins.` },
];

// "Why care at home" comparison.
export const homeVsHospital = [
  { point: 'Travel for the patient', home: 'None, we come to you', away: 'Every visit, often painful for bedridden patients' },
  { point: 'Waiting time', home: 'Visit at an agreed time', away: 'Queues at the clinic or OPD' },
  { point: 'Surroundings', home: 'Familiar and comfortable', away: 'Crowded waiting areas' },
  { point: 'Family involvement', home: 'Family can watch and learn care', away: 'Limited' },
  { point: 'Cost of a visit', home: `${site.visitFee} home visit, explained upfront`, away: 'Consultation plus travel and attendant costs' },
];

export const areas = ['Pune City', 'Pimpri-Chinchwad', 'Hinjewadi', 'Kothrud', 'Wakad'];

export const faqs = [
  {
    q: 'Who will I speak to when I call?',
    a: `${owner.name} himself. He handles every enquiry personally, understands the patient's needs and arranges the visit.`,
  },
  {
    q: 'Can a doctor visit the patient at home?',
    a: `Yes. ${owner.name} visits patients at home himself for check-ups, prescriptions and treatment plans, and to review wounds and recovery. Call or WhatsApp ${phones.main.display} to book; the consultation fee is confirmed when you book.`,
  },
  {
    q: 'How much does a home visit cost?',
    a: `A nursing or physiotherapy home visit is ${site.visitFee}; the doctor's consultation fee is confirmed when you book. If the treatment needs dressing materials, medicines or other consumables, we will tell you the cost before using them.`,
  },
  {
    q: "Do I need a doctor's prescription?",
    a: "For IV fluids, injections and medicines, yes. We give these only as prescribed by Dr. Kharpude or the patient's treating doctor. Please keep the prescription or discharge summary ready for the visit. For wound dressing and physiotherapy assessment, call us and we'll guide you.",
  },
  {
    q: 'Which areas do you cover?',
    a: `We visit homes across ${areas.slice(0, -1).join(', ')} and ${areas[areas.length - 1]}. If you are nearby but not listed, call us and we'll let you know.`,
  },
  {
    q: 'How often will the nurse visit for dressing or bed sore care?',
    a: "It depends on the wound. Some need a fresh dressing and bandage daily, others every few days. After the first assessment we'll recommend a schedule and adjust it as the wound heals.",
  },
  {
    q: 'Is this a replacement for emergency care?',
    a: `No. Home care is for planned treatment and recovery. In a medical emergency, call ${site.emergencyNumber} or go to the nearest hospital straight away.`,
  },
];
