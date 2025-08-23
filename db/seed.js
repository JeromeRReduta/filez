import db from "#db/client";
import { addFile } from "./files/fileCommands.js";
import { addFolder } from "./folders/folderCommands.js";
import { getFolders } from "./folders/folderQueries.js";

const numFolders = 3;
const numFiles = 5;

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function mockFolders({ numFolders }) {
  console.log("num folders ", numFolders);
  console.log("sanity check: ", db);
  for (let i = 0; i < numFolders; i++) {
    const newFolder = await addFolder({
      db,
      folderData: { name: `Folder-${i}` },
    });
    console.log("Created folder", newFolder);
  }
}

async function mockFiles({ numFiles }) {
  console.log("num files ", numFiles);

  const ids = (await getFolders({ db })).map((folder) => folder.id);
  console.log("sanity check: ids are", ids);
  for (let id of ids) {
    for (let i = 0; i < numFiles; i++) {
      const newFile = await addFile({
        db,
        fileData: { name: `File ${id}-${i}`, size: 420, folderId: id },
      });
      console.log("Created file", newFile);
    }
  }
}

async function seed() {
  await mockFolders({ numFolders });
  await mockFiles({ numFiles });
}
