
const express = require("express");
const router = express.Router();
const Equipment = require("../models/Equipment");

// 1. Add new equipment
router.post("/", async (req, res) => {
  try {
    console.log("Received body:", req.body);

    const equipment = await Equipment.create(req.body);

    res.status(201).json({
      message: "Equipment added successfully",
      equipment
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

// 2. Get all equipment
router.get("/", async (req, res) => {
  try {
    const equipment = await Equipment.find();

    res.status(200).json({
      count: equipment.length,
      equipment
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// 3. Get equipment by ID
router.get("/:id", async (req, res) => {
  try {
    const equipment = await Equipment.findById(req.params.id);

    if (!equipment) {
      return res.status(404).json({
        message: "Equipment not found"
      });
    }

    res.status(200).json(equipment);
  } catch (error) {
    res.status(400).json({
      message: "Invalid equipment ID"
    });
  }
});

// 4. Update equipment by ID
router.put("/:id", async (req, res) => {
  try {
    const equipment = await Equipment.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!equipment) {
      return res.status(404).json({
        message: "Equipment not found"
      });
    }

    res.status(200).json({
      message: "Equipment updated successfully",
      equipment
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

// 5. Delete equipment by ID
router.delete("/:id", async (req, res) => {
  try {
    const equipment = await Equipment.findByIdAndDelete(
      req.params.id
    );

    if (!equipment) {
      return res.status(404).json({
        message: "Equipment not found"
      });
    }

    res.status(200).json({
      message: "Equipment deleted successfully",
      equipment
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid equipment ID"
    });
  }
});

module.exports = router;
