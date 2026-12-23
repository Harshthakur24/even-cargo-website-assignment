export const links = {
  work: "/#our-work",
  impact: "/impact",
  stories: "/impact#stories",
  story: (slug: string) => `/impact/stories/${slug}`,
  projects: "/impact#projects",
  contact: "/contact",
  partner: "/contact?about=partner",
} as const;
