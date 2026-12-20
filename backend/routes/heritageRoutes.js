const express = require("express");

const {
  getAllHeritageSites,
  getHeritageSiteById,
  createHeritageSite,
  updateHeritageSite,
  deleteHeritageSite,
} = require("../controllers/heritageController");

const router = express.Router();

router.get("/", getAllHeritageSites);
router.get("/:id", getHeritageSiteById);

if (process.env.NODE_ENV !== "production") {
  router.post("/", createHeritageSite);
  router.put("/:id", updateHeritageSite);
  router.delete("/:id", deleteHeritageSite);
}

module.exports = router;