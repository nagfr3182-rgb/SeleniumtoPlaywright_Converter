import { initDb, saveConversion, getConversions, toggleFavorite, saveSetting, getSetting, getDb } from './db';
import path from 'path';
import fs from 'fs';

describe('SQLite Database Operations', () => {
  beforeAll(async () => {
    // Set database to an in-memory database for testing
    process.env.DB_PATH = path.join(__dirname, 'test.db');
    await initDb();
  });

  afterAll(async () => {
    const db = await getDb();
    await db.close();
    
    // Clean up test file
    const dbPath = process.env.DB_PATH;
    if (dbPath && fs.existsSync(dbPath)) {
      fs.unlinkSync(dbPath);
    }
  });

  it('should initialize tables successfully', async () => {
    const db = await getDb();
    const tables = await db.all("SELECT name FROM sqlite_master WHERE type='table'");
    const tableNames = tables.map(t => t.name);
    expect(tableNames).toContain('conversions');
    expect(tableNames).toContain('settings');
  });

  it('should insert and retrieve a conversion record', async () => {
    const record = {
      source_lang: 'Selenium Java',
      target_lang: 'Playwright TypeScript',
      source_code: 'driver.get("http://example.com");',
      target_code: 'await page.goto("http://example.com");',
      explanation: 'Converted navigation',
      summary: 'Basic conversion',
      accuracy_score: 1.0,
      confidence_score: 0.9,
      complexity_score: 1
    };

    const id = await saveConversion(record);
    expect(id).toBeGreaterThan(0);

    const history = await getConversions();
    expect(history.length).toBeGreaterThan(0);
    expect(history[0].source_code).toBe(record.source_code);
    expect(history[0].is_favorite).toBe(0);
  });

  it('should toggle favorite status', async () => {
    const history = await getConversions();
    const id = history[0].id!;

    const status1 = await toggleFavorite(id);
    expect(status1).toBe(true);

    const status2 = await toggleFavorite(id);
    expect(status2).toBe(false);
  });

  it('should save and get settings', async () => {
    await saveSetting('theme', JSON.stringify('dark'));
    const val = await getSetting('theme');
    expect(val).toBe('"dark"');
  });
});
