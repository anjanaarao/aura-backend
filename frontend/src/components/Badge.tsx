import { UrgencyLevel, Channel, Mood } from '../types';
import { Smile, AlertCircle, Zap, Globe } from 'lucide-react';

interface BadgeProps {
  label: string;
  value: string;
  type: 'mood' | 'urgency' | 'priority' | 'channel';
}

const getBadgeConfig = (type: BadgeProps['type'], value: string) => {
  switch (type) {
    case 'mood':
      const mood = value as Mood;
      if (mood === 'excited') {
        return { 
          bg: 'bg-aura-yellow/20', 
          text: 'text-aura-yellow', 
          border: 'border-aura-yellow/40',
          icon: Smile 
        };
      }
      if (mood === 'frustrated') {
        return { 
          bg: 'bg-blue-500/20', 
          text: 'text-blue-400', 
          border: 'border-blue-500/40',
          icon: AlertCircle 
        };
      }
      return { 
        bg: 'bg-gray-500/20', 
        text: 'text-gray-400', 
        border: 'border-gray-500/40',
        icon: Smile 
      };
    
    case 'urgency':
    case 'priority':
      const urgency = value as UrgencyLevel;
      if (urgency === 'high') {
        return { 
          bg: 'bg-red-500/20', 
          text: 'text-red-400', 
          border: 'border-red-500/40',
          icon: AlertCircle 
        };
      }
      if (urgency === 'medium') {
        return { 
          bg: 'bg-orange-500/20', 
          text: 'text-orange-400', 
          border: 'border-orange-500/40',
          icon: Zap 
        };
      }
      return { 
        bg: 'bg-green-500/20', 
        text: 'text-green-400', 
        border: 'border-green-500/40',
        icon: Zap 
      };
    
    case 'channel':
      const channel = value as Channel;
      if (channel === 'online') {
        return { 
          bg: 'bg-purple-500/20', 
          text: 'text-purple-400', 
          border: 'border-purple-500/40',
          icon: Globe 
        };
      }
      return { 
        bg: 'bg-indigo-500/20', 
        text: 'text-indigo-400', 
        border: 'border-indigo-500/40',
        icon: Globe 
      };
    
    default:
      return { 
        bg: 'bg-gray-500/20', 
        text: 'text-gray-400', 
        border: 'border-gray-500/40',
        icon: Zap 
      };
  }
};

export default function Badge({ label, value, type }: BadgeProps) {
  const config = getBadgeConfig(type, value);
  const Icon = config.icon;
  
  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${config.bg} ${config.text} ${config.border} text-sm font-medium`}>
      <Icon className="w-4 h-4" />
      <span className="font-semibold uppercase text-xs tracking-wide">{label}:</span>
      <span className="capitalize font-medium">{value}</span>
    </div>
  );
}
