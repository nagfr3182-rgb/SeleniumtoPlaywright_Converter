import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { HistorySidebar } from './components/HistorySidebar';
import type { HistoryItem } from './components/HistorySidebar';
import { EditorPanel } from './components/EditorPanel';
import { MetricsPanel } from './components/MetricsPanel';
import { 
  Code2, 
  Settings, 
  Moon, 
  Sun, 
  Sparkles, 
  Columns, 
  Rows, 
  Download, 
  History,
  X,
  FileCheck2
} from 'lucide-react';

export const App: React.FC = () => {
  // Theme state
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Input states
  const [sourceCode, setSourceCode] = useState<string>(`// Write or upload your Selenium code here
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;

public class SeleniumTest {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();
        try {
            driver.get("https://example.com");
            
            WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
            WebElement element = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("submit-btn")));
            
            element.click();
            System.out.println("Page Title: " + driver.getTitle());
        } finally {
            driver.quit();
        }
    }
}`);
  const [sourceLang, setSourceLang] = useState<string>('Selenium Java');
  const [targetLang, setTargetLang] = useState<string>('Playwright TypeScript');

  // Output states
  const [targetCode, setTargetCode] = useState<string>('');
  const [explanation, setExplanation] = useState<string>('');
  const [summary, setSummary] = useState<string>('');
  const [accuracy, setAccuracy] = useState<number>(0);
  const [confidence, setConfidence] = useState<number>(0);
  const [complexity, setComplexity] = useState<number>(0);
  const [warnings, setWarnings] = useState<string[]>([]);

  // UI state
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState<boolean>(true);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [splitDirection, setSplitDirection] = useState<'horizontal' | 'vertical'>('horizontal');
  const [apiKey, setApiKey] = useState<string>('');
  const [activeHistoryId, setActiveHistoryId] = useState<number | undefined>(undefined);

  // History list state
  const [historyList, setHistoryList] = useState<HistoryItem[]>([]);

  // Apply Theme class
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Load Settings and History on mount
  useEffect(() => {
    fetchHistory();
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const storedKey = localStorage.getItem('GEMINI_API_KEY');
      if (storedKey) {
        setApiKey(storedKey);
      } else {
        const response = await axios.get('/api/settings/gemini_api_key');
        if (response.data?.value) {
          setApiKey(response.data.value);
        }
      }
    } catch (err) {
      console.log('No stored database API key found, using local storage.', err);
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await axios.get<HistoryItem[]>('/api/history');
      setHistoryList(response.data);
    } catch (err) {
      console.error('Failed to fetch history:', err);
    }
  };

  const handleConvert = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post('/api/convert', {
        source_code: sourceCode,
        source_lang: sourceLang,
        target_lang: targetLang,
        api_key: apiKey || undefined
      });

      const data = response.data;
      setTargetCode(data.target_code);
      setExplanation(data.explanation);
      setSummary(data.summary);
      setAccuracy(data.accuracy_score);
      setConfidence(data.confidence_score);
      setComplexity(data.complexity_score);
      setWarnings(data.warnings || []);
      setActiveHistoryId(data.id);

      // Refresh list
      fetchHistory();
    } catch (err: any) {
      setError(err.response?.data?.error || err.message || 'Conversion failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveApiKey = async (key: string) => {
    setApiKey(key);
    localStorage.setItem('GEMINI_API_KEY', key);
    try {
      await axios.post('/api/settings', { key: 'gemini_api_key', value: key });
    } catch (err) {
      console.error('Failed to sync settings to server db:', err);
    }
    setShowSettings(false);
  };

  const handleSelectHistory = (item: HistoryItem) => {
    setSourceCode(item.source_code);
    setTargetCode(item.target_code);
    setSourceLang(item.source_lang);
    setTargetLang(item.target_lang);
    setExplanation(item.explanation);
    setSummary(item.summary);
    setAccuracy(item.accuracy_score);
    setConfidence(item.confidence_score);
    setComplexity(item.complexity_score);
    setWarnings(JSON.parse(JSON.stringify(item.warnings || [])));
    setActiveHistoryId(item.id);
  };

  const handleDeleteHistory = async (id: number) => {
    try {
      await axios.delete(`/api/history/${id}`);
      if (activeHistoryId === id) {
        setActiveHistoryId(undefined);
      }
      fetchHistory();
    } catch (err) {
      console.error('Failed to delete record:', err);
    }
  };

  const handleToggleFavorite = async (id: number) => {
    try {
      await axios.post(`/api/history/${id}/favorite`);
      fetchHistory();
    } catch (err) {
      console.error('Failed to toggle bookmark:', err);
    }
  };

  const handleDownload = () => {
    if (!targetCode) return;
    const isPython = targetLang.toLowerCase().includes('python');
    const isTS = targetLang.toLowerCase().includes('typescript');
    const extension = isPython ? '.py' : isTS ? '.ts' : '.js';
    const blob = new Blob([targetCode], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `PlaywrightTest${extension}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleFormatCode = async () => {
    if (!targetCode) return;
    // Simple front-end beautifier/formatter to clean up code layouts
    const lines = targetCode.split('\n');
    let indent = 0;
    const formatted = lines.map(line => {
      let trimmed = line.trim();
      if (trimmed.startsWith('}') || trimmed.startsWith(']')) indent = Math.max(0, indent - 1);
      const result = '  '.repeat(indent) + trimmed;
      if (trimmed.endsWith('{') || trimmed.endsWith('[')) indent++;
      return result;
    }).join('\n');
    setTargetCode(formatted);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 dark:bg-slate-950 transition-colors">
      {/* Header bar */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-900 bg-slate-900/60 backdrop-blur-md sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/25 text-indigo-400">
            <Code2 size={24} />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-indigo-200 via-slate-100 to-indigo-200 bg-clip-text text-transparent">
              Selenium to Playwright
            </h1>
            <p className="text-2xs text-slate-400 font-medium">AI-Powered Migration Workspace</p>
          </div>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className={`p-2 rounded-lg border text-slate-400 hover:text-indigo-400 transition ${
              showHistory ? 'bg-indigo-950/20 border-indigo-500/20 text-indigo-400' : 'bg-slate-900/40 border-slate-800'
            }`}
            title="Toggle History"
          >
            <History size={18} />
          </button>
          
          <button
            onClick={() => setShowSettings(!showSettings)}
            className={`p-2 rounded-lg border text-slate-400 hover:text-indigo-400 transition ${
              showSettings ? 'bg-indigo-950/20 border-indigo-500/20 text-indigo-400' : 'bg-slate-900/40 border-slate-800'
            }`}
            title="Settings"
          >
            <Settings size={18} />
          </button>

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg border border-slate-800 bg-slate-900/40 text-slate-400 hover:text-indigo-400 transition"
            title="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      {/* Main Workspace layout */}
      <main className="flex-1 flex overflow-hidden">
        {/* Settings Modal SideDrawer */}
        {showSettings && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex justify-end">
            <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 h-full p-6 flex flex-col justify-between shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <Settings size={20} className="text-indigo-400" />
                    Configuration & API Settings
                  </h2>
                  <button 
                    onClick={() => setShowSettings(false)}
                    className="p-1 rounded bg-slate-800 text-slate-400 hover:text-slate-200 transition"
                  >
                    <X size={18} />
                  </button>
                </div>
                <hr className="border-slate-800" />
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                      Gemini API Key
                    </label>
                    <input
                      type="password"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder="Enter your GEMINI_API_KEY..."
                      className="w-full px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 focus:outline-none focus:border-indigo-500 text-sm font-mono text-indigo-300"
                    />
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      If left blank, the application will use the `GEMINI_API_KEY` defined in the server's `.env` file, or fallback to a simplified rule-based translator.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowSettings(false)}
                  className="flex-1 py-2.5 rounded-lg border border-slate-800 bg-slate-900/60 hover:bg-slate-800 text-sm font-semibold transition"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleSaveApiKey(apiKey)}
                  className="flex-1 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/20 transition"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* History Sidebar */}
        {showHistory && (
          <div className="w-80 shrink-0 border-r border-slate-900 p-4 hidden lg:block">
            <HistorySidebar
              history={historyList}
              onSelect={handleSelectHistory}
              onDelete={handleDeleteHistory}
              onToggleFavorite={handleToggleFavorite}
              activeId={activeHistoryId}
            />
          </div>
        )}

        {/* Center Panel (Editors and Metrics) */}
        <div className="flex-1 flex flex-col overflow-y-auto p-6 space-y-6">
          {/* Controls toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-slate-900 bg-slate-900/40 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              {/* Source Lang dropdown */}
              <div className="flex flex-col gap-1">
                <span className="text-3xs uppercase font-semibold text-slate-500 tracking-wider">Source Language</span>
                <select
                  value={sourceLang}
                  onChange={(e) => setSourceLang(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-slate-200 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500"
                >
                  <option>Selenium Java</option>
                  <option>Selenium Python</option>
                  <option>Selenium C#</option>
                </select>
              </div>

              {/* Target Lang dropdown */}
              <div className="flex flex-col gap-1">
                <span className="text-3xs uppercase font-semibold text-slate-500 tracking-wider">Target Language</span>
                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-slate-200 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500"
                >
                  <option>Playwright TypeScript</option>
                  <option>Playwright JavaScript</option>
                  <option>Playwright Python</option>
                </select>
              </div>
            </div>

            {/* Middle Controls (Convert button and editor orientation) */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSplitDirection(splitDirection === 'horizontal' ? 'vertical' : 'horizontal')}
                className="p-2 rounded-lg border border-slate-800 bg-slate-900/40 text-slate-400 hover:text-indigo-400 transition"
                title={splitDirection === 'horizontal' ? 'Stack Vertically' : 'Split Horizontally'}
              >
                {splitDirection === 'horizontal' ? <Columns size={16} /> : <Rows size={16} />}
              </button>

              <button
                onClick={handleConvert}
                disabled={loading}
                className="px-5 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-indigo-500 text-white hover:from-indigo-500 hover:to-indigo-400 disabled:opacity-50 text-sm font-semibold flex items-center gap-2 shadow-lg shadow-indigo-600/25 transition-all duration-300 transform active:scale-98"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Converting...
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    Convert Code
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="p-4 rounded-xl border border-red-500/20 bg-red-950/20 text-red-400 text-sm flex items-center justify-between">
              <span>{error}</span>
              <button onClick={() => setError(null)} className="p-1 hover:bg-red-900/30 rounded">
                <X size={14} />
              </button>
            </div>
          )}

          {/* Code Editors Area */}
          <div 
            className={`grid gap-6 ${
              splitDirection === 'horizontal' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {/* Source Editor */}
            <div className="h-[480px]">
              <EditorPanel
                title={`${sourceLang} Code`}
                language={sourceLang}
                value={sourceCode}
                onChange={setSourceCode}
                theme={theme}
              />
            </div>

            {/* Target Editor */}
            <div className="h-[480px] flex flex-col relative">
              <EditorPanel
                title={`${targetLang} Output`}
                language={targetLang}
                value={targetCode}
                onChange={setTargetCode}
                readOnly={true}
                theme={theme}
              />
              
              {/* Overlay controls for output */}
              {targetCode && (
                <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-slate-900/80 border border-slate-800 rounded-lg p-1.5 shadow-lg backdrop-blur">
                  <button
                    onClick={handleFormatCode}
                    className="px-2.5 py-1 text-2xs font-semibold text-slate-300 hover:text-indigo-400 hover:bg-slate-800 rounded transition"
                  >
                    Format
                  </button>
                  <button
                    onClick={handleDownload}
                    className="p-1 rounded text-slate-400 hover:text-indigo-400 hover:bg-slate-800 transition flex items-center gap-1"
                    title="Download File"
                  >
                    <Download size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* AI conversion insights & detailed metrics */}
          {targetCode && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-3">
                <h3 className="text-base font-bold text-slate-200 flex items-center gap-2">
                  <FileCheck2 size={18} className="text-emerald-400" />
                  Conversion Analysis & Details
                </h3>
              </div>
              <div className="lg:col-span-3">
                <MetricsPanel
                  accuracy={accuracy}
                  confidence={confidence}
                  complexity={complexity}
                  warnings={warnings}
                  explanation={explanation}
                  summary={summary}
                />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
export default App;
