"use client";
import { Box, SxProps, Theme } from '@mui/material';
import { ReactNode, useEffect, useState } from 'react';

import './Carousal.styles.scss';
import { TypeWriterEffectComponent } from '../TypeWriterEffect';

interface NavigationButtonPropsType {
    nextButtonText?: string;
    prevButtonText?: string;
    nextButton?: React.ReactNode;
    prevButton?: React.ReactNode;
    navigationButtonSx?: SxProps<Theme>;
}

interface CarousalProps {
    title?: string;
    description?: string;
    carousalList: Array<ReactNode | string>;
    hideNavigationButton?: boolean;
    hideDots?: boolean;
    navigationButtonType?: 'default' | 'block' | 'icon';
    navigationButtonProps?: NavigationButtonPropsType;
    sx?: SxProps<Theme>;
    className?: string;
    autoPlay?: boolean;
    autoPlaySpeed?: number;
    customPanel?: boolean;
}

export const Carousal = (props: CarousalProps) => {
    const { title, description, carousalList, sx, className = '', hideNavigationButton = false, hideDots = false, navigationButtonType = 'default', navigationButtonProps = { nextButtonText: 'Next', prevButtonText: 'Prev' }, autoPlay = false, autoPlaySpeed = 5000, customPanel = false } = props;
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (autoPlay) {
            const interval = setInterval(() => {
                setCurrent((pre) => (pre + 1) % carousalList.length);
            }, autoPlaySpeed);
            return () => clearInterval(interval);
        }
    }, [current, autoPlay, autoPlaySpeed, carousalList]);

    return (
        <Box className={`carousal ${className}`} sx={sx}>
            <Box className="carousal__container">
                {(title || description) && (
                    <Box className="carousal__header">
                        {title && <h2 className="carousal__title">{title}</h2>}
                        {description && <TypeWriterEffectComponent className="carousal__description" text={[description]} />}
                    </Box>
                )}
                {
                    carousalList.map((item) => {
                        if (customPanel) return <Box className={`carousal__slide ${current === carousalList.indexOf(item) ? 'active' : ''}`}>{item}</Box>;
                        return (<Box className={`carousal__slide ${current === carousalList.indexOf(item) ? 'active' : ''}`} sx={{ backgroundImage: `url('${item}')` }} />);
                    })
                }
                {!hideNavigationButton
                    && (
                        <>
                            <Box className={`carousal__prev ${navigationButtonType}`} sx={navigationButtonProps.navigationButtonSx} onClick={() => setCurrent((pre) => (pre - 1 + carousalList.length) % carousalList.length)}>
                                {navigationButtonProps.prevButton || navigationButtonProps.prevButtonText}
                            </Box>
                            <Box className={`carousal__next ${navigationButtonType}`} sx={navigationButtonProps.navigationButtonSx} onClick={() => setCurrent((pre) => (pre + 1) % carousalList.length)}>
                                {navigationButtonProps.nextButton || navigationButtonProps.nextButtonText}
                            </Box>
                        </>
                    )}
            </Box>
            {!hideDots && (
                <Box className="carousal__dots">
                    {
                        carousalList.map((_, index) => (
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
