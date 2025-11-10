import { useState, useEffect, useRef } from "react";
import { CarNumber, RaceStatus, type Race, type Bet, type CarPosition, type RaceResult } from "@shared/schema";
import { RaceTrack } from "@/components/race-track";
import { CountdownTimer } from "@/components/countdown-timer";
import { CarSelectionCards } from "@/components/car-selection-cards";
import { BettingPanel } from "@/components/betting-panel";
import { LiveBetFeed } from "@/components/live-bet-feed";
import { RaceResultsModal } from "@/components/race-results-modal";
import { RaceHistory } from "@/components/race-history";
import { useToast } from "@/hooks/use-toast";
import { Flag } from "lucide-react";

export default function RaceGame() {
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [userId] = useState(() => `user_${Math.random().toString(36).substring(7)}`);
  const [currentRace, setCurrentRace] = useState<Race | null>(null);
  const [selectedCar, setSelectedCar] = useState<CarNumber | null>(null);
  const [userBalance, setUserBalance] = useState(1000);
  const [carPositions, setCarPositions] = useState<CarPosition[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [lastRaceResult, setLastRaceResult] = useState<RaceResult | null>(null);
  const [raceHistory, setRaceHistory] = useState<RaceResult[]>([]);
  const [allBets, setAllBets] = useState<Bet[]>([]);
  const { toast } = useToast();
  const reconnectTimeoutRef = useRef<NodeJS.Timeout>();
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    connectWebSocket();

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  const connectWebSocket = () => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      return;
    }

    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    const socket = new WebSocket(wsUrl);

    socket.onopen = () => {
      console.log("WebSocket connected");
      socket.send(JSON.stringify({ type: 'INIT', userId }));
    };

    socket.onmessage = (event) => {
      const message = JSON.parse(event.data);
      
      switch (message.type) {
        case 'INIT':
          setCurrentRace(message.data.race);
          setUserBalance(message.data.balance);
          setRaceHistory(message.data.history || []);
          setAllBets(message.data.race?.bets || []);
          break;
        
        case 'RACE_UPDATE':
          setCurrentRace(message.data);
          setAllBets(message.data.bets || []);
          break;
        
        case 'BALANCE_UPDATE':
          setUserBalance(message.data.balance);
          break;
        
        case 'BET_PLACED':
          if (message.data.userId === userId) {
            toast({
              title: "Bet Placed!",
              description: `${message.data.amount} SOL on Car ${message.data.carNumber}`,
            });
          }
          break;
        
        case 'RACE_STARTED':
          setCarPositions(message.data.positions);
          toast({
            title: "Race Started!",
            description: "The race is underway!",
          });
          break;
        
        case 'RACE_POSITION_UPDATE':
          setCarPositions(message.data);
          break;
        
        case 'RACE_FINISHED':
          setLastRaceResult(message.data);
          setUserBalance(message.data.newBalance);
          setShowResults(true);
          setRaceHistory(prev => [message.data, ...prev].slice(0, 10));
          setCarPositions([]);
          break;
        
        case 'ERROR':
          toast({
            title: "Error",
            description: message.data.message,
            variant: "destructive",
          });
          break;
      }
    };

    socket.onclose = () => {
      console.log("WebSocket disconnected");
      wsRef.current = null;
      reconnectTimeoutRef.current = setTimeout(connectWebSocket, 3000);
    };

    socket.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    wsRef.current = socket;
    setWs(socket);
  };

  const placeBet = (carNumber: CarNumber, amount: number) => {
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      toast({
        title: "Connection Error",
        description: "Not connected to server",
        variant: "destructive",
      });
      return;
    }

    if (amount > userBalance) {
      toast({
        title: "Insufficient Balance",
        description: "You don't have enough SOL",
        variant: "destructive",
      });
      return;
    }

    wsRef.current.send(JSON.stringify({
      type: 'PLACE_BET',
      data: {
        userId,
        carNumber,
        amount,
      }
    }));
  };

  const userBets = currentRace?.bets.filter(bet => bet.userId === userId) || [];
  const isRacing = currentRace?.status === RaceStatus.RACING;
  const isBetting = currentRace?.status === RaceStatus.BETTING;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center">
                <Flag className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-racing font-bold text-foreground">SOL RACING</h1>
                <p className="text-xs text-muted-foreground">Multiplayer Betting</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Your Balance</p>
                <p className="text-xl font-racing font-bold text-primary" data-testid="text-balance">
                  {userBalance.toFixed(2)} SOL
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-[1fr_380px] gap-6">
          <div className="space-y-6">
            <div className="relative">
              <CountdownTimer 
                countdown={currentRace?.countdownSeconds || 0}
                status={currentRace?.status || RaceStatus.BETTING}
              />
            </div>

            <RaceTrack 
              positions={carPositions}
              isRacing={isRacing}
              winningCar={currentRace?.winningCar}
            />

            <CarSelectionCards
              selectedCar={selectedCar}
              onSelectCar={setSelectedCar}
              bets={allBets}
              disabled={!isBetting}
            />
          </div>

          <div className="space-y-6">
            <BettingPanel
              selectedCar={selectedCar}
              userBalance={userBalance}
              userBets={userBets}
              onPlaceBet={placeBet}
              disabled={!isBetting}
            />

            <LiveBetFeed bets={allBets} />
          </div>
        </div>

        <div className="mt-8">
          <RaceHistory history={raceHistory} userId={userId} />
        </div>
      </main>

      <RaceResultsModal
        isOpen={showResults}
        onClose={() => setShowResults(false)}
        result={lastRaceResult}
        countdown={currentRace?.countdownSeconds || 0}
      />
    </div>
  );
}
