import { Router, type IRouter } from "express";
import {
  GetCreatorsResponse,
  CreateCreatorBody,
  UpdateCreatorBody,
  UpdateCreatorParams,
  DeleteCreatorParams,
} from "@workspace/api-zod";
import { creators, nextId } from "../store";

const router: IRouter = Router();

router.get("/creators", (_req, res) => {
  res.json(GetCreatorsResponse.parse(creators));
});

router.post("/creators", (req, res) => {
  const body = CreateCreatorBody.parse(req.body);
  const creator = { id: nextId(), ...body };
  creators.push(creator as typeof creators[0]);
  res.status(201).json(creator);
});

router.put("/creators/:id", (req, res) => {
  const { id } = UpdateCreatorParams.parse(req.params);
  const body = UpdateCreatorBody.parse(req.body);
  const idx = creators.findIndex((c) => c.id === id);
  if (idx === -1) return res.status(404).json({ success: false, message: "Creator not found" });
  creators[idx] = { ...creators[idx], ...body } as typeof creators[0];
  res.json(creators[idx]);
});

router.delete("/creators/:id", (req, res) => {
  const { id } = DeleteCreatorParams.parse(req.params);
  const idx = creators.findIndex((c) => c.id === id);
  if (idx === -1) return res.status(404).json({ success: false, message: "Creator not found" });
  creators.splice(idx, 1);
  res.json({ success: true, message: "Creator deleted" });
});

export default router;
