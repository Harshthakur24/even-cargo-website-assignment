import {
  Anek_Devanagari,
  Anek_Gurmukhi,
  Anek_Latin,
  Anek_Odia,
} from "next/font/google";

// Anek is one type family drawn across Indian scripts, so city names in Hindi,
// Marathi, Punjabi and Odia sit naturally beside the English.
export const latin = Anek_Latin({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-latin",
});

const devanagari = Anek_Devanagari({
  subsets: ["devanagari"],
  weight: "700",
  preload: false,
  variable: "--font-devanagari",
});

const gurmukhi = Anek_Gurmukhi({
  subsets: ["gurmukhi"],
  weight: "700",
  preload: false,
  variable: "--font-gurmukhi",
});

const odia = Anek_Odia({
  subsets: ["oriya"],
  weight: "700",
  preload: false,
  variable: "--font-odia",
});

export const localScripts = [
  devanagari.variable,
  gurmukhi.variable,
  odia.variable,
].join(" ");
