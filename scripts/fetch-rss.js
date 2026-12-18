const Parser = require('rss-parser');
const fs = require('fs');
const path = require('path');

const parser = new Parser();
const feeds = [
  'https://rss.app/feeds/example.xml', // আপনার আরএসএস ফিডের লিঙ্ক এখানে দিন
];

async function fetchFeeds() {
  let allItems = [];
  for (const url of feeds) {
    try {
      const feed = await parser.parseURL(url);
      allItems.push(...feed.items);
    } catch (err) {
      console.error(`Error fetching ${url}:`, err);
    }
  }

  const dir = path.join(__dirname, '../data');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
  }
  fs.writeFileSync(path.join(dir, 'feeds.json'), JSON.stringify(allItems, null, 2));
  console.log('Feeds saved successfully.');
}

fetchFeeds();
