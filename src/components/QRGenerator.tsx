import { Award } from 'lucide-react';

interface QRGeneratorProps {
  value: string;
  size?: number;
}

export default function QRGenerator({ value, size = 160 }: QRGeneratorProps) {
  // A standard Version 1 QR Code has a 21x21 grid size
  const gridSize = 21;

  // Simple hashing function to create a seed for deterministic pseudo-random modules
  const getHash = (str: string): number => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash);
  };

  const hashSeed = getHash(value);

  // Generate 21x21 matrix procedurally
  const matrix: boolean[][] = Array(gridSize)
    .fill(null)
    .map(() => Array(gridSize).fill(false));

  // Function to draw Finder Patterns (7x7 outer, 5x5 white, 3x3 black)
  const drawFinderPattern = (startX: number, startY: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const x = startX + c;
        const y = startY + r;

        // Outer 7x7 border is black
        const isOuterBorder = r === 0 || r === 6 || c === 0 || c === 6;
        // Inner 3x3 square is black
        const isInnerBlack = r >= 2 && r <= 4 && c >= 2 && c <= 4;

        matrix[y][x] = isOuterBorder || isInnerBlack;
      }
    }
  };

  // 1. Draw three standard Finder Patterns
  drawFinderPattern(0, 0); // Top-Left
  drawFinderPattern(14, 0); // Top-Right
  drawFinderPattern(0, 14); // Bottom-Left

  // 2. Draw standard separators (white buffer zones around finders)
  const clearSeparator = (startX: number, startY: number, size: number) => {
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const x = startX + c;
        const y = startY + r;
        if (x >= 0 && x < gridSize && y >= 0 && y < gridSize) {
          // If it's not part of the actual finder pattern center or border, clear it
          const innerX = x - startX;
          const innerY = y - startY;
          const isFinder = innerX < 7 && innerY < 7;
          if (!isFinder) {
            matrix[y][x] = false;
          }
        }
      }
    }
  };

  // Clear spaces around finders
  for (let i = 0; i < 8; i++) {
    if (7 < gridSize) matrix[7][i] = false;
    if (7 < gridSize) matrix[i][7] = false;
    if (13 < gridSize) matrix[7][13 + i] = false;
    if (13 < gridSize) matrix[i][13] = false;
    if (13 < gridSize) matrix[13][i] = false;
    if (13 < gridSize) matrix[13 + i][7] = false;
  }

  // 3. Draw Timing Patterns (alternating black/white lines at row 6 and column 6)
  for (let i = 8; i < 13; i++) {
    matrix[6][i] = i % 2 === 0;
    matrix[i][6] = i % 2 === 0;
  }

  // 4. Populate remaining pixels pseudo-randomly
  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      // Check if coordinates belong to Finder Patterns or Timing lines
      const isTopLeftFinder = x < 8 && y < 8;
      const isTopRightFinder = x >= 13 && y < 8;
      const isBottomLeftFinder = x < 8 && y >= 13;
      const isTimingPattern = x === 6 || y === 6;

      if (!isTopLeftFinder && !isTopRightFinder && !isBottomLeftFinder && !isTimingPattern) {
        // Deterministic noise using the hash seed
        const val = Math.abs(Math.sin(hashSeed + x * 29 + y * 73));
        matrix[y][x] = val > 0.47;
      }
    }
  }

  // 5. Draw a small central badge space (clear 3x3 in the center for a MoEYS icon badge)
  const centerStart = 9; // 9, 10, 11 (center of 21x21)
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      matrix[centerStart + r][centerStart + c] = false;
    }
  }

  // Calculate cell size
  const cellSize = size / gridSize;

  return (
    <div className="relative inline-block bg-white p-2.5 rounded-xl border border-slate-100 shadow-inner" style={{ width: size + 20, height: size + 20 }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="text-slate-900"
      >
        {matrix.map((row, y) =>
          row.map((active, x) => {
            if (!active) return null;
            return (
              <rect
                key={`${x}-${y}`}
                x={x * cellSize}
                y={y * cellSize}
                width={cellSize}
                height={cellSize}
                fill="currentColor"
                rx={cellSize * 0.15} // Slightly rounded pixels for modern tech design
              />
            );
          })
        )}
      </svg>

      {/* Decorative center logo badge */}
      <div
        className="absolute inset-0 m-auto bg-moeys-blue text-yellow-400 rounded-full flex items-center justify-center border border-white shadow-md"
        style={{ width: size * 0.22, height: size * 0.22 }}
      >
        <Award className="w-4 h-4" />
      </div>
    </div>
  );
}
