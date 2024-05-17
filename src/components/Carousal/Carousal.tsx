/* eslint-disable consistent-return */
/* eslint-disable react/jsx-indent */
import { Box, SxProps, Theme } from '@mui/material';
import { useEffect, useState } from 'react';

import './Carousal.styles.scss';

interface NavigationButtonPropsType{
    nextButtonText?: string;
    prevButtonText?: string;
    nextButton?: React.ReactNode;
    prevButton?: React.ReactNode;
    navigationButtonSx?: SxProps<Theme>;
}

interface CarousalProps {
    imageUrls: string[];
    hideNavigationButton?: boolean;
    hideDots?: boolean;
    navigationButtonType?:'default'|'block'|'icon';
    navigationButtonProps?: NavigationButtonPropsType;
    sx?: SxProps<Theme>;
    className?: string;
    autoPlay?: boolean;
    autoPlaySpeed?: number;
}

export const Carousal = (props: CarousalProps) => {
    const { imageUrls, sx, className = '', hideNavigationButton = false, hideDots = false, navigationButtonType = 'default', navigationButtonProps = { nextButtonText: 'Next', prevButtonText: 'Prev' }, autoPlay = false, autoPlaySpeed = 5000 } = props;
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (autoPlay) {
            const interval = setInterval(() => {
                setCurrent((pre) => (pre + 1) % imageUrls.length);
            }, autoPlaySpeed);
            return () => clearInterval(interval);
        }
    }, [current, autoPlay, autoPlaySpeed, imageUrls]);

    return (
        <Box className={`carousal ${className}`} sx={sx}>
            <Box className="carousal__container">
                    {
                        imageUrls.map((item) => (
                            <Box
                              className={`carousal__slide ${current === imageUrls.indexOf(item) ? 'active' : ''}`}
                              sx={{
                                  backgroundImage: `url('${item}')`,
                              }}
                            />
                        ))
                    }
                    {!hideNavigationButton
                    && (
                        <>
                            <Box className={`carousal__prev ${navigationButtonType}`} sx={navigationButtonProps.navigationButtonSx} onClick={() => setCurrent((pre) => (pre - 1 + imageUrls.length) % imageUrls.length)}>
                                {navigationButtonProps.prevButton || navigationButtonProps.prevButtonText}
                            </Box>
                            <Box className={`carousal__next ${navigationButtonType}`} sx={navigationButtonProps.navigationButtonSx} onClick={() => setCurrent((pre) => (pre + 1) % imageUrls.length)}>
                                {navigationButtonProps.nextButton || navigationButtonProps.nextButtonText}
                            </Box>
                        </>
                )}
            </Box>
            {!hideDots && (
                <Box className="carousal__dots">
                    {
                        imageUrls.map((_, index) => (
                            <Box
                              onClick={() => setCurrent(index)}
                              className={`carousal__dot ${current === index ? 'active' : ''}`}
                              sx={{
                                backgroundColor: index === 0 ? 'black' : 'white',
                            }}
                            />
                        ))
                    }
                </Box>
                )}
        </Box>
    );
};
