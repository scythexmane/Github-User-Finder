// src/components/ThemeToggle.tsx
import React from "react";
import { IconButton, Tooltip, Box } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useThemeMode } from "../context/ThemeContext";

export const ThemeToggle = () => {
  const { mode, toggleTheme } = useThemeMode();
  const isLight = mode === "light";

  // Стилизация для "Apple-стайла":
  // 1. Иконка с нейтральным цветом (цвет иконки в Apple обычно нейтральный/серый).
  // 2. Добавим Box для имитации эффекта "плавающей" кнопки (если она в углу экрана).
  const iconButtonStyle = {
    // Нейтральный цвет, чтобы не перебивать основной контент
    color: "text.secondary", 
    // Увеличенный размер для лучшего взаимодействия
    fontSize: 28, 
    // Плавный переход для цвета и вращения
    transition: "transform 0.3s ease-in-out, color 0.3s ease-in-out", 
    
    // Эффект при наведении: легкое увеличение и выделение
    "&:hover": {
      color: isLight ? "primary.main" : "secondary.main", // Небольшое цветовое выделение при наведении
      bgcolor: "action.hover", // Очень легкий фон при наведении
      transform: "scale(1.1)", // Небольшое "подпрыгивание"
    },
    // Добавим больше воздуха вокруг иконки
    p: 1.5
  };
    
  return (
    <Tooltip title={`Switch to ${isLight ? "dark" : "light"} mode`} enterDelay={500}>
      <IconButton
        onClick={toggleTheme}
        // Используем Box как контейнер для применения стилей Card/Paper, 
        // если нужно имитировать эффект "плавающей" кнопки с фоном/тенями.
        sx={{ 
            borderRadius: 2, 
            ...iconButtonStyle // Применяем стили кнопки
        }}
        aria-label="Toggle theme mode"
      >
        {isLight ? (
          <DarkModeIcon sx={{ transform: "rotate(10deg)" }} fontSize="inherit" />
        ) : (
          <LightModeIcon sx={{ transform: "rotate(-10deg)" }} fontSize="inherit" />
        )}
      </IconButton>
    </Tooltip>
  );
};