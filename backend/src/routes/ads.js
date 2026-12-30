
import { Router } from "express";
import { Ad } from "../models/index.js";
import { requireRole } from "../middleware/auth.js";
import { pick } from "../utils.js";

const router = Router();

const admin = requireRole("superadmin");

const fields = [
  "title",
  "image",
  "link",
  "placement",
  "active",
];

const validPlacements = ["home", "home-2", "training", "blog", "all"];

const safe = (body) =>
  !body.link || /^https?:\/\//i.test(body.link);

// ==========================================
// PUBLIC: Get active advertisements
// ==========================================

router.get("/", async (req, res) => {
  const placement = String(req.query.placement || "home");

  if (!validPlacements.includes(placement)) {
    return res.status(400).json({
      message: "Invalid advertisement placement",
    });
  }

  const ads = await Ad.find({
    active: true,
    placement: { $in: [placement, "all"] },
  }).sort({ _id: -1 });

  res.json(ads);
});

// ==========================================
// SUPER ADMIN: Get all advertisements
// ==========================================

router.get("/all", admin, async (req, res) => {
  const ads = await Ad.find().sort({ _id: -1 });
  res.json(ads);
});

// ==========================================
// SUPER ADMIN: Create advertisement
// ==========================================

router.post("/", admin, async (req, res) => {
  const data = pick(req.body, fields);

  if (!data.title || !data.image) {
    return res.status(400).json({
      message: "Advertisement title and image are required",
    });
  }

  if (!safe(data)) {
    return res.status(400).json({
      message: "Link must start with http or https",
    });
  }

  if (!validPlacements.includes(data.placement)) {
    return res.status(400).json({
      message: "Invalid advertisement placement",
    });
  }

  const ad = await Ad.create(data);

  res.status(201).json(ad);
});

// ==========================================
// SUPER ADMIN: Update advertisement
// ==========================================

router.put("/:id", admin, async (req, res) => {
  const data = pick(req.body, fields);

  if (data.link && !safe(data)) {
    return res.status(400).json({
      message: "Link must start with http or https",
    });
  }

  if (
    data.placement &&
    !validPlacements.includes(data.placement)
  ) {
    return res.status(400).json({
      message: "Invalid advertisement placement",
    });
  }

  const ad = await Ad.findByIdAndUpdate(
    req.params.id,
    data,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!ad) {
    return res.status(404).json({
      message: "Advertisement not found",
    });
  }

  res.json(ad);
});

// ==========================================
// SUPER ADMIN: Delete advertisement
// ==========================================

router.delete("/:id", admin, async (req, res) => {
  const ad = await Ad.findByIdAndDelete(req.params.id);

  if (!ad) {
    return res.status(404).json({
      message: "Advertisement not found",
    });
  }

  res.json({
    message: "Advertisement deleted successfully",
  });
});

export default router;
