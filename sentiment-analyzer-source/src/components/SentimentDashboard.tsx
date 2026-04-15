import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

interface SentimentDashboardProps {
  history: { sentiment: "positive" | "negative" | "neutral" }[];
}

const SENTIMENT_COLORS = {
  positive: "hsl(142, 71%, 45%)",
  negative: "hsl(0, 84%, 60%)",
  neutral: "hsl(45, 93%, 47%)",
};

const SENTIMENT_EMOJI = { positive: "😊", negative: "😡", neutral: "😐" };

const SentimentDashboard = ({ history }: SentimentDashboardProps) => {
  const counts = history.reduce(
    (acc, item) => {
      acc[item.sentiment]++;
      return acc;
    },
    { positive: 0, negative: 0, neutral: 0 } as Record<string, number>,
  );

  const data = Object.entries(counts)
    .filter(([, value]) => value > 0)
    .map(([name, value]) => ({ name, value }));

  const total = history.length;

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm animate-slide-up">
      <h2 className="text-sm font-semibold text-muted-foreground mb-4">Sentiment Distribution</h2>
      <div className="flex items-center gap-6">
        <div className="w-40 h-40 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={35}
                outerRadius={65}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={SENTIMENT_COLORS[entry.name as keyof typeof SENTIMENT_COLORS]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number, name: string) => [
                  `${value} (${Math.round((value / total) * 100)}%)`,
                  `${SENTIMENT_EMOJI[name as keyof typeof SENTIMENT_EMOJI]} ${name.charAt(0).toUpperCase() + name.slice(1)}`,
                ]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid hsl(var(--border))",
                  background: "hsl(var(--card))",
                  color: "hsl(var(--foreground))",
                  fontSize: "13px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-col gap-2.5">
          {(["positive", "negative", "neutral"] as const).map((s) => (
            <div key={s} className="flex items-center gap-2.5">
              <div
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: SENTIMENT_COLORS[s] }}
              />
              <span className="text-sm text-foreground capitalize">
                {SENTIMENT_EMOJI[s]} {s}
              </span>
              <span className="text-sm font-semibold text-foreground ml-auto tabular-nums">
                {counts[s]}
              </span>
              <span className="text-xs text-muted-foreground w-10 text-right tabular-nums">
                {total ? Math.round((counts[s] / total) * 100) : 0}%
              </span>
            </div>
          ))}
          <div className="text-xs text-muted-foreground mt-1 pt-2 border-t border-border/50">
            Total: {total} analyses
          </div>
        </div>
      </div>
    </div>
  );
};

export default SentimentDashboard;
