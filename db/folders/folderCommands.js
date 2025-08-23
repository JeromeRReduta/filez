export async function addFolder({ db, folderData: { name } }) {
  const {
    rows: [folder],
  } = await db.query({
    text: `
            INSERT INTO folders (name)
            VALUES ($1)
            RETURNING *
            `,
    values: [name],
  });
  return folder;
}
// TODO: test
export async function updateFolder({ db, id, folderData: { name } }) {
  const {
    rows: [folder],
  } = await db.query({
    text: `
            UPDATE folders
            SET name = $1
            WHERE id = $2
            RETURNING *
        `,
    values: [name, id],
  });
  return folder;
}
// TODO: test
export async function deleteFolder({ db, id }) {
  const {
    rows: [folder],
  } = await db.query({
    text: `
            DELETE FROM folders
            WHERE id = $1
            RETURNING *
        `,
    values: [id],
  });
  return folder;
}
