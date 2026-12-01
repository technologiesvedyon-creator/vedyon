export const siteConfig = {
  name: "Vedyon Technologies",
  shortName: "VEDYON",
  tagline: "Build the Future. Stay Ahead.",
  description:
    "Vedyon Technologies is a hybrid technology company combining strategic business technology solutions with proprietary digital product development.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://vedyon.com",
  email: "technologiesvedyon@gmail.com",
  philosophy:
    "Technology is no longer optional. Businesses that evolve win. Businesses that don't get left behind.",
} as const;
