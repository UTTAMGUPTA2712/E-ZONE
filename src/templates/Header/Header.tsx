/* eslint-disable react/jsx-indent-props */
/* eslint-disable react/jsx-indent */
"use client";
import { AppBar, Avatar, Button, Divider, IconButton, ListItemIcon, Menu, MenuItem, Stack, Toolbar, Typography } from '@mui/material';
import { useRouter, usePathname } from 'next/navigation';
import { AdminPanelSettings, Info, KeyboardArrowDown, KeyboardArrowUp, Logout, School, MenuBook } from '@mui/icons-material';
import { GoogleLogin } from 'src/utils';
import { useAppDispatch, useAppSelector, useNotification } from 'src/hooks';
import { logout, logUser } from 'src/store';
import { useState } from 'react';

export const Header = () => {
    const user = useAppSelector((state) => state.auth.user);
    const showNotification = useNotification();
    const dispatch = useAppDispatch();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const router = useRouter();
    const pathname = usePathname();

    const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, background: '#fff', color: 'black', boxShadow: 'none' }}>
            <Toolbar>
                <Typography justifyContent="center" alignItems="center" title="home" onClick={() => router.push('/')} variant="h6" component="div" sx={{ flexGrow: 1, cursor: 'pointer', color: 'black' }}>
                    <School sx={{ mr: 1 }} />
                    E-Zone
                </Typography>
                {user && (
                    <IconButton onClick={() => router.push('/courses')} sx={{ color: pathname.startsWith('/courses') ? '#01579B' : 'black' }}>
                        <MenuBook titleAccess="Courses" fontSize="large" />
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
