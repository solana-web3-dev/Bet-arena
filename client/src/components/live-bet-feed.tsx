import { type Bet } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { TrendingUp } from "lucide-react";

interface LiveBetFeedProps {
  bets: Bet[];
}

export function LiveBetFeed({ bets }: LiveBetFeedProps) {
  const recentBets = [...bets].reverse().slice(0, 20);

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-racing font-bold text-foreground">
          Live Bet Feed
        </h3>
      </div>

      <ScrollArea className="h-64">
        <div className="space-y-2">
          {recentBets.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground text-sm">
              No bets yet. Be the first to place a bet!
            </div>
          ) : (
            recentBets.map((bet, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-muted/30 rounded-md hover-elevate"
                data-testid={`feed-bet-${index}`}
              >
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-xs font-bold text-primary">
                      {bet.userId.slice(-3).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      User {bet.userId.slice(-6)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(bet.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-foreground">
                    {bet.amount.toFixed(2)} SOL
                  </p>
                  <p className="text-xs text-muted-foreground">
                    on Car {bet.carNumber}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </Card>
  );
}
