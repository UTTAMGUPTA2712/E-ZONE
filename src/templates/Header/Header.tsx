/* eslint-disable react/jsx-indent-props */
/* eslint-disable react/jsx-indent */
"use client";
import { AppBar, Avatar, Button, Divider, IconButton, ListItemIcon, Menu, MenuItem, Stack, Toolbar, Typography, useMediaQuery, useTheme, Drawer, List, ListItem, ListItemButton, ListItemText, Box } from '@mui/material';
import { useRouter, usePathname } from 'next/navigation';
import { AdminPanelSettings, Info, KeyboardArrowDown, KeyboardArrowUp, Logout, School, MenuBook, Menu as MenuIcon, Close, Person } from '@mui/icons-material';
import { GoogleLogin } from 'src/utils';
import { useAppDispatch, useAppSelector, useNotification } from 'src/hooks';
import { logout, logUser } from 'src/store';
import { useState } from 'react';

export const Header = () => {
    const user = useAppSelector((state) => state.auth.user);
    const showNotification = useNotification();
    const dispatch = useAppDispatch();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const navigationItems = [
        { label: 'Courses', path: '/courses', icon: <MenuBook />, requiresAuth: true },
        { label: 'About Us', path: '/about', icon: <Info />, requiresAuth: false },
        { label: 'Profile', path: '/profile', icon: <Person />, requiresAuth: true },
    ];

    if (isMobile) {
        return (
            <>
                <AppBar position="fixed" sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
                    <Toolbar>
                        <Typography 
                            variant="h6" 
                            component="div" 
                            sx={{ flexGrow: 1, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                            onClick={() => router.push('/')}
                        >
                            <School sx={{ mr: 1 }} />
                            EduCenter
                        </Typography>
                        <IconButton color="inherit" onClick={toggleMobileMenu}>
                            {mobileMenuOpen ? <Close /> : <MenuIcon />}
                        </IconButton>
                    </Toolbar>
                </AppBar>
                <Drawer
                    anchor="right"
                    open={mobileMenuOpen}
                    onClose={() => setMobileMenuOpen(false)}
                    sx={{
                        '& .MuiDrawer-paper': {
                            width: 280,
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                            pt: 8
                        }
                    }}
                >
                    <Box sx={{ p: 2 }}>
                        {user && (
                            <Box sx={{ mb: 3, textAlign: 'center' }}>
                                <Avatar sx={{ width: 60, height: 60, mx: 'auto', mb: 1 }} src={user.photo}>
                                    {user.name?.[0]?.toUpperCase()}
                                </Avatar>
                                <Typography variant="subtitle1">{user.name || user.email}</Typography>
                                <Typography variant="caption" sx={{ opacity: 0.8 }}>
                                    {user.role === 'admin' ? 'Administrator' : user.role === 'student' ? 'Student' : 'User'}
                                </Typography>
                            </Box>
                        )}
                        <List>
                            {navigationItems.map((item) => {
                                if (item.requiresAuth && !user) return null;
                                return (
                                    <ListItem key={item.path} disablePadding>
                                        <ListItemButton
                                            onClick={() => {
                                                router.push(item.path);
                                                setMobileMenuOpen(false);
                                            }}
                                            sx={{
                                                borderRadius: 1,
                                                mb: 1,
                                                backgroundColor: pathname.startsWith(item.path) ? 'rgba(255,255,255,0.2)' : 'transparent'
                                            }}
                                        >
                                            {item.icon}
                                            <ListItemText primary={item.label} sx={{ ml: 2 }} />
                                        </ListItemButton>
                                    </ListItem>
                                );
                            })}
                            {user?.role === 'admin' && (
                                <ListItem disablePadding>
                                    <ListItemButton
                                        onClick={() => {
                                            router.push('/admin');
                                            setMobileMenuOpen(false);
                                        }}
                                        sx={{
                                            borderRadius: 1,
                                            mb: 1,
                                            backgroundColor: pathname.startsWith('/admin') ? 'rgba(255,255,255,0.2)' : 'transparent'
                                        }}
                                    >
                                        <AdminPanelSettings />
                                        <ListItemText primary="Admin Panel" sx={{ ml: 2 }} />
                                    </ListItemButton>
                                </ListItem>
                            )}
                            <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.3)' }} />
                            {user ? (
                                <ListItem disablePadding>
                                    <ListItemButton
                                        onClick={() => {
                                            dispatch(logout());
                                            setMobileMenuOpen(false);
                                        }}
                                        sx={{ borderRadius: 1, color: '#ffcdd2' }}
                                    >
                                        <Logout />
                                        <ListItemText primary="Logout" sx={{ ml: 2 }} />
                                    </ListItemButton>
                                </ListItem>
                            ) : (
                                <ListItem disablePadding>
                                    <ListItemButton
                                        onClick={() => {
                                            router.push('/login');
                                            setMobileMenuOpen(false);
                                        }}
                                        sx={{ borderRadius: 1 }}
                                    >
                                        <Person />
                                        <ListItemText primary="Login" sx={{ ml: 2 }} />
                                    </ListItemButton>
                                </ListItem>
                            )}
                        </List>
                    </Box>
                </Drawer>
            </>
        );
    }

    return (
        <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', boxShadow: '0 2px 20px rgba(0,0,0,0.1)' }}>
            <Toolbar>
                <Typography 
                    variant="h6" 
                    component="div" 
                    sx={{ flexGrow: 1, cursor: 'pointer', display: 'flex', alignItems: 'center', fontWeight: 700 }}
                    onClick={() => router.push('/')}
                >
                    <School sx={{ mr: 1 }} />
                    EduCenter
                </Typography>
                {user && (
                    <Button
                        startIcon={<MenuBook />}
                        onClick={() => router.push('/courses')}
                        sx={{ 
                            color: 'white', 
                            mr: 1,
                            backgroundColor: pathname.startsWith('/courses') ? 'rgba(255,255,255,0.2)' : 'transparent',
                            '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
                        }}
                    >
                        Courses
                    </Button>
                )}
                <Button
                    startIcon={<Info />}
                    onClick={() => router.push('/about')}
                    sx={{ 
                        color: 'white', 
                        mr: 1,
                        backgroundColor: pathname.startsWith('/about') ? 'rgba(255,255,255,0.2)' : 'transparent',
                        '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
                    }}
                >
                    About
                </Button>
                {user && (
                    <Button
                        startIcon={<Person />}
                        onClick={() => router.push('/profile')}
                        sx={{ 
                            color: 'white', 
                            mr: 1,
                            backgroundColor: pathname.startsWith('/profile') ? 'rgba(255,255,255,0.2)' : 'transparent',
                            '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
                        }}
                    >
                        Profile
                    </Button>
                )}
                {user?.role === 'admin' && (
                    <Button
                        startIcon={<AdminPanelSettings />}
                        onClick={() => router.push('/admin')}
                        sx={{ 
                            color: 'white', 
                            mr: 1,
                            backgroundColor: pathname.startsWith('/admin') ? 'rgba(255,255,255,0.2)' : 'transparent',
                            '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
                        }}
                    >
                        Admin
                    </Button>
                )}
                {
                    user
                        ? (
                            <>
                                <Stack
                                    direction="row"
                                    justifyContent="center"
                                    alignItems="center"
                                    gap={1}
                                    sx={{ cursor: 'pointer', ml: 1 }}
                                    onClick={handleMenu}
                                >
                                    <Avatar sx={{ width: '32px', height: '32px' }} alt={user.name} src={user.photo}>{user.name?.[0]?.toUpperCase()}</Avatar>
                                    {anchorEl
                                        ? <KeyboardArrowUp fontSize="small" />
                                        : <KeyboardArrowDown fontSize="small" />}
                                </Stack>
                                <Menu
                                    keepMounted
                                    id="menu-appbar"
                                    anchorEl={anchorEl}
                                    onClose={handleClose}
                                    open={Boolean(anchorEl)}
                                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                                    transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                                    sx={{
                                        '& .MuiPaper-root': {
                                            borderRadius: 2,
                                            boxShadow: '0 8px 32px rgba(0,0,0,0.12)'
                                        }
                                    }}
                                >
                                    <Stack direction="row" alignItems="center" gap="10px" sx={{ padding: '12px 16px', mb: 1 }}>
                                        <Avatar sx={{ width: '40px', height: '40px' }} alt={user.name} src={user.photo}>{user.name?.[0]?.toUpperCase()}</Avatar>
                                        <Box>
                                            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                                {user?.name ?? user?.email}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {user.role === 'admin' ? 'Administrator' : user.role === 'student' ? 'Student' : 'User'}
                                            </Typography>
                                        </Box>
                                    </Stack>
                                    <Divider />
                                    <MenuItem onClick={() => dispatch(logout())} sx={{ mt: 1, color: '#d32f2f' }}>
                                        <ListItemIcon>
                                            <Logout fontSize="small" sx={{ color: '#d32f2f' }} />
                                        </ListItemIcon>
                                        <Typography variant="body2">Logout</Typography>
                                    </MenuItem>
                                </Menu>
                            </>
                        )
                        : (
                            <Button 
                                variant="contained" 
                                onClick={() => router.push('/login')}
                                sx={{ 
                                    backgroundColor: 'white', 
                                    color: '#667eea',
                                    fontWeight: 600,
                                    '&:hover': { backgroundColor: '#f5f5f5' }
                                }}
                            >
                                Login
                            </Button>
                        )
                }
            </Toolbar>
        </AppBar>
    );
};
                    </IconButton>
                )}
                <IconButton onClick={() => router.push('/about')} sx={{ color: pathname.startsWith('/about') ? '#01579B' : 'black' }}>
                    <Info titleAccess="About Us" fontSize="large" />
                </IconButton>
                {user && (
                    <Button
                        variant={pathname.startsWith('/profile') ? 'contained' : 'text'}
                        color={pathname.startsWith('/profile') ? 'primary' : 'inherit'}
                        onClick={() => router.push('/profile')}
                        sx={{ ml: 1, color: pathname.startsWith('/profile') ? 'white' : 'black', background: pathname.startsWith('/profile') ? '#01579B' : 'none' }}
                    >
                        Profile
                    </Button>
                )}
                {user?.role === 'admin' && (
                    <IconButton onClick={() => router.push('/admin')} sx={{ color: pathname.startsWith('/admin') ? '#01579B' : 'black' }}>
                        <AdminPanelSettings titleAccess="Admin Panel" fontSize="large" />
                    </IconButton>
                )}
                {
                    user
                        ? (
                            <>
                                <Stack
                                    direction="row"
                                    justifyContent="center"
                                    alignItems="center"
                                    gap={1}
                                    sx={{ cursor: 'pointer' }}
                                    onClick={handleMenu}
                                >
                                    <Avatar sx={{ width: '30px', height: '30px' }} alt={user.name} src={user.photo}>{user.name?.[0].toUpperCase()}</Avatar>
                                    {anchorEl
                                        ? <KeyboardArrowUp fontSize="small" />
                                        : <KeyboardArrowDown fontSize="small" />}
                                </Stack>
                                <Menu
                                    keepMounted
                                    id="menu-appbar"
                                    anchorEl={anchorEl}
                                    onClose={handleClose}
                                    open={Boolean(anchorEl)}
                                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                                    transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                                >
                                    <Stack direction="row" alignItems="center" gap="10px" sx={{ padding: '8px 12px', mb: 1 }}>
                                        <Avatar sx={{ width: '30px', height: '30px' }} alt={user.name} src={user.photo}>{user.name?.[0].toUpperCase()}</Avatar>
                                        <Typography className="ellipsisText" variant="body2">
                                            {user?.name ?? user?.email}
                                        </Typography>
                                    </Stack>
                                    <Divider />
                                    <MenuItem onClick={() => dispatch(logout())} sx={{ mt: 1 }}>
                                        <ListItemIcon>
                                            <Logout fontSize="small" sx={{ color: '#424242' }} />
                                        </ListItemIcon>
                                        <Typography variant="body2">Logout</Typography>
                                    </MenuItem>
                                </Menu>
                            </>
                        )
                        : (
                            <Button variant="contained" onClick={() => router.push('/login')}>
                                Login
                            </Button>
                        )
                }
            </Toolbar>
        </AppBar>
    );
};
