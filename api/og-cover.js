// Serves a book's front-cover JPEG for link previews (Facebook, WhatsApp).
// The covers live only as base64 data in books-data.js, so this function
// extracts the requested book's frontCover and returns it as a real JPEG.
// Facebook / WhatsApp crawlers fetch this URL as og:image.
const fs = require("fs");
const path = require("path");

let cachedText = null;

function loadBooksText() {
  if (cachedText !== null) return cachedText;
  const candidates = [
    path.join(process.cwd(), "books-data.js"),
    path.join(__dirname, "..", "books-data.js"),
    path.join(__dirname, "books-data.js"),
  ];
  for (const p of candidates) {
    try {
      if (fs.existsSync(p)) {
        cachedText = fs.readFileSync(p, "utf8");
        return cachedText;
      }
    } catch (e) {}
  }
  cachedText = "";
  return cachedText;
}

module.exports = async (req, res) => {
  const id = (req.query && req.query.book) || "";
  if (!/^sha-[0-9]+$/.test(id)) {
    res.status(400).send("Invalid book id");
    return;
  }
  const text = loadBooksText();
  if (!text) {
    res.status(500).send("Book data not available");
    return;
  }
  const safeId = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(
    '"id"\\s*:\\s*"' + safeId + '"[\\s\\S]{0,12000}?"frontCover"\\s*:\\s*"data:image/jpeg;base64,([A-Za-z0-9+/=]+)"'
  );
  const m = text.match(re);
  if (!m) {
    res.status(404).send("Cover not found");
    return;
  }
  const buf = Buffer.from(m[1], "base64");
  res.setHeader("Content-Type", "image/jpeg");
  res.setHeader("Cache-Control", "public, max-age=86400, s-maxage=86400");
  res.status(200).send(buf);
};
