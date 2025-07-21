/* eslint-disable react/jsx-indent-props */
/* eslint-disable react/jsx-indent */
"use client";
import { Avatar, Box, ListItem, ListItemAvatar, ListItemText, Stack, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';

import { GetFile } from 'src/utils';

interface FormCardProps {
    data: { [key: string]: string }
    image: string | undefined
}
export const FormCardComponent = (props: FormCardProps) => {
    const { data, image } = props;
    const [url, setUrl] = useState<string | undefined>(undefined);

    const GetUrl = async () => {
        const result = await GetFile(image || '');
        setUrl(result);
    };

    useEffect(() => {
        GetUrl();
    }, [image]);

    return (
        <ListItem alignItems="flex-start">
            <ListItemAvatar>
                <Avatar alt="Remy Sharp" src={url} />
            </ListItemAvatar>
            <ListItemText
                primary={data.userId}
                secondary={(
                    <>
                        <Typography
                            sx={{ display: 'inline' }}
                            component="span"
                            variant="body2"
                            color="text.primary"
                        >
                            {data.name}
                        </Typography>
                        {data.address}
                    </>
                )}
            />
        </ListItem>
    );
};
