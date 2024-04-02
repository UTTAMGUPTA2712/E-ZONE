'use client';

import React from 'react';
import { Control, Controller, FieldError, UseFormRegisterReturn } from 'react-hook-form';
import { FormControl, FormHelperText, InputLabel, MenuItem, Select } from '@mui/material';

interface SelectComponentType {
  label: string,
  error?: FieldError,
  control: Control<{ [key: string]: string }, unknown>,
  name: string,
  option: { label: string, value: string }[],
  inputType?: string,
  disabled?: boolean,
  register: UseFormRegisterReturn<string>,
}

const SelectComponent = (props: SelectComponentType) => {
  const { name, control, disabled = false, option, label, error, inputType } = props;

  return (
    <FormControl fullWidth>
      <InputLabel id={label}>{label}</InputLabel>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select
            labelId={label}
            displayEmpty
            id={name}
            label={label}
            error={!!error}
            disabled={disabled}
            fullWidth
            {...field}
            value={field.value || ''}
            MenuProps={{
              sx: {
                '.MuiPaper-root': {
                  padding: 0,
                  borderRadius: '4px'
                },
                '.MuiList-root': {
                  padding: 0,
                  overflow: 'hidden',
                },
                '.MuiMenuItem-root': {
                  borderRadius: 0
                }
              }
            }}
          >
            {option.map((item) => <MenuItem key={item.value} value={item.value}>{item.label}</MenuItem>)}
          </Select>
        )}
      />
      <FormHelperText error={!!error}>{error?.message}</FormHelperText>
      {/* {error && <p>{error.message}</p>} */}
    </FormControl>
  );
};

export default SelectComponent;
