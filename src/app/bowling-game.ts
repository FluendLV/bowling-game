export class BowlingGame {
  rolls: number[] = [];

  roll(pins: number): void {
    if (pins < 0 || pins > 10) {
      throw new Error("Invalid number of pins");
    }
    this.rolls.push(pins);
  }

  score(): number {
    let score = 0;
    let rollIndex = 0;

    for (let frame = 0; frame < 10; frame++) {
      if (this.isStrike(rollIndex)) {
        score += 10 + this.strikeBonus(rollIndex);
        rollIndex++;
      } else if (this.isSpare(rollIndex)) {
        score += 10 + this.spareBonus(rollIndex);
        rollIndex += 2;
      } else {
        score += this.sumOfBallsInFrame(rollIndex);
        rollIndex += 2;
      }
    }

    return score;
  }

  isComplete(): boolean {
    return this.frameState().isOver;
  }

  pinsStanding(): number {
    return this.frameState().remainingPins;
  }

  private frameState(): { remainingPins: number; isOver: boolean } {
    const rolls = this.rolls;
    let rollIndex = 0;

    for (let frame = 0; frame < 9; frame++) {
      if (rollIndex >= rolls.length) return { remainingPins: 10, isOver: false }; // if rollIndex == rolls.length, we're at the start of a new frame with all pins standing
      if (this.isStrike(rollIndex)) { rollIndex += 1; continue; } // strike -> next frame
      if (rollIndex + 1 >= rolls.length) return { remainingPins: 10 - this.pinsAt(rollIndex), isOver: false }; // if rollIndex + 1 == rolls.length, we're after the first ball of the frame
      rollIndex += 2;
    }

    return this.tenthFrameState(rollIndex);
  }

  private tenthFrameState(rollIndex: number): { remainingPins: number; isOver: boolean } {
    const tenth = this.rolls.slice(rollIndex);
    const isStrike = this.isStrike(rollIndex);
    const isSpare = !isStrike && this.isSpare(rollIndex);
    const isOver = isStrike || isSpare ? tenth.length >= 3 : tenth.length >= 2;

    const last = tenth.at(-1) ?? 10;
    const openingBall = tenth.length === 1 || (tenth.length === 2 && isStrike);
    const remainingPins = openingBall && last !== 10 ? 10 - last : 10;

    return { remainingPins, isOver };
  }

  private pinsAt(rollIndex: number): number {
    return this.rolls[rollIndex] ?? 0;
  }

  private isStrike(rollIndex: number): boolean {
    return this.pinsAt(rollIndex) === 10;
  }

  private isSpare(rollIndex: number): boolean {
    return this.pinsAt(rollIndex) + this.pinsAt(rollIndex + 1) === 10;
  }

  private strikeBonus(rollIndex: number): number {
    return this.pinsAt(rollIndex + 1) + this.pinsAt(rollIndex + 2);
  }

  private spareBonus(rollIndex: number): number {
    return this.pinsAt(rollIndex + 2);
  }

  private sumOfBallsInFrame(rollIndex: number): number {
    return this.pinsAt(rollIndex) + this.pinsAt(rollIndex + 1);
  }
}
