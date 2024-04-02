import { useCallback } from 'react';
import { styled } from '@mui/material';
import { useSnackbar, MaterialDesignContent, SnackbarKey } from 'notistack';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

export const StyledMaterialDesignContent = styled(MaterialDesignContent)(() => ({
  '&.notistack-MuiContent-success': {
    backgroundColor: '#27AE60',
  },
  '&.notistack-MuiContent-error': {
    backgroundColor: '#DF320C',
  },
  '&.notistack-MuiContent-info': {
    backgroundColor: '#06aaeb',
  },
  '&.notistack-MuiContent-warning': {
    backgroundColor: '#F2C94C',
  },
}));

export const useNotification = () => {
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();

  const showNotification = useCallback((msg: string, variant?: 'default' | 'error' | 'success' | 'warning' | 'info' | undefined) => {
    enqueueSnackbar(msg, {
      variant: variant || 'info',
      autoHideDuration: 5000,
      action: (key: SnackbarKey) => (
        <IconButton onClick={() => closeSnackbar(key)} sx={{ width: '28px', height: '28px' }}>
          <CloseIcon fontSize="small" sx={{ color: '#fff' }} />
        </IconButton>
      ),
    });
  }, [enqueueSnackbar, closeSnackbar]);

  return showNotification;
};
