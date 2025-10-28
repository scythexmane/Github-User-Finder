import React from "react";
import { Container, Box, Alert, Typography, useTheme, Stack } from "@mui/material";
import { motion } from "framer-motion";
import { SearchBar } from "../components/Searchbar";
import { ProfileCard } from "../components/ProfileCard";
import { RepoList } from "../components/RepoList";
import { ThemeToggle } from "../components/ThemeToggle";
import { useGithub } from "../context/GithubProvider";

export default function Home() {
  const { error } = useGithub();
  const theme = useTheme();
  
  // 💡 Apple-стиль: Сдержанные, едва заметные градиенты, имитирующие светлую/темную поверхность.
  const backgroundStyle = {
    minHeight: "100vh",
    // 💡 Используем цвет поверхности для основного фона (theme.palette.background.default)
    bgcolor: "background.default", 
    color: "text.primary",
    transition: "background-color 0.5s ease, color 0.5s ease",
    
    // 💡 Очень мягкий градиент: 
    backgroundImage:
      theme.palette.mode === "light"
        ? "linear-gradient(135deg, #f7f7f7 0%, #e0e0e0 100%)" // Очень светлые, серые оттенки
        : "linear-gradient(135deg, #0d1117 0%, #1e242c 100%)", // Более глубокие и сдержанные темные тона
  };
  
  // Конфигурация анимации для "премиального" появления (плавный подъем)
  const fadeUp = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] }, // Более "мягкая" кривая ускорения
  };


  return (
    <Box sx={backgroundStyle}>
      <Container maxWidth="md" sx={{ py: 8 }}> {/* 💡 Увеличенный вертикальный отступ (py: 8) для воздушности */}
        
        {/* === Шапка: Сдержанный, Балансирующий Заголовок === */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={6} // 💡 Увеличенный отступ снизу
        >
          <Typography
            variant="h5" // 💡 Немного уменьшим размер заголовка для элегантности
            fontWeight={600} // 💡 Менее "кричащий" жирный шрифт
            color="text.primary" // 💡 Используем цвет текста, а не primary, чтобы он выглядел частью ОС
            sx={{ letterSpacing: 0.5 }} // Легкое увеличение межбуквенного интервала
          >
            GitHub Finder
          </Typography>
          <ThemeToggle />
        </Box>
        
        {/* === Поисковая Строка === */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
        >
          <SearchBar />
        </motion.div>

        {/* === Сообщение об Ошибке === */}
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }} // Скрываем переполнение при анимации высоты
          >
            <Alert 
                severity="error" 
                sx={{ 
                    mt: 3, 
                    borderRadius: 3, // Большие скругления
                    fontWeight: 500,
                    boxShadow: "0 2px 8px rgba(255, 0, 0, 0.1)", // Мягкая тень для ошибки
                }}
            >
              {error}
            </Alert>
          </motion.div>
        )}
        
        {/* === Блок Контента (Карточка и Репозитории) === */}
        <Stack spacing={4} mt={4}> {/* 💡 Используем Stack для контроля отступов между большими блоками */}
            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.2 }}
            >
              <ProfileCard />
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.3 }}
            >
              <RepoList />
            </motion.div>
        </Stack>

      </Container>
    </Box>
  );
}