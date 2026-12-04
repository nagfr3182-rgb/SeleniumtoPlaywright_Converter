import React from 'react';
import { Star, Trash2, Clock, ArrowRight } from 'lucide-react';

export interface HistoryItem {
  id: number;
  source_lang: string;
  target_lang: string;
  source_code: string;
  target_code: string;
  explanation: string;
  summary: string;
  accuracy_score: number;
  confidence_score: number;
  complexity_score: number;
  warnings: string[];
  is_favorite: number;
  created_at: string;
}

interface HistorySidebarProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onDelete: (id: number) => void;
  onToggleFavorite: (id: number) => void;
  activeId?: number;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({
  history,
  onSelect,
  onDelete,
  onToggleFavorite,
  activeId,
}) => {
  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString(undefined, { 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between">
        <h3 className="font-semibold text-slate-200 flex items-center gap-2">
          <Clock size={18} className="text-indigo-400" />
          Conversion History
        </h3>
        <span className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-mono">
          {history.length}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {history.length === 0 ? (
          <div className="text-center py-8 text-slate-500 text-sm">
            No history yet. Start converting scripts!
          </div>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              className={`p-3 rounded-lg border text-left cursor-pointer transition relative group ${
                activeId === item.id
                  ? 'bg-indigo-950/40 border-indigo-500/50 shadow-md shadow-indigo-950/20'
                  : 'bg-slate-900/30 border-slate-800/80 hover:bg-slate-900/50 hover:border-slate-700'
              }`}
              onClick={() => onSelect(item)}
            >
              {/* Header inside item */}
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <span className="text-slate-300">{item.source_lang}</span>
                  <ArrowRight size={10} className="text-slate-500" />
                  <span className="text-indigo-400">{item.target_lang}</span>
                </div>
                
                {/* Actions overlay */}
                <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100 transition">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(item.id);
                    }}
                    className={`p-1 rounded hover:bg-slate-800 transition ${
                      item.is_favorite ? 'text-amber-400' : 'text-slate-500 hover:text-amber-400'
                    }`}
                    title={item.is_favorite ? "Remove Bookmark" : "Bookmark"}
                  >
                    <Star size={14} fill={item.is_favorite ? "currentColor" : "none"} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(item.id);
                    }}
                    className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-slate-800 transition"
                    title="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              {/* Summary and Date */}
              <p className="text-sm text-slate-300 line-clamp-1 mb-2 font-medium">
                {item.summary || "Converted script"}
              </p>

              <div className="flex justify-between items-center text-2xs font-mono text-slate-500">
                <span>{formatDate(item.created_at)}</span>
                {item.accuracy_score && (
                  <span className="text-emerald-400 bg-emerald-950/30 px-1.5 py-0.5 rounded">
                    {(item.accuracy_score * 100).toFixed(0)}% Acc
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
export default HistorySidebar;
