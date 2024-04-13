import { Avatar } from '@mui/material';
import React, { useCallback, useEffect } from 'react';
import { GetFile } from 'src/utils';

interface ImageRendererProps {
    src: string;
    alt: string;
}
export const ImageRenderer = (props:ImageRendererProps) => {
    const { src, alt } = props;
    const [imageURL, setImageURL] = React.useState<string>();
    const setFIleSetting = async () => {
        const response = await GetFile(src);
        console.log('it ran');
        setImageURL(response);
    };
    useEffect(() => {
        setFIleSetting();
    }, [src]);
  return (
    <Avatar src={imageURL} alt={alt}>
      {alt[0]?.toUpperCase()}
    </Avatar>
  );
};
