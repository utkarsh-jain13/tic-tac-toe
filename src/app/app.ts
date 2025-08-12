import {
  ChangeDetectionStrategy,
  Component,
  signal,
  computed,
  Input,
  input,
} from '@angular/core';

type Mark = 'X' | 'O' | null;

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  board = signal<Mark[][]>(this.createEmptyBoard());
  xTurn = signal<boolean>(true);
  winner = signal<'X' | 'O' | 'Draw' | null>(null);

  currentPlayer = computed(() => (this.xTurn() ? 'X' : 'O'));

  play(row: number, col: number) {
    const board = this.board().map((rowArr) => [...rowArr]);
    if (board[row][col] !== null || this.winner() !== null) return;
    board[row][col] = this.currentPlayer();
    this.board.set(board);
    this.xTurn.set(!this.xTurn());
    this.winner.set(this.checkWinner(board));
  }

  reset() {
    this.board.set(this.createEmptyBoard());
    this.xTurn.set(true);
    this.winner.set(null);
  }

  private createEmptyBoard(): Mark[][] {
    return [
      [null, null, null],
      [null, null, null],
      [null, null, null],
    ];
  }

  private checkWinner(
    board: Mark[][] = this.board()
  ): 'X' | 'O' | 'Draw' | null {
    const winningLines: [number, number][][] = [
      // Rows
      [
        [0, 0],
        [0, 1],
        [0, 2],
      ],
      [
        [1, 0],
        [1, 1],
        [1, 2],
      ],
      [
        [2, 0],
        [2, 1],
        [2, 2],
      ],
      // Columns
      [
        [0, 0],
        [1, 0],
        [2, 0],
      ],
      [
        [0, 1],
        [1, 1],
        [2, 1],
      ],
      [
        [0, 2],
        [1, 2],
        [2, 2],
      ],
      // Diagonals
      [
        [0, 0],
        [1, 1],
        [2, 2],
      ],
      [
        [0, 2],
        [1, 1],
        [2, 0],
      ],
    ];

    for (const line of winningLines) {
      const [[r1, c1], [r2, c2], [r3, c3]] = line;
      const mark = board[r1][c1];
      if (mark && mark === board[r2][c2] && mark === board[r3][c3]) {
        return mark; // 'X' or 'O'
      }
    }

    // Draw check
    const isFull = board.every((row) => row.every((cell) => cell !== null));
    return isFull ? 'Draw' : null;
  }
}
