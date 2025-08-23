// TODO: test

export async function getFiles({ db }) {
  const { rows: files } = await db.query(`SELECT * FROM files`);
  return files;
}

export async function getFileById({ db, id }) {
  const {
    rows: [file],
  } = await db.query({
    text: `
            SELECT * FROM files
            WHERE id = $1
        `,
    values: [id],
  });
  return file;
}
