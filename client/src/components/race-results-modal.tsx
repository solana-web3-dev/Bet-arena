import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Trophy, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { type RaceResult } from "@shared/schema";

interface RaceResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: RaceResult | null;
  countdown: number;
}

export function RaceResultsModal({ isOpen, onClose, result, countdown }: RaceResultsModalProps) {
  if (!result) return null;

  const isWinner = result.yourWinnings > 0;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-racing flex items-center gap-2">
            <Trophy className={`h-6 w-6 ${isWinner ? 'text-primary' : 'text-muted-foreground'}`} />
            Race Finished!
          </DialogTitle>
          <DialogDescription>
            Car {result.winningCar} won the race!
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className={`p-6 rounded-lg ${isWinner ? 'bg-primary/10' : 'bg-muted/50'} text-center`}>
            <p className="text-sm text-muted-foreground mb-2">Your Result</p>
            <p className={`text-4xl font-racing font-bold ${isWinner ? 'text-primary' : 'text-foreground'}`}>
              {isWinner ? '+' : ''}{result.yourWinnings.toFixed(2)} SOL
            </p>
            {isWinner && (
              <Badge className="mt-2" variant="default">
                You Won!
              </Badge>
            )}
            {!isWinner && result.yourBets.length > 0 && (
              <Badge className="mt-2" variant="secondary">
                Better luck next time
              </Badge>
            )}
          </div>

          <div className="space-y-2 bg-muted/30 rounded-lg p-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Race Winner</span>
              <span className="font-semibold text-foreground">Car {result.winningCar}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total Pot</span>
              <span className="font-semibold text-foreground">{result.totalPot.toFixed(2)} SOL</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Your Bets</span>
              <span className="font-semibold text-foreground">{result.yourBets.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">New Balance</span>
              <span className="font-semibold text-primary">{result.newBalance.toFixed(2)} SOL</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Next race in {countdown} seconds</span>
          </div>

          <Button onClick={onClose} className="w-full" data-testid="button-close-results">
            Continue to Next Race
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
