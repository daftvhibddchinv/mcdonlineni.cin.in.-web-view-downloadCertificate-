const express = require("express");
const router = express.Router();
const Url = require("../models/Url");
const { nanoid } = require("nanoid");

// API: Create short URL
router.post("/api/shorten", async (req, res) => {
  const { originalUrl, customSlug } = req.body;

  let slug = customSlug || nanoid(6);

  try {
    let url = new Url({ slug, originalUrl });
    await url.save();
    res.json({ shortUrl: `${process.env.BASE_URL}/${slug}` });
  } catch (err) {
    res.status(400).json({ error: "Slug already exists" });
  }
});

// Redirect
router.get("/:slug", async (req, res) => {
  try {
    const url = await Url.findOne({ slug: req.params.slug });
    if (!url) return res.status(404).send("URL not found");

    url.clicks++;
    await url.save();
    res.redirect(url.originalUrl);
  } catch (err) {
    res.status(500).send("Server error");
  }
});

// Stats API
router.get("/api/stats/:slug", async (req, res) => {
  try {
    const url = await Url.findOne({ slug: req.params.slug });
    if (!url) return res.status(404).send("Not found");

    res.json({
      originalUrl: url.originalUrl,
      slug: url.slug,
      clicks: url.clicks,
      createdAt: url.createdAt
    });
  } catch (err) {
    res.status(500).send("Error fetching stats");
  }
});

module.exports = router;
