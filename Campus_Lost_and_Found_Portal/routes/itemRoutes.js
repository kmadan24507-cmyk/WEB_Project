const express = require("express");
const Item = require("../models/Item");
const { requireLogin } = require("../middleware/auth");

const router = express.Router();

// Public search and filters
router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.keyword) {
      filter.itemName = { $regex: req.query.keyword, $options: "i" };
    }
    if (req.query.category) filter.category = req.query.category;
    if (req.query.location) {
      filter.location = { $regex: req.query.location, $options: "i" };
    }
    if (req.query.type) filter.listingType = req.query.type;
    if (req.query.status) filter.status = req.query.status;

    const sortOrder = req.query.sort === "oldest" ? 1 : -1;
    const items = await Item.find(filter)
      .populate("owner", "name")
      .sort({ itemDate: sortOrder });

    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Could not load items" });
  }
});

// Create a lost or found report
router.post("/", requireLogin, async (req, res) => {
  try {
    const { itemName, category, description, location, itemDate, listingType, imageUrl } = req.body;

    if (!itemName || !category || !description || !location || !itemDate || !listingType) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }
    if (!["lost", "found"].includes(listingType)) {
      return res.status(400).json({ message: "Listing type must be lost or found" });
    }

    const item = await Item.create({
      itemName, category, description, location, itemDate,
      listingType, imageUrl: imageUrl || "", owner: req.session.userId
    });

    res.status(201).json({ message: "Item report submitted", item });
  } catch (error) {
    res.status(500).json({ message: "Could not submit report" });
  }
});

// Update or delete only your own item
router.put("/:id", requireLogin, async (req, res) => {
  try {
    const item = await Item.findOne({ _id: req.params.id, owner: req.session.userId });
    if (!item) return res.status(404).json({ message: "Your item was not found" });

    const fields = ["itemName", "category", "description", "location", "itemDate", "listingType", "imageUrl"];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) item[field] = req.body[field];
    });

    await item.save();
    res.json({ message: "Item updated", item });
  } catch (error) {
    res.status(400).json({ message: "Could not update item" });
  }
});

router.delete("/:id", requireLogin, async (req, res) => {
  try {
    const item = await Item.findOneAndDelete({
      _id: req.params.id,
      owner: req.session.userId
    });
    if (!item) return res.status(404).json({ message: "Your item was not found" });
    res.json({ message: "Item deleted" });
  } catch (error) {
    res.status(400).json({ message: "Could not delete item" });
  }
});

module.exports = router;
