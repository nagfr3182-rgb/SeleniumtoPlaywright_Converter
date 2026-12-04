import React from 'react';
import { ShieldCheck, AlertTriangle, Lightbulb, BarChart3, HelpCircle } from 'lucide-react';

interface MetricsPanelProps {
  accuracy: number;
  confidence: number;
  complexity: number;
  warnings: string[];
  explanation: string;
  summary: string;
}

// Lightweight, secure custom markdown renderer to avoid external package version incompatibilities
const SimpleMarkdown: React.FC<{ content: string }> = ({ content }) => {
  if (!content) return null;

  const lines = content.split('\n');

  return (
    <div className="space-y-3 text-sm leading-relaxed text-slate-300">
      {lines.map((line, idx) => {
        const trimmed = line.trim();

        // Headers
        if (trimmed.startsWith('###')) {
          return (
            <h4 key={idx} className="text-base font-bold text-slate-100 mt-4 mb-2 flex items-center gap-2">
              {trimmed.replace(/^###\s*/, '')}
            </h4>
          );
        }
        if (trimmed.startsWith('##')) {
          return (
            <h3 key={idx} className="text-lg font-bold text-indigo-400 mt-5 mb-2">
              {trimmed.replace(/^##\s*/, '')}
            </h3>
          );
        }

        // Bullet list items
        if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
          const text = trimmed.replace(/^[-*]\s*/, '');
          return (
            <ul key={idx} className="list-disc pl-5 space-y-1">
              <li className="text-slate-300">
                {renderInlineStyles(text)}
              </li>
            </ul>
          );
        }

        // Standard Paragraphs or Inline Code styling
        if (trimmed === '') return <div key={idx} className="h-2" />;

        return (
          <p key={idx} className="text-slate-300">
            {renderInlineStyles(trimmed)}
          </p>
        );
      })}
    </div>
  );
};

// Parse bold and inline code
const renderInlineStyles = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="text-slate-100 font-semibold">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i} className="px-1.5 py-0.5 rounded bg-slate-950/80 text-cyan-400 border border-slate-800 font-mono text-xs">{part.slice(1, -1)}</code>;
    }
    return part;
  });
};

export const MetricsPanel: React.FC<MetricsPanelProps> = ({
  accuracy,
  confidence,
  complexity,
  warnings,
  explanation,
  summary,
}) => {
  const getScoreColor = (score: number) => {
    if (score >= 0.8) return 'text-emerald-400 border-emerald-500/20 bg-emerald-950/20';
    if (score >= 0.5) return 'text-amber-400 border-amber-500/20 bg-amber-950/20';
    return 'text-red-400 border-red-500/20 bg-red-950/20';
  };

  const getComplexityColor = (level: number) => {
    if (level <= 3) return 'text-emerald-400 bg-emerald-950/20';
    if (level <= 7) return 'text-amber-400 bg-amber-950/20';
    return 'text-rose-400 bg-rose-950/20';
  };

  return (
    <div className="space-y-6">
      {/* Visual Metrics Gauges */}
      <div className="grid grid-cols-3 gap-4">
        {/* Accuracy Gauge */}
        <div className={`p-4 rounded-xl border flex flex-col items-center justify-center text-center ${getScoreColor(accuracy)}`}>
          <ShieldCheck size={24} className="mb-2" />
          <span className="text-2xs font-semibold uppercase tracking-wider opacity-60">Accuracy</span>
          <span className="text-2xl font-bold mt-1 font-mono">{(accuracy * 100).toFixed(0)}%</span>
        </div>

        {/* Confidence Gauge */}
        <div className={`p-4 rounded-xl border flex flex-col items-center justify-center text-center ${getScoreColor(confidence)}`}>
          <Lightbulb size={24} className="mb-2" />
          <span className="text-2xs font-semibold uppercase tracking-wider opacity-60">AI Confidence</span>
          <span className="text-2xl font-bold mt-1 font-mono">{(confidence * 100).toFixed(0)}%</span>
        </div>

        {/* Complexity Gauge */}
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 flex flex-col items-center justify-center text-center">
          <BarChart3 size={24} className="mb-2 text-indigo-400" />
          <span className="text-2xs font-semibold uppercase tracking-wider opacity-60">Complexity</span>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-2xl font-bold font-mono">{complexity}</span>
            <span className={`text-2xs px-1.5 py-0.5 rounded font-mono ${getComplexityColor(complexity)}`}>
              {complexity <= 3 ? 'Easy' : complexity <= 7 ? 'Medium' : 'Hard'}
            </span>
          </div>
        </div>
      </div>

      {/* Warnings & Alerts */}
      {warnings.length > 0 && (
        <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-950/10">
          <div className="flex items-center gap-2 text-amber-400 font-semibold mb-2 text-sm">
            <AlertTriangle size={16} />
            Conversion Warnings ({warnings.length})
          </div>
          <ul className="list-disc pl-5 space-y-1 text-xs text-amber-300/90 leading-relaxed">
            {warnings.map((warning, i) => (
              <li key={i}>{warning}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Conversion Summary */}
      <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/20 space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <HelpCircle size={14} className="text-indigo-400" />
          Summary
        </h4>
        <p className="text-sm text-slate-200 font-medium">{summary}</p>
      </div>

      {/* Structured Code Explanation */}
      <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          Detailed Explanation
        </h3>
        <hr className="border-slate-800/80" />
        <SimpleMarkdown content={explanation} />
      </div>
    </div>
  );
};
export default MetricsPanel;
