const express = require("express");
const { scrapeLinkedIn, scrapeNaukri } = require("./scrapers");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/scrape/linkedin", async (req, res) => {
  const jobs = await scrapeLinkedIn();
  res.json(jobs);
});

app.get("/scrape/naukri", async (req, res) => {
  const jobs = await scrapeNaukri();
  res.json(jobs);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
