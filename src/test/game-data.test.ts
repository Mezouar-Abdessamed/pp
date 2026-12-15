import { describe, expect, it } from "vitest";
import { baseStats, bosses, characters } from "@/lib/game-data";

describe("PASS OR PERISH game rules", () => {
  it("keeps the documented starting HP, EC, LP, and skill limits", () => {
    expect(baseStats).toEqual({ hp: 100, ec: 0, lp: 0, equippedSkills: 2, maxSkills: 5 });
  });

  it("keeps the original signature damage and healing values", () => {
    const corazon = characters.find((character) => character.id === "corazon");
    const astraea = characters.find((character) => character.id === "astraea");
    const azeal = characters.find((character) => character.id === "azeal");
    const mel = characters.find((character) => character.id === "mel");

    expect(corazon?.skills[0]?.damage).toBe("62");
    expect(astraea?.skills[0]?.damage).toBe("7 petals × 15 (105 total)");
    expect(astraea?.skills[1]?.healing).toBe("32 HP to nearby allies");
    expect(azeal?.skills[0]?.damage).toBe("88");
    expect(mel?.skills[0]?.damage).toBe("40 + two strikes × 36 (112 total)");
  });

  it("keeps every documented boss attack damage value", () => {
    expect(bosses.find((boss) => boss.id === "linus")?.moves.map((move) => move.damage)).toEqual([19, 26, 22, 32]);
    expect(bosses.find((boss) => boss.id === "al-khawarizmi")?.moves.map((move) => move.damage)).toEqual([22, 20, 26, 34]);
    expect(bosses.find((boss) => boss.id === "akasha")?.moves.map((move) => move.damage)).toEqual([25, 20, 22, 32]);
  });
});
