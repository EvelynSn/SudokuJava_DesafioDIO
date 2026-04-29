package com.example.sudoku.service;

import com.example.sudoku.util.SudokuGenerator;
import org.springframework.stereotype.Service;

@Service
public class SudokuService {

    public int[][] generateBoard() {
        return SudokuGenerator.generateSudoku();
    }
}
