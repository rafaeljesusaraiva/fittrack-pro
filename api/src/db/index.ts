import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import { SCHEMA } from './schema';
import { seedExercises } from './seed';

let db: Database.Database;

export function getDb(): Database.Database {
  if (!db) {
    throw new Error('Database not initialized. Call initDB() first.');
  }
  return db;
}

export function initDB(): Database.Database {
  let dbPath = process.env.DB_PATH || '/data/fittrack.db';
  
  // For development, use local directory if /data is not available
  if (!fs.existsSync(path.dirname(dbPath))) {
    dbPath = path.join(process.cwd(), 'fittrack.db');
    console.log(`DB path ${process.env.DB_PATH} not available, using local: ${dbPath}`);
  }
  
  db = new Database(dbPath);
  
  // Set pragmas
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  db.pragma('synchronous = NORMAL');

  // Create all tables
  db.exec(SCHEMA);

  // Ensure profile row exists (id=1)
  const profileCount = db.prepare('SELECT COUNT(*) as count FROM profile').get() as { count: number };
  if (profileCount.count === 0) {
    db.prepare('INSERT INTO profile (id, name) VALUES (1, ?)').run('User');
  }

  // Seed exercise library
  seedExercises(db);

  console.log(`Database initialized at ${dbPath}`);
  return db;
}

export function closeDB(): void {
  if (db) {
    db.close();
  }
}
