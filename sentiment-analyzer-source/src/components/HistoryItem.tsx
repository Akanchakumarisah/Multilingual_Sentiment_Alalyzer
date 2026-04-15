interface HistoryItemProps {
  text: string;
  sentiment: "positive" | "negative" | "neutral";
  language: string;
  onClick: () => void;
}

const emojiMap = { positive: "😊", negative: "😡", neutral: "😐" };

const HistoryItem = ({ text, sentiment, language, onClick }: HistoryItemProps) => (
  <button
    onClick={onClick}
    className="w-full text-left rounded-xl border border-border bg-card p-3 transition-all hover:border-primary/30 hover:shadow-sm"
  >
    <div className="flex items-center justify-between">
      <p className="text-sm text-foreground truncate max-w-[200px]">"{text}"</p>
      <span className="text-lg">{emojiMap[sentiment]}</span>
    </div>
    <p className="text-xs text-muted-foreground mt-1">{language}</p>
  </button>
);

export default HistoryItem;
