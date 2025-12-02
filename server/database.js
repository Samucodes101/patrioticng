import Database from 'better-sqlite3';
import path from 'path';

const db = new Database('blog.db');

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS blog_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL,
    readTime TEXT NOT NULL,
    image TEXT,
    slug TEXT UNIQUE NOT NULL,
    date TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Insert sample data if empty
const rowCount = db.prepare('SELECT COUNT(*) as count FROM blog_posts').get().count;
if (rowCount === 0) {
  const insert = db.prepare(`
    INSERT INTO blog_posts (title, excerpt, content, category, readTime, image, slug, date) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insert.run(
    "NIGERIA'S TECH ECOSYSTEM: A SILENT REVOLUTION",
    "How Nigeria became Africa's leading tech hub, attracting billions in investment and creating thousands of jobs.",
    `<p>Nigeria's technology sector has undergone a remarkable transformation...</p>`,
    "TECHNOLOGY",
    "8 min read",
    "tech-hub",
    "nigeria-tech-ecosystem",
    "March 15, 2024"
  );
}

export default db;