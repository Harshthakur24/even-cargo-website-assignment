import type { Campaign } from "./schemas";

export const mahilaRozgarMaah: Campaign = {
  slug: "mahila-rozgar-maah",
  name: "Mahila Rozgar Maah",
  launched: 2023,
  summary: "Even Cargo’s annual pan-India employment mobilisation campaign.",
  stages: [
    {
      name: "Mobilise",
      detail: "Community outreach and identification of women.",
    },
    {
      name: "Train",
      detail:
        "Industry-ready mobility and logistics training, supported by financial and digital literacy.",
    },
    {
      name: "Place",
      detail:
        "Employer matching, documentation, onboarding and post-placement support.",
    },
  ],
  editions: [
    { edition: 1, womenReached: 800, atLeast: true, states: 2 },
    { edition: 2, womenReached: 2100, atLeast: true, states: 3 },
    { edition: 3, womenReached: 4400, atLeast: true, states: 5 },
    { edition: 4, womenReached: 10000, atLeast: false, states: 10 },
  ],
};

export const campaigns: Campaign[] = [mahilaRozgarMaah];
