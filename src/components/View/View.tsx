import { ExpandLess, ExpandMore, StarBorder } from '@mui/icons-material';
import { Card, CardActionArea, CardMedia, CardContent, Typography, Avatar, ListItem, ListItemAvatar, ListItemText, Button, ListItemButton, Collapse, List, ListItemIcon, CardActions, Paper } from '@mui/material';
import React, { useState } from 'react';

import './View.styles.scss';

interface actionButton {
  text: string;
  onClick: () => void;
  icon?: React.ReactNode;
}

interface ViewProps {
  type?: 'card' | 'list'
  actionButtons?: Array<actionButton>;
  title: string;
  description: string;
}

export const View = (props: ViewProps) => {
  const { type = 'card', actionButtons, title, description } = props;
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(!open);
  };

  switch (type) {
    case 'card': return (
      <Card elevation={4} className="card-component">
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {description}
          </Typography>
        </CardContent>
        <CardActions>
          {actionButtons?.map((button) => (
            <Button key={button.text} sx={{ display: 'flex', gap: 1, width: '50%' }} onClick={button.onClick} size="small" color="primary">
              {button.text}
              {button?.icon}
            </Button>
          ))}
        </CardActions>
      </Card>
    );
    case 'list': return (
      <>
        <ListItemButton sx={{ margin: '4px', border: '1px dashed grey', borderRadius: '10px' }} alignItems="flex-start" onClick={handleClick}>
          <ListItemText
            primary={title}
            secondary={(
              <Typography
                sx={{ display: 'inline' }}
                component="span"
                variant="body2"
                color="text.primary"
              >
                {description}
              </Typography>
            )}
          />
          {open ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse sx={{ margin: '10px', border: '1px solid grey', borderTop: 'none', marginTop: '-4px' }} in={open} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {actionButtons?.map((button) => (
              <ListItemButton key={button.text} onClick={button.onClick} sx={{ pl: 4 }}>
                <ListItemIcon>
                  {button?.icon}
                </ListItemIcon>
                <ListItemText primary={button.text} />
              </ListItemButton>
            ))}
          </List>
        </Collapse>
      </>
    );
    default: return null;
  }
};
