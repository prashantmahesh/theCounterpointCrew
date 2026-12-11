import { AcapellaData } from "../types";

const staticData: AcapellaData = {
  groupName: "The Counterpoint Crew",
  tagline: "The Counterpoint Crew",
  about: "A collective of vocal artists dedicated to blending modern pop with classical choral arrangements, all wrapped in a soft, acoustic aesthetic. We believe in the power of the human voice to create textures as rich and varied as a pastel palette.",
  upcomingShows: [
    {
      date: "March 1, 2026",
      title: "Note-Worthy",
      location: "Legato School of Music, Kalyan Nagar",
      past: true
    },
    {
      date: "February 15, 2026",
      title: "Heritage Beku",
      location: "Bandstand, Cubbon Park",
      past: true
    },
    {
      date: "February 14, 2026",
      title: "Sounds like Love",
      location: "Underline Center, Indiranagar",
      past: true
    }
  ],
  featuredPerformance: {
    title: "Seeta Kalyanam",
    description: "Celebrating Lord Rama's homecoming through a choral arrangement of Seeta Kalyanam, captured live at Alliance Française, Bengaluru. Arranged by Kavitha Ramesh.",
    imageAlt: "The Counterpoint Crew performing live at Alliance Française, Bengaluru",
    imageSrc: "/pictures/about-ensemble.webp",
    reelId: "DfWc1UEPcba"
  },
  pastPerformances: [
    {
      title: "Santhoshakke",
      description: "A timeless Ilaiyaraaja classic from Geetha that every Kannadiga resonates to.",
      imageAlt: "Silhouette of a singer performing at sunset",
      reelId: "DVLGXYhEcj9"
    },
    {
      title: "Sangathil",
      description: "Unspoken emotions, love expressed through melody and silence.",
      imageAlt: "Group performing in an autumn park with falling leaves",
      reelId: "DOOcP1kkWX2"
    },
    {
      title: "Meri Maa",
      description: "A child's gratitude, comfort, unconditional love, emotional refuge.",
      imageAlt: "Stage lit with neon pink and blue lights",
      reelId: "DOEMVW2Abqg"
    },
    {
      title: "Ave Maria",
      description: "A sacred prayer seeking grace, peace, and divine protection.",
      imageAlt: "Dimly lit jazz club setting with microphones",
      reelId: "DSr78LAEStZ"
    }
  ]
};

export const getAcapellaData = async (): Promise<AcapellaData> => {
  // Returns static data for The Counterpoint Crew
  return Promise.resolve(staticData);
};