import { Router, type IRouter } from "express";
import { GetStatsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

const stats = {
  totalPlayers: 16,
  tournamentsWon: 5,
  yearsActive: 3,
  globalRank: 12,
};

router.get("/stats", (req, res) => {
  const data = GetStatsResponse.parse(stats);
  res.json(data);
});

export default router;
