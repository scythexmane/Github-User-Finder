// src/components/RepoList.tsx
import React, { useState, useMemo } from "react";
import {
  Box,
  Typography,
  Chip,
  useTheme,
  Card,
  CardActionArea,
  ListItemText,
  ListItemIcon,
  CircularProgress,
  Pagination,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import LanguageIcon from "@mui/icons-material/Code";
import UpdateIcon from "@mui/icons-material/Update";
import { useGithub } from "../context/GithubProvider";
import type { Repo } from "../context/types";

const REPOS_PER_PAGE = 10;

const CARD_BASE_SX = {
  borderRadius: 2,
  boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
  transition: "box-shadow 0.3s, transform 0.2s",
};

const STAT_ICON_SX = { minWidth: 100, justifyContent: "flex-end", ml: 3, display: { xs: "none", sm: "flex" } };

const RepoCard: React.FC<{ repo: Repo }> = ({ repo }) => {
  const theme = useTheme();
  const chipBg =
    theme.palette.mode === "light"
      ? "rgba(25, 118, 210, 0.04)"
      : "rgba(144, 202, 249, 0.08)";

  const cardHoverSx = {
    "&:hover": {
      boxShadow: theme.shadows[4],
      transform: "translateY(-2px)",
    },
  };

  return (
    <Box sx={{ my: 1.5, px: 1 }}>
      <Card variant="outlined" sx={{ ...CARD_BASE_SX, ...cardHoverSx }}>
        <CardActionArea
          component="a"
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: { xs: 2, sm: 3 },
          }}
        >
          <ListItemText
            primary={
              <Typography
                variant="h6"
                fontWeight={600}
                color="text.primary"
                sx={{
                  fontSize: { xs: "1.1rem", sm: "1.25rem" },
                  mb: 0.5,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {repo.name}
              </Typography>
            }
            secondary={
              <Box sx={{ mt: 1 }}>
                <Typography variant="body2" color="text.secondary" mb={1} sx={{ lineHeight: 1.4 }}>
                  {repo.description || "No description provided."}
                </Typography>
                <Box display="flex" alignItems="center" flexWrap="wrap" gap={1}>
                  {repo.language && (
                    <Chip
                      icon={<LanguageIcon fontSize="small" />}
                      label={repo.language}
                      size="small"
                      variant="outlined"
                      color="primary"
                      sx={{ fontWeight: 500, backgroundColor: chipBg }}
                    />
                  )}
                  <Chip
                    icon={<UpdateIcon fontSize="small" />}
                    label={`Updated: ${new Date(repo.updated_at).toLocaleDateString()}`}
                    size="small"
                    variant="outlined"
                    sx={{ fontWeight: 500, color: theme.palette.text.secondary }}
                  />
                </Box>
              </Box>
            }
          />

          <ListItemIcon sx={STAT_ICON_SX}>
            <Box display="flex" alignItems="center">
              <StarIcon sx={{ color: theme.palette.warning.main, mr: 0.5 }} fontSize="medium" />
              <Typography variant="body1" fontWeight={700} color="text.primary">
                {repo.stargazers_count.toLocaleString()}
              </Typography>
            </Box>
          </ListItemIcon>
        </CardActionArea>
      </Card>
    </Box>
  );
};

export const RepoList = () => {
  const { repos, loading, user } = useGithub();
  const [page, setPage] = useState(1);

  const totalPages = repos ? Math.ceil(repos.length / REPOS_PER_PAGE) : 0;

  const paginatedRepos = useMemo(() => {
    if (!repos) return [];
    const startIndex = (page - 1) * REPOS_PER_PAGE;
    return repos.slice(startIndex, startIndex + REPOS_PER_PAGE);
  }, [repos, page]);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", py: 4 }}>
        <CircularProgress sx={{ mb: 2 }} />
        <Typography variant="body2" color="text.secondary">
          Loading repositories...
        </Typography>
      </Box>
    );
  }

  if (!user) return null;

  if (!repos.length) {
    return (
      <Box sx={{ py: 3 }}>
        <Typography variant="body2" color="text.secondary" align="center">
          No repositories found.
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      {paginatedRepos.map((repo) => (
        <RepoCard key={repo.id} repo={repo} />
      ))}

      {repos.length > 0 && totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handleChange}
            color="primary"
            size="large"
            sx={{
              "& .MuiPaginationItem-root": {
                borderRadius: 1,
              },
            }}
          />
        </Box>
      )}
    </Box>
  );
};