import { RaceStatus } from "@shared/schema";
import { Clock, Flag } from "lucide-react";
import { Card } from "@/components/ui/card";

interface CountdownTimerProps {
  countdown: number;
  status: RaceStatus;
}

export function CountdownTimer({ countdown, status }: CountdownTimerProps) {
  const getStatusColor = () => {
    if (status === RaceStatus.RACING) return "text-primary";
    if (countdown <= 10) return "text-destructive";
    if (countdown <= 30) return "text-orange-500";
    return "text-green-500";
  };

  const getStatusBg = () => {
    if (status === RaceStatus.RACING) return "bg-primary/10";
    if (countdown <= 10) return "bg-destructive/10";
    if (countdown <= 30) return "bg-orange-500/10";
    return "bg-green-500/10";
  };

  const getStatusText = () => {
    if (status === RaceStatus.RACING) return "RACE IN PROGRESS";
    if (status === RaceStatus.FINISHED) return "CALCULATING RESULTS";
    return "BETTING OPEN";
  };

  return (
    <Card className={`p-6 ${getStatusBg()} border-2`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {status === RaceStatus.RACING ? (
            <Flag className="h-8 w-8 text-primary" />
          ) : (
            <Clock className="h-8 w-8 text-muted-foreground" />
          )}
          <div>
            <p className="text-sm text-muted-foreground font-medium">
              {getStatusText()}
            </p>
            {status !== RaceStatus.RACING && (
              <p className="text-xs text-muted-foreground mt-0.5">
                Place your bets now!
              </p>
            )}
          </div>
        </div>

        <div className="text-right">
          <div className={`text-5xl font-racing font-bold ${getStatusColor()}`} data-testid="text-countdown">
            {Math.max(0, countdown)}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            {status === RaceStatus.RACING ? "Racing" : "seconds"}
          </p>
        </div>
      </div>

      {status === RaceStatus.BETTING && countdown <= 10 && (
        <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
          <p className="text-sm font-semibold text-destructive text-center">
            ⚠️ Betting closes soon! Place your bets now!
          </p>
        </div>
      )}
    </Card>
  );
}
