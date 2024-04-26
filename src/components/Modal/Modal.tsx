/* eslint-disable react/jsx-indent-props */
/* eslint-disable react/jsx-indent */
import { Close, OpenInNew } from '@mui/icons-material';
import { IconButton, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button, AppBar, Toolbar, Typography } from '@mui/material';
import { useState } from 'react';

interface ModalProps {
    buttonType?: 'button' | 'icon';
    buttonText?: string;
    buttonIcon?: React.ReactNode;
    title: string;
    description?: string;
    children?: React.ReactNode;
    confirmText?: string;
    cancelText?: string;
    onConfirm?: (() => boolean) | (()=>Promise<boolean>) | (() => void);
    onCancel?: () => void;
    fullScreen?: boolean;
}

export const Modal = (props: ModalProps) => {
    const { buttonType = 'button', buttonText = 'open', buttonIcon = <OpenInNew />, title, description, children, confirmText = 'confirm', cancelText = 'cancel', onConfirm, onCancel, fullScreen } = props;
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const handleOpen = () => {
        setOpen(true);
    };

    const handleCancel = () => {
        setOpen(false);
        if (onCancel) onCancel();
    };

    const handleConfirm = async () => {
        setLoading(true);
        if (onConfirm) {
            const data = await onConfirm();
            if (data) {
                setOpen(false);
            }
        } else {
            setOpen(false);
        }
        setLoading(false);
    };

    return (
        <>
            {buttonType === 'button' ? (
                <Button variant="contained" title={buttonText} onClick={handleOpen}>
                    {buttonText}
                </Button>
            ) : (
                <IconButton title={buttonText} onClick={handleOpen}>
                    {buttonIcon}
                </IconButton>
            )}
            <Dialog fullScreen={fullScreen} open={open} onClose={handleCancel}>
                {fullScreen ? (
                    <AppBar sx={{ position: 'relative' }}>
                        <Toolbar>
                            <IconButton
                                edge="start"
                                color="inherit"
                                onClick={handleCancel}
                                aria-label="close"
                                disabled={loading}
                            >
                                <Close />
                            </IconButton>
                            <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
                                {title}
                            </Typography>
                            <Button disabled={loading} autoFocus color="inherit" onClick={handleConfirm}>
                                {confirmText}
                            </Button>
                        </Toolbar>
                    </AppBar>
                )
                    : <DialogTitle>{title}</DialogTitle>}
                {(description || children) && (
                    <DialogContent>
                        <DialogContentText>
                            {description}
                        </DialogContentText>
                        {children}
                    </DialogContent>
                )}
                {!fullScreen && (
                    <DialogActions>
                        <Button disabled={loading} onClick={handleCancel} sx={{ color: '#424242' }} className="confirm-button">{cancelText}</Button>
                        <Button disabled={loading} onClick={handleConfirm} sx={{ color: '#01597B' }} className="confirm-button">{confirmText}</Button>
                    </DialogActions>
                )}
            </Dialog>
        </>
    );
};
