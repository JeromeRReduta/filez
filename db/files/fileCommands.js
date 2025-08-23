export async function addFile({ db, fileData: { name, size, folderId } }) {
  const {
    rows: [file],
  } = await db.query({
    text: `
            INSERT INTO files (name, size, folder_id)
            VALUES ($1, $2, $3)
            RETURNING *
            `,
    values: [name, size, folderId],
  });
  return file;
}
// TODO: test
export async function updateFile({
  db,
  id,
  fileData: { name, size, folderId },
}) {
  const {
    rows: [file],
  } = await db.query({
    text: `
            UPDATE files
            SET name = $1, size = $2, folder_id = $3
            WHERE id = $4
            RETURNING *
        `,
    values: [name, size, folderId, id],
  });
  return file;
}
// TODO: test
export async function deleteFile({ db, id }) {
  const {
    rows: [file],
  } = await db.query({
    text: `
            DELETE FROM files
            WHERE id = $1
            RETURNING *
        `,
    values: [id],
  });
  return file;
}
