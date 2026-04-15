import { Router, type IRouter } from "express";
import {
  GetMatchesResponse,
  CreateMatchBody,
  UpdateMatchBody,
  UpdateMatchParams,
  DeleteMatchParams,
} from "@workspace/api-zod";
import { matches, nextId } from "../store";

const router: IRouter = Router();

router.get("/matches", (_req, res) => {
  res.json(GetMatchesResponse.parse(matches));
});

router.post("/matches", (req, res) => {
  const body = CreateMatchBody.parse(req.body);
  const match = { id: nextId(), ...body };
  matches.push(match as typeof matches[0]);
  res.status(201).json(match);
});

router.put("/matches/:id", (req, res) => {
  const { id } = UpdateMatchParams.parse(req.params);
  const body = UpdateMatchBody.parse(req.body);
  const idx = matches.findIndex((m) => m.id === id);
  if (idx === -1) return res.status(404).json({ success: false, message: "Match not found" });
  matches[idx] = { ...matches[idx], ...body } as typeof matches[0];
  res.json(matches[idx]);
});

router.delete("/matches/:id", (req, res) => {
  const { id } = DeleteMatchParams.parse(req.params);
  const idx = matches.findIndex((m) => m.id === id);
  if (idx === -1) return res.status(404).json({ success: false, message: "Match not found" });
  matches.splice(idx, 1);
  res.json({ success: true, message: "Match deleted" });
});

export default router;
