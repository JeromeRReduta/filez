import { getFiles } from "#db/files/fileQueries";
import db from "#db/client";
import express from "express";

const router = express.Router();
router.route("/").get(async (req, res) => {
  const files = await getFiles({ db, includingFolder: true });
  return res.status(200).send(files);
});

export default router;
