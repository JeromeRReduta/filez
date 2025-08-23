// TODO: test
export async function addFolder({ db, folderData }) {
  const {
    rows: [folder],
  } = await db.query({
    text: `
            INSERT INTO folders
            VALUES ($1)
            RETURNING *
            `,
    values: [folderData.name],
  });
  return folder;
}

export async function updateFolder({ db, id, folderData }) {
  const {
    rows: [folder],
  } = await db.query({
    text: `
            UPDATE folders
            SET name = $1
            WHERE id = $2
            RETURNING *
        `,
    values: [folderData.name, id],
  });
  return folder;
}

export async function deleteFolderById({ db, id }) {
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
