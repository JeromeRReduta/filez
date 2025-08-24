DROP TABLE IF EXISTS files;
DROP TABLE IF EXISTS folders CASCADE; -- TODO: SHOULD CASCADE be here and not next to files - Answer: yes - files references folders, so folders should have CASCADE

CREATE TABLE folders (
    id          SERIAL      PRIMARY KEY,
    name        TEXT        UNIQUE          NOT NULL
);

CREATE TABLE files (
    id          SERIAL      PRIMARY KEY,
    name        TEXT        NOT NULL,
    size        INTEGER     NOT NULL,
    folder_id   INTEGER     NOT NULL        REFERENCES folders ON DELETE CASCADE,
    UNIQUE      (name,      folder_id)
);