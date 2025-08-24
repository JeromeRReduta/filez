// TODO: test
export async function getFolders({ db }) {
  const { rows: folders } = await db.query(`SELECT * FROM folders`);
  return folders;
}

export async function getFolderById({ db, id }) {
  const {
    rows: [folder],
  } = await db.query({
    text: `
            SELECT * FROM folders,
                
                (SELECT JSON_AGG(files)
                AS files
                FROM files
                WHERE files.folder_id = $1)

            WHERE id=$1
            `,
    values: [id],
  });
  return folder;
}
