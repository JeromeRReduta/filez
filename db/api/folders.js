import express from "express";

const router = express.Router();
router.route("/").get((req, res) => {
  // TODO
});

router.route("/:id").get((req, res) => {
  // TODO
});

router.route("/:id/files").post(
  [
    /** TODO: input val */
  ],
  (req, res, next) => {
    //TODO
  }
);

export default router;
