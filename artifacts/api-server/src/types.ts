export interface SocialLinks {
  twitter?: string;
  youtube?: string;
  instagram?: string;
  tiktok?: string;
  twitch?: string;
  facebook?: string;
}

export interface Player {
  id: string;
  name: string;
  ign: string;
  role: string;
  game: string;
  avatar: string;
  socialLinks?: SocialLinks;
}

export interface Match {
  id: string;
  date: string;
  tournament: string;
  game: string;
  opponent: string;
  status: "Upcoming" | "Live" | "Won" | "Lost";
  score?: string;
}

export interface Achievement {
  id: string;
  year: string;
  tournament: string;
  game: string;
  placement: string;
  prize?: string;
}

export interface Creator {
  id: string;
  name: string;
  handle: string;
  platform: "YouTube" | "Twitch" | "Instagram" | "TikTok" | "Twitter";
  game: string;
  followers: string;
  avatar: string;
  link: string;
  bio?: string;
}

export interface Sponsor {
  id: string;
  name: string;
  category: string;
  logo: string;
  website: string;
  tier: "platinum" | "gold" | "silver" | "partner";
  abbr: string;
}

export interface OrgStats {
  totalPlayers: number;
  tournamentsWon: number;
  yearsActive: number;
  globalRank: number;
}
