export type Difficulty = "yellow" | "blue" | "green" | "purple";

export interface Group {
  name: string;
  difficulty: Difficulty;
  words: string[];
}

export const GROUPS: Group[] = [
  {
    name: "Chat, Informally",
    difficulty: "yellow",
    words: ["gab", "jaw", "yap", "yak"],
  },
  {
    name: "Palindromes",
    difficulty: "blue",
    words: ["bib", "eye", "gag", "pop"],
  },
  {
    name: "Female Animals",
    difficulty: "green",
    words: ["cow", "doe", "ewe", "hen"],
  },
  {
    name: "Starts of Planet Names",
    difficulty: "purple",
    words: ["ear", "mar", "mer", "sat"],
  },
];

export const ALL_WORDS: string[] = GROUPS.flatMap((g) => g.words);
