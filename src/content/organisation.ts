export const organisation = {
  name: "Even Cargo",
  founded: 2016,
  email: "contact@evencargo.in",
  phone: { display: "+91 93101 56985", href: "tel:+919310156985" },
  address: {
    street: "630, Lane No. 4, Westend Marg, Saket",
    city: "New Delhi",
    postcode: "110030",
  },
  social: [
    { name: "LinkedIn", href: "https://www.linkedin.com/company/even-cargo/" },
    { name: "Instagram", href: "https://www.instagram.com/even_cargo/" },
    { name: "X", href: "https://twitter.com/EvenCargo" },
    { name: "Facebook", href: "https://www.facebook.com/evencargo/" },
  ],
} as const;

export const partnerGroups = [
  {
    name: "Corporate",
    partners: [
      "Amazon",
      "Flipkart",
      "Myntra",
      "Delhivery",
      "Clovia",
      "Flyrobe",
      "Hero Electric",
      "Tata Capital",
      "Lodha Industrial & Logistics Park",
    ],
  },
  {
    name: "Development and funding",
    partners: [
      "GIZ India",
      "Don Bosco Mondo",
      "DBS Foundation",
      "RPG Foundation",
      "Social Alpha",
    ],
  },
  {
    name: "Knowledge",
    partners: [
      "Harvard University",
      "Tata Institute of Social Sciences",
      "Bain & Company",
    ],
  },
] as const;

export const projects = [
  {
    partner: "Don Bosco Mondo",
    year: 2024,
    title: "Gender inclusion in EV skills training",
    summary:
      "Research on barriers to women’s participation in EV technician training across four vocational centres.",
  },
  {
    partner: "Lodha Industrial & Logistics Park",
    year: 2025,
    title: "Needs assessment for women’s workforce participation",
    summary:
      "Research to identify barriers and develop a roadmap for gender-inclusive policies, infrastructure, recruitment and workplace practices.",
  },
  {
    partner: "GIZ India",
    year: 2026,
    title: "Gender-inclusive employment in transport and logistics",
    summary:
      "A multi-city study across Surat and Bhubaneswar examining barriers to employment for women and transgender persons, informing stakeholder discussions and recommendations.",
  },
] as const;
