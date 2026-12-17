// Everything on the site comes from this file: practice details, services,
// team, new patient information and the appointment form's options.

export const site = {
  name: "Fielden Dental",
  tagline: "NHS and private dentistry in Didsbury, Manchester",
  description:
    "Fielden Dental looks after children and adults in Didsbury: check-ups, fillings, crowns, clear aligners and same-day emergency appointments, on the NHS or privately. New patients welcome.",
  phone: "0161 496 0640",
  emergencyPhone: "0161 496 0641",
  email: "reception@fieldendental.example",
  address: { street: "31 Barlow Moor Road", city: "Didsbury, Manchester", postal: "M20 6TN" },
  mapsUrl: "https://www.openstreetmap.org/search?query=Barlow%20Moor%20Road%20Didsbury",
  // Optional: an online booking page (Dentally, Software of Excellence...). Leave empty to use the request form only.
  bookingUrl: "",
  hours: [
    { days: "Monday", time: "8am to 5pm" },
    { days: "Tuesday", time: "7.30am to 4pm" },
    { days: "Wednesday", time: "8am to 7pm" },
    { days: "Thursday", time: "7.30am to 4pm" },
    { days: "Friday", time: "8am to 1pm" },
    { days: "Saturday and Sunday", time: "Closed" },
  ],
  social: [
    { label: "Facebook", url: "https://facebook.com/" },
    { label: "Instagram", url: "https://instagram.com/" },
  ],
};

export const emergency = {
  text: "Dental emergency? Same-day appointments for pain, swelling or a broken tooth.",
  after: "Out of hours, call NHS 111 for urgent dental care.",
};

export const home = {
  title: "Unhurried dental care for the whole family",
  text: "Check-ups, fillings, crowns and clear aligners in one bright practice on Barlow Moor Road. We explain every option and its cost before we start, and we see emergencies the same day.",
  // Sample openings for the hero card. Replace with your own, or link to live scheduling.
  openings: {
    note: "Sample openings, for illustration",
    days: [
      { day: "Tue", date: "12 Jan", slots: ["7.30am", "10.30am", "2.15pm"] },
      { day: "Wed", date: "13 Jan", slots: ["4.30pm", "6pm"] },
      { day: "Thu", date: "14 Jan", slots: ["7.30am", "11am"] },
      { day: "Fri", date: "15 Jan", slots: ["8am"] },
    ],
  },
  reasons: [
    { title: "Evening and early hours", text: "Open at 7.30am twice a week and until 7pm on Wednesdays." },
    { title: "Prices before treatment", text: "A written treatment plan with the NHS band or private price before any work beyond a check-up." },
    { title: "Children from their first tooth", text: "Free NHS check-ups for under-18s, gentle first visits and a sticker drawer that never runs out." },
  ],
};

export const services = [
  {
    id: "preventive",
    name: "Check-ups and hygiene",
    summary: "Regular check-ups, hygienist visits, low-dose digital X-rays and a mouth cancer screening at every check-up.",
    expect: ["About 60 minutes", "A check-up with the dentist, then the hygienist if you need it", "A written plan if anything needs attention"],
  },
  {
    id: "restorative",
    name: "Fillings, crowns and bridges",
    summary: "Tooth-coloured fillings and crowns, with an anaesthetic that's checked before we begin.",
    expect: ["Fillings in one visit", "Crowns in two visits, a week apart", "Temporary crown in between"],
  },
  {
    id: "cosmetic",
    name: "Whitening and veneers",
    summary: "Take-home whitening, bonding for chips and gaps, and porcelain veneers. Private only.",
    expect: ["A shade check and photos first", "Take-home trays ready in a week", "Veneers after a smile preview"],
  },
  {
    id: "aligners",
    name: "Clear aligners",
    summary: "Straighten teeth with clear aligners, planned from a 3D scan with no messy impressions.",
    expect: ["A free consultation and scan", "Check-ins every 8 weeks", "Retainers included"],
  },
  {
    id: "emergency",
    name: "Emergency care",
    summary: "Toothache, swelling, broken teeth and knocked-out teeth seen the same day when you call before midday.",
    expect: ["Call first so we can hold a chair", "Pain relief at the first visit", "A plan for any follow-up"],
  },
  {
    id: "kids",
    name: "Children's dentistry",
    summary: "First visits by age one, fluoride varnish and fissure sealants, free on the NHS, and a calm room with ceiling screens.",
    expect: ["Parents welcome in the room", "Short, friendly visits", "Tips on brushing and snacks"],
  },
  {
    id: "gums",
    name: "Gum care",
    summary: "Deep cleaning and regular maintenance for gum disease, and referrals to a specialist when needed.",
    expect: ["Gum measurements at each exam", "Deep cleaning over two visits", "Maintenance every 3 to 4 months"],
  },
];

