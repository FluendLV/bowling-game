import { BowlingGame } from "./bowling-game";

describe("BowlingGame", () => {
  let game: BowlingGame;

  beforeEach(() => {
    game = new BowlingGame();
  });

  const rollMany = (times: number, pins: number) => {
    for (let i = 0; i < times; i++) {
      game.roll(pins);
    }
  };

  describe("roll", () => {
    it("rejects fewer than 0 pins", () => {
      expect(() => game.roll(-1)).toThrow("Invalid number of pins");
    });

    it("rejects more than 10 pins", () => {
      expect(() => game.roll(11)).toThrow("Invalid number of pins");
    });

    it("accepts the boundary values 0 and 10", () => {
      expect(() => game.roll(0)).not.toThrow();
      expect(() => game.roll(10)).not.toThrow();
    });
  });

  describe("score", () => {
    it("is 0 for a fresh game", () => {
      expect(game.score()).toBe(0);
    });

    it("scores a gutter game as 0", () => {
      rollMany(20, 0);
      expect(game.score()).toBe(0);
    });

    it("scores all ones as 20", () => {
      rollMany(20, 1);
      expect(game.score()).toBe(20);
    });

    it("adds the next roll as a spare bonus", () => {
      game.roll(5);
      game.roll(5); // spare
      game.roll(3);
      rollMany(17, 0);
      expect(game.score()).toBe(16); // 10 + 3 + 3
    });

    it("adds the next two rolls as a strike bonus", () => {
      game.roll(10); // strike
      game.roll(3);
      game.roll(4);
      rollMany(16, 0);
      expect(game.score()).toBe(24); // (10 + 3 + 4) + 3 + 4
    });

    it("scores a perfect game as 300", () => {
      rollMany(12, 10);
      expect(game.score()).toBe(300);
    });

    it("scores the all-spares example as 150", () => {
      rollMany(21, 5); // 10 spares + one fill ball, all 5s
      expect(game.score()).toBe(150);
    });

    it("returns a running total mid-game", () => {
      game.roll(4);
      game.roll(3);
      expect(game.score()).toBe(7);
    });
  });

  describe("isComplete", () => {
    it("is false for a fresh game", () => {
      expect(game.isComplete()).toBe(false);
    });

    it("is false mid-game", () => {
      rollMany(10, 4);
      expect(game.isComplete()).toBe(false);
    });

    it("is true after an open tenth frame", () => {
      rollMany(20, 4);
      expect(game.isComplete()).toBe(true);
    });

    it("is not complete after only two balls of a tenth-frame spare", () => {
      rollMany(18, 0);
      game.roll(5);
      game.roll(5); // spare -> earns a fill ball
      expect(game.isComplete()).toBe(false);
    });

    it("is complete once the spare's fill ball is rolled", () => {
      rollMany(18, 0);
      game.roll(5);
      game.roll(5);
      game.roll(3);
      expect(game.isComplete()).toBe(true);
    });

    it("is not complete after only two balls of a tenth-frame strike", () => {
      rollMany(18, 0);
      game.roll(10); // strike -> earns two fill balls
      game.roll(10);
      expect(game.isComplete()).toBe(false);
    });

    it("is complete once both strike fill balls are rolled", () => {
      rollMany(18, 0);
      game.roll(10);
      game.roll(10);
      game.roll(10);
      expect(game.isComplete()).toBe(true);
    });

    it("is complete for a perfect game", () => {
      rollMany(12, 10);
      expect(game.isComplete()).toBe(true);
    });
  });

  describe("pinsStanding", () => {
    it("is 10 at the start of a frame", () => {
      expect(game.pinsStanding()).toBe(10);
    });

    it("reflects the pins knocked down by the first ball of a frame", () => {
      game.roll(3);
      expect(game.pinsStanding()).toBe(7);
    });

    it("resets to 10 after a strike", () => {
      game.roll(10);
      expect(game.pinsStanding()).toBe(10);
    });

    it("resets to 10 at the start of the second ball of a frame's spare attempt is over", () => {
      game.roll(3);
      game.roll(7); // spare completes the frame
      expect(game.pinsStanding()).toBe(10);
    });

    it("resets to 10 for a fill ball after a tenth-frame strike", () => {
      rollMany(18, 0);
      game.roll(10);
      expect(game.pinsStanding()).toBe(10);
    });

    it("reflects standing pins after the first fill ball of a tenth-frame strike", () => {
      rollMany(18, 0);
      game.roll(10);
      game.roll(3);
      expect(game.pinsStanding()).toBe(7);
    });
  });
});
