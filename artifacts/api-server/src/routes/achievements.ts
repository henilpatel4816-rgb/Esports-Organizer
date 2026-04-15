import { Router, type IRouter } from "express";
import {
  GetAchievementsResponse,
  CreateAchievementBody,
  UpdateAchievementBody,
  UpdateAchievementParams,
  DeleteAchievementParams,
} from "@workspace/api-zod";
import { achievements, nextId } from "../store";

const router: IRouter = Router();

router.get("/achievements", (_req, res) => {
  res.json(GetAchievementsResponse.parse(achievements));
});

router.post("/achievements", (req, res) => {
  const body = CreateAchievementBody.parse(req.body);
  const achievement = { id: nextId(), ...body };
  achievements.push(achievement);
  res.status(201).json(achievement);
});

router.put("/achievements/:id", (req, res) => {
  const { id } = UpdateAchievementParams.parse(req.params);
  const body = UpdateAchievementBody.parse(req.body);
  const idx = achievements.findIndex((a) => a.id === id);
  if (idx === -1) return res.status(404).json({ success: false, message: "Achievement not found" });
  achievements[idx] = { ...achievements[idx], ...body };
  res.json(achievements[idx]);
});

router.delete("/achievements/:id", (req, res) => {
  const { id } = DeleteAchievementParams.parse(req.params);
  const idx = achievements.findIndex((a) => a.id === id);
  if (idx === -1) return res.status(404).json({ success: false, message: "Achievement not found" });
  achievements.splice(idx, 1);
  res.json({ success: true, message: "Achievement deleted" });
});

export default router;
