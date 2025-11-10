import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { RaceStatus, CarNumber, type Bet, type CarPosition } from "@shared/schema";

const RACE_DURATION = 3000;
const COUNTDOWN_DURATION = 90;
const PAYOUT_MULTIPLIER = 2.8;

let countdownInterval: NodeJS.Timeout | null = null;
let raceSimulationTimeout: NodeJS.Timeout | null = null;

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);
  
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  function broadcastToAll(message: any) {
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(message));
      }
    });
  }

  function startCountdown() {
    if (countdownInterval) {
      clearInterval(countdownInterval);
    }

    const race = storage.getCurrentRace();
    if (!race) return;

    race.countdownSeconds = COUNTDOWN_DURATION;
    race.status = RaceStatus.BETTING;

    countdownInterval = setInterval(() => {
      const currentRace = storage.getCurrentRace();
      if (!currentRace) return;

      currentRace.countdownSeconds--;

      broadcastToAll({
        type: 'RACE_UPDATE',
        data: currentRace,
      });

      if (currentRace.countdownSeconds <= 0) {
        if (countdownInterval) {
          clearInterval(countdownInterval);
        }
        startRace();
      }
    }, 1000);
  }

  function startRace() {
    const race = storage.getCurrentRace();
    if (!race) return;

    race.status = RaceStatus.RACING;
    race.countdownSeconds = 0;
    
    broadcastToAll({
      type: 'RACE_STARTED',
      data: {
        positions: [
          { carNumber: CarNumber.CAR_1, progress: 0 },
          { carNumber: CarNumber.CAR_2, progress: 0 },
          { carNumber: CarNumber.CAR_3, progress: 0 },
        ]
      },
    });

    simulateRace();
  }

  function simulateRace() {
    const race = storage.getCurrentRace();
    if (!race) return;

    const speeds = {
      [CarNumber.CAR_1]: Math.random() * 0.5 + 0.5,
      [CarNumber.CAR_2]: Math.random() * 0.5 + 0.5,
      [CarNumber.CAR_3]: Math.random() * 0.5 + 0.5,
    };

    const startTime = Date.now();
    const updateInterval = 50;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / RACE_DURATION;

      if (progress >= 1) {
        clearInterval(interval);
        finishRace(speeds);
        return;
      }

      const positions: CarPosition[] = [
        { carNumber: CarNumber.CAR_1, progress: Math.min(100, progress * 100 * speeds[CarNumber.CAR_1] / Math.max(speeds[CarNumber.CAR_1], speeds[CarNumber.CAR_2], speeds[CarNumber.CAR_3])) },
        { carNumber: CarNumber.CAR_2, progress: Math.min(100, progress * 100 * speeds[CarNumber.CAR_2] / Math.max(speeds[CarNumber.CAR_1], speeds[CarNumber.CAR_2], speeds[CarNumber.CAR_3])) },
        { carNumber: CarNumber.CAR_3, progress: Math.min(100, progress * 100 * speeds[CarNumber.CAR_3] / Math.max(speeds[CarNumber.CAR_1], speeds[CarNumber.CAR_2], speeds[CarNumber.CAR_3])) },
      ];

      broadcastToAll({
        type: 'RACE_POSITION_UPDATE',
        data: positions,
      });
    }, updateInterval);
  }

  function finishRace(speeds: Record<CarNumber, number>) {
    const race = storage.getCurrentRace();
    if (!race) return;

    const winner = Object.entries(speeds).reduce((a, b) => 
      speeds[a[0] as unknown as CarNumber] > speeds[b[0] as unknown as CarNumber] ? a : b
    )[0] as unknown as CarNumber;

    race.status = RaceStatus.FINISHED;
    race.winningCar = winner;
    race.endTime = Date.now();

    const totalPot = race.bets.reduce((sum, bet) => sum + bet.amount, 0);
    const winningBets = race.bets.filter(bet => bet.carNumber === winner);

    const userResults = new Map<string, number>();

    race.bets.forEach(bet => {
      userResults.set(bet.userId, (userResults.get(bet.userId) || 0) - bet.amount);
    });

    winningBets.forEach(bet => {
      const payout = bet.amount * PAYOUT_MULTIPLIER;
      storage.updateUserBalance(bet.userId, payout);
      userResults.set(bet.userId, (userResults.get(bet.userId) || 0) + payout);
    });

    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        const userId = (client as any).userId;
        const userBets = race.bets.filter(bet => bet.userId === userId);
        const yourWinnings = userResults.get(userId) || 0;

        const result = {
          raceId: race.id,
          winningCar: winner,
          totalPot,
          yourWinnings,
          yourBets: userBets,
          newBalance: storage.getUserBalance(userId),
        };

        storage.addToHistory(result);

        client.send(JSON.stringify({
          type: 'RACE_FINISHED',
          data: result,
        }));
      }
    });

    setTimeout(() => {
      storage.resetRace();
      startCountdown();
    }, 5000);
  }

  wss.on('connection', (ws: WebSocket) => {
    console.log('New WebSocket connection');

    ws.on('message', (data: Buffer) => {
      try {
        const message = JSON.parse(data.toString());

        switch (message.type) {
          case 'INIT':
            (ws as any).userId = message.userId;
            const balance = storage.getUserBalance(message.userId);
            const currentRace = storage.getCurrentRace();
            const history = storage.getRaceHistory();

            ws.send(JSON.stringify({
              type: 'INIT',
              data: {
                race: currentRace,
                balance,
                history,
              },
            }));
            break;

          case 'PLACE_BET':
            const { userId, carNumber, amount } = message.data;
            const race = storage.getCurrentRace();

            if (!race || race.status !== RaceStatus.BETTING) {
              ws.send(JSON.stringify({
                type: 'ERROR',
                data: { message: 'Betting is closed' },
              }));
              return;
            }

            if (amount < 0.01 || amount > 100) {
              ws.send(JSON.stringify({
                type: 'ERROR',
                data: { message: 'Invalid bet amount (0.01-100 SOL)' },
              }));
              return;
            }

            const userBalance = storage.getUserBalance(userId);
            if (amount > userBalance) {
              ws.send(JSON.stringify({
                type: 'ERROR',
                data: { message: 'Insufficient balance' },
              }));
              return;
            }

            storage.updateUserBalance(userId, -amount);

            const bet: Bet = {
              userId,
              carNumber,
              amount,
              timestamp: Date.now(),
            };

            storage.addBet(bet);

            broadcastToAll({
              type: 'BET_PLACED',
              data: bet,
            });

            broadcastToAll({
              type: 'RACE_UPDATE',
              data: storage.getCurrentRace(),
            });

            wss.clients.forEach(client => {
              if (client.readyState === WebSocket.OPEN && (client as any).userId === userId) {
                client.send(JSON.stringify({
                  type: 'BALANCE_UPDATE',
                  data: { balance: storage.getUserBalance(userId) },
                }));
              }
            });
            break;
        }
      } catch (error) {
        console.error('WebSocket message error:', error);
        ws.send(JSON.stringify({
          type: 'ERROR',
          data: { message: 'Invalid message format' },
        }));
      }
    });

    ws.on('close', () => {
      console.log('WebSocket connection closed');
    });
  });

  startCountdown();

  return httpServer;
}
