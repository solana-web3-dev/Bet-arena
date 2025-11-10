import { type Bet, type Race, type RaceResult, RaceStatus, CarNumber } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getCurrentRace(): Race | null;
  setCurrentRace(race: Race): void;
  addBet(bet: Bet): void;
  getUserBalance(userId: string): number;
  updateUserBalance(userId: string, amount: number): void;
  getRaceHistory(): RaceResult[];
  addToHistory(result: RaceResult): void;
  clearCurrentRaceBets(): void;
}

export class MemStorage implements IStorage {
  private currentRace: Race | null = null;
  private userBalances: Map<string, number> = new Map();
  private raceHistory: RaceResult[] = [];

  constructor() {
    this.initializeRace();
  }

  private initializeRace() {
    this.currentRace = {
      id: randomUUID(),
      status: RaceStatus.BETTING,
      startTime: Date.now(),
      endTime: null,
      winningCar: null,
      bets: [],
      countdownSeconds: 90,
    };
  }

  getCurrentRace(): Race | null {
    return this.currentRace;
  }

  setCurrentRace(race: Race): void {
    this.currentRace = race;
  }

  addBet(bet: Bet): void {
    if (this.currentRace) {
      this.currentRace.bets.push(bet);
    }
  }

  getUserBalance(userId: string): number {
    if (!this.userBalances.has(userId)) {
      this.userBalances.set(userId, 1000);
    }
    return this.userBalances.get(userId)!;
  }

  updateUserBalance(userId: string, amount: number): void {
    const currentBalance = this.getUserBalance(userId);
    this.userBalances.set(userId, currentBalance + amount);
  }

  getRaceHistory(): RaceResult[] {
    return this.raceHistory.slice(0, 10);
  }

  addToHistory(result: RaceResult): void {
    this.raceHistory.unshift(result);
    if (this.raceHistory.length > 10) {
      this.raceHistory = this.raceHistory.slice(0, 10);
    }
  }

  clearCurrentRaceBets(): void {
    if (this.currentRace) {
      this.currentRace.bets = [];
    }
  }

  resetRace(): void {
    this.initializeRace();
  }
}

export const storage = new MemStorage();
