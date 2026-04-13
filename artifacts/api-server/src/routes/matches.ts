import { Router, type IRouter } from "express";
import { GetMatchesResponse } from "@workspace/api-zod";

const router: IRouter = Router();

const matches = [
  {
    id: "1",
    date: "2025-04-20",
    tournament: "BGMI Masters Series S5",
    game: "BGMI",
    opponent: "Team StellarX",
    status: "Upcoming" as const,
    score: "",
  },
  {
    id: "2",
    date: "2025-04-18",
    tournament: "Valorant Champions Tour - South Asia",
    game: "Valorant",
    opponent: "Nova Esports",
    status: "Live" as const,
    score: "11 - 9",
  },
  {
    id: "3",
    date: "2025-04-15",
    tournament: "Free Fire World Series Q2",
    game: "Free Fire",
    opponent: "Team Phoenix",
    status: "Won" as const,
    score: "#1 (420 pts)",
  },
  {
    id: "4",
    date: "2025-04-12",
    tournament: "Pokémon Unite Global Championship",
    game: "Pokémon Unite",
    opponent: "Dragon Squad",
    status: "Won" as const,
    score: "3 - 1",
  },
  {
    id: "5",
    date: "2025-04-08",
    tournament: "BGMI National Invitational",
    game: "BGMI",
    opponent: "Team Inferno",
    status: "Lost" as const,
    score: "#4 (315 pts)",
  },
  {
    id: "6",
    date: "2025-04-25",
    tournament: "Valorant Rising Stars Cup",
    game: "Valorant",
    opponent: "Phantom Force",
    status: "Upcoming" as const,
    score: "",
  },
  {
    id: "7",
    date: "2025-04-30",
    tournament: "Free Fire India Open",
    game: "Free Fire",
    opponent: "TBD",
    status: "Upcoming" as const,
    score: "",
  },
];

router.get("/matches", (req, res) => {
  const data = GetMatchesResponse.parse(matches);
  res.json(data);
});

export default router;
