import type { Player, Match, Achievement, Creator, Sponsor, OrgStats } from "./types";

export const players: Player[] = [
  { id: "1", name: "Arjun Sharma", ign: "VxArjun", role: "IGL", game: "BGMI", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=VxArjun", socialLinks: { twitter: "https://twitter.com/vxarjun", instagram: "https://instagram.com/vxarjun" } },
  { id: "2", name: "Rohan Mehta", ign: "VxRohan", role: "Entry Fragger", game: "BGMI", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=VxRohan", socialLinks: { twitter: "https://twitter.com/vxrohan", youtube: "https://youtube.com/@vxrohan" } },
  { id: "3", name: "Priya Nair", ign: "VxPriya", role: "Sniper", game: "BGMI", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=VxPriya", socialLinks: { instagram: "https://instagram.com/vxpriya", tiktok: "https://tiktok.com/@vxpriya" } },
  { id: "4", name: "Karan Gupta", ign: "VxKaran", role: "Support", game: "BGMI", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=VxKaran", socialLinks: { twitter: "https://twitter.com/vxkaran" } },
  { id: "5", name: "Siddharth Rao", ign: "VxSid", role: "Duelist", game: "Valorant", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=VxSid", socialLinks: { twitter: "https://twitter.com/vxsid", twitch: "https://twitch.tv/vxsid" } },
  { id: "6", name: "Aanya Joshi", ign: "VxAanya", role: "Controller", game: "Valorant", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=VxAanya", socialLinks: { instagram: "https://instagram.com/vxaanya", youtube: "https://youtube.com/@vxaanya" } },
  { id: "7", name: "Vikram Desai", ign: "VxVikram", role: "Initiator", game: "Valorant", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=VxVikram", socialLinks: { twitter: "https://twitter.com/vxvikram", twitch: "https://twitch.tv/vxvikram" } },
  { id: "8", name: "Neha Singh", ign: "VxNeha", role: "Sentinel", game: "Valorant", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=VxNeha", socialLinks: { instagram: "https://instagram.com/vxneha", tiktok: "https://tiktok.com/@vxneha" } },
  { id: "9", name: "Amit Patel", ign: "VxAmit", role: "Rusher", game: "Free Fire", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=VxAmit", socialLinks: { youtube: "https://youtube.com/@vxamit", facebook: "https://facebook.com/vxamit" } },
  { id: "10", name: "Divya Kumar", ign: "VxDivya", role: "Supporter", game: "Free Fire", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=VxDivya", socialLinks: { instagram: "https://instagram.com/vxdivya", tiktok: "https://tiktok.com/@vxdivya" } },
  { id: "11", name: "Raj Verma", ign: "VxRaj", role: "Sniper", game: "Free Fire", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=VxRaj", socialLinks: { twitter: "https://twitter.com/vxraj", youtube: "https://youtube.com/@vxraj" } },
  { id: "12", name: "Ishaan Tiwari", ign: "VxIshaan", role: "All-Rounder", game: "Free Fire", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=VxIshaan", socialLinks: { instagram: "https://instagram.com/vxishaan" } },
  { id: "13", name: "Meera Pillai", ign: "VxMeera", role: "Attacker", game: "Pokémon Unite", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=VxMeera", socialLinks: { twitter: "https://twitter.com/vxmeera", youtube: "https://youtube.com/@vxmeera" } },
  { id: "14", name: "Akash Bhatia", ign: "VxAkash", role: "Defender", game: "Pokémon Unite", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=VxAkash", socialLinks: { twitter: "https://twitter.com/vxakash" } },
  { id: "15", name: "Riya Kapoor", ign: "VxRiya", role: "Supporter", game: "Pokémon Unite", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=VxRiya", socialLinks: { instagram: "https://instagram.com/vxriya", tiktok: "https://tiktok.com/@vxriya" } },
  { id: "16", name: "Vivek Chandra", ign: "VxVivek", role: "Speedster", game: "Pokémon Unite", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=VxVivek", socialLinks: { twitch: "https://twitch.tv/vxvivek", youtube: "https://youtube.com/@vxvivek" } },
];

export const matches: Match[] = [
  { id: "1", date: "2025-04-20", tournament: "BGMI Masters Series S5", game: "BGMI", opponent: "Team StellarX", status: "Upcoming", score: "" },
  { id: "2", date: "2025-04-18", tournament: "Valorant Champions Tour - South Asia", game: "Valorant", opponent: "Nova Esports", status: "Live", score: "11 - 9" },
  { id: "3", date: "2025-04-15", tournament: "Free Fire World Series Q2", game: "Free Fire", opponent: "Team Phoenix", status: "Won", score: "#1 (420 pts)" },
  { id: "4", date: "2025-04-12", tournament: "Pokémon Unite Global Championship", game: "Pokémon Unite", opponent: "Dragon Squad", status: "Won", score: "3 - 1" },
  { id: "5", date: "2025-04-08", tournament: "BGMI National Invitational", game: "BGMI", opponent: "Team Inferno", status: "Lost", score: "#4 (315 pts)" },
  { id: "6", date: "2025-04-25", tournament: "Valorant Rising Stars Cup", game: "Valorant", opponent: "Phantom Force", status: "Upcoming", score: "" },
  { id: "7", date: "2025-04-30", tournament: "Free Fire India Open", game: "Free Fire", opponent: "TBD", status: "Upcoming", score: "" },
];

export const achievements: Achievement[] = [
  { id: "1", year: "2025", tournament: "Free Fire World Series Q1", game: "Free Fire", placement: "1st Place", prize: "$50,000" },
  { id: "2", year: "2025", tournament: "Pokémon Unite Regional Open", game: "Pokémon Unite", placement: "1st Place", prize: "$15,000" },
  { id: "3", year: "2024", tournament: "BGMI Masters Series S4", game: "BGMI", placement: "1st Place", prize: "$75,000" },
  { id: "4", year: "2024", tournament: "Valorant Champions Tour South Asia", game: "Valorant", placement: "2nd Place", prize: "$30,000" },
  { id: "5", year: "2024", tournament: "Free Fire India Series", game: "Free Fire", placement: "1st Place", prize: "$25,000" },
  { id: "6", year: "2023", tournament: "BGMI National Championship", game: "BGMI", placement: "1st Place", prize: "$40,000" },
  { id: "7", year: "2023", tournament: "Pokémon Unite World Cup", game: "Pokémon Unite", placement: "3rd Place", prize: "$10,000" },
];

export const creators: Creator[] = [
  { id: "1", name: "Aryan Khanna", handle: "@AryanVex", platform: "YouTube", game: "BGMI", followers: "1.2M", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=AryanVex", link: "https://youtube.com/@AryanVex", bio: "BGMI highlights and pro tips daily." },
  { id: "2", name: "Sana Sheikh", handle: "@SanaGG", platform: "Twitch", game: "Valorant", followers: "340K", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=SanaGG", link: "https://twitch.tv/SanaGG", bio: "Live coaching streams every weekend." },
  { id: "3", name: "Dev Rathore", handle: "@DevFF", platform: "Instagram", game: "Free Fire", followers: "890K", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=DevFF", link: "https://instagram.com/DevFF", bio: "Free Fire clips and squad content." },
  { id: "4", name: "Pritha Roy", handle: "@PrithaUnite", platform: "TikTok", game: "Pokémon Unite", followers: "520K", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=PrithaUnite", link: "https://tiktok.com/@PrithaUnite", bio: "Pokémon Unite builds and strategy." },
];

export const sponsors: Sponsor[] = [
  { id: "1", name: "Asus ROG", category: "Hardware Partner", logo: "", website: "https://rog.asus.com", tier: "platinum", abbr: "ROG" },
  { id: "2", name: "SteelSeries", category: "Peripherals Partner", logo: "", website: "https://steelseries.com", tier: "gold", abbr: "SS" },
  { id: "3", name: "Red Bull", category: "Energy Partner", logo: "", website: "https://redbull.com", tier: "gold", abbr: "RB" },
  { id: "4", name: "HyperX", category: "Headset Partner", logo: "", website: "https://hyperx.com", tier: "silver", abbr: "HX" },
  { id: "5", name: "Discord", category: "Communication Partner", logo: "", website: "https://discord.com", tier: "partner", abbr: "DC" },
  { id: "6", name: "Intel", category: "Technology Partner", logo: "", website: "https://intel.com", tier: "silver", abbr: "IN" },
];

export const stats: OrgStats = { totalPlayers: 16, tournamentsWon: 5, yearsActive: 3, globalRank: 12 };

export let idCounter = 100;
export function nextId() {
  return String(++idCounter);
}
