import { CarNumber, type Bet } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Car, TrendingUp, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface CarSelectionCardsProps {
  selectedCar: CarNumber | null;
  onSelectCar: (car: CarNumber) => void;
  bets: Bet[];
  disabled: boolean;
}

const CAR_COLORS = {
  [CarNumber.CAR_1]: {
    gradient: "from-blue-500/20 to-blue-500/5",
    border: "border-blue-500/30",
    text: "text-blue-500",
    bg: "bg-blue-500",
    icon: "text-blue-500",
  },
  [CarNumber.CAR_2]: {
    gradient: "from-green-500/20 to-green-500/5",
    border: "border-green-500/30",
    text: "text-green-500",
    bg: "bg-green-500",
    icon: "text-green-500",
  },
  [CarNumber.CAR_3]: {
    gradient: "from-orange-500/20 to-orange-500/5",
    border: "border-orange-500/30",
    text: "text-orange-500",
    bg: "bg-orange-500",
    icon: "text-orange-500",
  },
};

export function CarSelectionCards({ selectedCar, onSelectCar, bets, disabled }: CarSelectionCardsProps) {
  const getCarStats = (carNumber: CarNumber) => {
    const carBets = bets.filter(bet => bet.carNumber === carNumber);
    const totalAmount = carBets.reduce((sum, bet) => sum + bet.amount, 0);
    const betCount = carBets.length;
    return { totalAmount, betCount };
  };

  return (
    <div className="grid md:grid-cols-3 gap-4">
      {[CarNumber.CAR_1, CarNumber.CAR_2, CarNumber.CAR_3].map((carNum) => {
        const colors = CAR_COLORS[carNum];
        const stats = getCarStats(carNum);
        const isSelected = selectedCar === carNum;

        return (
          <Card
            key={carNum}
            className={`relative overflow-hidden transition-all ${
              isSelected
                ? `${colors.border} border-2 shadow-lg`
                : "border-border hover-elevate"
            } ${disabled ? "opacity-60" : ""}`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-50`} />
            
            <div className="relative p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`${colors.bg} p-3 rounded-lg`}>
                    <Car className="h-6 w-6 text-white rotate-90" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-racing font-bold text-foreground">
                      Car {carNum}
                    </h3>
                    <p className="text-xs text-muted-foreground">Select to bet</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-card/50 rounded-md p-3">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <TrendingUp className="h-3 w-3" />
                    <span className="text-xs">Total Bets</span>
                  </div>
                  <p className="text-lg font-racing font-bold text-foreground" data-testid={`total-bets-car-${carNum}`}>
                    {stats.totalAmount.toFixed(2)} SOL
                  </p>
                </div>

                <div className="bg-card/50 rounded-md p-3">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Users className="h-3 w-3" />
                    <span className="text-xs">Bettors</span>
                  </div>
                  <p className="text-lg font-racing font-bold text-foreground" data-testid={`bet-count-car-${carNum}`}>
                    {stats.betCount}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <Badge variant="secondary" className="font-racing">
                  2.8x Payout
                </Badge>
                
                <Button
                  onClick={() => onSelectCar(carNum)}
                  disabled={disabled}
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  data-testid={`button-select-car-${carNum}`}
                >
                  {isSelected ? "Selected" : "Select"}
                </Button>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
