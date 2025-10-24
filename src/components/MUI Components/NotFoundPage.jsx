// NotFoundPage.jsx
import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import SettingsIcon from "@mui/icons-material/Settings";
import notFound from "../../assets/notFound.svg";
import { Link } from "react-router";
export default function NotFoundPage() {
    return (
        <>
            <AppBar position="static" color="transparent" elevation={0}>
                <Container maxWidth="lg">
                    <Toolbar
                        disableGutters
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            py: 2,
                        }}
                    >
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Typography
                                variant="h6"
                                component={Link}
                                to="/"
                                sx={{
                                    textDecoration: "none",
                                    fontWeight: 800,
                                    color: "success.main",
                                    fontFamily: "monospace",
                                }}
                            >
                                Logo.
                            </Typography>
                        </Box>

                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Typography variant="body2" color="text.secondary">
                                Need help?
                            </Typography>
                            <IconButton
                                size="small"
                                aria-label="help"
                                sx={{ color: "text.secondary" }}
                                onClick={() => {
                                }}
                            >
                                <SettingsIcon />
                            </IconButton>
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>

            <Container maxWidth="lg">
                <Stack
                    alignItems="center"
                    spacing={3}
                    sx={{ mt: { xs: 8, md: 12 }, mb: { xs: 8, md: 12 } }}
                >
                    <Typography
                        component="h1"
                        variant="h4"
                        align="center"
                        sx={{ fontWeight: 800 }}
                    >
                        Sorry, page not found!
                    </Typography>

                    <Typography
                        variant="body1"
                        color="text.secondary"
                        align="center"
                        sx={{ maxWidth: 680 }}
                    >
                        Sorry, we couldn’t find the page you’re looking for.
                        Perhaps you’ve mistyped the URL? Be sure to check your spelling.
                    </Typography>

                    <Box
                        component="img"
                        src={notFound} alt="404 illustration"
                        sx={{
                            width: { xs: 260, sm: 340, md: 420 },
                            display: "block",
                            mt: 4,
                        }}
                    />
                </Stack>
            </Container>
        </>
    );
}
