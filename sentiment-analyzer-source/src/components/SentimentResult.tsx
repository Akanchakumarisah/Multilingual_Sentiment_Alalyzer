import { Smile, Frown, Meh } from "lucide-react";

interface SentimentResultProps {
  sentiment: "positive" | "negative" | "neutral";
  confidence: number;
  language: string;
  explanation: string;
  text: string;
}

const sentimentConfig = {
  positive: {
    icon: Smile,
    label: "Positive",
    emoji: "😊",
    colorClass: "bg-positive text-positive-foreground",
    barClass: "bg-positive",
    bgClass: "bg-positive/10 border-positive/20",
  },
  negative: {
    icon: Frown,
    label: "Negative",
    emoji: "😡",
    colorClass: "bg-negative text-negative-foreground",
    barClass: "bg-negative",
    bgClass: "bg-negative/10 border-negative/20",
  },
  neutral: {
    icon: Meh,
    label: "Neutral",
    emoji: "😐",
    colorClass: "bg-neutral text-neutral-foreground",
    barClass: "bg-neutral",
    bgClass: "bg-neutral/10 border-neutral/20",
  },
};

const SentimentResult = ({ sentiment, confidence, language, explanation, text }: SentimentResultProps) => {
  const config = sentimentConfig[sentiment];
  const Icon = config.icon;

  return (
    <div className={`animate-slide-up rounded-2xl border p-6 ${config.bgClass}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className={`rounded-full p-3 ${config.colorClass}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-foreground">{config.label}</span>
            <span className="text-2xl">{config.emoji}</span>
          </div>
          <span className="text-sm text-muted-foreground">Detected language: {language}</span>
        </div>
      </div>

      {/* Confidence bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-muted-foreground">Confidence</span>
          <span className="font-semibold text-foreground">{confidence}%</span>
        </div>
        <div className="h-2.5 rounded-full bg-muted overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-out ${config.barClass}`}
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed">{explanation}</p>

      <div className="mt-4 pt-4 border-t border-border/50">
        <p className="text-xs text-muted-foreground">Analyzed text:</p>
        <p className="text-sm text-foreground mt-1 italic">"{text}"</p>
      </div>
    </div>
  );
};

export default SentimentResult;
