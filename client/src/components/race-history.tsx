import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { History } from "lucide-react";
import { type RaceResult } from "@shared/schema";

interface RaceHistoryProps {
  history: RaceResult[];
  userId: string;
}

export function RaceHistory({ history, userId }: RaceHistoryProps) {
  if (history.length === 0) return null;

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <History className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-racing font-bold text-foreground">
          Race History
        </h3>
        <Badge variant="secondary">{history.length} races</Badge>
      </div>

      <ScrollArea className="h-96">
        <div className="space-y-3">
          {history.map((race, index) => {
            const userBetsInRace = race.yourBets || [];
            const hasWinningBet = userBetsInRace.some(bet => bet.carNumber === race.winningCar);
            
            return (
              <div
                key={race.raceId || index}
                className="p-4 bg-muted/30 rounded-lg hover-elevate"
                data-testid={`history-race-${index}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">Race #{history.length - index}</Badge>
                    <span className="text-sm font-semibold text-foreground">
                      Winner: Car {race.winningCar}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-bold ${race.yourWinnings > 0 ? 'text-primary' : 'text-muted-foreground'}`}>
                      {race.yourWinnings > 0 ? '+' : ''}{race.yourWinnings.toFixed(2)} SOL
                    </p>
                  </div>
                </div>
                
                {userBetsInRace.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {userBetsInRace.map((bet, betIndex) => (
                      <Badge
                        key={betIndex}
                        variant={bet.carNumber === race.winningCar ? "default" : "secondary"}
                        data-testid={`history-bet-${index}-${betIndex}`}
                      >
                        Car {bet.carNumber}: {bet.amount.toFixed(2)} SOL
                      </Badge>
                    ))}
                  </div>
                )}
                
                {userBetsInRace.length === 0 && (
                  <p className="text-xs text-muted-foreground">No bets placed</p>
                )}
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </Card>
  );
}
