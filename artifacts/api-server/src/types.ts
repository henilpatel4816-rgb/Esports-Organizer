export interface Player {
  id: string;
  name: string;
  ign: string;
  role: string;
  game: string;
  avatar: string;
  socialLink: string;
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

export interface OrgStats {
  totalPlayers: number;
  tournamentsWon: number;
  yearsActive: number;
  globalRank: number;
}
