import express from "express";
import greet from "./greet.ts";
import getData from "./get-data.ts";
import { findInspiration, findInspirationById } from "./database.ts";

const app = express();
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/greet", (req, res) => {
  const name = String(req.query.name ?? "there");
  res.json({ message: greet(name) });
});

app.get("/api/fetch", async (req, res, next) => {
  try {
    const name = String(req.query.name ?? "");
    const message = await getData(name);
    res.json({ message });
  } catch (error) {
    next(error);
  }
});

app.get("/api/inspiration", async (_req, res, next) => {
  try {
    const inspiration = await findInspiration();
    res.json({ inspiration });
  } catch (error) {
    next(error);
  }
});

app.get("/api/inspiration/:id", async (req, res, next) => {
  try {
    const inspiration = await findInspirationById(req.params.id);
    res.json({ inspiration });
  } catch (error) {
    next(error);
  }
});

const port = Number(process.env.PORT) || 3000;

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
