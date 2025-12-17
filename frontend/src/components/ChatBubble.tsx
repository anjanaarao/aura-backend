import { ProactiveResponse } from '../types';
import Badge from './Badge';
import { Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface ChatBubbleProps {
  response: ProactiveResponse;
}

export default function ChatBubble({ response }: ChatBubbleProps) {
  const [showReasons, setShowReasons] = useState(false);
  
  const getUrgencyBadgeColor = (urgency: string) => {
    if (urgency === 'high') return 'bg-red-500/20 text-red-400 border-red-500/40';
    if (urgency === 'medium') return 'bg-orange-500/20 text-orange-400 border-orange-500/40';
    return 'bg-green-500/20 text-green-400 border-green-500/40';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Main AURA Card */}
      <div className="bg-dark-card rounded-2xl p-8 shadow-premium border border-dark-border">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-aura-yellow flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-6 h-6 text-black" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-dark-text">AURA</h2>
            <p className="text-sm text-dark-textMuted uppercase tracking-wide">Proactive Assistant</p>
          </div>
        </div>

        {/* Urgency Badge */}
        <div className="mb-6">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold uppercase tracking-wide ${getUrgencyBadgeColor(response.urgency)}`}>
            <span>!</span>
            <span>{response.urgency} Urgency</span>
          </div>
        </div>

        {/* Message */}
        <div className="mb-6">
          <p className="text-xl text-dark-text leading-relaxed font-medium">{response.message}</p>
        </div>

        {/* Metadata Badges */}
        <div className="flex flex-wrap gap-3 mb-6">
          <Badge label="Mood" value={response.mood} type="mood" />
          <Badge label="Priority" value={response.metadata.priority} type="priority" />
          <Badge label="Channel" value={response.metadata.channel} type="channel" />
        </div>

        {/* Why AURA Spoke First - Collapsible */}
        {response.trigger_reasons.length > 0 && (
          <div className="border-t border-dark-border pt-6">
            <button
              onClick={() => setShowReasons(!showReasons)}
              className="flex items-center justify-between w-full text-left mb-4 group"
            >
              <h4 className="text-lg font-semibold text-dark-text group-hover:text-aura-yellow transition-colors">
                Why AURA Spoke First
              </h4>
              {showReasons ? (
                <ChevronUp className="w-5 h-5 text-dark-textMuted" />
              ) : (
                <ChevronDown className="w-5 h-5 text-dark-textMuted" />
              )}
            </button>
            
            {showReasons && (
              <div className="space-y-2 animate-fade-in">
                {response.trigger_reasons.map((reason, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2 text-dark-textMuted"
                  >
                    <span className="text-aura-yellow mt-1">•</span>
                    <span className="flex-1">{reason}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
