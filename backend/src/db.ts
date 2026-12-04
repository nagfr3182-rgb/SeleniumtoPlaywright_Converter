import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';
import path from 'path';
import fs from 'fs';

let dbPromise: Promise<Database> | null = null;

const getDbPath = (): string => {
  const dbPath = process.env.DB_PATH || path.join(__dirname, '..', 'converter.db');
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dbPath;
};

export const getDb = async (): Promise<Database> => {
  if (!dbPromise) {
    const dbFile = getDbPath();
    dbPromise = open({
      filename: dbFile,
      driver: sqlite3.Database
    });
  }
  return dbPromise;
};

export const initDb = async (): Promise<void> => {
  const db = await getDb();
  
  // Create conversions table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS conversions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      source_lang TEXT NOT NULL,
      target_lang TEXT NOT NULL,
      source_code TEXT NOT NULL,
      target_code TEXT NOT NULL,
      explanation TEXT,
      summary TEXT,
      accuracy_score REAL,
      confidence_score REAL,
      complexity_score INTEGER,
      warnings TEXT,
      is_favorite INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create settings table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )
  `);

  console.log('Database initialized successfully.');
};

export interface ConversionRecord {
  id?: number;
  source_lang: string;
  target_lang: string;
  source_code: string;
  target_code: string;
  explanation: string;
  summary: string;
  accuracy_score: number;
  confidence_score: number;
  complexity_score: number;
  warnings?: string;
  is_favorite?: number;
  created_at?: string;
}

export const saveConversion = async (record: ConversionRecord): Promise<number> => {
  const db = await getDb();
  const result = await db.run(
    `INSERT INTO conversions (
      source_lang, target_lang, source_code, target_code, 
      explanation, summary, accuracy_score, confidence_score, complexity_score, warnings
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      record.source_lang,
      record.target_lang,
      record.source_code,
      record.target_code,
      record.explanation,
      record.summary,
      record.accuracy_score,
      record.confidence_score,
      record.complexity_score,
      record.warnings
    ]
  );
  return result.lastID!;
};

export const getConversions = async (limit = 50): Promise<ConversionRecord[]> => {
  const db = await getDb();
  return db.all<ConversionRecord[]>(
    'SELECT * FROM conversions ORDER BY created_at DESC LIMIT ?',
    [limit]
  );
};

export const deleteConversion = async (id: number): Promise<void> => {
  const db = await getDb();
  await db.run('DELETE FROM conversions WHERE id = ?', [id]);
};

export const toggleFavorite = async (id: number): Promise<boolean> => {
  const db = await getDb();
  const record = await db.get<{ is_favorite: number }>('SELECT is_favorite FROM conversions WHERE id = ?', [id]);
  if (!record) throw new Error('Conversion record not found');
  
  const newVal = record.is_favorite ? 0 : 1;
  await db.run('UPDATE conversions SET is_favorite = ? WHERE id = ?', [newVal, id]);
  return newVal === 1;
};

export const saveSetting = async (key: string, value: string): Promise<void> => {
  const db = await getDb();
  await db.run(
    'INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)',
    [key, value]
  );
};

export const getSetting = async (key: string): Promise<string | null> => {
  const db = await getDb();
  const row = await db.get<{ value: string }>('SELECT value FROM settings WHERE key = ?', [key]);
  return row ? row.value : null;
};
