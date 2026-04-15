import { useState, useCallback } from "react";
import { Send, Sparkles, Loader2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import SentimentResult from "@/components/SentimentResult";
import LanguageBadge from "@/components/LanguageBadge";
import HistoryItem from "@/components/HistoryItem";
import SentimentDashboard from "@/components/SentimentDashboard";
import { toast } from "sonner";

interface SentimentData {
  sentiment: "positive" | "negative" | "neutral";
  confidence: number;
  language: string;
  explanation: string;
  text: string;
}

const languages = [
  { flag: "🇺🇸", name: "English", example: "I love this product so much!" },
  { flag: "🇮🇳", name: "Hindi", example: "यह बहुत अच्छा है, मुझे पसंद आया!" },
  { flag: "🇮🇳", name: "Punjabi", example: "ਇਹ ਬਹੁਤ ਵਧੀਆ ਹੈ!" },
  { flag: "🇳🇵", name: "Nepali", example: "यो राम्रो छैन, मलाई मन परेन।" },
];

const Index = () => {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SentimentData | null>(null);
  const [history, setHistory] = useState<SentimentData[]>([]);

  const analyze = useCallback(async (inputText?: string) => {
    const toAnalyze = (inputText || text).trim();
    if (!toAnalyze) {
      toast.error("Please enter some text to analyze");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke("analyze-sentiment", {
        body: { text: toAnalyze },
      });

      if (error) throw error;
      if (data.error) throw new Error(data.error);

      const sentimentData: SentimentData = { ...data, text: toAnalyze };
      setResult(sentimentData);
      setHistory((prev) => [sentimentData, ...prev.slice(0, 9)]);
    } catch (e: any) {
      console.error(e);
      toast.error(e.message || "Failed to analyze sentiment");
    } finally {
      setLoading(false);
    }
  }, [text]);

  const handleLanguageClick = (example: string) => {
    setText(example);
    analyze(example);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container max-w-3xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="gradient-instagram rounded-xl p-2">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Sentiment Analyzer</h1>
            <p className="text-xs text-muted-foreground">Multilingual AI-powered analysis</p>
          </div>
        </div>
      </header>

      <main className="container max-w-3xl mx-auto px-4 py-8 space-y-8">
        {/* Language badges */}
        <div>
          <p className="text-sm text-muted-foreground mb-3">Try a language — click to analyze instantly</p>
          <div className="flex flex-wrap gap-2">
            {languages.map((lang) => (
              <LanguageBadge key={lang.name} {...lang} onClick={handleLanguageClick} />
            ))}
          </div>
        </div>

        {/* Input area */}
        <div className="bg-card rounded-2xl border border-border p-4 shadow-sm">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste text in any language... 🌐"
            className="w-full min-h-[120px] bg-transparent text-foreground placeholder:text-muted-foreground resize-none outline-none text-base leading-relaxed"
            maxLength={2000}
            disabled={loading}
          />
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
            <span className="text-xs text-muted-foreground">{text.length}/2000</span>
            <div className="flex gap-2">
              {text && (
                <Button variant="ghost" size="sm" onClick={() => { setText(""); setResult(null); }}>
                  <RotateCcw className="w-4 h-4" />
                  Clear
                </Button>
              )}
              <Button
                variant="instagram"
                size="default"
                onClick={() => analyze()}
                disabled={loading || !text.trim()}
                className="rounded-xl px-6"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                {loading ? "Analyzing..." : "Analyze"}
              </Button>
            </div>
          </div>
        </div>

        {/* Result */}
        {result && (
          <SentimentResult
            sentiment={result.sentiment}
            confidence={result.confidence}
            language={result.language}
            explanation={result.explanation}
            text={result.text}
          />
        )}

        {/* Dashboard */}
        {history.length >= 2 && <SentimentDashboard history={history} />}

        {/* History */}
        {history.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground mb-3">Recent analyses</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {history.map((item, i) => (
                <HistoryItem
                  key={i}
                  text={item.text}
                  sentiment={item.sentiment}
                  language={item.language}
                  onClick={() => {
                    setText(item.text);
                    setResult(item);
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
