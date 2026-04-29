import React, { useEffect, useState } from "react";
import "./SudokuBoard.css";

function SudokuBoard() {
  const [board, setBoard] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/sudoku")
      .then(res => res.json())
      .then(data => setBoard(data));
  }, []);

const handleChange = (row, col, value) => {
  const newBoard = [...board];

  const num = parseInt(value);

  if (value === "" || isNaN(num)) {
    newBoard[row][col] = 0;
  } else if (num >= 1 && num <= 9) {
    newBoard[row][col] = num;
  }

  setBoard(newBoard);
};

  return (
    <div className="grid">
      {board.map((row, i) =>
        row.map((cell, j) => (
          <input
            key={`${i}-${j}`}
            className="cell"
            value={cell === 0 ? "" : cell}
            maxLength="1"
            onChange={(e) => handleChange(i, j, e.target.value)}
          />
        ))
      )}
    </div>
  );
}

export default SudokuBoard;
