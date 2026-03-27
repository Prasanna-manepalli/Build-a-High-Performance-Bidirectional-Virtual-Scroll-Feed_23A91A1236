const express = require("express");
const cors = require("cors");
const { faker } = require("@faker-js/faker");

const app = express();
app.use(cors());

// =============================
// ✅ CREATE POSTS HERE
// =============================
const TOTAL_POSTS = 1000000;

const posts = Array.from({ length: TOTAL_POSTS }, (_, i) => ({
  id: i + 1,
  author: faker.person.fullName(),
  content: faker.lorem.paragraphs(2),
  media: {
    type: Math.random() > 0.7 ? "image" : "none",
    urls: ["https://picsum.photos/200/300"]
  }
}));

// =============================
// HEALTH CHECK
// =============================
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// =============================
// POSTS API
// =============================
app.get("/posts", (req, res) => {
  const limit = parseInt(req.query.limit) || 20;
  let cursor = parseInt(req.query.cursor);

  let startIndex = 0;

  if (!cursor) {
    startIndex = 0;
  } else if (cursor > 0) {
    startIndex = posts.findIndex(p => p.id === cursor) + 1;
  } else if (cursor < 0) {
    const absCursor = Math.abs(cursor);
    startIndex = posts.findIndex(p => p.id === absCursor) - limit;
    if (startIndex < 0) startIndex = 0;
  }

  const data = posts.slice(startIndex, startIndex + limit);

  const nextCursor =
    data.length > 0 ? data[data.length - 1].id : null;

  res.json({
    data,
    nextCursor
  });
});

// =============================
app.listen(8080, () => {
  console.log("API running on port 8080");
});