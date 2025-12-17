import { MoodOption } from '../types';
import { Smile, Sparkles, Cloud, Meh } from 'lucide-react';

interface MoodSelectorProps {
  selectedMood: MoodOption | null;
  onMoodSelect: (mood: MoodOption) => void;
  disabled?: boolean;
}

const moodOptions: { value: MoodOption; icon: React.ComponentType<{ className?: string }>; selectedBg: string; unselectedBg: string }[] = [
  { value: 'Happy', icon: Smile, selectedBg: 'bg-aura-yellow', unselectedBg: 'bg-dark-card' },
  { value: 'Festive', icon: Sparkles, selectedBg: 'bg-aura-yellow', unselectedBg: 'bg-dark-card' },
  { value: 'Stressed', icon: Cloud, selectedBg: 'bg-blue-500', unselectedBg: 'bg-dark-card' },
  { value: 'Neutral', icon: Meh, selectedBg: 'bg-gray-500', unselectedBg: 'bg-dark-card' },
];

export default function MoodSelector({ selectedMood, onMoodSelect, disabled }: MoodSelectorProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-dark-text">How are you feeling today?</h3>
      <div className="flex flex-wrap gap-3">
        {moodOptions.map(({ value, icon: Icon, selectedBg, unselectedBg }) => {
          const isSelected = selectedMood === value;
          return (
            <button
              key={value}
              onClick={() => !disabled && onMoodSelect(value)}
              disabled={disabled}
              className={`
                flex items-center gap-2.5 px-5 py-3 rounded-full font-medium
                transition-all duration-200
                ${isSelected 
                  ? `${selectedBg} text-black shadow-lg scale-105 border-2 border-transparent` 
                  : 'bg-dark-card text-dark-text border-2 border-dark-border hover:border-dark-text/30 hover:bg-dark-cardHover'
                }
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              <Icon className="w-5 h-5" />
              <span>{value}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
