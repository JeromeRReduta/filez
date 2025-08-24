import express from "express";
import db from "#db/client";
import { getFolderById, getFolders } from "#db/folders/folderQueries";
import { body, param, validationResult } from "express-validator";
import errorMap, {
  err404,
  errBadInteger,
  errMissingField,
  errNoBody,
  isValidNumber,
} from "#db/validation/errorMap";
import { addFolder } from "#db/folders/folderCommands";
import { addFile } from "#db/files/fileCommands";

const router = express.Router();
router.route("/").get(async (req, res) => {
  const folders = await getFolders({ db });
  return res.status(200).send(folders);
});

router.route("/:id").get(
  [
    param("id")
      .custom((num) => isValidNumber(num))
      .withMessage(errBadInteger),
  ],
  async (req, res, next) => {
    try {
      const { errors } = validationResult(req);
      if (errors.length > 0) {
        throw errors.mapped();
      }
      const folder = await getFolderById({ db, id: +req.params.id });
      if (!folder) {
        throw new Error(err404);
      }
      return res.status(200).send(folder);
    } catch (e) {
      console.log("ERROR FOUND HERE", e);

      const error = errorMap.get(e.message);
      next(error);
    }
  }
);

router.route("/:id/files").post(
  [
    param("id").custom(isValidNumber).withMessage(errBadInteger),
    body().exists().withMessage(errNoBody),
    body(["name", "size"]).exists().withMessage(errMissingField),
    param("folderId")
      .custom((id) => !isNaN(id) && isValidNumber(id))
      .withMessage(errBadInteger),
  ],
  async (req, res, next) => {
    try {
      const { errors } = validationResult(req);
      if (errors.length > 0) {
        throw errors.mapped();
      }
      const folder = await addFile({
        db,
        fileData: {
          name: req.body.name,
          size: +req.body.size,
          folderId: +req.params.id,
        },
      });
      if (!folder) {
        throw new Error(err404);
      }
      return res.status(200).send({ folder });
    } catch (e) {
      const error = errorMap.get(e.message);
      next(error);
    }
  }
);

export default router;
