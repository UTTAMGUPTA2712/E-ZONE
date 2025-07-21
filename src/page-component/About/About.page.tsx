/* eslint-disable react/jsx-indent */
import { Box, Paper, Typography } from '@mui/material';

import './About.styles.scss';
import Image from 'next/image';

const AboutPage = () => (
    <Box className="aboutpage">
        <Paper className="container" elevation={2}>
            <Box sx={{ flex: 1 }}>
                <Typography variant="h5" textTransform="capitalize">
                    Inspiring Others
                </Typography>
            </Box>
            <Paper elevation={4} title="Location detail" sx={{ flex: 1, border: '5px solid lightgrey', borderStyle: 'double', cursor: 'pointer' }}>
                <a href="https://www.google.com/maps/search/?api=1&query=28.696104027778,77.303871138889">
                    <Image width="100" height="100" src="/images/map.png" alt="Address to the Academy" />
                </a>
            </Paper>
        </Paper>
    </Box>
);

export default AboutPage;
