import React, { useRef } from 'react';
import Editor from '@monaco-editor/react';
import { Upload, Copy, Clipboard, Check } from 'lucide-react';

interface EditorPanelProps {
  value: string;
  onChange: (value: string) => void;
  language: string;
  readOnly?: boolean;
  title: string;
  theme: string;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({
  value,
  onChange,
  language,
  readOnly = false,
  title,
  theme,
}) => {
  const [copied, setCopied] = React.useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Map user-friendly language names to Monaco Editor languages
  const getMonacoLanguage = (lang: string) => {
    const l = lang.toLowerCase();
    if (l.includes('typescript')) return 'typescript';
    if (l.includes('javascript')) return 'javascript';
    if (l.includes('python')) return 'python';
    if (l.includes('java')) return 'java';
    if (l.includes('c#') || l.includes('csharp')) return 'csharp';
    return 'plaintext';
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handlePaste = async () => {
    if (readOnly) return;
    try {
      const text = await navigator.clipboard.readText();
      onChange(text);
    } catch (err) {
      console.error('Failed to paste text: ', err);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      onChange(text);
    };
    reader.readAsText(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (readOnly) return;
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        onChange(text);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div 
      className="flex flex-col h-full rounded-xl overflow-hidden border border-slate-800 bg-slate-900/40 backdrop-blur-sm"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {/* Panel Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-slate-800">
        <span className="text-sm font-semibold text-slate-300">{title}</span>
        
        <div className="flex items-center gap-2">
          {!readOnly && (
            <>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-1.5 rounded text-slate-400 hover:text-indigo-400 hover:bg-slate-800 transition"
                title="Upload File"
              >
                <Upload size={16} />
              </button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept=".java,.py,.cs,.txt"
                className="hidden"
              />
              <button
                onClick={handlePaste}
                className="p-1.5 rounded text-slate-400 hover:text-indigo-400 hover:bg-slate-800 transition"
                title="Paste Clipboard"
              >
                <Clipboard size={16} />
              </button>
            </>
          )}

          <button
            onClick={handleCopy}
            className="p-1.5 rounded text-slate-400 hover:text-indigo-400 hover:bg-slate-800 transition flex items-center gap-1"
            title="Copy Code"
          >
            {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
          </button>
        </div>
      </div>

      {/* Monaco Editor Container */}
      <div className="flex-1 min-h-[300px] relative">
        <Editor
          height="100%"
          language={getMonacoLanguage(language)}
          theme={theme === 'dark' ? 'vs-dark' : 'light'}
          value={value}
          onChange={(val) => onChange(val || '')}
          options={{
            readOnly,
            minimap: { enabled: false },
            fontSize: 14,
            lineHeight: 22,
            fontFamily: "'Fira Code', 'Courier New', Courier, monospace",
            wordWrap: 'on',
            automaticLayout: true,
            scrollBeyondLastLine: false,
            padding: { top: 12, bottom: 12 }
          }}
        />
        {!readOnly && !value && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-slate-500 text-sm gap-2">
            <Upload size={32} className="opacity-40 animate-bounce" />
            <p>Paste Selenium code here, or drag & drop a file</p>
          </div>
        )}
      </div>
    </div>
  );
};
export default EditorPanel;
