interface LanguageBadgeProps {
  flag: string;
  name: string;
  example: string;
  onClick: (text: string) => void;
}

const LanguageBadge = ({ flag, name, example, onClick }: LanguageBadgeProps) => (
  <button
    onClick={() => onClick(example)}
    className="group flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm transition-all hover:border-primary/40 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
  >
    <span className="text-lg">{flag}</span>
    <span className="text-muted-foreground group-hover:text-foreground transition-colors">{name}</span>
  </button>
);

export default LanguageBadge;
