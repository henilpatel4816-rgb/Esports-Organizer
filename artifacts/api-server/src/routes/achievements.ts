import { Router, type IRouter } from "express";
import { GetAchievementsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

const achievements = [
  {
    id: "1",
    year: "2025",
    tournament: "Free Fire World Series Q1",
    game: "Free Fire",
    placement: "1st Place",
    prize: "$50,000",
  },
  {
    id: "2",
    year: "2025",
    tournament: "Pokémon Unite Regional Open",
    game: "Pokémon Unite",
    placement: "1st Place",
    prize: "$15,000",
  },
  {
    id: "3",
    year: "2024",
    tournament: "BGMI Masters Series S4",
    game: "BGMI",
    placement: "1st Place",
    prize: "$75,000",
  },
  {
    id: "4",
    year: "2024",
    tournament: "Valorant Champions Tour South Asia",
    game: "Valorant",
    placement: "2nd Place",
    prize: "$30,000",
  },
  {
    id: "5",
    year: "2024",
    tournament: "Free Fire India Series",
    game: "Free Fire",
    placement: "1st Place",
    prize: "$25,000",
  },
  {
    id: "6",
    year: "2023",
    tournament: "BGMI National Championship",
    game: "BGMI",
    placement: "1st Place",
    prize: "$40,000",
  },
  {
    id: "7",
    year: "2023",
    tournament: "Pokémon Unite World Cup",
    game: "Pokémon Unite",
    placement: "3rd Place",
    prize: "$10,000",
  },
];

router.get("/achievements", (req, res) => {
  const data = GetAchievementsResponse.parse(achievements);
  res.json(data);
});

export default router;
