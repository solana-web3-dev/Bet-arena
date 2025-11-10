import { CarNumber, type CarPosition } from "@shared/schema";
import { Car } from "lucide-react";
import { Card } from "@/components/ui/card";

interface RaceTrackProps {
  positions: CarPosition[];
  isRacing: boolean;
  winningCar: CarNumber | null | undefined;
}

const CAR_COLORS = {
  [CarNumber.CAR_1]: "text-blue-500",
  [CarNumber.CAR_2]: "text-green-500",
  [CarNumber.CAR_3]: "text-orange-500",
};

const CAR_BG = {
  [CarNumber.CAR_1]: "bg-blue-500/20",
  [CarNumber.CAR_2]: "bg-green-500/20",
  [CarNumber.CAR_3]: "bg-orange-500/20",
};

export function RaceTrack({ positions, isRacing, winningCar }: RaceTrackProps) {
  const getCarPosition = (carNumber: CarNumber) => {
    const pos = positions.find(p => p.carNumber === carNumber);
    return pos?.progress || 0;
  };

  return (
    <Card className="p-6 bg-gradient-to-r from-card via-card to-muted/50">
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-racing font-bold text-foreground">Race Track</h2>
          {!isRacing && !winningCar && (
            <span className="text-sm font-semibold text-muted-foreground px-3 py-1 rounded-md bg-muted">
              Waiting for race...
            </span>
          )}
          {isRacing && (
            <span className="text-sm font-semibold text-primary px-3 py-1 rounded-md bg-primary/10 animate-pulse">
              RACING NOW
            </span>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {[CarNumber.CAR_1, CarNumber.CAR_2, CarNumber.CAR_3].map((carNum) => (
          <div key={carNum} className="relative">
            <div className={`h-24 rounded-md border-2 border-border ${CAR_BG[carNum]} relative overflow-hidden`}>
              <div className="absolute inset-0 flex items-center px-4">
                <div className="flex-1 h-1 bg-border/30 relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary" />
                  
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute top-1/2 -translate-y-1/2 w-8 h-0.5 bg-border/20"
                      style={{ left: `${i * 5}%` }}
                    />
                  ))}
                </div>
              </div>

              <div
                className={`absolute top-1/2 -translate-y-1/2 transition-all duration-200 ${
                  winningCar === carNum ? 'animate-shake' : ''
                }`}
                style={{
                  left: isRacing ? `${Math.min(getCarPosition(carNum), 95)}%` : '2%',
                  transition: isRacing ? 'left 0.2s ease-out' : 'left 0.5s ease-in-out',
                }}
                data-testid={`car-${carNum}`}
              >
                <div className={`${CAR_COLORS[carNum]} drop-shadow-lg`}>
                  <Car className="h-12 w-12 rotate-90" strokeWidth={2.5} />
                </div>
              </div>

              <div className="absolute top-2 left-2">
                <span className={`text-2xl font-racing font-bold ${CAR_COLORS[carNum]}`}>
                  {carNum}
                </span>
              </div>

              {winningCar === carNum && (
                <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-bold">
                  WINNER
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-blue-500" />
            <span>Car 1</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-green-500" />
            <span>Car 2</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-orange-500" />
            <span>Car 3</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
