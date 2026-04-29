package com.example.sudoku.controller;

import com.example.sudoku.service.SudokuService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/sudoku")
@CrossOrigin(origins = "*")
public class SudokuController {

    @Autowired
    private SudokuService sudokuService;

    @GetMapping
    public int[][] getBoard() {
        return sudokuService.generateBoard();
    }
}