export const team = [
  { name: "Dr Sarah Fielden", role: "Principal dentist, GDC 112384", bio: "Opened the practice in 2012. Treats nervous patients with a lot of patience and a weighted blanket.", group: "Dentists" },
  { name: "Dr Kwame Osei", role: "Dentist, GDC 245117", bio: "Leads clear aligner and cosmetic cases. Coaches his daughter's football team on Saturdays.", group: "Dentists" },
  { name: "Rhian Pritchard", role: "Dental hygienist, GDC 198420", bio: "Fifteen years of hygiene appointments and a gift for making children laugh mid-polish.", group: "Hygienists" },
  { name: "Jamie Holt", role: "Dental hygienist, GDC 271553", bio: "Our gum care lead, and the person to ask about electric toothbrushes.", group: "Hygienists" },
  { name: "Priscilla Nwosu", role: "Practice manager", bio: "Knows the NHS bands and every dental plan by heart, and will sort out the paperwork so you don't have to.", group: "Reception" },
  { name: "Ben Crossley", role: "Receptionist", bio: "Books your appointments, sends reminders and answers the phone with a smile you can hear.", group: "Reception" },
];

export const newPatients = {
  steps: [
    { title: "Request an appointment", text: "Use the form or call. We'll confirm a time within one working day." },
    { title: "Fill in your forms", text: "We text you a secure link to your medical history form before the appointment." },
    { title: "Your first appointment", text: "About 45 minutes: X-rays if you need them, a full check-up and time to talk through anything you've noticed." },
    { title: "A clear plan", text: "If you need treatment, you leave with a written plan that shows the NHS band or private price." },
  ],
  bring: ["Photo ID", "Proof of free NHS treatment, if you have it", "A list of medicines you take", "Previous X-rays, if you have them"],
  forms: [
    { name: "New patient form", note: "PDF placeholder", url: "#" },
    { name: "Medical history", note: "PDF placeholder", url: "#" },
    { name: "Privacy notice (UK GDPR)", note: "PDF placeholder", url: "#" },
  ],
  // NHS dental charges in England. Sample figures for this template: check the current charges before publishing.
  insurance: ["Band 1: £27.40", "Band 2: £75.30", "Band 3: £326.70", "Urgent care: £27.40", "Under 18: free", "Pregnant or new mum: free"],
  insuranceNote: "Sample figures for this template. Band 1 covers a check-up, X-rays and a scale and polish if needed; Band 2 adds fillings, root canal work and extractions; Band 3 adds crowns, dentures and bridges.",
  payment: ["Cash, card and contactless", "Interest-free monthly payments for private treatment over £500", "A 5% discount when you pay for private treatment in full before it starts"],
  plan: {
    name: "Fielden Care Plan",
    price: "£16.50 a month",
    text: "For private patients: two check-ups and two hygienist visits a year, routine X-rays, emergency appointments and 10% off other treatment.",
  },
};

export const appointmentForm = {
  reasons: ["Check-up and hygiene", "Tooth pain or emergency", "Filling or crown", "Whitening or cosmetic", "Clear aligners", "Child's first visit", "Something else"],
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  times: ["Early morning", "Late morning", "Afternoon", "Evening (Wednesday)"],
};
