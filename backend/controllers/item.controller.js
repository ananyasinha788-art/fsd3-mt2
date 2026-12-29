const mongoose = require("mongoose");
const Item = require("../models/Item");

const ALLOWED_FIELDS = [
  "itemName",
  "description",
  "reportType",
  "category",
  "location",
  "reportDate",
  "studentName",
  "rollNumber",
  "contactEmail",
];

function pickFields(source, fields) {
  const result = {};
  for (const field of fields) {
    if (source[field] !== undefined) {
      result[field] = source[field];
    }
  }
  return result;
}

// POST /api/items - Create a lost/found item report
exports.createItem = async (req, res) => {
  try {
    // Every new report starts with Open status.
    const itemData = {
      ...pickFields(req.body || {}, ALLOWED_FIELDS),
      status: "Open",
    };
    const item = await Item.create(itemData);

    return res.status(201).json({
      message: "Item report created successfully",
      item,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: Object.values(error.errors).map((e) => e.message).join(", "),
      });
    }
    if (error.name === "CastError") {
      return res.status(400).json({ message: `Invalid value for ${error.path}` });
    }
    return res.status(500).json({ message: "Server error while creating item" });
  }
};

// GET /api/items - Get all item reports (supports optional search/type/category query params)
exports.getAllItems = async (req, res) => {
  try {
    const filter = {};
    if (req.query.search) {
      const escaped = String(req.query.search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.itemName = { $regex: escaped, $options: "i" };
    }
    if (req.query.reportType && req.query.reportType !== "All") {
      filter.reportType = req.query.reportType;
    }
    if (req.query.category && req.query.category !== "All") {
      filter.category = req.query.category;
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(items);
  } catch (error) {
    return res.status(500).json({ message: "Server error while fetching items" });
  }
};

// GET /api/items/:id - Get complete details of one item
exports.getItemById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: "Item report not found" });
    }

    return res.status(200).json({ item });
  } catch (error) {
    return res.status(500).json({ message: "Server error while fetching item" });
  }
};

// PUT /api/items/:id - Update item details or status
exports.updateItem = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const updates = pickFields(req.body || {}, [...ALLOWED_FIELDS, "status"]);
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "No valid fields provided for update" });
    }

    // A status-only update is allowed; validate all updated fields.
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({ message: "Item report not found" });
    }

    return res.status(200).json({
      message: "Item report updated successfully",
      item,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: Object.values(error.errors).map((e) => e.message).join(", "),
      });
    }
    if (error.name === "CastError") {
      return res.status(400).json({ message: `Invalid value for ${error.path}` });
    }
    return res.status(500).json({ message: "Server error while updating item" });
  }
};

// DELETE /api/items/:id - Delete an item report
exports.deleteItem = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: "Item report not found" });
    }

    return res.status(200).json({ message: "Item report deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Server error while deleting item" });
  }
};
