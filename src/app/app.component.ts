import { Component, computed, signal } from "@angular/core";
import { BowlingGame } from "./bowling-game";

@Component({
  selector: 'app-root',
  template: `
    <main>
      @if (isGameOver()) {
        <p>Game over — final score {{ score() }}</p>
      } @else {
        <p>Score: <strong>{{ score() }}</strong></p>
      }

      <div>
        @for (pin of pinOptions; track pin) {
          <button
            type="button"
            [disabled]="isGameOver() || pin > remainingPins()"
            (click)="roll(pin)">
            {{ pin }}
          </button>
        }
      </div>

      <div>
        @for (r of rolls(); track $index) {
          <span> {{ r }} </span>
        } @empty {
          <span>No rolls yet — pick how many pins you knocked down.</span>
        }
      </div>

      <div>
        <button type="button" (click)="undo()" [disabled]="rolls().length === 0">Undo</button>
        <button type="button" (click)="reset()" [disabled]="rolls().length === 0">Reset</button>
      </div>
    </main>
  `,
})
export class AppComponent {
  protected readonly pinOptions = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  private readonly rollsSignal = signal<number[]>([]);
  readonly rolls = this.rollsSignal.asReadonly();

  private readonly game = computed(() => {
    const game = new BowlingGame();
    for (const pins of this.rolls()) {
      game.roll(pins);
    }
    return game;
  });
  readonly score = computed(() => this.game().score());
  readonly remainingPins = computed(() => this.game().pinsStanding());
  readonly isGameOver = computed(() => this.game().isComplete());

  roll(pins: number): void {
    if (this.isGameOver()) return;
    this.rollsSignal.update((rolls) => [...rolls, pins]);
  }

  undo(): void {
    this.rollsSignal.update((rolls) => rolls.slice(0, -1));
  }

  reset(): void {
    this.rollsSignal.set([]);
  }
}