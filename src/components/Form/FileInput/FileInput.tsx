import React, { useState } from 'react';
import { Box, Button, Typography, FormControl, FormHelperText } from '@mui/material';
import { CloudUpload } from '@mui/icons-material';
import { FieldError, UseFormRegisterReturn } from 'react-hook-form';

interface FileInputProps {
  name: string;
  label: string;
  error?: FieldError;
  register: UseFormRegisterReturn<string>;
  multiple?: boolean;
  accept?: string;
}

export const FileInput = (props:FileInputProps) => {
  const { name, label, error, register, multiple = false, accept = "image/*" } = props;
  const [fileName, setFileName] = useState<string>('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      setFileName(files[0].name);
    }
  };

  return (
    <FormControl fullWidth error={!!error}>
      <input
        {...register}
        type="file"
        multiple={multiple}
        accept={accept}
        style={{ display: 'none' }}
        id={`file-input-${name}`}
        onChange={handleFileChange}
      />
      <label htmlFor={`file-input-${name}`}>
        <Button
          variant="outlined"
          component="span"
          startIcon={<CloudUpload />}
          fullWidth
          sx={{ 
            py: 1.5,
            borderStyle: 'dashed',
            borderColor: error ? 'error.main' : 'primary.main',
            color: error ? 'error.main' : 'primary.main'
          }}
        >
          {fileName || `Choose ${label}`}
        </Button>
      </label>
      {fileName && (
        <Typography variant="caption" sx={{ mt: 1, color: 'text.secondary' }}>
          Selected: {fileName}
        </Typography>
      )}
      <FormHelperText>{error?.message}</FormHelperText>
    </FormControl>
  );
};
