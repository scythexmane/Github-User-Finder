import React, { useState } from "react";
import {
  TextField,
  IconButton,
  InputAdornment,
  Box,
  Tooltip,
  CircularProgress,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useGithub } from "../context/GithubProvider";
import { useTheme } from "@mui/material/styles";

const RADIUS = "12px";

// Styles for the unified search field (Apple-inspired)
const getFieldStyle = (theme, hasError) => ({
  "& .MuiOutlinedInput-root": {
    backgroundColor: theme.palette.background.paper,
    borderRadius: RADIUS,
    height: '56px',
    transition: "all 0.3s ease-in-out",

    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: hasError ? theme.palette.error.main : theme.palette.divider,
      borderWidth: '1px',
    },
    "&.Mui-focused": {
      "& .MuiOutlinedInput-notchedOutline": {
         borderColor: theme.palette.primary.light,
         boxShadow: `0 0 0 3px ${theme.palette.primary.light}20`,
         borderWidth: '1px',
      },
    },
  },
  '& .MuiInputBase-input': {
      padding: '16px 14px',
      fontSize: '1.0rem',
      '&::placeholder': {
        color: theme.palette.text.secondary,
        opacity: 0.7,
      }
  },
  '& .MuiFormHelperText-root': { display: 'none' },
});

// Styles for the action button
const getButtonStyle = (theme) => ({
    borderRadius: RADIUS,
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    "&:hover": {
        backgroundColor: theme.palette.primary.dark,
        boxShadow: "0 3px 8px rgba(0, 0, 0, 0.15)",
    },
    transition: 'all 0.2s ease-in-out',
    width: '40px',
    height: '40px',
    margin: '-4px -4px -4px 8px',
});

const CONTAINER_SX = {
  width: "100%",
  maxWidth: "600px",
  margin: "40px auto 30px auto",
  display: 'flex',
  alignItems: 'center',
};

export const SearchBar = () => {
  const [value, setValue] = useState("");
  const [inputError, setInputError] = useState("");
  const theme = useTheme();

  const { searchUser, loading: isLoading, error: globalError } = useGithub();

  const hasError = !!inputError || !!globalError;
  const currentErrorText = inputError || globalError || "Search is limited by GitHub's API.";

  const handleSearch = () => {
    const trimmed = value.trim();

    if (isLoading) return;

    if (!trimmed) {
      setInputError("Please enter a GitHub username.");
      return;
    }

    setInputError("");
    searchUser(trimmed);
  };

  const handleChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    if (inputError && newValue.trim()) setInputError("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <Box sx={CONTAINER_SX}>
      <TextField
        fullWidth
        error={hasError}
        label="Search GitHub User"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="e.g. apple, elonmusk"
        variant="outlined"
        disabled={isLoading}
        helperText={currentErrorText}
        FormHelperTextProps={{ sx: { display: 'none' } }}
        sx={getFieldStyle(theme, hasError)}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Tooltip title={currentErrorText} enterDelay={500} placement="top">
                <span>
                  <IconButton
                    onClick={handleSearch}
                    disabled={isLoading}
                    aria-label="search github user"
                    sx={getButtonStyle(theme)}
                  >
                    {isLoading ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : (
                      <SearchIcon fontSize="small" />
                    )}
                  </IconButton>
                </span>
              </Tooltip>
            </InputAdornment>
          ),
        }}
      />
    </Box>
  );
};