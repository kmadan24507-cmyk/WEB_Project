const express = require("express");
const Item = require("../models/Item");
const Claim = require("../models/Claim");
const User = require("../models/User");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/summary", requireAdmin, async (req, res) => {
  try {
    const totalItems = await Item.countDocuments();
    const lostItems = await Item.countDocuments({ listingType: "lost" });
    const foundItems = await Item.countDocuments({ listingType: "found" });
    const pendingClaims = await Claim.countDocuments({ status: "pending" });
    const totalUsers = await User.countDocuments();

    res.json({ totalItems, lostItems, foundItems, pendingClaims, totalUsers });
  } catch (error) {
    res.status(500).json({ message: "Could not load admin summary" });
  }
});

router.get("/items", requireAdmin, async (req, res) => {
  const items = await Item.find().populate("owner", "name email").sort({ createdAt: -1 });
  res.json(items);
});

router.get("/claims", requireAdmin, async (req, res) => {
  const claims = await Claim.find()
    .populate("item")
    .populate("claimant", "name email")
    .sort({ createdAt: -1 });
  res.json(claims);
});

router.put("/items/:id/status", requireAdmin, async (req, res) => {
  if (!["open", "claimed", "closed"].includes(req.body.status)) {
    return res.status(400).json({ message: "Invalid item status" });
  }
  const item = await Item.findByIdAndUpdate(
    req.params.id, { status: req.body.status }, { new: true }
  );
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json({ message: "Item status updated", item });
});

module.exports = router;
