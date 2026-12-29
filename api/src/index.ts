import express from "express";
import {
  findPosts,
  findPostById,
  findTags,
  findCourses,
  findInspirations,
} from "./database.ts";

const app = express();
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/courses", async (_req, res, next) => {
  try {
    const courses = await findCourses();
    res.json({ courses });
  } catch (error) {
    next(error);
  }
});

app.get("/api/inspirations", async (_req, res, next) => {
  try {
    const inspirations = await findInspirations();
    res.json({ inspirations });
  } catch (error) {
    next(error);
  }
});

app.get("/api/inspirations/:id", async (req, res, next) => {
  try {
    const inspirations = await findPostById(req.params.id);
    res.json({ inspirations });
  } catch (error) {
    next(error);
  }
});

app.get("/api/posts", async (_req, res, next) => {
  try {
    const posts = await findPosts();
    res.json({ posts });
  } catch (error) {
    next(error);
  }
});

app.get("/api/posts/:id", async (req, res, next) => {
  try {
    const post = await findPostById(req.params.id);
    res.json({ post });
  } catch (error) {
    next(error);
  }
});

app.get("/api/tags", async (_req, res, next) => {
  try {
    const tags = await findTags();
    res.json({ tags });
  } catch (error) {
    next(error);
  }
});

const port = Number(process.env.PORT) || 3000;

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
