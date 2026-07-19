import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const defaultDatabasePath = path.join(__dirname, "..", "comments.db");
const seedPath = path.join(__dirname, "..", "comments.json");

export function createDatabase(databasePath = defaultDatabasePath) {
  const db = new Database(databasePath);

  db.exec(`
    CREATE TABLE IF NOT EXISTS comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      author TEXT NOT NULL,
      text TEXT NOT NULL,
      date TEXT NOT NULL,
      likes INTEGER NOT NULL,
      image TEXT NOT NULL
    )
  `);

  const count = db.prepare("SELECT COUNT(*) AS count FROM comments").get().count;

  if (count === 0) {
    const seedData = JSON.parse(fs.readFileSync(seedPath, "utf8"));
    const insert = db.prepare(`
      INSERT INTO comments (id, author, text, date, likes, image)
      VALUES (@id, @author, @text, @date, @likes, @image)
    `);

    const seedComments = db.transaction((comments) => {
      for (const comment of comments) {
        insert.run({
          ...comment,
          id: Number(comment.id)
        });
      }
    });

    seedComments(seedData.comments);
  }

  return {
    getComments() {
      return db.prepare("SELECT * FROM comments ORDER BY id").all();
    },

    createComment(text) {
      const comment = {
        author: "Admin",
        text,
        date: new Date().toISOString(),
        likes: 0,
        image: ""
      };

      const result = db
        .prepare(
          "INSERT INTO comments (author, text, date, likes, image) VALUES (@author, @text, @date, @likes, @image)"
        )
        .run(comment);

      return db.prepare("SELECT * FROM comments WHERE id = ?").get(result.lastInsertRowid);
    },

    updateComment(id, text) {
      const result = db.prepare("UPDATE comments SET text = ? WHERE id = ?").run(text, id);

      if (result.changes === 0) {
        return null;
      }

      return db.prepare("SELECT * FROM comments WHERE id = ?").get(id);
    },

    deleteComment(id) {
      const result = db.prepare("DELETE FROM comments WHERE id = ?").run(id);
      return result.changes > 0;
    },

    close() {
      db.close();
    }
  };
}
