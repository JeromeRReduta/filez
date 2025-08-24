import express from "express";
/** TODO:
 * 1. create app
 * 2. listen on port ???
 * 3. add default error handling
 */

const app = express();
app.use(express.json());
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.code || 500).send(err.message ?? "Borken");
});
app.use("/files", fileRouter);
app.use("/folders", folderRouter);

export default app;
