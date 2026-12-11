import { AcapellaData } from "../types";

const staticData: AcapellaData = {
  groupName: "The Counterpoint Crew",
  tagline: "The Counterpoint Crew",
  about: "A collective of vocal artists dedicated to blending modern pop with classical choral arrangements, all wrapped in a soft, acoustic aesthetic. We believe in the power of the human voice to create textures as rich and varied as a pastel palette.",
  upcomingShows: [
    {
      date: "October 25, 2026",
      title: "Dakshin Diaries",
      location: "Alliance Française de Bangalore",
      past: true
    },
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
    },
    {
      date: "August 26, 2025",
      title: "Shabdam",
      location: "",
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
      "title": "Antha Maina",
      "description": "The Counterpoint Crew brings a choral twist to Antha Maina.",
      "imageAlt": "Antha Maina Instagram reel cover",
      "imageSrc": "/reel/antha-maina.jpg",
      "reelId": "DX1OT36PYAZ"
    },
    {
      "title": "Santhoshakke",
      "description": "A timeless Ilaiyaraaja classic from Geetha that every Kannadiga resonates to.",
      "imageAlt": "Santhoshakke Instagram reel cover",
      "imageSrc": "/reel/santhoshakke.jpeg",
      "reelId": "DVLGXYhEcj9"
    },
    {
      "title": "Jana Gana Mana",
      "description": "Our voices come together for India's national anthem.",
      "imageAlt": "Jana Gana Mana Instagram reel cover",
      "imageSrc": "/reel/jana-gana-mana.jpg",
      "reelId": "DcB9a3AzJaD"
    },
    {
      "title": "Locus Iste",
      "description": "A choral performance of Locus Iste by The Counterpoint Crew.",
      "imageAlt": "Locus Iste Instagram reel cover",
      "imageSrc": "/reel/locus-iste.jpg",
      "reelId": "DcvQ-zqPjZ0"
    }
  ]
};

export const getAcapellaData = async (): Promise<AcapellaData> => {
  // Returns static data for The Counterpoint Crew
  return Promise.resolve(staticData);
};