import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { 
  initDb, 
  saveConversion, 
  getConversions, 
  deleteConversion, 
  toggleFavorite,
  saveSetting,
  getSetting,
  ConversionRecord 
} from './db';
import { convertCode } from './converter';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security and utility middlewares
app.use(helmet({
  contentSecurityPolicy: false // Disable CSP for API responses
}));
app.use(cors());
app.use(express.json({ limit: '20mb' })); // Support files up to 20MB
app.use(morgan('dev'));

// Database Initialization
initDb().catch(err => {
  console.error('Failed to initialize SQLite Database:', err);
  process.exit(1);
});

// Routes

// 1. Conversion Route
app.post('/api/convert', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { source_code, source_lang, target_lang, api_key } = req.body;

    if (!source_code || !source_code.trim()) {
      res.status(400).json({ error: 'Source code cannot be empty.' });
      return;
    }
    if (!source_lang || !target_lang) {
      res.status(400).json({ error: 'Source and target languages are required.' });
      return;
    }

    // Perform translation
    const result = await convertCode(source_code, source_lang, target_lang, api_key);

    // Save to Database
    const conversionRecord: ConversionRecord = {
      source_lang,
      target_lang,
      source_code,
      target_code: result.target_code,
      explanation: result.explanation,
      summary: result.summary,
      accuracy_score: result.accuracy_score,
      confidence_score: result.confidence_score,
      complexity_score: result.complexity_score,
      warnings: JSON.stringify(result.warnings || [])
    };

    const id = await saveConversion(conversionRecord);
    
    res.status(200).json({
      id,
      ...result
    });
  } catch (error) {
    next(error);
  }
});

// 2. Fetch History Route
app.get('/api/history', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const history = await getConversions();
    const parsedHistory = history.map(item => {
      let warningsArr: string[] = [];
      try {
        if (item.warnings) {
          warningsArr = JSON.parse(item.warnings);
        }
      } catch (err) {
        console.error('Failed to parse warnings string:', err);
      }
      return {
        ...item,
        warnings: warningsArr
      };
    });
    res.status(200).json(parsedHistory);
  } catch (error) {
    next(error);
  }
});

// 3. Toggle Favorite Status
app.post('/api/history/:id/favorite', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: 'Invalid ID.' });
      return;
    }
    const isFavorite = await toggleFavorite(id);
    res.status(200).json({ is_favorite: isFavorite });
  } catch (error) {
    next(error);
  }
});

// 4. Delete History Record
app.delete('/api/history/:id', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: 'Invalid ID.' });
      return;
    }
    await deleteConversion(id);
    res.status(200).json({ message: 'Conversion record deleted successfully.' });
  } catch (error) {
    next(error);
  }
});

// 5. Settings Routes
app.post('/api/settings', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { key, value } = req.body;
    if (!key || value === undefined) {
      res.status(400).json({ error: 'Key and value are required.' });
      return;
    }
    await saveSetting(key, JSON.stringify(value));
    res.status(200).json({ message: 'Setting saved successfully.' });
  } catch (error) {
    next(error);
  }
});

app.get('/api/settings/:key', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const key = req.params.key;
    const value = await getSetting(key);
    if (value === null) {
      res.status(404).json({ error: 'Setting not found.' });
      return;
    }
    res.status(200).json({ key, value: JSON.parse(value) });
  } catch (error) {
    next(error);
  }
});

interface AppError {
  status?: number;
  message?: string;
}

// Global Error Handler
app.use((err: unknown, req: Request, res: Response, _next: NextFunction) => {
  console.error('Unhandled error:', err);
  const error = err as AppError;
  res.status(error.status || 500).json({
    error: error.message || 'Internal Server Error'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
