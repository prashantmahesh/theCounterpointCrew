export interface Show {
  date: string;
  title: string;
  location: string;
  ticketLink?: string;
  altTicketLink?: string;
  badge?: string;
  past?: boolean;
}

export interface Performance {
  title: string;
  description: string;
  imageAlt: string;
  imageSrc?: string;
  reelId?: string;
}

export interface AcapellaData {
  groupName: string;
  tagline: string;
  about: string;
  upcomingShows: Show[];
  featuredPerformance?: Performance;
  pastPerformances: Performance[];
}
