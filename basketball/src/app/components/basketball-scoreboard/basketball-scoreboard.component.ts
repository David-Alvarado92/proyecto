import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface GameState {
  homeScore: number;
  awayScore: number;
  quarter: number;
  timeLeft: number;
  isRunning: boolean;
  homeFouls: number;
  awayFouls: number;
  quarterDuration: number;
}

@Component({
  selector: 'app-basketball-scoreboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './basketball-scoreboard.component.html',
  styleUrls: ['./basketball-scoreboard.component.css']
})
export class BasketballScoreboardComponent implements OnInit, OnDestroy {
  gameState: GameState = {
    homeScore: 5,
    awayScore: 3,
    quarter: 1,
    timeLeft: 100,
    isRunning: false,
    homeFouls: 0,
    awayFouls: 0,
    quarterDuration: 100,
  };

  private intervalId: any = null;
  private audioContext: any;

  ngOnInit(): void {}

  ngOnDestroy(): void {
    this.clearTimer();
  }

  private startTimer(): void {
    if (this.intervalId) {
      this.clearTimer();
    }

    this.intervalId = setInterval(() => {
      if (this.gameState.isRunning && this.gameState.timeLeft > 0) {
        this.gameState.timeLeft--;
        
        if (this.gameState.timeLeft === 0 && this.gameState.isRunning) {
          this.gameState.isRunning = false;
          this.playNotificationSound();
          alert(`¡Fin del cuarto ${this.gameState.quarter}!`);
        }
      }
    }, 1000);
  }

  private clearTimer(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private playNotificationSound(): void {
    if (typeof window !== "undefined") {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.value = 800;
      oscillator.type = "sine";
      gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 1);

      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + 1);
    }
  }

  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }

  toggleTimer(): void {
    this.gameState.isRunning = !this.gameState.isRunning;
    
    if (this.gameState.isRunning) {
      this.startTimer();
    } else {
      this.clearTimer();
    }
  }

  resetTimer(): void {
    this.gameState.timeLeft = this.gameState.quarterDuration;
    this.gameState.isRunning = false;
    this.clearTimer();
  }

  nextQuarter(): void {
    if (this.gameState.quarter < 4) {
      this.gameState.quarter++;
      this.gameState.timeLeft = this.gameState.quarterDuration;
      this.gameState.isRunning = false;
      this.clearTimer();
    }
  }

  resetGame(): void {
    this.gameState = {
      homeScore: 0,
      awayScore: 0,
      quarter: 1,
      timeLeft: 600,
      isRunning: false,
      homeFouls: 0,
      awayFouls: 0,
      quarterDuration: 600,
    };
    this.clearTimer();
  }

  addScore(team: "home" | "away", points: number): void {
    if (team === "home") {
      this.gameState.homeScore = Math.max(0, this.gameState.homeScore + points);
    } else {
      this.gameState.awayScore = Math.max(0, this.gameState.awayScore + points);
    }
  }

  addFoul(team: "home" | "away"): void {
    if (team === "home") {
      this.gameState.homeFouls++;
    } else {
      this.gameState.awayFouls++;
    }
  }

  subtractFoul(team: "home" | "away"): void {
    if (team === "home") {
      this.gameState.homeFouls = Math.max(0, this.gameState.homeFouls - 1);
    } else {
      this.gameState.awayFouls = Math.max(0, this.gameState.awayFouls - 1);
    }
  }
}