import React from "react";
import {
  Card,
  Avatar,
  Typography,
  Button,
  Box,
  Stack,
  Link,
  Tooltip,
  Divider,
  useTheme,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PeopleIcon from "@mui/icons-material/People";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PersonAddAltIcon from "@mui/icons-material/PersonAddAlt";
import { useGithub } from "../context/GithubProvider";

export const ProfileCard = () => {
  const { user } = useGithub();
  const theme = useTheme();
  if (!user) return null;

  return (
    <Card
      sx={{
        borderRadius: 4,
        boxShadow:
          theme.palette.mode === "light"
            ? "0 4px 14px rgba(0,0,0,0.08)"
            : "0 4px 18px rgba(0,0,0,0.4)",
        p: { xs: 2.5, sm: 4 },
        backgroundColor: "background.paper",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow:
            theme.palette.mode === "light"
              ? "0 6px 20px rgba(0,0,0,0.12)"
              : "0 6px 22px rgba(0,0,0,0.6)",
        },
      }}
    >
      {/* Верхняя часть */}
      <Box
        display="flex"
        flexDirection={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "center", sm: "flex-start" }}
        gap={{ xs: 2.5, sm: 3 }}
        textAlign={{ xs: "center", sm: "left" }}
      >
        <Avatar
          src={user.avatar_url}
          alt={user.login}
          sx={{
            width: { xs: 90, sm: 110 },
            height: { xs: 90, sm: 110 },
            border: "2px solid",
            borderColor:
              theme.palette.mode === "light" ? "grey.200" : "grey.800",
          }}
        />

        <Box flex={1}>
          <Typography
            variant="h5"
            fontWeight={700}
            color="text.primary"
            sx={{
              fontSize: { xs: "1.3rem", sm: "1.6rem" },
            }}
          >
            {user.name || user.login}
          </Typography>

          <Typography
            variant="subtitle1"
            color="text.secondary"
            mb={user.bio ? 1 : 2}
            sx={{ fontSize: { xs: "0.9rem", sm: "1rem" } }}
          >
            @{user.login}
          </Typography>

          {user.bio && (
            <Typography
              variant="body1"
              color="text.primary"
              sx={{
                mb: 2,
                maxWidth: { xs: "100%", sm: "80%" },
                mx: { xs: "auto", sm: 0 },
              }}
            >
              {user.bio}
            </Typography>
          )}

          <Button
            component={Link}
            href={user.html_url}
            target="_blank"
            rel="noopener"
            variant="outlined"
            color="primary"
            size="medium"
            endIcon={<ArrowForwardIcon fontSize="small" />}
            sx={{
              fontWeight: 600,
              borderRadius: 2,
              textTransform: "none",
              px: 2.5,
            }}
          >
            View GitHub Profile
          </Button>
        </Box>
      </Box>

      <Divider sx={{ my: { xs: 2.5, sm: 3 } }} />

      {/* Нижний блок со статистикой */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 1.5, sm: 3 }}
        justifyContent={{ xs: "center", sm: "flex-start" }}
        alignItems={{ xs: "flex-start", sm: "center" }}
        divider={
          <Divider
            orientation="vertical"
            flexItem
            sx={{ display: { xs: "none", sm: "block" } }}
          />
        }
        sx={{
          textAlign: { xs: "left", sm: "inherit" },
        }}
      >
        <Tooltip title="Followers on GitHub">
          <Box
            display="flex"
            alignItems="center"
            gap={1}
            width={{ xs: "100%", sm: "auto" }}
          >
            <PeopleIcon fontSize="small" color="action" />
            <Typography variant="body1" fontWeight={600}>
              {user.followers}
              <Typography
                component="span"
                variant="body2"
                color="text.secondary"
                ml={0.5}
              >
                Followers
              </Typography>
            </Typography>
          </Box>
        </Tooltip>

        <Tooltip title="Users this person is following">
          <Box
            display="flex"
            alignItems="center"
            gap={1}
            width={{ xs: "100%", sm: "auto" }}
          >
            <PersonAddAltIcon fontSize="small" color="action" />
            <Typography variant="body1" fontWeight={600}>
              {user.following}
              <Typography
                component="span"
                variant="body2"
                color="text.secondary"
                ml={0.5}
              >
                Following
              </Typography>
            </Typography>
          </Box>
        </Tooltip>

        {user.location && (
          <Tooltip title="Location">
            <Box
              display="flex"
              alignItems="center"
              gap={1}
              width={{ xs: "100%", sm: "auto" }}
            >
              <LocationOnIcon fontSize="small" color="action" />
              <Typography
                variant="body1"
                color="text.primary"
                sx={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  maxWidth: { xs: "100%", sm: 200 },
                }}
              >
                {user.location}
              </Typography>
            </Box>
          </Tooltip>
        )}
      </Stack>
    </Card>
  );
};
