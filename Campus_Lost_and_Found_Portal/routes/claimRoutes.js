const express = require("express");
const Claim = require("../models/Claim");
const Item = require("../models/Item");
const { requireLogin } = require("../middleware/auth");

const router = express.Router();

router.post("/", requireLogin, async (req, res) => {
  try {
    const { itemId, message } = req.body;
    if (!itemId || !message) {
      return res.status(400).json({ message: "Item and claim message are required" });
    }

    const item = await Item.findById(itemId);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (String(item.owner) === String(req.session.userId)) {
      return res.status(400).json({ message: "You cannot claim your own report" });
    }
    if (item.status !== "open") {
      return res.status(400).json({ message: "This item is not open for claims" });
    }

    const claim = await Claim.create({
      item: itemId,
      claimant: req.session.userId,
      message
    });
    res.status(201).json({ message: "Claim submitted", claim });
  } catch (error) {
    res.status(500).json({ message: "Could not submit claim" });
  }
});

router.get("/mine", requireLogin, async (req, res) => {
  const claims = await Claim.find({ claimant: req.session.userId })
    .populate("item").sort({ createdAt: -1 });
  res.json(claims);
});

// Item owner can approve or reject a claim
router.put("/:id", requireLogin, async (req, res) => {
  try {
    const claim = await Claim.findById(req.params.id).populate("item");
    if (!claim) return res.status(404).json({ message: "Claim not found" });
    if (String(claim.item.owner) !== String(req.session.userId)) {
      return res.status(403).json({ message: "Only the item owner can review this claim" });
    }
    if (!["approved", "rejected"].includes(req.body.status)) {
      return res.status(400).json({ message: "Status must be approved or rejected" });
    }

    claim.status = req.body.status;
    await claim.save();

    if (claim.status === "approved") {
      await Item.findByIdAndUpdate(claim.item._id, { status: "claimed" });
    }
    res.json({ message: "Claim status updated", claim });
  } catch (error) {
    res.status(400).json({ message: "Could not update claim" });
  }
});

module.exports = router;
