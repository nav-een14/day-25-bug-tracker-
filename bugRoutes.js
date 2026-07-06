const express = require("express");
const router = express.Router();

const Bug = require("../models/Bug");


// Create Bug

router.post("/", async (req, res) => {
  try {
    const bug = await Bug.create(req.body);
    res.status(201).json(bug);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// Get All Bugs

router.get("/", async (req, res) => {
  try {
    const bugs = await Bug.find().sort({
      createdAt: -1,
    });

    res.json(bugs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// Update Bug Status

router.put("/:id", async (req, res) => {
  try {
    const bug = await Bug.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
      },
      {
        new: true,
      }
    );

    res.json(bug);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// Delete Bug

router.delete("/:id", async (req, res) => {
  try {
    await Bug.findByIdAndDelete(req.params.id);

    res.json({
      message: "Bug Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;