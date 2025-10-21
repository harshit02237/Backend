const express = require("express");
const router = express.Router();
const Details = require("../models/Details");

// POST → Save details
router.post("/", async (req, res) => {
  try {
    const { occupation, skills, experience, address } = req.body;

    // Validation
    if (!occupation || !skills || !experience || !address) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newDetails = new Details({
      occupation,
      skills,
      experience,
      address,
    });

    await newDetails.save();
    res.status(201).json({ message: "✅ Details saved successfully!", data: newDetails });
  } catch (err) {
    console.error("❌ Error saving details:", err);
    res.status(500).json({ error: "Server error while saving details" });
  }
});

// GET → Fetch all details
router.get("/", async (req, res) => {
  try {
    const details = await Details.find();
    res.json(details);
  } catch (err) {
    console.error("❌ Error fetching details:", err);
    res.status(500).json({ error: "Server error while fetching details" });
  }
});

// GET → Fetch details by ID
router.get("/:id", async (req, res) => {
  try {
    const detail = await Details.findById(req.params.id);
    if (!detail) {
      return res.status(404).json({ error: "Details not found" });
    }
    res.json(detail);
  } catch (err) {
    console.error("❌ Error fetching detail by ID:", err);
    res.status(500).json({ error: "Server error while fetching detail" });
  }
});

// PUT → Update details by ID
router.put("/:id", async (req, res) => {
  try {
    const { occupation, skills, experience, address } = req.body;

    const updatedDetails = await Details.findByIdAndUpdate(
      req.params.id,
      { occupation, skills, experience, address },
      { new: true, runValidators: true }
    );

    if (!updatedDetails) {
      return res.status(404).json({ error: "Details not found" });
    }

    res.json({ message: "✅ Details updated successfully!", data: updatedDetails });
  } catch (err) {
    console.error("❌ Error updating details:", err);
    res.status(500).json({ error: "Server error while updating details" });
  }
});

// DELETE → Remove details by ID
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Details.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Details not found" });
    }
    res.json({ message: "🗑️ Details deleted successfully!" });
  } catch (err) {
    console.error("❌ Error deleting details:", err);
    res.status(500).json({ error: "Server error while deleting details" });
  }
});

module.exports = router;
