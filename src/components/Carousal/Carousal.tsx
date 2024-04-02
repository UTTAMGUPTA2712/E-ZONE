/* eslint-disable react/jsx-indent */
import React from 'react';

interface CarousalProps {
    list: string[];
}

export const Carousal = (props: CarousalProps) => {
    const { list } = props;
    return (
        <div className="carousal">
            <div className="carousal__container">
                <div className="carousal__item">
                    <img src="https://via.placeholder.com/150" alt="carousal" />
                </div>
                <div className="carousal__item">
                    <img src="https://via.placeholder.com/150" alt="carousal" />
                </div>
                <div className="carousal__item">
                    <img src="https://via.placeholder.com/150" alt="carousal" />
                </div>
                <div className="carousal__item">
                    <img src="https://via.placeholder.com/150" alt="carousal" />
                </div>
                <div className="carousal__item">
                    <img src="https://via.placeholder.com/150" alt="carousal" />
                </div>
            </div>
        </div>
    );
};
