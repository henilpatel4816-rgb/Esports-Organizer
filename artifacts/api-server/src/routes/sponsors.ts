import { Router, type IRouter } from "express";
import {
  GetSponsorsResponse,
  CreateSponsorBody,
  UpdateSponsorBody,
  UpdateSponsorParams,
  DeleteSponsorParams,
} from "@workspace/api-zod";
import { sponsors, nextId } from "../store";

const router: IRouter = Router();

router.get("/sponsors", (_req, res) => {
  res.json(GetSponsorsResponse.parse(sponsors));
});

router.post("/sponsors", (req, res) => {
  const body = CreateSponsorBody.parse(req.body);
  const sponsor = { id: nextId(), ...body };
  sponsors.push(sponsor as typeof sponsors[0]);
  res.status(201).json(sponsor);
});

router.put("/sponsors/:id", (req, res) => {
  const { id } = UpdateSponsorParams.parse(req.params);
  const body = UpdateSponsorBody.parse(req.body);
  const idx = sponsors.findIndex((s) => s.id === id);
  if (idx === -1) return res.status(404).json({ success: false, message: "Sponsor not found" });
  sponsors[idx] = { ...sponsors[idx], ...body } as typeof sponsors[0];
  res.json(sponsors[idx]);
});

router.delete("/sponsors/:id", (req, res) => {
  const { id } = DeleteSponsorParams.parse(req.params);
  const idx = sponsors.findIndex((s) => s.id === id);
  if (idx === -1) return res.status(404).json({ success: false, message: "Sponsor not found" });
  sponsors.splice(idx, 1);
  res.json({ success: true, message: "Sponsor deleted" });
});

export default router;
