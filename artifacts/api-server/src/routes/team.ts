import { Router, type IRouter } from "express";
import {
  GetTeamResponse,
  CreatePlayerBody,
  UpdatePlayerBody,
  UpdatePlayerParams,
  DeletePlayerParams,
} from "@workspace/api-zod";
import { players, nextId } from "../store";

const router: IRouter = Router();

router.get("/team", (_req, res) => {
  res.json(GetTeamResponse.parse(players));
});

router.post("/team", (req, res) => {
  const body = CreatePlayerBody.parse(req.body);
  const player = { id: nextId(), ...body };
  players.push(player);
  res.status(201).json(player);
});

router.put("/team/:id", (req, res) => {
  const { id } = UpdatePlayerParams.parse(req.params);
  const body = UpdatePlayerBody.parse(req.body);
  const idx = players.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ success: false, message: "Player not found" });
  players[idx] = { ...players[idx], ...body };
  res.json(players[idx]);
});

router.delete("/team/:id", (req, res) => {
  const { id } = DeletePlayerParams.parse(req.params);
  const idx = players.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ success: false, message: "Player not found" });
  players.splice(idx, 1);
  res.json({ success: true, message: "Player deleted" });
});

export default router;
