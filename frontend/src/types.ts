// Backend API Types
export type UrgencyLevel = 'low' | 'medium' | 'high';
export type Channel = 'online' | 'in_store';
export type Mood = 'excited' | 'neutral' | 'frustrated';

export interface RecommendationItem {
  sku: string;
  name: string;
  price: number;
  in_stock: boolean;
}

export interface ProactiveMetadata {
  proactive: boolean;
  priority: UrgencyLevel;
  channel: Channel;
}

export interface ProactiveResponse {
  message: string;
  mood: Mood;
  urgency: UrgencyLevel;
  recommendations: RecommendationItem[];
  trigger_reasons: string[];
  metadata: ProactiveMetadata;
}

export interface ProactiveRequest {
  user_id: string;
  channel: Channel | null;
  mood_hint: string | null;
}

// UI Types
export type MoodOption = 'Happy' | 'Festive' | 'Stressed' | 'Neutral';
export type AppState = 'initial' | 'loading' | 'success' | 'error';

