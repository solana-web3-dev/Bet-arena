import { z } from "zod";

export enum RaceStatus {
  BETTING = "BETTING",
  RACING = "RACING",
  FINISHED = "FINISHED",
}

export enum CarNumber {
  CAR_1 = 1,
  CAR_2 = 2,
  CAR_3 = 3,
}

export const betSchema = z.object({
  userId: z.string(),
  carNumber: z.nativeEnum(CarNumber),
  amount: z.number().min(0.01).max(100),
  timestamp: z.number(),
});

export const raceSchema = z.object({
  id: z.string(),
  status: z.nativeEnum(RaceStatus),
  startTime: z.number(),
  endTime: z.number().nullable(),
  winningCar: z.nativeEnum(CarNumber).nullable(),
  bets: z.array(betSchema),
  countdownSeconds: z.number(),
});

export const raceResultSchema = z.object({
  raceId: z.string(),
  winningCar: z.nativeEnum(CarNumber),
  totalPot: z.number(),
  yourWinnings: z.number(),
  yourBets: z.array(betSchema),
  newBalance: z.number(),
});

export const userBalanceSchema = z.object({
  userId: z.string(),
  balance: z.number(),
});

export const insertBetSchema = betSchema.omit({ timestamp: true });

export type Bet = z.infer<typeof betSchema>;
export type Race = z.infer<typeof raceSchema>;
export type RaceResult = z.infer<typeof raceResultSchema>;
export type UserBalance = z.infer<typeof userBalanceSchema>;
export type InsertBet = z.infer<typeof insertBetSchema>;

export interface WebSocketMessage {
  type: 'RACE_UPDATE' | 'BET_PLACED' | 'RACE_STARTED' | 'RACE_FINISHED' | 'ERROR' | 'INIT';
  data?: any;
}

export interface CarPosition {
  carNumber: CarNumber;
  progress: number;
}
