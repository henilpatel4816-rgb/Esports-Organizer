import { Router, type IRouter } from "express";
import { GetStatsResponse, UpdateStatsBody } from "@workspace/api-zod";
import { stats } from "../store";

const router: IRouter = Router();

router.get("/stats", (_req, res) => {
  res.json(GetStatsResponse.parse(stats));
});

router.put("/stats", (req, res) => {
  const body = UpdateStatsBody.parse(req.body);
  Object.assign(stats, body);
  res.json(GetStatsResponse.parse(stats));
});

export default router;
