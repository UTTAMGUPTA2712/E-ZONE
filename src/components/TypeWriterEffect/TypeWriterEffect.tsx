"use client";
import React, { useEffect } from 'react';

import './TypeWriterEffect.styles.scss';

interface TypeWriterEffectProps {
    text: string[];
    className?: string;
}

export const TypeWriterEffectComponent = (props: TypeWriterEffectProps) => {
    const { text, className } = props;
    const [current, setCurrent] = React.useState<number>(0);
    const [visibleLength, setVisibleLength] = React.useState<number>(0);

    useEffect(() => {
        let interval: ReturnType<typeof setInterval> | undefined;
        if (visibleLength < text[current].length) {
            interval = setInterval(() => {
                setVisibleLength((prev) => prev + 1);
            }, 100);
        } else {
            setTimeout(() => {
                setVisibleLength(0);
                setCurrent((prev) => (prev + 1) % text.length);
            }, 2000);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [current, text, visibleLength]);

    return (
        <div className="type-writer-effect">
            <div className={`type-writer-effect__text ${className}`}>
                {text[current].substring(0, visibleLength)}
            </div>
        </div>
    );
};
