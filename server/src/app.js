import cors from "cors";
import express from "express";
import { createDatabase } from "./database.js";

export function createApp(database = createDatabase()) {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/api/comments", (req, res) => {
    res.json(database.getComments());
  });

  app.post("/api/comments", (req, res) => {
    const text = req.body?.text?.trim();

    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    const comment = database.createComment(text);
    return res.status(201).json(comment);
  });

  app.patch("/api/comments/:id", (req, res) => {
    const text = req.body?.text?.trim();

    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    const comment = database.updateComment(req.params.id, text);

    if (!comment) {
      return res.status(404).json({ error: "Comment not found" });
    }

    return res.json(comment);
  });

  app.delete("/api/comments/:id", (req, res) => {
    const deleted = database.deleteComment(req.params.id);

    if (!deleted) {
      return res.status(404).json({ error: "Comment not found" });
    }

    return res.sendStatus(204);
  });

  return app;
}
