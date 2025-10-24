import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MenuIcon from '@mui/icons-material/Menu';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SettingsIcon from '@mui/icons-material/Settings';
import { useState } from 'react';
import { grey } from '@mui/material/colors';
import { Link } from 'react-router';

const pages = ['Home', 'Components', 'Pages', 'Docs'];

function MinimalAppBar() {
    const [anchorElNav, setAnchorElNav] = useState(null);
    const [activePage, setActivePage] = useState('Home');
    const lightColor = grey[500];

    const handleOpenNavMenu = (event) => {
        setAnchorElNav(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    const handlePageClick = (page) => {
        setActivePage(page);
        handleCloseNavMenu();
    };

    const handleSettingsClick = () => {
        handleCloseNavMenu();
    };
    return (
        <AppBar position="static" color="transparent" elevation={0}>
            <Container maxWidth="lg">
                <Toolbar
                    disableGutters
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    <Typography
                        variant="h6"
                        noWrap
                        component="a"
                        href="/"
                        sx={{
                            mr: 2,
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            fontSize: '1.5rem',
                            color: 'success.main',
                            textDecoration: 'none',
                        }}
                    >
                        LOGO
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                        <Box
                            sx={{
                                display: { xs: 'none', md: 'flex' },
                                gap: 2,
                                alignItems: 'center',
                            }}
                        >
                            {pages.map((page) => (
                                <Box key={page} sx={{ position: 'relative' }}>
                                    <Typography
                                        variant="button"
                                        component={Link}
                                        to='/'
                                        onClick={() => handlePageClick(page)}
                                        sx={{
                                            color: activePage === page ? 'success.main' : lightColor,
                                            textTransform: 'none',
                                            fontSize: '0.95rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 0.5,
                                            textDecoration: 'none',
                                        }}
                                    >
                                        {page}

                                        {page === 'Pages' && (
                                            <ExpandMoreIcon
                                                sx={{
                                                    fontSize: 18,
                                                    color:
                                                        activePage === page ? 'success.main' : lightColor,
                                                }}
                                            />
                                        )}
                                    </Typography>

                                    {activePage === page && (
                                        <Box
                                            sx={{
                                                position: 'absolute',
                                                top: 9,
                                                left: -6,
                                                transform: 'translateX(-50%)',
                                                width: 6,
                                                height: 6,
                                                borderRadius: '50%',
                                                bgcolor: 'success.main',
                                            }}
                                        />
                                    )}
                                </Box>
                            ))}

                            <IconButton
                                onClick={handleSettingsClick}
                                sx={{
                                    color: 'success.main',
                                    '&:hover': { color: 'success.dark', bgcolor: 'transparent' },
                                }}
                            >
                                <SettingsIcon />
                            </IconButton>
                        </Box>

                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <Button
                                variant="text"
                                sx={{
                                    textTransform: 'none',
                                    fontWeight: 500,
                                    color: 'text.primary',
                                    borderRadius: '8px',
                                    px: 2.5,
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    '&:hover': { bgcolor: 'action.hover' },
                                }}
                            >
                                Sign in
                            </Button>
                            <Button
                                variant="contained"
                                sx={{
                                    textTransform: 'none',
                                    bgcolor: 'black',
                                    color: 'white',
                                    fontWeight: 600,
                                    borderRadius: '8px',
                                    px: 2.5,
                                    '&:hover': { bgcolor: '#333' },
                                }}
                            >
                                Purchase
                            </Button>
                        </Box>

                        <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
                            <IconButton
                                size="large"
                                aria-label="menu"
                                aria-controls="menu-appbar"
                                aria-haspopup="true"
                                onClick={handleOpenNavMenu}
                                color="inherit"
                            >
                                <MenuIcon />
                            </IconButton>
                            <Menu
                                id="menu-appbar"
                                anchorEl={anchorElNav}
                                anchorOrigin={{
                                    vertical: 'bottom',
                                    horizontal: 'right',
                                }}
                                keepMounted
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                                open={Boolean(anchorElNav)}
                                onClose={handleCloseNavMenu}
                            >
                                {pages.map((page) => (
                                    <MenuItem key={page} onClick={() => handlePageClick(page)}>
                                        <Typography textAlign="center">{page}</Typography>
                                    </MenuItem>
                                ))}
                                <MenuItem onClick={handleSettingsClick}>
                                    <Typography textAlign="center">Settings</Typography>
                                </MenuItem>
                            </Menu>
                        </Box>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
}

export default MinimalAppBar;
