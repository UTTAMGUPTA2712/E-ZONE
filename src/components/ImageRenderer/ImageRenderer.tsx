"use client";
import { Avatar } from '@mui/material';
import React, { useCallback, useEffect } from 'react';

interface ImageRendererProps {
  src: string;
  alt: string;
}
export const ImageRenderer = (props: ImageRendererProps) => {
  const { src, alt } = props;
  const [imageURL, setImageURL] = React.useState<string>();
  useEffect(() => {
    setImageURL(src);
  }, [src]);
  return (
    <Avatar src={imageURL} alt={alt}>
      {alt[0]?.toUpperCase()}
    </Avatar>
  );
};
