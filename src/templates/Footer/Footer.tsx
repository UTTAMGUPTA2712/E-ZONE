/* eslint-disable react/jsx-indent-props */
/* eslint-disable react/jsx-indent */
import { Add, Google, Instagram, LinkedIn, Menu } from '@mui/icons-material';
import { AppBar, Box, IconButton, Stack, Toolbar } from '@mui/material';
// Removed useNavigate, not needed for current navigation (window.open is used)

export const Footer = () => {
    // No need for navigate, not used
    return (
        <Stack id="contact" direction="row" alignItems="center" sx={{ minHeight: '80px', background: '#0f0f0f', color: '#f0f0f0' }}>
            <Box sx={{ flexGrow: 1 }}>
                <IconButton
                    size="large"
                    edge="start"
                    color="inherit"
                    aria-label="menu"
                    sx={{ ml: 2 }}
                >
                    <Menu />
                </IconButton>
            </Box>
            <Box>
                <IconButton
                    size="large"
                    edge="start"
                    color="inherit"
                    aria-label="menu"
                    sx={{ mr: 2 }}
                    onClick={() => window.open('https://www.instagram.com/')}
                >
                    <Instagram />
                </IconButton>
                <IconButton
                    size="large"
                    edge="start"
                    color="inherit"
                    aria-label="menu"
                    sx={{ mr: 2 }}
                    onClick={() => window.open('https://www.linkedin.com/')}
                >
                    <LinkedIn />
                </IconButton>
                <IconButton
                    size="large"
                    edge="start"
                    color="inherit"
                    aria-label="menu"
                    sx={{ mr: 2 }}
                    onClick={() => window.open('https://www.google.com/')}
                >
                    <Google />
                </IconButton>
            </Box>
        </Stack>
    );
};
