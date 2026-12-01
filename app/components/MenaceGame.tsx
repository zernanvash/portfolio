import { useCallback, useRef, useState } from 'react';
import { PixelGamepad } from './PixelArt';
import { CyberExpand, CyberSection } from './CyberMotion';

type Cell = 'X' | 'O' | null;
type Board = Cell[];
type MatchboxTable = Record<string, number[]>;

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner(board: Board): 'X' | 'O' | 'DRAW' | null {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  if (board.every((cell) => cell !== null)) return 'DRAW';
  return null;
}

function boardKey(board: Board): string {
  return board.map((c) => c ?? '.').join('');
}

function getOrCreateBox(table: MatchboxTable, board: Board): number[] {
  const key = boardKey(board);
  if (!table[key]) table[key] = board.map((c) => (c === null ? 4 : 0));
  return table[key];
}

function sampleMove(weights: number[]): number {
  const total = weights.reduce((acc, w) => acc + w, 0);
  if (total <= 0) return weights.findIndex((w) => w >= 0);
  let r = Math.random() * total;
  for (let i = 0; i < weights.length; i++) {
    r -= weights[i];
    if (r <= 0 && weights[i] > 0) return i;
  }
  return weights.findIndex((w) => w > 0);
}

export function MenaceGame() {
  const boxesRef = useRef<MatchboxTable>({});
  const historyRef = useRef<{ key: string; move: number }[]>([]);

  const [expanded, setExpanded] = useState(false);
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [status, setStatus] = useState<string>('YOUR TURN [X] — CHALLENGE MENACE AI [O]');
  const [gameOver, setGameOver] = useState(false);
  const [stats, setStats] = useState({ aiWins: 0, draws: 0, humanWins: 0, boxes: 0 });
  const [lastWeights, setLastWeights] = useState<number[] | null>(null);

  const reinforce = useCallback((outcome: 'X' | 'O' | 'DRAW') => {
    const delta = outcome === 'O' ? 3 : outcome === 'DRAW' ? 1 : -1;
    for (const { key, move } of historyRef.current) {
      const box = boxesRef.current[key];
      if (box) box[move] = Math.max(1, box[move] + delta);
    }
    historyRef.current = [];
  }, []);

  const resetBoard = () => {
    setBoard(Array(9).fill(null));
    setGameOver(false);
    setStatus('YOUR TURN [X] — CHALLENGE MENACE AI [O]');
    historyRef.current = [];
  };

  const resetBrain = () => {
    boxesRef.current = {};
    historyRef.current = [];
    setStats({ aiWins: 0, draws: 0, humanWins: 0, boxes: 0 });
    setLastWeights(null);
    resetBoard();
    setStatus('MEMORY WIPED. MENACE RESET TO ZERO KNOWLEDGE.');
  };

  const handleCellClick = (index: number) => {
    if (gameOver || board[index] !== null) return;

    const next = [...board];
    next[index] = 'X';

    const afterHuman = checkWinner(next);
    if (afterHuman) {
      setBoard(next);
      setGameOver(true);
      reinforce(afterHuman);
      setStats((s) => ({
        aiWins: s.aiWins,
        draws: s.draws + (afterHuman === 'DRAW' ? 1 : 0),
        humanWins: s.humanWins + (afterHuman === 'X' ? 1 : 0),
        boxes: Object.keys(boxesRef.current).length,
      }));
      setStatus(
        afterHuman === 'X'
          ? 'YOU WIN! MENACE PENALIZED MATCHBOXES (-1 BEAD).'
          : 'DRAW! MENACE REINFORCED MATCHBOXES (+1 BEAD).'
      );
      return;
    }

    const key = boardKey(next);
    const box = getOrCreateBox(boxesRef.current, next);
    setLastWeights([...box]);
    const aiMove = sampleMove(box);
    historyRef.current.push({ key, move: aiMove });
    next[aiMove] = 'O';

    const afterAI = checkWinner(next);
    setBoard(next);
    if (afterAI) {
      setGameOver(true);
      reinforce(afterAI);
      setStats((s) => ({
        aiWins: s.aiWins + (afterAI === 'O' ? 1 : 0),
        draws: s.draws + (afterAI === 'DRAW' ? 1 : 0),
        humanWins: s.humanWins,
        boxes: Object.keys(boxesRef.current).length,
      }));
      setStatus(
        afterAI === 'O'
          ? 'MENACE WINS! WINNING PATH REINFORCED (+3 BEADS).'
          : 'DRAW! MATCHBOXES REINFORCED (+1 BEAD).'
      );
    } else {
      setStats((s) => ({ ...s, boxes: Object.keys(boxesRef.current).length }));
      setStatus(`MENACE CHOSE CELL #${aiMove + 1} FROM ${box.reduce((a, b) => a + b, 0)} BEADS.`);
    }
  };

  const trainEpisodes = (episodes: number) => {
    let aiWins = 0;
    let draws = 0;
    let humanWins = 0;

    for (let ep = 0; ep < episodes; ep++) {
      const b: Board = Array(9).fill(null);
      const trace: { key: string; move: number }[] = [];
      let winner: 'X' | 'O' | 'DRAW' | null = null;

      while (!winner) {
        const openX = b.map((c, i) => (c === null ? i : -1)).filter((i) => i !== -1);
        const xMove = openX[Math.floor(Math.random() * openX.length)];
        b[xMove] = 'X';
        winner = checkWinner(b);
        if (winner) break;

        const key = boardKey(b);
        const box = getOrCreateBox(boxesRef.current, b);
        const oMove = sampleMove(box);
        trace.push({ key, move: oMove });
        b[oMove] = 'O';
        winner = checkWinner(b);
      }

      const delta = winner === 'O' ? 3 : winner === 'DRAW' ? 1 : -1;
      for (const { key, move } of trace) {
        const box = boxesRef.current[key];
        if (box) box[move] = Math.max(1, box[move] + delta);
      }
      if (winner === 'O') aiWins++;
      else if (winner === 'DRAW') draws++;
      else humanWins++;
    }

    setStats((s) => ({
      aiWins: s.aiWins + aiWins,
      draws: s.draws + draws,
      humanWins: s.humanWins + humanWins,
      boxes: Object.keys(boxesRef.current).length,
    }));
    resetBoard();
    setStatus(`TRAINED ${episodes} ROUNDS — ${Object.keys(boxesRef.current).length} MATCHBOXES LEARNED.`);
  };

  return (
    <CyberSection id="menace-lab" amberFrame>
      <div>
        {/* Compact Launch Bar */}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="flex w-full flex-wrap items-center justify-between gap-3 bg-[var(--c60-deep)] px-4 py-3.5 text-left transition-colors hover:bg-[#1e1b14] sm:px-5"
        >
          <div className="flex items-center gap-3">
            <div className="anim-bob shrink-0">
              <PixelGamepad className="h-7 w-7" />
            </div>
            <div>
              <div className="font-pixel text-[11px] tracking-widest text-[var(--c10)]">
                [03.0] INTERACTIVE_LAB // PLAYABLE DEMO
              </div>
              <div className="font-pixel mt-0.5 text-sm text-[var(--c30)] sm:text-base">
                MENACE RL Tic-Tac-Toe Engine{' '}
                <span className="hidden text-xs font-normal text-[var(--c30-soft)] sm:inline">
                  — Live Matchbox Reinforcement Learning
                </span>
              </div>
            </div>
          </div>

          <span className="font-pixel chamfer-tr bg-[var(--c10)] px-3.5 py-1.5 text-xs font-bold text-[var(--c60)]">
            {expanded ? '[-] COLLAPSE' : '▶ LAUNCH LAB'}
          </span>
        </button>

        {/* Mechanically Expanded Game Module */}
        <CyberExpand open={expanded}>
          <div className="grid border-t-2 border-[var(--c10)] md:grid-cols-12">
            <div className="well-grid flex items-center justify-center border-b-2 border-[var(--c30-line)] p-5 md:col-span-5 md:border-b-0 md:border-r-2">
              <div className="grid w-full max-w-[230px] grid-cols-3 gap-2">
                {board.map((cell, i) => {
                  const weight = lastWeights?.[i] ?? null;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleCellClick(i)}
                      disabled={gameOver || cell !== null}
                      className="font-pixel-title relative flex aspect-square items-center justify-center border-2 text-xl transition-colors disabled:cursor-default hover:border-[var(--c10)]"
                      style={{
                        borderColor: cell ? 'var(--c30)' : 'var(--c30-line)',
                        backgroundColor: 'var(--c60-panel)',
                        color: cell === 'O' ? 'var(--c10)' : 'var(--c30)',
                      }}
                    >
                      {cell}
                      {cell === null && weight !== null && weight > 0 && (
                        <span className="font-mono-body absolute bottom-1 right-1 text-[10px] text-[var(--c30-soft)]">
                          {weight}b
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col justify-between p-5 md:col-span-7">
              <div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => trainEpisodes(100)}
                    className="font-pixel chamfer-tr bg-[var(--c10)] px-3.5 py-1.5 text-xs font-bold text-[var(--c60)] hover:bg-[var(--c30)]"
                  >
                    ▶ TRAIN 100×
                  </button>
                  <button
                    type="button"
                    onClick={resetBoard}
                    className="font-pixel border border-[var(--c30)] bg-[var(--c60-deep)] px-3 py-1.5 text-xs text-[var(--c30)] hover:border-[var(--c10)] hover:text-[var(--c10)]"
                  >
                    NEW ROUND
                  </button>
                  <button
                    type="button"
                    onClick={resetBrain}
                    className="font-pixel border border-[var(--c30-line)] bg-[var(--c60-deep)] px-3 py-1.5 text-xs text-[var(--c30-soft)] hover:border-[var(--c10)] hover:text-[var(--c10)]"
                  >
                    WIPE
                  </button>
                </div>

                <div className="mt-3.5 border-l-4 border-[var(--c10)] bg-[var(--c60-deep)] p-3 text-xs font-semibold text-[var(--c10)]">
                  &gt; {status}
                </div>

                <div className="mt-3.5 grid grid-cols-4 gap-px border border-[var(--c30-line)] bg-[var(--c30-line)]">
                  <div className="bg-[var(--c60-deep)] p-2.5">
                    <div className="font-pixel text-[10px] text-[var(--c30-soft)]">BOXES</div>
                    <div className="font-pixel-title mt-1 text-sm text-[var(--c30)]">{stats.boxes}</div>
                  </div>
                  <div className="bg-[var(--c60-deep)] p-2.5">
                    <div className="font-pixel text-[10px] text-[var(--c10)]">AI [O]</div>
                    <div className="font-pixel-title mt-1 text-sm text-[var(--c10)]">{stats.aiWins}</div>
                  </div>
                  <div className="bg-[var(--c60-deep)] p-2.5">
                    <div className="font-pixel text-[10px] text-[var(--c30-soft)]">DRAW</div>
                    <div className="font-pixel-title mt-1 text-sm text-[var(--c30)]">{stats.draws}</div>
                  </div>
                  <div className="bg-[var(--c60-deep)] p-2.5">
                    <div className="font-pixel text-[10px] text-[var(--c30-soft)]">YOU [X]</div>
                    <div className="font-pixel-title mt-1 text-sm text-[var(--c30)]">{stats.humanWins}</div>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs text-[var(--c30-soft)]">
                +3 beads AI win · +1 draw · -1 loss (min 1). Numbers show last sampled bead counts.
              </p>
            </div>
          </div>
        </CyberExpand>
      </div>
    </CyberSection>
  );
}
