import { View, Text } from "@tarojs/components";
import { useState, useCallback } from "react";
import "./index.scss";

const ROWS = 8;
const COLS = 8;
const COLORS = ["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#ff922b"];

interface Cell { color: number; selected: boolean; }

export default function GamePage() {
  const [grid, setGrid] = useState<Cell[][]>(() =>
    Array.from({ length: ROWS }, () =>
      Array.from({ length: COLS }, () => ({
        color: Math.floor(Math.random() * COLORS.length),
        selected: false,
      }))
    )
  );
  const [score, setScore] = useState(0);

  const onCellClick = useCallback((r: number, c: number) => {
    setGrid(prev => prev.map((row, ri) =>
      row.map((cell, ci) => ({
        ...cell,
        selected: ri === r && ci === c ? !cell.selected : false,
      }))
    ));
  }, []);

  return (
    <View className="game-page">
      <View className="header">
        <Text className="score">Score: {score}</Text>
      </View>
      <View className="grid">
        {grid.map((row, ri) => (
          <View key={ri} className="row">
            {row.map((cell, ci) => (
              <View
                key={ci}
                className={`cell ${cell.selected ? "selected" : ""}`}
                style={{ backgroundColor: COLORS[cell.color] }}
                onClick={() => onCellClick(ri, ci)}
              />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}
