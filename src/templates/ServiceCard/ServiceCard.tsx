/* eslint-disable react/jsx-indent */
import { ArrowRightAlt, PersonPin, School, SupportAgent } from '@mui/icons-material';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import styles from './ServiceCard.module.scss';

const GetCardIcon = (serviceType: string) => {
    switch (serviceType) {
        case 'tution':
            return <School />;
        case 'consultancy':
            return <PersonPin />;
        case 'service':
            return <SupportAgent />;
        default:
            return <SupportAgent />;
    }
};

export const ServiceCard = (props: any) => {
    const { id, serviceType, name, description, backgroundColor, hoverColor, navigationPath } = props;

    const navigate = useNavigate();

    return (
        <Box className={styles.card} sx={{ background: backgroundColor, ':hover': { background: hoverColor } }}>
            <Box className={styles.icon}>
                {GetCardIcon(serviceType)}
            </Box>
            <Typography className={styles.strong}>
                {' '}
                {name}
            </Typography>
            <Box className={styles.card_body}>
                {description}
            </Box>
            <Box component="span" onClick={() => navigate(`/${navigationPath || 'about'}`, { state: { message: name, id } })} sx={{ color: 'rgba(0,0,0,0.3)' }}>
                Check Out
                <ArrowRightAlt />
            </Box>
        </Box>
    );
};
