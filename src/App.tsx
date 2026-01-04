import { useEffect, useState, type JSX } from "react";
import { GROUPS, ALL_WORDS, type Group } from "./data";

const MAX_MISTAKES = 4;

interface GameState {
  words: string[];
  selected: string[];
  solvedGroups: string[];
  mistakes: number;
}

function shuffle<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function App(): JSX.Element {
  const loadSavedState = (): GameState | null => {
    try {
      const saved = localStorage.getItem("connections-state");
      if (!saved) return null;
      return JSON.parse(saved) as GameState;
    } catch {
      return null;
    }
  };

  const saved = loadSavedState();

  const [words, setWords] = useState<string[]>(
    () => saved?.words ?? shuffle(ALL_WORDS)
  );
  const [selected, setSelected] = useState<string[]>(
    () => saved?.selected ?? []
  );
  const [solvedGroups, setSolvedGroups] = useState<string[]>(
    () => saved?.solvedGroups ?? []
  );
  const [mistakes, setMistakes] = useState<number>(() => saved?.mistakes ?? 0);

  useEffect(() => {
    const state: GameState = {
      words,
      selected,
      solvedGroups,
      mistakes,
    };
    localStorage.setItem("connections-state", JSON.stringify(state));
  }, [words, selected, solvedGroups, mistakes]);

  const toggleWord = (word: string): void => {
    if (selected.includes(word)) {
      setSelected((prev) => prev.filter((w) => w !== word));
      return;
    }
    if (selected.length === 4) return;
    setSelected((prev) => [...prev, word]);
  };

  const submitGuess = (): void => {
    if (selected.length !== 4) return;

    const matchedGroup: Group | undefined = GROUPS.find((group) =>
      selected.every((word) => group.words.includes(word))
    );

    if (matchedGroup && !solvedGroups.includes(matchedGroup.name)) {
      setSolvedGroups((prev) => [...prev, matchedGroup.name]);
      setWords((prev) =>
        prev.filter((word) => !matchedGroup.words.includes(word))
      );
      setSelected([]);
    } else {
      setMistakes((prev) => prev + 1);
      setSelected([]);
    }
  };

  const resetProgress = (): void => {
    localStorage.removeItem("connections-state");
    setWords(shuffle(ALL_WORDS));
    setSelected([]);
    setSolvedGroups([]);
    setMistakes(0);
  };

  const isGameOver: boolean =
    mistakes >= MAX_MISTAKES || solvedGroups.length === GROUPS.length;

  return (
    <div className="container">
      <h1>Create four groups of four!</h1>

      {solvedGroups.map((groupName) => {
        const group = GROUPS.find((g) => g.name === groupName)!;
        return (
          <div key={group.name} className={`solved ${group.difficulty}`}>
            <strong>{group.name.toUpperCase()}</strong>
            <div>{group.words.join(", ")}</div>
          </div>
        );
      })}

      <div className="grid">
        {words.map((word) => (
          <button
            key={word}
            className={`card ${selected.includes(word) ? "selected" : ""}`}
            onClick={() => toggleWord(word)}
            disabled={isGameOver}
          >
            {word.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="mistakes">
        Mistakes remaining:
        {Array.from({ length: MAX_MISTAKES }).map((_, i) => (
          <span
            key={i}
            className={`dot ${i < MAX_MISTAKES - mistakes ? "filled" : ""}`}
          />
        ))}
      </div>

      <div className="controls">
        <button onClick={() => setWords(shuffle(words))}>Shuffle</button>
        <button onClick={() => setSelected([])}>Deselect All</button>
        <button onClick={resetProgress}>Reset Progress</button>
        <button onClick={submitGuess} disabled={selected.length !== 4}>
          Submit
        </button>
      </div>
    </div>
  );
}
