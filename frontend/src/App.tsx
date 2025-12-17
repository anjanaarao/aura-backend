import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { AppState, MoodOption, ProactiveResponse, ProactiveRequest, RecommendationItem } from './types';
import MoodSelector from './components/MoodSelector';
import ChatBubble from './components/ChatBubble';
import RecommendationCard from './components/RecommendationCard';

const API_URL = 'http://localhost:8000/api/proactive-message';

function App() {
  const [state, setState] = useState<AppState>('initial');
  const [selectedMood, setSelectedMood] = useState<MoodOption | null>(null);
  const [response, setResponse] = useState<ProactiveResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const mapMoodToHint = (mood: MoodOption): string | null => {
    const moodMap: Record<MoodOption, string> = {
      'Happy': 'excited',
      'Festive': 'excited',
      'Stressed': 'frustrated',
      'Neutral': 'neutral',
    };
    return moodMap[mood];
  };

  const handleStartSession = async () => {
    if (!selectedMood) return;

    setState('loading');
    setError(null);

    const requestBody: ProactiveRequest = {
      user_id: 'demo-user-123',
      channel: 'online',
      mood_hint: mapMoodToHint(selectedMood),
    };

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data: ProactiveResponse = await res.json();
      setResponse(data);
      setState('success');
    } catch (err) {
      console.error('API Error:', err);
      setError('Unable to reach AURA backend. Make sure FastAPI is running on http://localhost:8000');
      setState('error');
    }
  };

  const handleAddToCart = (item: RecommendationItem) => {
    console.log('Add to cart:', item);
    // Implement cart logic here
    alert(`${item.name} added to cart!`);
  };

  const handleViewDetails = (item: RecommendationItem) => {
    console.log('View details:', item);
    // Implement details view logic here
    alert(`Viewing details for ${item.name}`);
  };

  const handleReset = () => {
    setState('initial');
    setSelectedMood(null);
    setResponse(null);
    setError(null);
  };

  return (
    <div className="min-h-screen gradient-dark py-12 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <header className="text-center space-y-3 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="flex gap-1">
              <Sparkles className="w-6 h-6 text-aura-yellow" />
              <Sparkles className="w-6 h-6 text-aura-yellow" />
              <Sparkles className="w-6 h-6 text-aura-yellow" />
            </div>
          </div>
          <h1 className="text-6xl font-bold text-dark-text uppercase tracking-tight">AURA</h1>
          <p className="text-xl text-dark-textMuted uppercase tracking-widest font-light">Your Proactive Fashion Concierge</p>
        </header>

        {/* Initial State */}
        {state === 'initial' && (
          <div className="space-y-8 animate-fade-in">
            {/* Feature Card */}
            <div className="bg-dark-card rounded-2xl p-8 shadow-premium border border-dark-border">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Sparkles className="w-6 h-6 text-aura-yellow mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-dark-text text-lg mb-1">Emotion-Aware Styling</h3>
                    <p className="text-sm text-dark-textMuted">AI that understands how you feel and adapts recommendations</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Sparkles className="w-6 h-6 text-aura-yellow mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-dark-text text-lg mb-1">Proactive Concierge</h3>
                    <p className="text-sm text-dark-textMuted">AURA initiates conversations with personalized insights</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Sparkles className="w-6 h-6 text-aura-yellow mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-dark-text text-lg mb-1">Smart Offers</h3>
                    <p className="text-sm text-dark-textMuted">Never miss exclusive deals and expiring coupons</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mood Selector Card */}
            <div className="bg-dark-card rounded-2xl p-8 shadow-premium border border-dark-border">
              <MoodSelector
                selectedMood={selectedMood}
                onMoodSelect={setSelectedMood}
              />
            </div>

            {/* Primary CTA */}
            <div className="flex justify-center">
              <button
                onClick={handleStartSession}
                disabled={!selectedMood}
                className={`
                  flex items-center gap-3 px-10 py-4 rounded-xl font-bold text-lg
                  transition-all duration-200 shadow-premium
                  ${selectedMood
                    ? 'bg-aura-yellow hover:bg-aura-yellowDark text-black hover:shadow-premium-lg transform hover:scale-105'
                    : 'bg-dark-cardHover text-dark-textMuted cursor-not-allowed border border-dark-border'
                  }
                `}
              >
                <Sparkles className="w-5 h-5" />
                Start My Session
              </button>
            </div>
          </div>
        )}

        {/* Loading State */}
        {state === 'loading' && (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-dark-card rounded-2xl p-8 shadow-premium border border-dark-border">
              <MoodSelector
                selectedMood={selectedMood}
                onMoodSelect={() => {}}
                disabled={true}
              />
            </div>
            <div className="flex justify-center">
              <button
                disabled
                className="flex items-center gap-3 px-10 py-4 rounded-xl font-bold text-lg bg-dark-cardHover text-dark-textMuted cursor-not-allowed border border-dark-border"
              >
                <Loader2 className="w-5 h-5 animate-spin" />
                AURA is preparing...
              </button>
            </div>
          </div>
        )}

        {/* Success State */}
        {state === 'success' && response && (
          <div className="space-y-8 animate-fade-in">
            <ChatBubble response={response} />

            {/* Recommended For You Section */}
            {response.recommendations.length > 0 && (
              <div className="bg-dark-card rounded-2xl p-8 shadow-premium border border-dark-border">
                <h3 className="text-3xl font-bold text-dark-text mb-6">Recommended For You</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {response.recommendations.map((item) => (
                    <RecommendationCard
                      key={item.sku}
                      item={item}
                      onAddToCart={handleAddToCart}
                      onViewDetails={handleViewDetails}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Reset Button */}
            <div className="flex justify-center pt-4">
              <button
                onClick={handleReset}
                className="px-8 py-3 rounded-lg font-semibold bg-dark-card text-dark-text border border-dark-border hover:bg-dark-cardHover hover:border-dark-text/30 transition-all duration-200"
              >
                Start New Session
              </button>
            </div>
          </div>
        )}

        {/* Error State */}
        {state === 'error' && (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-dark-card rounded-2xl p-8 shadow-premium border-2 border-red-500/40">
              <h3 className="text-2xl font-bold text-red-400 mb-3">Connection Error</h3>
              <p className="text-dark-textMuted">{error}</p>
            </div>
            <div className="flex justify-center">
              <button
                onClick={handleReset}
                className="px-8 py-3 rounded-lg font-semibold bg-dark-card text-dark-text border border-dark-border hover:bg-dark-cardHover hover:border-dark-text/30 transition-all duration-200"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center text-xs text-dark-textMuted uppercase tracking-widest pt-8">
          <p>Powered by Multi-Agent AI Orchestration</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
