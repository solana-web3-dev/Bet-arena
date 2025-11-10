import { useState } from "react";
import { CarNumber, type Bet } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { DollarSign, Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface BettingPanelProps {
  selectedCar: CarNumber | null;
  userBalance: number;
  userBets: Bet[];
  onPlaceBet: (carNumber: CarNumber, amount: number) => void;
  disabled: boolean;
}

const QUICK_BETS = [0.1, 1, 10, 50];

export function BettingPanel({ selectedCar, userBalance, userBets, onPlaceBet, disabled }: BettingPanelProps) {
  const [betAmount, setBetAmount] = useState("");

  const handlePlaceBet = () => {
    if (!selectedCar || !betAmount) return;
    
    const amount = parseFloat(betAmount);
    if (isNaN(amount) || amount < 0.01 || amount > 100) return;
    
    onPlaceBet(selectedCar, amount);
    setBetAmount("");
  };

  const totalBetAmount = userBets.reduce((sum, bet) => sum + bet.amount, 0);
  const potentialWinnings = totalBetAmount * 2.8;

  return (
    <Card className="p-6 sticky top-24">
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-racing font-bold text-foreground mb-1">
            Place Your Bet
          </h3>
          <p className="text-sm text-muted-foreground">
            {disabled ? "Betting is closed" : "Select a car and enter amount"}
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="bet-amount" className="text-sm font-medium mb-2 block">
              Bet Amount (SOL)
            </Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="bet-amount"
                type="number"
                step="0.01"
                min="0.01"
                max="100"
                placeholder="0.01 - 100"
                value={betAmount}
                onChange={(e) => setBetAmount(e.target.value)}
                disabled={disabled || !selectedCar}
                className="pl-9"
                data-testid="input-bet-amount"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Min: 0.01 SOL • Max: 100 SOL
            </p>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {QUICK_BETS.map((amount) => (
              <Button
                key={amount}
                variant="outline"
                size="sm"
                onClick={() => setBetAmount(amount.toString())}
                disabled={disabled || !selectedCar || amount > userBalance}
                data-testid={`button-quick-bet-${amount}`}
              >
                +{amount}
              </Button>
            ))}
          </div>

          <Button
            onClick={handlePlaceBet}
            disabled={disabled || !selectedCar || !betAmount || parseFloat(betAmount) > userBalance}
            className="w-full"
            size="lg"
            data-testid="button-place-bet"
          >
            <Plus className="h-4 w-4 mr-2" />
            Place Bet on Car {selectedCar || "?"}
          </Button>
        </div>

        {userBets.length > 0 && (
          <>
            <Separator />
            
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3">
                Your Active Bets ({userBets.length})
              </h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {userBets.map((bet, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-md"
                    data-testid={`bet-${index}`}
                  >
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">Car {bet.carNumber}</Badge>
                      <span className="text-sm font-semibold text-foreground">
                        {bet.amount.toFixed(2)} SOL
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      → {(bet.amount * 2.8).toFixed(2)} SOL
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary/10 rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Bet</span>
                <span className="font-semibold text-foreground">
                  {totalBetAmount.toFixed(2)} SOL
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Potential Win</span>
                <span className="font-racing font-bold text-primary text-lg">
                  {potentialWinnings.toFixed(2)} SOL
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
