// TODO: test

export async function getFiles({ db, includingFolder = false }) {
  const sql = includingFolder
    ? `SELECT *,
    (
        SELECT name
        FROM folders
        WHERE folders.id = files.folder_id
    ) AS folder_name
    FROM files`
    : `SELECT * FROM files`;
  const { rows: files } = await db.query(sql);
  return files;
}

export async function getFileById({ db, id, includingFolder = false }) {
  const sql = includingFolder
    ? `SELECT *,
    (
        SELECT name
        FROM folders
        WHERE folders.id = files.folder_id
    ) AS folder_name
    FROM files
    WHERE id = $1
    `
    : `SELECT * FROM files
        WHERE id = $1`;
  const {
    rows: [file],
  } = await db.query({
    text: sql,
    values: [id],
  });
  return file;
}
